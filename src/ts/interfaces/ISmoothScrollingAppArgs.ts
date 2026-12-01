import type { TPartialOptions } from '../types/TPartialOptions'

export interface ISmoothScrollingAppArgs {
  options?: TPartialOptions
  /** The deferred loader's lifetime; an aborted owner cannot initialize. */
  signal?: AbortSignal
  /** Whether the page is an editor canvas, asked on each anchor click; absent means never. */
  isEditMode?: () => boolean
}
