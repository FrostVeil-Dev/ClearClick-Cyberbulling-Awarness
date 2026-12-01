export type SkeletonVariant = 'simulator' | 'quiz' | 'cards';

export interface SkeletonPreset {
  variant: SkeletonVariant;
  ariaLabel: string;
  bgClass: string;
  maxWidthClass: string;
  optionRows: number;
  cardCount: number;
}

const SKELETON_PRESETS: Record<SkeletonVariant, SkeletonPreset> = {
  simulator: {
    variant: 'simulator',
    ariaLabel: 'Loading Scenario Simulator',
    bgClass: 'bg-[#080D1B]',
    maxWidthClass: 'max-w-5xl',
    optionRows: 4,
    cardCount: 1
  },
  quiz: {
    variant: 'quiz',
    ariaLabel: 'Loading Awareness Quiz',
    bgClass: 'bg-[#0A1021]',
    maxWidthClass: 'max-w-4xl',
    optionRows: 4,
    cardCount: 1
  },
  cards: {
    variant: 'cards',
    ariaLabel: 'Loading interactive section',
    bgClass: 'bg-[#080D1B]',
    maxWidthClass: 'max-w-7xl',
    optionRows: 0,
    cardCount: 3
  }
};

export function getSkeletonPreset(variant: SkeletonVariant): SkeletonPreset {
  return SKELETON_PRESETS[variant] ?? SKELETON_PRESETS.cards;
}

export function shouldShowSkeleton(state: {
  isInitialized: boolean;
  forceLoading?: boolean;
}): boolean {
  if (state.forceLoading) {
    return true;
  }
  return !state.isInitialized;
}
