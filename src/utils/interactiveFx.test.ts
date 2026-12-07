import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCardTiltAndGlow,
  computeMagneticOffset,
  computeParallaxOffset,
  parseAnimatedStatMetric,
  formatAnimatedStatMetric,
  easeOutCubic
} from './interactiveFx';

describe('interactiveFx pure helpers', () => {
  it('computes neutral center and clamped bounded card tilt & glow', () => {
    const rect = { left: 100, top: 200, width: 400, height: 200 };

    const center = computeCardTiltAndGlow(300, 300, rect);
    assert.deepEqual(center, { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });

    const topRight = computeCardTiltAndGlow(600, 150, rect, { maxTiltDeg: 3 });
    assert.equal(topRight.rotateY, 3);
    assert.equal(topRight.rotateX, 3);
    assert.equal(topRight.glowX, 100);
    assert.equal(topRight.glowY, 0);

    const disabled = computeCardTiltAndGlow(600, 150, rect, { disabled: true });
    assert.deepEqual(disabled, { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  });

  it('computes bounded magnetic offsets without exceeding maxOffsetPx', () => {
    const rect = { left: 0, top: 0, width: 200, height: 50 };

    assert.deepEqual(computeMagneticOffset(100, 25, rect), { x: 0, y: 0 });
    assert.deepEqual(computeMagneticOffset(500, -50, rect, { maxOffsetPx: 4 }), {
      x: 4,
      y: -4
    });
    assert.deepEqual(computeMagneticOffset(500, 50, rect, { disabled: true }), {
      x: 0,
      y: 0
    });
  });

  it('clamps scroll parallax shifts cleanly', () => {
    assert.equal(computeParallaxOffset(0, 0.08, 40), 0);
    assert.equal(computeParallaxOffset(250, 0.1, 40), 25);
    assert.equal(computeParallaxOffset(5000, 0.1, 40), 40);
    assert.equal(computeParallaxOffset(5000, -0.1, 40), -40);
  });

  it('parses and formats statistical metrics smoothly across progress', () => {
    assert.equal(easeOutCubic(0), 0);
    assert.equal(easeOutCubic(1), 1);

    const pct = parseAnimatedStatMetric('57%');
    assert.equal(formatAnimatedStatMetric(pct, 0), '0%');
    assert.equal(formatAnimatedStatMetric(pct, 1), '57%');

    const mid = formatAnimatedStatMetric(pct, 0.5);
    assert.match(mid, /^\d+%$/);
    assert.notEqual(mid, '0%');

    const ratio = parseAnimatedStatMetric('1 in 3');
    assert.equal(formatAnimatedStatMetric(ratio, 0), '1 in 1');
    assert.equal(formatAnimatedStatMetric(ratio, 1), '1 in 3');
  });
});
