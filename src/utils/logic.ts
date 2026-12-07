import { SimulatorScenario, QuizQuestion } from '../data/types';

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  tier: 'champion' | 'ally' | 'surfer' | 'learner';
  title: string;
  feedback: string;
}

export interface SimulatorResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  optimalCount: number;
  totalScenarios: number;
  grade: 'exemplary' | 'proficient' | 'developing';
  summary: string;
}

export function calculateSimulatorScore(
  answers: Record<number, string>,
  scenarios: SimulatorScenario[]
): SimulatorResult {
  let totalScore = 0;
  const maxScore = scenarios.length * 25;
  let optimalCount = 0;

  scenarios.forEach((scenario) => {
    const chosenOptionId = answers[scenario.id];
    if (chosenOptionId) {
      const option = scenario.options.find((opt) => opt.id === chosenOptionId);
      if (option) {
        totalScore += option.score;
        if (option.isOptimal) {
          optimalCount += 1;
        }
      }
    }
  });

  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  let grade: 'exemplary' | 'proficient' | 'developing' = 'developing';
  let summary = '';

  if (percentage >= 80) {
    grade = 'exemplary';
    summary = 'Outstanding empathy and digital courage. You consistently choose responsible upstander actions that protect peers and de-escalate toxicity.';
  } else if (percentage >= 50) {
    grade = 'proficient';
    summary = 'Solid foundation of digital awareness. You understand the importance of avoiding retaliation, though you can practice more active allyship.';
  } else {
    grade = 'developing';
    summary = 'Every scenario is an opportunity to learn. Revisit the 5-step action guide and explore how quiet reporting and private support empower targeted peers.';
  }

  return {
    totalScore,
    maxScore,
    percentage,
    optimalCount,
    totalScenarios: scenarios.length,
    grade,
    summary
  };
}

export function calculateQuizScore(
  selectedOptions: Record<number, string>,
  questions: QuizQuestion[]
): QuizResult {
  let score = 0;
  const total = questions.length;

  questions.forEach((q) => {
    if (selectedOptions[q.id] === q.correctOptionId) {
      score += 1;
    }
  });

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  if (score >= 9) {
    return {
      score,
      total,
      percentage,
      tier: 'champion',
      title: 'Digital Respect Champion!',
      feedback: 'You demonstrate an exceptional grasp of digital ethics, upstander responsibilities, and online privacy safeguards. You are building habits for safer digital communities.'
    };
  } else if (score >= 7) {
    return {
      score,
      total,
      percentage,
      tier: 'ally',
      title: 'Active Digital Ally',
      feedback: 'Great job! You recognize harmful behaviors and understand the vital steps to take. Keep championing kindness and reporting safety breaches.'
    };
  } else if (score >= 5) {
    return {
      score,
      total,
      percentage,
      tier: 'surfer',
      title: 'Mindful Digital Explorer',
      feedback: 'You have good instincts about online interactions. Exploring the Myths vs Facts and Social Media Toolkit will help sharpen your safety knowledge.'
    };
  } else {
    return {
      score,
      total,
      percentage,
      tier: 'learner',
      title: 'Every Click is a Chance to Learn',
      feedback: 'Digital citizenship is a skill built day by day. Review the 5-step action guide and retake the quiz to boost your confidence!'
    };
  }
}

export function calculateProgress(completed: number, total: number): number {
  if (total <= 0) return 0;
  const val = Math.round((completed / total) * 100);
  return Math.min(100, Math.max(0, val));
}

export function isPledgeValid(selectedIds: string[], minRequired: number = 3): boolean {
  return selectedIds.length >= minRequired;
}

export function normalizePledgerName(rawName: string): string {
  return rawName.trim().replace(/\s+/g, ' ');
}

export function isPledgeNameValid(rawName: string, minLength: number = 2): boolean {
  return normalizePledgerName(rawName).length >= minLength;
}

export function canGeneratePledge(
  rawName: string,
  selectedIds: string[],
  minRequired: number = 3
): boolean {
  return isPledgeNameValid(rawName) && isPledgeValid(selectedIds, minRequired);
}

export function generateCertificateId(recipientName: string, date: Date): string {
  const normalized = normalizePledgerName(recipientName).toUpperCase() || 'CITIZEN';
  const year = date.getUTCFullYear();
  let hash = 2166136261;
  const seed = `${normalized}|${year}|${date.getUTCMonth() + 1}|${date.getUTCDate()}`;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const suffix = (hash >>> 0).toString(16).toUpperCase().padStart(6, '0').slice(0, 6);
  return `CC-${year}-${suffix}`;
}

export function formatPledgeDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function toggleExpandedCardIds(expandedIds: string[], cardId: string): string[] {
  if (expandedIds.includes(cardId)) {
    return expandedIds.filter((id) => id !== cardId);
  }
  return [...expandedIds, cardId];
}
