import test from 'node:test';
import assert from 'node:assert/strict';
import {
  shouldRevealSection,
  collectSectionsToReveal
} from './scrollReveal';

test('shouldRevealSection reveals elements crossing the viewport bottom threshold or above', () => {
  const vh = 900;

  // Well below the viewport -> stay pending
  assert.equal(shouldRevealSection({ top: 1200, bottom: 1900 }, vh), false);
  assert.equal(shouldRevealSection({ top: 885, bottom: 1500 }, vh), false);

  // Past the 24px bottom reveal offset (<= 876px) -> reveal
  assert.equal(shouldRevealSection({ top: 870, bottom: 1500 }, vh), true);

  // Already scrolled past above viewport -> reveal so fast jumps never strand content
  assert.equal(shouldRevealSection({ top: -600, bottom: -100 }, vh), true);

  // Degenerate zero-height viewport -> always reveal safely
  assert.equal(shouldRevealSection({ top: 500, bottom: 900 }, 0), true);
});

test('collectSectionsToReveal returns only unrevealed indices that entered or passed viewport', () => {
  const rects = [
    { top: -900, bottom: -100 },
    { top: 100, bottom: 750 },
    { top: 830, bottom: 1600 },
    { top: 1650, bottom: 2400 }
  ];
  const alreadyRevealed = [true, false, false, false];

  assert.deepEqual(
    collectSectionsToReveal(rects, alreadyRevealed, 900),
    [1, 2]
  );
});
