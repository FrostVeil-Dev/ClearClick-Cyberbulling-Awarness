import React, { useRef } from 'react';
import {
  computeCardTiltAndGlow,
  computeMagneticOffset
} from '../utils/interactiveFx';
import { usePerformanceMode } from '../utils/PerformanceContext';

function canUseFinePointerEffects(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return finePointer && !reducedMotion;
}

/**
 * Attaches smooth GPU-driven spotlight coordinates (--mx, --my, --spot-alpha)
 * and subtle 3D perspective tilt (--rx, --ry, data-tilted) on pointer hover.
 * Automatically disables heavy pointermove RAF handlers in Balanced/Low modes.
 */
export function useSpotlightTilt<T extends HTMLElement>(options?: {
  maxTiltDeg?: number;
  tilt?: boolean;
}) {
  const { budgets } = usePerformanceMode();
  const ref = useRef<T | null>(null);
  const rafRef = useRef<number>(0);
  const maxTiltDeg = options?.maxTiltDeg ?? 2.4;
  const enableTilt = (options?.tilt ?? true) && budgets.enableCardTilt;
  const allowPointerTracking = budgets.enableCursorGlow && budgets.mode !== 'low';

  const onPointerMove = (e: React.PointerEvent<T>) => {
    if (!allowPointerTracking || !canUseFinePointerEffects()) return;
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = el.getBoundingClientRect();
      const { rotateX, rotateY, glowX, glowY } = computeCardTiltAndGlow(
        clientX,
        clientY,
        rect,
        { maxTiltDeg, disabled: !enableTilt }
      );
      el.style.setProperty('--mx', `${glowX}%`);
      el.style.setProperty('--my', `${glowY}%`);
      el.style.setProperty('--spot-alpha', '1');
      if (enableTilt) {
        el.style.setProperty('--rx', `${rotateX}deg`);
        el.style.setProperty('--ry', `${rotateY}deg`);
        el.setAttribute('data-tilted', 'true');
      }
    });
  };

  const onPointerLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spot-alpha', '0');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.removeAttribute('data-tilted');
  };

  return {
    ref,
    spotlightProps: allowPointerTracking
      ? { onPointerMove, onPointerLeave }
      : { onPointerMove: undefined, onPointerLeave: undefined }
  };
}

/**
 * Attaches gentle, clamped magnetic hover pull (--mag-x, --mag-y) to CTA buttons.
 */
export function useMagneticHover<T extends HTMLElement>(maxOffsetPx: number = 4.5) {
  const { budgets } = usePerformanceMode();
  const ref = useRef<T | null>(null);
  const rafRef = useRef<number>(0);
  const allowMagnetic = budgets.enableCardTilt;

  const onPointerMove = (e: React.PointerEvent<T>) => {
    if (!allowMagnetic || !canUseFinePointerEffects()) return;
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = el.getBoundingClientRect();
      const { x, y } = computeMagneticOffset(clientX, clientY, rect, { maxOffsetPx });
      el.style.setProperty('--mag-x', `${x}px`);
      el.style.setProperty('--mag-y', `${y}px`);
    });
  };

  const onPointerLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--mag-x', '0px');
    el.style.setProperty('--mag-y', '0px');
  };

  return {
    ref,
    magneticProps: allowMagnetic
      ? { onPointerMove, onPointerLeave }
      : { onPointerMove: undefined, onPointerLeave: undefined }
  };
}

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  maxTiltDeg?: number;
  tilt?: boolean;
  children: React.ReactNode;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  maxTiltDeg = 2.4,
  tilt = true,
  className = '',
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}) => {
  const { ref, spotlightProps } = useSpotlightTilt<HTMLDivElement>({
    maxTiltDeg,
    tilt
  });

  return (
    <div
      ref={ref}
      {...rest}
      onPointerMove={(e) => {
        spotlightProps.onPointerMove?.(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        spotlightProps.onPointerLeave?.();
        onPointerLeave?.(e);
      }}
      className={`cc-spotlight ${className}`}
    >
      {children}
    </div>
  );
};

interface SpotlightButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  maxTiltDeg?: number;
  tilt?: boolean;
  children: React.ReactNode;
}

export const SpotlightButton: React.FC<SpotlightButtonProps> = ({
  maxTiltDeg = 2.1,
  tilt = true,
  className = '',
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}) => {
  const { ref, spotlightProps } = useSpotlightTilt<HTMLButtonElement>({
    maxTiltDeg,
    tilt
  });

  return (
    <button
      ref={ref}
      {...rest}
      onPointerMove={(e) => {
        spotlightProps.onPointerMove?.(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        spotlightProps.onPointerLeave?.();
        onPointerLeave?.(e);
      }}
      className={`cc-spotlight ${className}`}
    >
      {children}
    </button>
  );
};

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  maxOffsetPx?: number;
  sheen?: boolean;
  children: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  maxOffsetPx = 4.5,
  sheen = true,
  className = '',
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}) => {
  const { ref, magneticProps } = useMagneticHover<HTMLButtonElement>(maxOffsetPx);

  return (
    <button
      ref={ref}
      {...rest}
      onPointerMove={(e) => {
        magneticProps.onPointerMove?.(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        magneticProps.onPointerLeave?.();
        onPointerLeave?.(e);
      }}
      className={`cc-magnetic ${sheen ? 'cc-btn-sheen' : ''} ${className}`}
    >
      {children}
    </button>
  );
};
