/** Runs `fn` when the browser has a quiet moment (or after `timeout` ms at
    the latest), so heavy setup work never blocks taps and scrolling.
    Returns a cancel function. */
export function whenIdle(fn: () => void, timeout = 1000) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(fn, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(fn, 200); // Safari: no requestIdleCallback
  return () => window.clearTimeout(id);
}
