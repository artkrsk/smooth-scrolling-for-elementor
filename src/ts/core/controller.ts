import type Lenis from 'lenis'
import type { IRafDriver, ISmoothScrolling } from '../interfaces'
import type { TPartialOptions } from '../types'
import { createAnchors } from './anchors'
import { applyDomState } from './domState'
import { createLenis, resolveAnchorsOptions } from './lenisFactory'
import { resolveOptions } from './options'
import { createRafDriver } from './rafDriver'
import { syncScrollTrigger } from './scrollTriggerSync'

/**
 * Owns the engine lifecycle: creates/destroys Lenis (plus its driver, sync,
 * and anchor listener) as the `matchMedia` query dictates.
 * `lifecycle` doubles as the synchronous reentrancy guard — `init()`/
 * `destroy()` while already initialized/torn down are no-ops rather than
 * queued (no v1 async queue).
 */
export function createSmoothScrolling(
  options: TPartialOptions = {},
  isEditMode?: () => boolean
): ISmoothScrolling {
  let currentOptions = resolveOptions(options)
  let lifecycle: AbortController | null = null
  let lenis: Lenis | null = null
  let driver: IRafDriver | null = null
  let unsyncScrollTrigger: (() => void) | null = null
  let removeAnchors: (() => void) | null = null

  const run = () => {
    lenis = createLenis(currentOptions)
    driver = createRafDriver(lenis, currentOptions.prefersGSAPRaf)
    unsyncScrollTrigger = syncScrollTrigger(lenis)
    removeAnchors = createAnchors(
      lenis,
      resolveAnchorsOptions(currentOptions.lenisOptions.anchors),
      isEditMode
    )
    applyDomState(true)
  }

  const teardown = () => {
    removeAnchors?.()
    removeAnchors = null
    unsyncScrollTrigger?.()
    unsyncScrollTrigger = null
    driver?.stop()
    driver = null
    lenis?.destroy()
    lenis = null
    applyDomState(false)
  }

  const api: ISmoothScrolling = {
    init() {
      if (lifecycle) {
        return
      }
      lifecycle = new AbortController()

      if (currentOptions.matchMedia === '') {
        run()
        return
      }

      const mql = window.matchMedia(currentOptions.matchMedia)
      mql.addEventListener(
        'change',
        (event) => {
          if (event.matches) {
            run()
          } else {
            teardown()
          }
        },
        { signal: lifecycle.signal }
      )

      if (mql.matches) {
        run()
      } else {
        applyDomState(false)
      }
    },

    destroy() {
      if (!lifecycle) {
        return
      }
      lifecycle.abort()
      lifecycle = null
      teardown()
    },

    reinit(nextOptions) {
      api.destroy()
      currentOptions = resolveOptions(nextOptions)
      api.init()
    },

    get lenis() {
      return lenis
    }
  }

  return api
}
