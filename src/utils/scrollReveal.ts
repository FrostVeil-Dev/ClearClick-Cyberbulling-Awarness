export interface SectionRevealMetrics {
  top: number;
  bottom: number;
}

export const DEFAULT_REVEAL_OFFSET_PX = 24;

/**
 * Determines whether a section should be revealed based on its bounding rect
 * relative to the current viewport. Returns true both when entering the
 * lower threshold of the viewport and when already scrolled above it so fast
 * jumps never leave sections hidden.
 */
export function shouldRevealSection(
  metrics: SectionRevealMetrics,
  viewportHeight: number,
  offsetPx: number = DEFAULT_REVEAL_OFFSET_PX
): boolean {
  if (viewportHeight <= 0) {
    return true;
  }
  const triggerLine = Math.max(0, viewportHeight - offsetPx);
  return metrics.top <= triggerLine;
}

/**
 * Given a list of section rects and already-revealed flags, returns the indices
 * of newly visible sections (including any earlier sections skipped by a jump).
 */
export function collectSectionsToReveal(
  sections: readonly SectionRevealMetrics[],
  alreadyRevealed: readonly boolean[],
  viewportHeight: number,
  offsetPx: number = DEFAULT_REVEAL_OFFSET_PX
): number[] {
  const toReveal: number[] = [];

  for (let i = 0; i < sections.length; i += 1) {
    if (alreadyRevealed[i]) continue;
    if (shouldRevealSection(sections[i], viewportHeight, offsetPx)) {
      toReveal.push(i);
    }
  }

  return toReveal;
}
