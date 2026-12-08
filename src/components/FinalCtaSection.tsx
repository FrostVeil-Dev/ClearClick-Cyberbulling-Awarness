import React, { useEffect, useRef, useState } from 'react';
import {
  Heart,
  ShieldCheck,
  CheckSquare,
  ArrowUp
} from 'lucide-react';
import { playSound } from '../utils/audio';
import { computeParallaxOffset } from '../utils/interactiveFx';
import { usePerformanceMode } from '../utils/PerformanceContext';
import { MagneticButton } from './InteractiveSurface';

interface FinalCtaSectionProps {
  onTakePledge: () => void;
  onRetestQuiz: () => void;
  onBackToTop: () => void;
}

const CTA_PARTICLES = [
  { top: '20%', left: '14%', delay: '0.4s', duration: '8s', color: 'bg-[#53D8FF]/40' },
  { top: '74%', left: '19%', delay: '1.8s', duration: '7.5s', color: 'bg-[#8B7CFF]/38' },
  { top: '24%', left: '83%', delay: '1.1s', duration: '8.6s', color: 'bg-[#53D8FF]/42' },
  { top: '72%', left: '80%', delay: '2.5s', duration: '7.2s', color: 'bg-[#8B7CFF]/38' }
];

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({
  onTakePledge,
  onRetestQuiz,
  onBackToTop
}) => {
  const { mode, budgets } = usePerformanceMode();
  const sectionRef = useRef<HTMLElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting || entry.intersectionRatio > 0);
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    if (!budgets.enableParallax || !inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const syncParallax = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
      const y = window.scrollY || doc.scrollTop || 0;
      const distFromBottom = maxScroll - y;
      if (auraRef.current) {
        const shift = computeParallaxOffset(distFromBottom, 0.045, 36);
        auraRef.current.style.transform = `translate3d(-50%, calc(-50% + ${shift}px), 0)`;
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncParallax);
    };

    syncParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [budgets.enableParallax, inView]);

  const activeParticles = !budgets.enableParticles
    ? []
    : mode === 'balanced'
    ? CTA_PARTICLES.slice(0, 2)
    : CTA_PARTICLES;

  return (
    <section
      ref={sectionRef}
      data-in-view={inView ? 'true' : 'false'}
      className="relative py-28 bg-gradient-to-b from-[#080D1B]/95 via-[#0A1021]/96 to-[#060A15]/98 border-t border-[#1E2C4A]/60 cc-section-edge overflow-hidden text-center"
    >

      {/* Parallax Decorative Dark Radial Gradient (zero CSS blur filter) */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] pointer-events-none"
      >
        <div
          className={`w-full h-full rounded-full ${mode === 'high' ? 'cc-aurora-b' : ''}`}
          style={{
            background:
              'radial-gradient(closest-side, rgba(83, 216, 255, 0.08), rgba(139, 124, 255, 0.048) 52%, transparent 100%)'
          }}
        />
      </div>

      {/* Subtle Floating Light Particles */}
      {activeParticles.length > 0 && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {activeParticles.map((p, idx) => (
            <span
              key={idx}
              className={`absolute w-1.5 h-1.5 rounded-full ${p.color} cc-particle`}
              style={{ top: p.top, left: p.left, animationDelay: p.delay, animationDuration: p.duration }}
            />
          ))}
        </div>
      )}

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">

        {/* Emblem */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#53D8FF]/15 to-[#8B7CFF]/15 border border-[#53D8FF]/35 mx-auto flex items-center justify-center text-[#53D8FF] mb-6 shadow-xl shadow-black/40">
          <Heart className="w-8 h-8 fill-[#53D8FF]/15" />
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
          THE INTERNET IS{' '}
          <span className="bg-gradient-to-r from-[#8B7CFF] via-[#74A9FF] to-[#53D8FF] bg-clip-text text-transparent cc-gradient-text">
            WHAT WE MAKE IT.
          </span>
        </h2>

        {/* Supporting text */}
        <p className="text-lg sm:text-xl text-[#A7B3C9] leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
          Every comment, every message, and every share is a choice. Make yours a positive one.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <MagneticButton
            type="button"
            onMouseEnter={() => playSound('uiHover')}
            onClick={() => {
              playSound('uiPrimary');
              onTakePledge();
            }}
            className="flex items-center gap-2.5 px-8 py-4 rounded-xl bg-[#53D8FF] hover:bg-[#6be0ff] text-[#080D1B] font-bold text-sm sm:text-base shadow-xl shadow-[#53D8FF]/20 hover:shadow-[#53D8FF]/35 cursor-pointer whitespace-nowrap"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>TAKE THE PLEDGE</span>
          </MagneticButton>

          <MagneticButton
            type="button"
            maxOffsetPx={3.5}
            onClick={() => {
              playSound('uiSecondary');
              onRetestQuiz();
            }}
            className="flex items-center gap-2.5 px-8 py-4 rounded-xl bg-[#0D1528]/95 hover:bg-[#131F3A] text-[#F4F7FF] border border-[#1E2C4A] hover:border-[#53D8FF]/45 font-semibold text-sm sm:text-base shadow-lg shadow-black/40 cursor-pointer whitespace-nowrap"
          >
            <CheckSquare className="w-5 h-5 text-[#53D8FF]" />
            <span>RETEST YOUR KNOWLEDGE</span>
          </MagneticButton>
        </div>

        {/* Final Brand Anchor */}
        <div className="pt-8 border-t border-[#1E2C4A]/80 max-w-xl mx-auto">
          <p className="text-xs uppercase font-mono font-bold tracking-widest text-[#53D8FF] mb-1">
            CLEARCLICK DIGITAL RESPECT MOTTO
          </p>
          <p className="text-xl sm:text-2xl font-extrabold text-white font-display">
            THINK BEFORE YOU TYPE. MAKE EVERY CLICK COUNT.
          </p>
        </div>

        {/* Back to Top */}
        <div className="mt-12">
          <button
            type="button"
            onClick={() => {
              playSound('navTransition');
              onBackToTop();
            }}
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#A7B3C9] hover:text-[#53D8FF] cc-interactive py-2 px-4 rounded-lg bg-[#10182A] border border-[#1E2C4A] hover:border-[#53D8FF]/45 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span>Back to Top</span>
          </button>
        </div>

      </div>
    </section>
  );
};
