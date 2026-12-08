import React from 'react';
import { SkeletonVariant, getSkeletonPreset } from '../utils/skeleton';

interface SkeletonProps {
  className?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

const ROUNDED_MAP: Record<NonNullable<SkeletonProps['rounded']>, string> = {
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  full: 'rounded-full'
};

export const Skeleton: React.FC<SkeletonProps> = ({
  className = 'h-4 w-full',
  rounded = 'lg'
}) => {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-[#10192F]/90 border border-[#1E2C4A]/55 ${ROUNDED_MAP[rounded]} ${className}`}
    >
      <div className="clearclick-skeleton-shimmer absolute inset-0 pointer-events-none" />
    </div>
  );
};

interface SectionSkeletonProps {
  id: string;
  variant: SkeletonVariant;
  bgOverride?: string;
  containerRef?: React.Ref<HTMLElement>;
}

export const SectionSkeleton: React.FC<SectionSkeletonProps> = ({
  id,
  variant,
  bgOverride,
  containerRef
}) => {
  const preset = getSkeletonPreset(variant);
  const sectionBg = bgOverride ?? preset.bgClass;

  return (
    <section
      ref={containerRef}
      id={id}
      data-skeleton="true"
      data-testid={`section-skeleton-${variant}`}
      role="status"
      aria-busy="true"
      aria-label={preset.ariaLabel}
      className={`py-24 ${sectionBg} border-t border-[#1E2C4A]/60 relative overflow-hidden`}
    >
      <span className="sr-only">{preset.ariaLabel}</span>

      <div className={`${preset.maxWidthClass} mx-auto px-4 sm:px-6 lg:px-8`}>
        {/* Section Header Skeleton */}
        <div className="text-center max-w-3xl mx-auto mb-14 flex flex-col items-center">
          <Skeleton className="h-3.5 w-48 mb-4" rounded="full" />
          <Skeleton className="h-10 sm:h-12 w-3/4 max-w-md mb-4" rounded="xl" />
          <Skeleton className="h-4 w-full max-w-xl mb-2" rounded="md" />
          <Skeleton className="h-4 w-2/3 max-w-md" rounded="md" />
        </div>

        {variant === 'cards' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: preset.cardCount }).map((_, idx) => (
              <div
                key={idx}
                className="bg-[#0D1528] border border-[#1E2C4A]/85 rounded-2xl p-6 space-y-4 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <Skeleton className="h-10 w-10" rounded="xl" />
                  <Skeleton className="h-3.5 w-20" rounded="md" />
                </div>
                <Skeleton className="h-6 w-3/4" rounded="lg" />
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-full" rounded="md" />
                  <Skeleton className="h-3.5 w-5/6" rounded="md" />
                  <Skeleton className="h-3.5 w-4/6" rounded="md" />
                </div>
                <div className="pt-2">
                  <Skeleton className="h-9 w-full" rounded="xl" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#0D1528] border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-10 shadow-2xl">
            {/* Top Bar / Counter */}
            <div className="flex items-center justify-between gap-4 mb-6 pb-6 border-b border-[#1E2C4A]">
              <div className="space-y-2 flex-1 min-w-0">
                <Skeleton className="h-3.5 w-40 max-w-full" rounded="md" />
                <Skeleton className="h-7 w-64 max-w-full" rounded="lg" />
              </div>
              <Skeleton className="h-10 w-24 shrink-0" rounded="lg" />
            </div>

            {/* Stepper / Progress Rail Skeleton */}
            <Skeleton className="h-1.5 w-full mb-8" rounded="full" />

            {/* Prompt / Mockup Window */}
            {variant === 'simulator' ? (
              <div className="bg-[#090F1E] border border-[#1E2C4A] rounded-xl p-5 sm:p-6 mb-8 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-2.5 w-2.5" rounded="full" />
                    <Skeleton className="h-2.5 w-2.5" rounded="full" />
                    <Skeleton className="h-2.5 w-2.5" rounded="full" />
                    <Skeleton className="h-3.5 w-36 ml-2" rounded="md" />
                  </div>
                  <Skeleton className="h-3.5 w-24" rounded="md" />
                </div>
                <div className="flex items-start gap-3">
                  <Skeleton className="h-9 w-9 shrink-0" rounded="full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-3 w-28" rounded="md" />
                    <Skeleton className="h-4 w-full" rounded="md" />
                    <Skeleton className="h-4 w-5/6" rounded="md" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3 mb-8">
                <Skeleton className="h-7 w-11/12" rounded="lg" />
                <Skeleton className="h-7 w-3/5" rounded="lg" />
              </div>
            )}

            {/* Interactive Choice Rows */}
            <div className="space-y-3.5">
              {Array.from({ length: preset.optionRows }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#10192F]/65 border border-[#1E2C4A]"
                >
                  <Skeleton className="h-7 w-7 shrink-0" rounded="lg" />
                  <Skeleton
                    className={`h-4 ${idx % 2 === 0 ? 'w-4/5' : 'w-2/3'}`}
                    rounded="md"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
