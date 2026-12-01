export const NAVBAR_SCROLL_OFFSET_PX = 64;
export const MIN_SCROLL_DURATION_MS = 340;
export const MAX_SCROLL_DURATION_MS = 680;

/**
 * Clamps a target scrollTop coordinate cleanly within the scrollable document bounds
 * while accounting for the fixed top navigation bar height.
 */
export function computeTargetScrollTop(
  elementTopInViewport: number,
  currentScrollY: number,
  maxScrollY: number,
  navOffsetPx: number = NAVBAR_SCROLL_OFFSET_PX
): number {
  const rawTarget = currentScrollY + elementTopInViewport - navOffsetPx;
  const safeMax = Math.max(0, maxScrollY);
  return Math.min(safeMax, Math.max(0, Math.round(rawTarget)));
}

/**
 * Scales smooth-scroll duration smoothly with distance while keeping long
 * full-page jumps snappy and short hops unhurried.
 */
export function computeScrollDurationMs(distancePx: number): number {
  const absDist = Math.abs(distancePx);
  if (absDist < 2) return 0;
  const scaled = 280 + Math.sqrt(absDist) * 4.2;
  return Math.round(
    Math.min(MAX_SCROLL_DURATION_MS, Math.max(MIN_SCROLL_DURATION_MS, scaled))
  );
}

/**
 * Responsive quintic-like ease-out curve that begins moving immediately on click
 * and decelerates smoothly into the destination section without overshoot.
 */
export function easeOutQuintic(progress: number): number {
  const t = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - t, 3.6);
}

/**
 * Determines whether a scroll-listener update should defer to an active
 * programmatic navigation target instead of overwriting activeSection mid-flight.
 */
export function shouldHoldProgrammaticSection(
  lock: { active: boolean; targetY: number },
  currentScrollY: number,
  arrivalThresholdPx: number = 28
): boolean {
  if (!lock.active) return false;
  return Math.abs(currentScrollY - lock.targetY) > arrivalThresholdPx;
}
