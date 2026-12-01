import test from 'node:test';
import assert from 'node:assert/strict';
import {
  JOURNEY_SECTIONS,
  computeScrollRatio,
  resolveActiveSectionId,
  resolveJourneyStatus
} from './journeyProgress';

test('computeScrollRatio clamps within [0, 1] and handles non-scrollable pages', () => {
  assert.equal(computeScrollRatio(0, 1000, 1000), 0);
  assert.equal(computeScrollRatio(0, 800, 1000), 0);
  assert.equal(computeScrollRatio(-40, 2000, 1000), 0);
  assert.equal(computeScrollRatio(500, 2000, 1000), 0.5);
  assert.equal(computeScrollRatio(1000, 2000, 1000), 1);
  assert.equal(computeScrollRatio(1400, 2000, 1000), 1);
});

test('resolveActiveSectionId resolves current section across scroll positions and page bottom', () => {
  const offsets = [
    { id: 'hero', top: 0 },
    { id: 'understand', top: 900 },
    { id: 'simulator', top: 2400 },
    { id: 'resources', top: 4100 }
  ];

  assert.equal(resolveActiveSectionId(0, 5200, 900, offsets), 'hero');
  assert.equal(resolveActiveSectionId(800, 5200, 900, offsets), 'understand');
  assert.equal(resolveActiveSectionId(2300, 5200, 900, offsets), 'simulator');
  assert.equal(resolveActiveSectionId(4260, 5200, 900, offsets), 'resources');
  assert.equal(resolveActiveSectionId(0, 500, 900, []), 'hero');
});

test('resolveJourneyStatus tracks initial, mid-journey, and completed states', () => {
  const start = resolveJourneyStatus(0, 5000, 1000, 'hero');
  assert.equal(start.ratio, 0);
  assert.equal(start.percentage, 0);
  assert.equal(start.currentStep, 1);
  assert.equal(start.totalSteps, JOURNEY_SECTIONS.length);
  assert.equal(start.currentLabel, 'Start');
  assert.equal(start.isComplete, false);

  const mid = resolveJourneyStatus(2000, 5000, 1000, 'simulator');
  assert.equal(mid.ratio, 0.5);
  assert.equal(mid.percentage, 50);
  assert.equal(mid.currentStep, 6);
  assert.equal(mid.currentLabel, 'Simulator');
  assert.equal(mid.isComplete, false);

  const end = resolveJourneyStatus(4000, 5000, 1000, 'resources');
  assert.equal(end.ratio, 1);
  assert.equal(end.percentage, 100);
  assert.equal(end.currentStep, JOURNEY_SECTIONS.length);
  assert.equal(end.currentLabel, 'Complete');
  assert.equal(end.isComplete, true);
});

test('resolveJourneyStatus falls back gracefully for unknown activeSection ids', () => {
  const fallback = resolveJourneyStatus(1000, 5000, 1000, 'unknown-section');
  assert.equal(fallback.percentage, 25);
  assert.equal(fallback.currentStep, 1);
  assert.equal(fallback.currentLabel, 'Start');
});
