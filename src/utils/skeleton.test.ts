import test from 'node:test';
import assert from 'node:assert/strict';
import { getSkeletonPreset, shouldShowSkeleton } from './skeleton';

test('getSkeletonPreset returns expected layout presets for simulator, quiz, and cards', () => {
  const sim = getSkeletonPreset('simulator');
  assert.equal(sim.variant, 'simulator');
  assert.equal(sim.maxWidthClass, 'max-w-5xl');
  assert.equal(sim.optionRows, 4);
  assert.equal(sim.ariaLabel, 'Loading Scenario Simulator');

  const quiz = getSkeletonPreset('quiz');
  assert.equal(quiz.variant, 'quiz');
  assert.equal(quiz.maxWidthClass, 'max-w-4xl');
  assert.equal(quiz.optionRows, 4);
  assert.equal(quiz.ariaLabel, 'Loading Awareness Quiz');

  const cards = getSkeletonPreset('cards');
  assert.equal(cards.variant, 'cards');
  assert.equal(cards.cardCount, 3);
});

test('shouldShowSkeleton reflects initialization and explicit loading flags', () => {
  assert.equal(shouldShowSkeleton({ isInitialized: false }), true);
  assert.equal(shouldShowSkeleton({ isInitialized: true }), false);
  assert.equal(shouldShowSkeleton({ isInitialized: true, forceLoading: true }), true);
});
