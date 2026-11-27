const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

/** Visible, enabled elements inside a container, in document order. */
export function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.offsetParent !== null || el.getClientRects().length > 0,
  )
}

/**
 * Keep Tab and Shift+Tab inside a container. Returns the element that should receive focus next,
 * or null when the browser's default order is already correct.
 */
export function nextFocusInside(container: HTMLElement, active: Element | null, backwards: boolean): HTMLElement | null {
  const items = getFocusable(container)
  if (items.length === 0) return null
  const first = items[0]
  const last = items[items.length - 1]
  const index = active ? items.indexOf(active as HTMLElement) : -1
  if (backwards && (index <= 0 || !container.contains(active))) return last
  if (!backwards && (index === -1 || index === items.length - 1)) return first
  return null
}
