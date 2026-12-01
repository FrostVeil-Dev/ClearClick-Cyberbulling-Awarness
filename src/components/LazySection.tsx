import React, { Suspense, useEffect, useState } from 'react';
import { SectionSkeleton } from './Skeleton';
import { SkeletonVariant, shouldShowSkeleton } from '../utils/skeleton';

interface LazySectionProps {
  id: string;
  variant: SkeletonVariant;
  bgOverride?: string;
  children: React.ReactNode;
}

function hasForceSkeletonParam(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return new URLSearchParams(window.location.search).get('skeleton') === '1';
  } catch {
    return false;
  }
}

export const LazySection: React.FC<LazySectionProps> = ({
  id,
  variant,
  bgOverride,
  children
}) => {
  const forceLoading = hasForceSkeletonParam();
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [isInitialized, setIsInitialized] = useState<boolean>(
    () => !forceLoading && prefersReducedMotion
  );

  useEffect(() => {
    if (forceLoading) {
      setIsInitialized(false);
      return;
    }

    if (prefersReducedMotion) {
      setIsInitialized(true);
      return;
    }

    const timerId = window.setTimeout(() => {
      setIsInitialized(true);
    }, 260);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [forceLoading, prefersReducedMotion]);

  const showSkeleton = shouldShowSkeleton({ isInitialized, forceLoading });
  const fallback = (
    <SectionSkeleton id={id} variant={variant} bgOverride={bgOverride} />
  );

  if (showSkeleton) {
    return fallback;
  }

  return <Suspense fallback={fallback}>{children}</Suspense>;
};
