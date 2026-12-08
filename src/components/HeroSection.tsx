import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, CheckSquare } from 'lucide-react';
import { playSound } from '../utils/audio';
import { computeParallaxOffset } from '../utils/interactiveFx';
import { usePerformanceMode } from '../utils/PerformanceContext';
import { MagneticButton, SpotlightCard } from './InteractiveSurface';
import { Phone2DFallback } from './Phone2DFallback';

const Hero3DPhone = lazy(() =>
  import('./Hero3DPhone').then((m) => ({ default: m.Hero3DPhone }))
);

interface HeroSectionProps {
  onExplore: () => void;
  onTakeQuiz: () => void;
}

const HERO_PARTICLES = [
  { top: '14%', left: '5%', size: 'w-1.5 h-1.5', color: 'bg-[#53D8FF]/45', delay: '0s', duration: '7.5s', desktopOnly: false },
  { top: '34%', left: '46%', size: 'w-1 h-1', color: 'bg-[#8B7CFF]/45', delay: '1.2s', duration: '6.8s', desktopOnly: true },
  { top: '86%', left: '8%', size: 'w-1.5 h-1.5', color: 'bg-[#53D8FF]/35', delay: '2.1s', duration: '8.4s', desktopOnly: false },
  { top: '20%', left: '88%', size: 'w-1.5 h-1.5', color: 'bg-[#53D8FF]/45', delay: '0.8s', duration: '9s', desktopOnly: false },
  { top: '68%', left: '93%', size: 'w-1 h-1', color: 'bg-[#8B7CFF]/40', delay: '2.7s', duration: '7.2s', desktopOnly: false },
  { top: '88%', left: '54%', size: 'w-1 h-1', color: 'bg-[#53D8FF]/40', delay: '1.6s', duration: '8.8s', desktopOnly: true }
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore, onTakeQuiz }) => {
  const { mode, budgets } = usePerformanceMode();
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxLeftRef = useRef<HTMLDivElement | null>(null);
  const parallaxRightRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);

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
      { threshold: 0.01 }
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
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      if (parallaxLeftRef.current) {
        parallaxLeftRef.current.style.transform = `translate3d(0, ${computeParallaxOffset(y, 0.08, 46)}px, 0)`;
      }
      if (parallaxRightRef.current) {
        parallaxRightRef.current.style.transform = `translate3d(0, ${computeParallaxOffset(y, -0.06, 40)}px, 0)`;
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
    ? HERO_PARTICLES.slice(0, 3)
    : HERO_PARTICLES;

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-in-view={inView ? 'true' : 'false'}
      className="relative min-h-[92vh] pt-24 pb-16 flex items-center overflow-hidden bg-gradient-to-b from-[#070B18]/92 via-[#080D1B]/90 to-[#080D1B]/95"
    >
      {/* Parallax Background Subtle Dark Radial Gradients (zero CSS blur filters) */}
      <div
        ref={parallaxLeftRef}
        aria-hidden="true"
        className="absolute top-1/4 left-1/10 w-[440px] h-[440px] pointer-events-none"
      >
        <div
          className={`w-full h-full rounded-full ${mode === 'high' ? 'cc-aurora-a' : ''}`}
          style={{
            background:
              'radial-gradient(closest-side, rgba(83, 216, 255, 0.085), rgba(83, 216, 255, 0.025) 55%, transparent 100%)'
          }}
        />
      </div>
      {mode !== 'low' && (
        <div
          ref={parallaxRightRef}
          aria-hidden="true"
          className="absolute bottom-1/4 right-1/10 w-[440px] h-[440px] pointer-events-none"
        >
          <div
            className={`w-full h-full rounded-full ${mode === 'high' ? 'cc-aurora-b' : ''}`}
            style={{
              background:
                'radial-gradient(closest-side, rgba(139, 124, 255, 0.085), rgba(139, 124, 255, 0.024) 55%, transparent 100%)'
            }}
          />
        </div>
      )}

      {/* Sparse Subtle Floating Light Particles (paused offscreen, omitted in Low mode) */}
      {activeParticles.length > 0 && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {activeParticles.map((p, i) => (
            <span
              key={i}
              className={`absolute rounded-full ${p.size} ${p.color} ${p.desktopOnly ? 'hidden md:block' : ''} cc-particle`}
              style={{
                top: p.top,
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.duration
              }}
            />
          ))}
        </div>
      )}

      {/* Background Subtle Grid Texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.024] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#53D8FF 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Headline, Narrative & Primary CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left z-10">

            {/* Editorial kicker */}
            <div
              className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#53D8FF] mb-4 cc-hero-stagger"
              style={{ animationDelay: '40ms' }}
            >
              <span>Global Digital Respect Initiative</span>
              <span aria-hidden="true" className="text-[#A7B3C9]">·</span>
              <span className="text-[#A7B3C9] font-normal normal-case">Evidence-Based Educational Awareness</span>
            </div>

            {/* Main Headline */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.06] mb-6 font-display cc-hero-stagger"
              style={{ textWrap: 'balance', animationDelay: '110ms' }}
            >
              YOUR WORDS HAVE POWER.{' '}
              <span className="bg-gradient-to-r from-[#8B7CFF] via-[#74A9FF] to-[#53D8FF] bg-clip-text text-transparent cc-gradient-text">
                MAKE THEM COUNT.
              </span>
            </h1>

            {/* Supporting Prose */}
            <p
              className="text-lg sm:text-xl text-[#A7B3C9] leading-relaxed mb-8 max-w-2xl font-normal cc-hero-stagger"
              style={{ animationDelay: '180ms' }}
            >
              The internet connects billions of people. But behind every screen is a real person.
              Discover how cyberbullying affects lives, how to recognise warning signs, and how{' '}
              <strong className="text-white font-semibold">YOU</strong> can help create a safer, more respectful digital community.
            </p>

            {/* Action Buttons */}
            <div
              className="flex flex-wrap items-center gap-4 mb-10 cc-hero-stagger"
              style={{ animationDelay: '250ms' }}
            >
              <MagneticButton
                type="button"
                onMouseEnter={() => playSound('uiHover')}
                onClick={() => {
                  playSound('uiPrimary');
                  onExplore();
                }}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#53D8FF] hover:bg-[#6be0ff] text-[#080D1B] font-bold text-sm shadow-lg shadow-[#53D8FF]/20 hover:shadow-[#53D8FF]/35 cursor-pointer whitespace-nowrap"
              >
                <span>Explore the Mission</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                type="button"
                maxOffsetPx={3.5}
                onMouseEnter={() => playSound('uiHover')}
                onClick={() => {
                  playSound('uiSecondary');
                  onTakeQuiz();
                }}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0D1528]/95 hover:bg-[#131F3A] text-[#F4F7FF] border border-[#1E2C4A] hover:border-[#53D8FF]/45 font-semibold text-sm shadow-md shadow-black/40 cursor-pointer whitespace-nowrap"
              >
                <CheckSquare className="w-4 h-4 text-[#53D8FF] transition-transform duration-300 group-hover:scale-110" />
                <span>Take the Awareness Quiz</span>
              </MagneticButton>
            </div>

            {/* Verified Trust Strip */}
            <div
              className="pt-6 border-t border-[#1E2C4A]/70 grid grid-cols-3 gap-3 sm:gap-4 max-w-xl text-left cc-hero-stagger"
              style={{ animationDelay: '320ms' }}
            >
              <SpotlightCard
                maxTiltDeg={1.8}
                className="rounded-xl p-3.5 bg-[#0C1426]/90 border border-[#1E2C4A]/75 hover:border-[#53D8FF]/35"
              >
                <p className="font-display font-bold text-xl sm:text-2xl text-white tabular-nums">1 in 3</p>
                <p className="text-xs text-[#A7B3C9] mt-0.5">Youths impacted globally (UNICEF)</p>
              </SpotlightCard>
              <SpotlightCard
                maxTiltDeg={1.8}
                className="rounded-xl p-3.5 bg-[#0C1426]/90 border border-[#1E2C4A]/75 hover:border-[#69E6B1]/35"
              >
                <p className="font-display font-bold text-xl sm:text-2xl text-[#69E6B1] tabular-nums">57%</p>
                <p className="text-xs text-[#A7B3C9] mt-0.5">Harm stops when upstanders act (UNESCO)</p>
              </SpotlightCard>
              <SpotlightCard
                maxTiltDeg={1.8}
                className="rounded-xl p-3.5 bg-[#0C1426]/90 border border-[#1E2C4A]/75 hover:border-[#53D8FF]/35"
              >
                <p className="font-display font-bold text-xl sm:text-2xl text-[#53D8FF] tabular-nums">100%</p>
                <p className="text-xs text-[#A7B3C9] mt-0.5">Anonymous, private & educational</p>
              </SpotlightCard>
            </div>

          </div>

          {/* Right Column: Dynamically Loaded 3D Smartphone Experience or Lightweight 2D Fallback */}
          <div className="lg:col-span-6 relative w-full flex items-center justify-center cc-hero-stagger" style={{ animationDelay: '160ms' }}>
            {budgets.enable3DPhone ? (
              <Suspense fallback={<Phone2DFallback isLoading3D />}>
                <Hero3DPhone onTransformCallback={() => {}} />
              </Suspense>
            ) : (
              <Phone2DFallback badgeLabel="2D Lite" />
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
