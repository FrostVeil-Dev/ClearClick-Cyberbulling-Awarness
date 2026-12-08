import React, { Suspense, useEffect, useRef, useState } from 'react';
import { SectionSkeleton } from './Skeleton';
import { SkeletonVariant, shouldShowSkeleton } from '../utils/skeleton';
import { usePerformanceMode } from '../utils/PerformanceContext';

interface LazySectionProps {
  id: string;
  variant: SkeletonVariant;
  bgOverride?: string;
  rootMargin?: string;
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

function matchesInitialHash(id: string): boolean {
  if (typeof window === 'undefined') return false;
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) return false;
  if (hash === id) return true;
  if (id === 'resources' && hash === 'cyber-helplines') return true;
  return false;
}

export const LazySection: React.FC<LazySectionProps> = ({
  id,
  variant,
  bgOverride,
  rootMargin = '700px 0px',
  children
}) => {
  const { budgets } = usePerformanceMode();
  const forceLoading = hasForceSkeletonParam();
  const sectionRef = useRef<HTMLElement | null>(null);

  const [isInitialized, setIsInitialized] = useState<boolean>(
    () => !forceLoading && matchesInitialHash(id)
  );

  useEffect(() => {
    if (forceLoading) {
      setIsInitialized(false);
      return;
    }

    if (isInitialized) return;

    const triggerLoad = () => {
      setIsInitialized(true);
    };

    const handleLoadEvent = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail === id || detail === 'all' || (id === 'resources' && detail === 'cyber-helplines')) {
        triggerLoad();
      }
    };

    window.addEventListener('cc:load-section', handleLoadEvent);

    let observer: IntersectionObserver | null = null;
    const targetEl = sectionRef.current || document.getElementById(id);

    if (typeof IntersectionObserver !== 'undefined' && targetEl) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            triggerLoad();
            observer?.disconnect();
          }
        },
        { rootMargin, threshold: 0 }
      );
      observer.observe(targetEl);
    } else {
      triggerLoad();
    }

    let idleId: number | null = null;
    let idleTimeoutId: number | null = null;

    if (budgets.prefetchSectionsOnIdle) {
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(triggerLoad, { timeout: 2200 });
      } else {
        idleTimeoutId = window.setTimeout(triggerLoad, 1400);
      }
    }

    return () => {
      window.removeEventListener('cc:load-section', handleLoadEvent);
      observer?.disconnect();
      if (idleId !== null) {
        const win = window as Window & { cancelIdleCallback?: (id: number) => void };
        win.cancelIdleCallback?.(idleId);
      }
      if (idleTimeoutId !== null) {
        window.clearTimeout(idleTimeoutId);
      }
    };
  }, [id, rootMargin, forceLoading, isInitialized, budgets.prefetchSectionsOnIdle]);

  const showSkeleton = shouldShowSkeleton({ isInitialized, forceLoading });
  const fallback = (
    <SectionSkeleton
      containerRef={sectionRef}
      id={id}
      variant={variant}
      bgOverride={bgOverride}
    />
  );

  if (showSkeleton) {
    return fallback;
  }

  return <Suspense fallback={fallback}>{children}</Suspense>;
};
