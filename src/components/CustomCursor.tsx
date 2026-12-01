import React, { useEffect, useRef, useState } from 'react';
import { CursorMode, resolveCursorModeFromElement } from '../utils/cursor';
import { clampFrameDelta, dampNumber } from '../utils/motion';

interface Ripple {
  id: number;
  x: number;
  y: number;
  color: string;
}

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const pointerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const posRef = useRef({
    targetX: -100,
    targetY: -100,
    ringX: -100,
    ringY: -100,
    visible: false,
  });

  const modeRef = useRef<CursorMode>('default');
  const rippleIdRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointerMq.matches) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let rafId = 0;
    let isRunning = false;
    let lastFrameTime = performance.now();

    const updateVisualTransforms = (now: number) => {
      const p = posRef.current;
      const dt = clampFrameDelta((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;

      if (reducedMotionMq.matches || dt === 0) {
        p.ringX = p.targetX;
        p.ringY = p.targetY;
      } else {
        p.ringX = dampNumber(p.ringX, p.targetX, 16, dt);
        p.ringY = dampNumber(p.ringY, p.targetY, 16, dt);
      }

      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${p.targetX}px, ${p.targetY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.ringX}px, ${p.ringY}px, 0)`;
      }

      const settled =
        Math.abs(p.targetX - p.ringX) < 0.15 && Math.abs(p.targetY - p.ringY) < 0.15;

      if (!settled && p.visible) {
        rafId = requestAnimationFrame(updateVisualTransforms);
      } else {
        isRunning = false;
      }
    };

    const ensureLoop = () => {
      if (!isRunning) {
        isRunning = true;
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(updateVisualTransforms);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }

      const firstAppear = !posRef.current.visible;
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;

      if (firstAppear) {
        posRef.current.ringX = e.clientX;
        posRef.current.ringY = e.clientY;
        posRef.current.visible = true;
        setVisible(true);
        document.documentElement.classList.add('has-custom-cursor');
      }

      const nextMode = resolveCursorModeFromElement(e.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }

      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      setPressed(true);

      if (!reducedMotionMq.matches) {
        const id = ++rippleIdRef.current;
        const rippleColor =
          modeRef.current === 'interactive'
            ? '#69E6B1'
            : modeRef.current === 'orbit'
            ? '#8B7CFF'
            : '#53D8FF';
        setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY, color: rippleColor }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 540);
      }
    };

    const onPointerUp = () => {
      setPressed(false);
    };

    const onPointerLeaveWindow = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        posRef.current.visible = false;
        setVisible(false);
        document.documentElement.classList.remove('has-custom-cursor');
      }
    };

    const onBlur = () => {
      setPressed(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseout', onPointerLeaveWindow);
    window.addEventListener('blur', onBlur);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseout', onPointerLeaveWindow);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  if (!enabled) return null;

  const ringColor =
    mode === 'interactive'
      ? '#69E6B1'
      : mode === 'orbit'
      ? '#8B7CFF'
      : '#53D8FF';

  const baseRingScale =
    mode === 'interactive'
      ? 0.92
      : mode === 'orbit'
      ? 1.05
      : mode === 'text'
      ? 0.62
      : 0.74;

  const ringScale = pressed ? baseRingScale * 0.84 : baseRingScale;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden no-print"
      aria-hidden="true"
      data-testid="clearclick-custom-cursor"
      data-cursor-mode={mode}
      data-cursor-visible={visible ? 'true' : 'false'}
    >
      {/* Expanding Click Ripples ("Every Click Sends a Ripple") */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="clearclick-ripple fixed top-0 left-0 rounded-full pointer-events-none"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            borderColor: r.color,
          }}
        />
      ))}

      {/* Smooth Trailing SafeNet Shield Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none transition-opacity duration-150"
        style={{
          opacity: visible ? 1 : 0,
          marginLeft: '-22px',
          marginTop: '-22px',
          width: '44px',
          height: '44px',
          willChange: 'transform',
        }}
      >
        <div
          className="w-full h-full rounded-full flex items-center justify-center transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            border: `1.5px solid ${ringColor}`,
            backgroundColor:
              mode === 'interactive'
                ? 'rgba(105, 230, 177, 0.12)'
                : mode === 'orbit'
                ? 'rgba(139, 124, 255, 0.12)'
                : 'rgba(83, 216, 255, 0.06)',
            transform: `scale(${ringScale})`,
          }}
        >
          {/* Context Badge Micro-Label on Interactive or 3D Orbit Hover */}
          {mode === 'interactive' && (
            <span
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-[#080D1B] border border-[#69E6B1]/60 text-[9px] font-bold tracking-wider uppercase text-[#69E6B1] whitespace-nowrap"
            >
              Safe Click
            </span>
          )}
          {mode === 'orbit' && (
            <span
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-[#080D1B] border border-[#8B7CFF]/60 text-[9px] font-bold tracking-wider uppercase text-[#C4B5FD] whitespace-nowrap"
            >
              360° Orbit
            </span>
          )}
        </div>
      </div>

      {/* Precision Shield-Tip Pointer */}
      <div
        ref={pointerRef}
        className="fixed top-0 left-0 pointer-events-none transition-opacity duration-100"
        style={{ opacity: visible ? 1 : 0, willChange: 'transform' }}
      >
        {mode === 'text' ? (
          <div className="relative -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-[2px] h-5 bg-[#53D8FF] rounded-full shadow-[0_0_8px_rgba(83,216,255,0.8)]" />
            <span className="mt-1 px-1.5 py-0.5 rounded bg-[#080D1B] border border-[#53D8FF]/50 text-[8px] font-bold uppercase tracking-wider text-[#53D8FF] whitespace-nowrap">
              Think First
            </span>
          </div>
        ) : (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="transition-transform duration-100"
            style={{
              transform: `translate(-3px, -2px) scale(${pressed ? 0.88 : 1})`,
              filter: 'drop-shadow(0 2px 6px rgba(8, 13, 27, 0.85))',
            }}
          >
            {/* Geometric ClearClick Shield Arrow */}
            <path
              d="M4 2.5L19.5 11.2L12.2 13.4L9.5 20.5L4 2.5Z"
              fill={mode === 'interactive' ? '#69E6B1' : mode === 'orbit' ? '#8B7CFF' : '#53D8FF'}
              stroke="#080D1B"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Tiny inner shield accent dot */}
            <circle cx="8.6" cy="9.2" r="1.4" fill="#080D1B" />
          </svg>
        )}
      </div>
    </div>
  );
};
