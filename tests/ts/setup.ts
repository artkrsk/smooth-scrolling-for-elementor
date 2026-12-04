import type { Window as HappyDOMWindow } from 'happy-dom'
import { vi } from 'vitest'

/**
 * Force the shipped code path. The plugin bundle defines import.meta.env.DEV
 * (false in production — @arts/wp-plugin-tooling's js.js), but Vite's `define`
 * matches the literal `import.meta.env.DEV` member expression only and never
 * reaches the optional `import.meta.env?.DEV` form env.d.ts types; under
 * Vitest the env is a real runtime object, so it is stubbed here instead. No
 * src/ts module reads DEV today — this keeps any future guard running the
 * production branch in tests by default.
 */
vi.stubEnv('DEV', false)

/**
 * DOM suites only: hold every resource fetch forever, so the gate's injected
 * stylesheet neither reaches the network nor settles on its own; tests fire
 * its onload/onerror by hand (#47). happy-dom 21 otherwise fires a sync error
 * inside appendChild. Set here, not in environmentOptions: vitest
 * structured-clones those to workers, and a function cannot be cloned.
 */
if (typeof window !== 'undefined') {
  const { settings } = (window as unknown as HappyDOMWindow).happyDOM
  settings.enableCSSFileLoading = true
  settings.fetch.interceptor = { beforeAsyncRequest: () => new Promise<void>(() => {}) }
}
