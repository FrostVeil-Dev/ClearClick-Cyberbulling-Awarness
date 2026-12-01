import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampFrameDelta,
  computeDampFactor,
  dampNumber
} from './motion';

test('clampFrameDelta bounds frame intervals cleanly', () => {
  assert.equal(clampFrameDelta(-0.1), 0);
  assert.equal(clampFrameDelta(Number.NaN), 0);
  assert.equal(clampFrameDelta(0.016), 0.016);
  assert.equal(clampFrameDelta(0.4, 0.05), 0.05);
});

test('computeDampFactor stays bounded and grows monotonically with delta', () => {
  assert.equal(computeDampFactor(10, 0), 0);
  assert.equal(computeDampFactor(0, 0.016), 0);

  const f60 = computeDampFactor(16, 1 / 60);
  const f30 = computeDampFactor(16, 1 / 30);
  assert.ok(f60 > 0 && f60 < 1);
  assert.ok(f30 > f60 && f30 < 1);
});

test('dampNumber moves smoothly toward target and matches across equivalent time steps', () => {
  const afterOneStep30Hz = dampNumber(0, 100, 12, 1 / 30);
  const step1_60Hz = dampNumber(0, 100, 12, 1 / 60);
  const step2_60Hz = dampNumber(step1_60Hz, 100, 12, 1 / 60);

  // Exponential damping is mathematically refresh-rate invariant
  assert.ok(Math.abs(afterOneStep30Hz - step2_60Hz) < 1e-9);
});
