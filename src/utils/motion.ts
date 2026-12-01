/**
 * Clamps per-frame elapsed time so tab backgrounding or GC pauses
 * never cause abrupt animation jumps.
 */
export function clampFrameDelta(
  rawSeconds: number,
  maxSeconds: number = 0.05
): number {
  if (!Number.isFinite(rawSeconds) || rawSeconds <= 0) {
    return 0;
  }
  return Math.min(maxSeconds, rawSeconds);
}

/**
 * Computes a frame-rate-independent exponential smoothing factor in [0, 1].
 */
export function computeDampFactor(
  speed: number,
  dtSeconds: number
): number {
  if (!Number.isFinite(speed) || speed <= 0 || !Number.isFinite(dtSeconds) || dtSeconds <= 0) {
    return 0;
  }
  return 1 - Math.exp(-speed * dtSeconds);
}

/**
 * Exponentially damps `current` toward `target` independently of display refresh rate.
 */
export function dampNumber(
  current: number,
  target: number,
  speed: number,
  dtSeconds: number
): number {
  const factor = computeDampFactor(speed, dtSeconds);
  return current + (target - current) * factor;
}
