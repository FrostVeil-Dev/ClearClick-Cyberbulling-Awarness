import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSimulatorScore,
  calculateQuizScore,
  calculateProgress,
  isPledgeValid,
  normalizePledgerName,
  isPledgeNameValid,
  canGeneratePledge,
  generateCertificateId,
  formatPledgeDate,
  toggleExpandedCardIds
} from './logic';
import { SIMULATOR_SCENARIOS, QUIZ_QUESTIONS } from '../data/contentData';

test('calculateSimulatorScore returns perfect score when all optimal options selected', () => {
  const answers: Record<number, string> = {
    1: '1b',
    2: '2c',
    3: '3b',
    4: '4a',
    5: '5a'
  };

  const result = calculateSimulatorScore(answers, SIMULATOR_SCENARIOS);
  assert.equal(result.totalScore, 125);
  assert.equal(result.maxScore, 125);
  assert.equal(result.percentage, 100);
  assert.equal(result.optimalCount, 5);
  assert.equal(result.grade, 'exemplary');
});

test('calculateSimulatorScore handles partial and sub-optimal answers gracefully', () => {
  const answers: Record<number, string> = {
    1: '1a', // 0
    2: '2d', // 5
    3: '3c', // 5
    4: '4b', // 10
    5: '5a'  // 25
  };

  const result = calculateSimulatorScore(answers, SIMULATOR_SCENARIOS);
  assert.equal(result.totalScore, 45);
  assert.equal(result.optimalCount, 1);
  assert.equal(result.grade, 'developing');
});

test('calculateQuizScore evaluates correct responses and assigns correct tiers', () => {
  // Perfect score
  const perfectAnswers: Record<number, string> = {};
  QUIZ_QUESTIONS.forEach((q) => {
    perfectAnswers[q.id] = q.correctOptionId;
  });

  const perfectResult = calculateQuizScore(perfectAnswers, QUIZ_QUESTIONS);
  assert.equal(perfectResult.score, 10);
  assert.equal(perfectResult.percentage, 100);
  assert.equal(perfectResult.tier, 'champion');

  // Ally score (8 correct)
  const allyAnswers: Record<number, string> = { ...perfectAnswers };
  allyAnswers[1] = 'wrong';
  allyAnswers[2] = 'wrong';
  const allyResult = calculateQuizScore(allyAnswers, QUIZ_QUESTIONS);
  assert.equal(allyResult.score, 8);
  assert.equal(allyResult.tier, 'ally');

  // Learner score (3 correct)
  const learnerAnswers: Record<number, string> = {
    1: QUIZ_QUESTIONS[0].correctOptionId,
    2: QUIZ_QUESTIONS[1].correctOptionId,
    3: QUIZ_QUESTIONS[2].correctOptionId
  };
  const learnerResult = calculateQuizScore(learnerAnswers, QUIZ_QUESTIONS);
  assert.equal(learnerResult.score, 3);
  assert.equal(learnerResult.tier, 'learner');
});

test('calculateProgress returns correct clamped percentage', () => {
  assert.equal(calculateProgress(0, 10), 0);
  assert.equal(calculateProgress(5, 10), 50);
  assert.equal(calculateProgress(10, 10), 100);
  assert.equal(calculateProgress(12, 10), 100); // Clamped
  assert.equal(calculateProgress(0, 0), 0);
});

test('isPledgeValid enforces minimum commitment threshold', () => {
  assert.equal(isPledgeValid(['p1', 'p2'], 3), false);
  assert.equal(isPledgeValid(['p1', 'p2', 'p3'], 3), true);
  assert.equal(isPledgeValid(['p1', 'p2', 'p3', 'p4'], 3), true);
});

test('formatPledgeDate returns formatted date string without crashing', () => {
  const d = new Date('2026-11-11T12:00:00Z');
  const str = formatPledgeDate(d);
  assert.ok(str.includes('2026'));
  assert.ok(str.includes('November'));
});

test('toggleExpandedCardIds expands only clicked card and keeps cards open until explicitly closed', () => {
  const step1 = toggleExpandedCardIds([], 'hurtful-messages');
  assert.deepEqual(step1, ['hurtful-messages']);

  const step2 = toggleExpandedCardIds(step1, 'online-exclusion');
  assert.deepEqual(step2, ['hurtful-messages', 'online-exclusion']);

  const step3 = toggleExpandedCardIds(step2, 'hurtful-messages');
  assert.deepEqual(step3, ['online-exclusion']);

  const step4 = toggleExpandedCardIds(step3, 'online-exclusion');
  assert.deepEqual(step4, []);
});

test('mandatory pledger name validation rejects blank/short names and normalizes spacing', () => {
  assert.equal(normalizePledgerName('   Aarav   Patel  '), 'Aarav Patel');
  assert.equal(isPledgeNameValid(''), false);
  assert.equal(isPledgeNameValid('   '), false);
  assert.equal(isPledgeNameValid('A'), false);
  assert.equal(isPledgeNameValid('A  '), false);
  assert.equal(isPledgeNameValid('Jo'), true);
  assert.equal(isPledgeNameValid('Aarav Patel'), true);

  assert.equal(canGeneratePledge('', ['p1', 'p2', 'p3']), false);
  assert.equal(canGeneratePledge('Aarav', ['p1', 'p2']), false);
  assert.equal(canGeneratePledge('Aarav', ['p1', 'p2', 'p3']), true);
});

test('generateCertificateId produces stable official credential serials', () => {
  const date = new Date('2026-12-07T12:00:00Z');
  const id1 = generateCertificateId('  Aarav Patel ', date);
  const id2 = generateCertificateId('aarav   patel', date);
  const id3 = generateCertificateId('Jordan Lee', date);

  assert.match(id1, /^CC-2026-[0-9A-F]{6}$/);
  assert.equal(id1, id2);
  assert.notEqual(id1, id3);
});
