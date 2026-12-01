export interface JourneySection {
  id: string;
  label: string;
}

export const JOURNEY_SECTIONS: readonly JourneySection[] = [
  { id: 'hero', label: 'Start' },
  { id: 'understand', label: 'Understand' },
  { id: 'impact', label: 'Impact' },
  { id: 'warning-signs', label: 'Warning Signs' },
  { id: 'action-guide', label: 'Action Guide' },
  { id: 'simulator', label: 'Simulator' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'citizenship', label: 'Citizenship' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'pledge', label: 'Pledge' },
  { id: 'myths', label: 'Myths & Facts' },
  { id: 'statistics', label: 'Statistics' },
  { id: 'resources', label: 'Resources' }
] as const;

export interface SectionOffset {
  id: string;
  top: number;
}

export interface JourneyStatus {
  ratio: number;
  percentage: number;
  currentStep: number;
  totalSteps: number;
  currentLabel: string;
  isComplete: boolean;
}

export function computeScrollRatio(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const scrollableDistance = scrollHeight - clientHeight;
  if (scrollableDistance <= 0) {
    return 0;
  }
  const raw = scrollTop / scrollableDistance;
  return Math.min(1, Math.max(0, raw));
}

export function resolveActiveSectionId(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
  sectionOffsets: readonly SectionOffset[],
  fallbackId: string = 'hero'
): string {
  if (sectionOffsets.length === 0) {
    return fallbackId;
  }

  const scrollableDistance = scrollHeight - clientHeight;
  if (scrollableDistance > 0 && scrollTop >= scrollableDistance - 64) {
    return sectionOffsets[sectionOffsets.length - 1].id;
  }

  const anchorY = scrollTop + Math.max(110, clientHeight * 0.28);
  let activeId = sectionOffsets[0].id;

  for (const section of sectionOffsets) {
    if (section.top <= anchorY) {
      activeId = section.id;
    } else {
      break;
    }
  }

  return activeId;
}

export function resolveJourneyStatus(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
  activeSectionId: string,
  sections: readonly JourneySection[] = JOURNEY_SECTIONS
): JourneyStatus {
  const ratio = computeScrollRatio(scrollTop, scrollHeight, clientHeight);
  const percentage = Math.round(ratio * 100);
  const totalSteps = sections.length;

  const matchedIndex = sections.findIndex((s) => s.id === activeSectionId);
  const resolvedIndex = matchedIndex >= 0 ? matchedIndex : 0;
  const currentStep = totalSteps > 0 ? resolvedIndex + 1 : 0;
  const isComplete = percentage >= 99;
  const currentLabel = isComplete
    ? 'Complete'
    : (sections[resolvedIndex]?.label ?? 'Start');

  return {
    ratio,
    percentage,
    currentStep,
    totalSteps,
    currentLabel,
    isComplete
  };
}
