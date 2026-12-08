import React, { useEffect, useRef } from 'react';
import { clampFrameDelta, dampNumber } from '../utils/motion';
import { computeParallaxOffset } from '../utils/interactiveFx';
import { usePerformanceMode } from '../utils/PerformanceContext';

/**
 * Subtle ambient background atmosphere & damped cursor-reactive light layer.
 * Uses pre-feathered radial gradients instead of expensive 140px CSS blurs,
 * and scales/pauses automatically based on adaptive performance mode.
 */
export const AmbientBackdrop: React.FC = () => {
  const { mode, budgets } = usePerformanceMode();
  const glowRef = useRef<HTMLDivElement | null>(null);
  const orbTopRef = useRef<HTMLDivElement | null>(null);
  const orbMidRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || (!budgets.enableCursorGlow && !budgets.enableParallax)) return;

    let rafId = 0;
    let pointerLoopActive = false;
    let lastTime = performance.now();

    const state = {
      targetX: window.innerWidth * 0.5,
      targetY: window.innerHeight * 0.35,
      currentX: window.innerWidth * 0.5,
      currentY: window.innerHeight * 0.35,
      visible: false
    };

    const updateGlow = (now: number) => {
      const dt = clampFrameDelta((now - lastTime) / 1000, 0.05);
      lastTime = now;

      state.currentX = dampNumber(state.currentX, state.targetX, 9, dt);
      state.currentY = dampNumber(state.currentY, state.targetY, 9, dt);

      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(620px circle at ${state.currentX.toFixed(1)}px ${state.currentY.toFixed(1)}px, rgba(83, 216, 255, 0.064), rgba(56, 189, 248, 0.022) 40%, transparent 72%)`;
        glowRef.current.style.opacity = state.visible ? '1' : '0';
      }

      const settled =
        Math.abs(state.targetX - state.currentX) < 0.8 &&
        Math.abs(state.targetY - state.currentY) < 0.8;

      if (!settled && state.visible) {
        rafId = window.requestAnimationFrame(updateGlow);
      } else {
        pointerLoopActive = false;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer || !budgets.enableCursorGlow) return;
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      if (!state.visible) {
        state.currentX = e.clientX;
        state.currentY = e.clientY;
        state.visible = true;
      }
      state.targetX = e.clientX;
      state.targetY = e.clientY;

      if (!pointerLoopActive) {
        pointerLoopActive = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(updateGlow);
      }
    };

    const onMouseLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        state.visible = false;
        if (glowRef.current) {
          glowRef.current.style.opacity = '0';
        }
      }
    };

    let scrollRaf = 0;
    const syncParallax = () => {
      scrollRaf = 0;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      if (orbTopRef.current) {
        const shiftTop = computeParallaxOffset(y, -0.025, 44);
        orbTopRef.current.style.transform = `translate3d(0, ${shiftTop}px, 0)`;
      }
      if (orbMidRef.current) {
        const shiftMid = computeParallaxOffset(y, 0.018, 36);
        orbMidRef.current.style.transform = `translate3d(0, ${shiftMid}px, 0)`;
      }
    };

    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(syncParallax);
    };

    if (finePointer && budgets.enableCursorGlow) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('mouseout', onMouseLeave);
    }
    if (budgets.enableParallax) {
      syncParallax();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseout', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [budgets.enableCursorGlow, budgets.enableParallax]);

  return (
    <>
      {/* Fixed ultra-deep midnight navy gradient atmosphere behind sections (zero CSS blur filters) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden no-print bg-[#060A15]"
      >
        <div
          ref={orbTopRef}
          className="absolute -top-44 -left-32 w-[620px] h-[620px]"
        >
          <div
            className={`w-full h-full rounded-full ${mode === 'high' ? 'cc-aurora-a' : ''}`}
            style={{
              background:
                'radial-gradient(closest-side, rgba(83, 216, 255, 0.058), rgba(83, 216, 255, 0.018) 52%, transparent 100%)',
            }}
          />
        </div>

        {mode !== 'low' && (
          <>
            <div
              ref={orbMidRef}
              className="absolute top-[38%] -right-40 w-[640px] h-[640px]"
            >
              <div
                className={`w-full h-full rounded-full ${mode === 'high' ? 'cc-aurora-b' : ''}`}
                style={{
                  background:
                    'radial-gradient(closest-side, rgba(139, 124, 255, 0.052), rgba(139, 124, 255, 0.016) 52%, transparent 100%)',
                }}
              />
            </div>

            <div
              className={`absolute -bottom-44 left-1/3 w-[560px] h-[560px] rounded-full ${mode === 'high' ? 'cc-aurora-a' : ''}`}
              style={{
                background:
                  'radial-gradient(closest-side, rgba(56, 189, 248, 0.044), rgba(56, 189, 248, 0.012) 52%, transparent 100%)',
              }}
            />
          </>
        )}
      </div>

      {/* Subtle cyan cursor-following ambient illumination overlay */}
      {budgets.enableCursorGlow && (
        <div
          ref={glowRef}
          aria-hidden="true"
          data-testid="ambient-cursor-glow"
          className="fixed inset-0 pointer-events-none z-[25] opacity-0 transition-opacity duration-500 no-print"
        />
      )}
    </>
  );
};
