import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }

/** True on phones/tablets (below the 1400px desktop layout, or a touch-first device).
 *  Used to skip GPU-heavy effects (animated blur filters, high-DPR canvases) so scrolling stays at 60fps. */
export const LITE_FX =
  typeof window !== 'undefined' && window.matchMedia('(max-width: 1399px), (pointer: coarse)').matches

/** Removes `filter` from an animation snapshot when LITE_FX is on. */
export function noFilter<T extends object>(o: T): T {
  if (!LITE_FX || !o || !('filter' in o)) return o
  const { filter: _f, ...rest } = o as T & { filter?: unknown }
  return rest as T
}
