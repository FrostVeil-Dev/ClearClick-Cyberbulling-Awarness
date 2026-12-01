import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_SCROLL_DURATION_MS,
  MIN_SCROLL_DURATION_MS,
  NAVBAR_SCROLL_OFFSET_PX,
  computeScrollDurationMs,
  computeTargetScrollTop,
  easeOutQuintic,
  shouldHoldProgrammaticSection
} from './smoothScroll';

test('computeTargetScrollTop subtracts navbar height and clamps within document bounds', () => {
  assert.equal(computeTargetScrollTop(400, 100, 5000), 500 - NAVBAR_SCROLL_OFFSET_PX);
  assert.equal(computeTargetScrollTop(20, 0, 5000), 0);
  assert.equal(computeTargetScrollTop(900, 4800, 5000), 5000);
});

test('computeScrollDurationMs scales smoothly and bounds duration within min/max', () => {
  assert.equal(computeScrollDurationMs(0), 0);
  assert.equal(computeScrollDurationMs(1), 0);
  const shortHop = computeScrollDurationMs(250);
  const longJump = computeScrollDurationMs(9000);
  assert.ok(shortHop >= MIN_SCROLL_DURATION_MS);
  assert.ok(longJump <= MAX_SCROLL_DURATION_MS);
  assert.ok(longJump > shortHop);
});

test('easeOutQuintic starts responsive, is strictly monotonic, and lands cleanly at 1', () => {
  assert.equal(easeOutQuintic(0), 0);
  assert.equal(easeOutQuintic(1), 1);
  assert.ok(easeOutQuintic(0.25) > 0.5);
  assert.ok(easeOutQuintic(0.75) > easeOutQuintic(0.5));
});

test('shouldHoldProgrammaticSection prevents mid-scroll activeSection flicker until arrival', () => {
  assert.equal(
    shouldHoldProgrammaticSection({ active: true, targetY: 3200 }, 800),
    true
  );
  assert.equal(
    shouldHoldProgrammaticSection({ active: true, targetY: 3200 }, 3190),
    false
  );
  assert.equal(
    shouldHoldProgrammaticSection({ active: false, targetY: 3200 }, 800),
    false
  );
});
