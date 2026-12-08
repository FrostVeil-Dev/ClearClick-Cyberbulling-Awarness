import React, { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Globe,
  CheckCircle2
} from 'lucide-react';
import { VERIFIED_STATISTICS } from '../data/contentData';
import { SpotlightCard } from './InteractiveSurface';
import { usePerformanceMode } from '../utils/PerformanceContext';
import {
  formatAnimatedStatMetric,
  parseAnimatedStatMetric
} from '../utils/interactiveFx';

const RESEARCH_BARS = [
  {
    label: 'Incidents Stopped when Peers Intervene within 10s (UNESCO)',
    value: 57,
    colorClass: 'bg-[#69E6B1]',
    textClass: 'text-[#69E6B1]',
    glowShadow: '0 0 14px rgba(105, 230, 177, 0.35)'
  },
  {
    label: 'Victims Who First Confide in a Peer / Friend (CBRC)',
    value: 69,
    colorClass: 'bg-[#53D8FF]',
    textClass: 'text-[#53D8FF]',
    glowShadow: '0 0 14px rgba(83, 216, 255, 0.35)'
  },
  {
    label: 'Teens Reporting Offensive Name-Calling Online (Pew Research)',
    value: 31,
    colorClass: 'bg-[#FF7777]',
    textClass: 'text-[#FF7777]',
    glowShadow: '0 0 14px rgba(255, 119, 119, 0.32)'
  }
];

export const StatisticsSection: React.FC = () => {
  const { mode } = usePerformanceMode();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [animProgress, setAnimProgress] = useState(0);
  const [barsVisible, setBarsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (mode === 'low' || prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setAnimProgress(1);
      setBarsVisible(true);
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    let rafId = 0;
    let started = false;

    const startRevealAnimation = () => {
      if (started) return;
      started = true;
      setBarsVisible(true);
      const startTime = performance.now();
      const duration = 920;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const p = Math.min(1, elapsed / duration);
        setAnimProgress(p);
        if (p < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top <= window.innerHeight)) {
          startRevealAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode]);

  return (
    <section
      ref={sectionRef}
      id="statistics"
      className="py-24 bg-[#080D1B]/94 border-t border-[#1E2C4A]/65 cc-section-edge relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 cc-header-stagger">
          <p className="text-xs uppercase tracking-widest text-[#53D8FF] font-mono font-semibold mb-3">
            Evidence-Based Research
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
            UNDERSTANDING THE BIGGER PICTURE.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B3C9] leading-relaxed">
            Rigorous research from global youth agencies and academic institutions shows the prevalence of online harassment—and the transformative impact of community intervention.
          </p>
        </div>

        {/* Rigorous Sourcing Policy Note */}
        <div className="mb-14 bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-7 flex items-start gap-4 shadow-xl shadow-black/30">
          <div className="p-2.5 rounded-xl bg-[#69E6B1]/10 text-[#69E6B1] shrink-0 mt-0.5 border border-[#69E6B1]/20">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white mb-1.5 font-display">
              Research Standards &amp; Verified Data Integrity
            </h3>
            <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed">
              Every numerical claim below is drawn directly from published peer-reviewed studies or official reports by international bodies (UNICEF, UNESCO, Pew Research Center, Cyberbullying Research Center). Populations, years, and methodology links are explicitly stated.
            </p>
          </div>
        </div>

        {/* 4 Verified Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {VERIFIED_STATISTICS.map((stat) => {
            const parsed = parseAnimatedStatMetric(stat.metric);
            const displayMetric = formatAnimatedStatMetric(parsed, animProgress);

            return (
              <SpotlightCard
                key={stat.id}
                maxTiltDeg={2.4}
                className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-8 flex flex-col justify-between glow-card shadow-xl shadow-black/35"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      data-testid={`stat-metric-${stat.id}`}
                      className="text-4xl sm:text-5xl font-extrabold font-display text-white tracking-tight tabular-nums"
                    >
                      {displayMetric}
                    </span>
                    <span className="text-xs font-mono px-3 py-1 bg-[#10192F] text-[#53D8FF] rounded-md border border-[#1E2C4A]">
                      {stat.sourceYear}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#F4F7FF] mb-2 font-display">
                    {stat.label}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed mb-6">
                    {stat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1E2C4A] space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#F4F7FF]">
                    <Globe className="w-3.5 h-3.5 text-[#69E6B1] shrink-0" />
                    <span className="text-[11px] text-[#A7B3C9]">
                      <strong>Survey Population:</strong> {stat.population}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-[#53D8FF] font-medium">
                      {stat.sourceName}
                    </span>
                    <a
                      href={stat.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-[11px] text-[#A7B3C9] hover:text-[#53D8FF] transition-colors"
                    >
                      <span>View Primary Source</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Visual Bar Comparison / Takeaway Insight */}
        <SpotlightCard
          tilt={false}
          className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-10 shadow-2xl shadow-black/40"
        >
          <h3 className="text-xl font-bold text-white font-display mb-2">
            Key Academic Takeaway: The Bystander Effect Online
          </h3>
          <p className="text-xs sm:text-sm text-[#A7B3C9] mb-8 max-w-2xl">
            In physical environments, bystanders often hesitate due to social diffusion. Online, however, peer intervention is statistically decisive:
          </p>

          <div className="space-y-5 max-w-3xl">
            {RESEARCH_BARS.map((bar, idx) => (
              <div key={bar.label}>
                <div className="flex justify-between text-xs font-semibold mb-1.5 gap-3">
                  <span className="text-white">{bar.label}</span>
                  <span className={`${bar.textClass} font-mono tabular-nums shrink-0`}>
                    {bar.value}%
                  </span>
                </div>
                <div className="w-full bg-[#10192F] h-3 rounded-full overflow-hidden border border-[#1E2C4A]/70">
                  <div
                    className={`${bar.colorClass} h-full w-full rounded-full origin-left transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`}
                    style={{
                      transform: `scaleX(${barsVisible ? bar.value / 100 : 0})`,
                      transitionDelay: `${idx * 120}ms`,
                      boxShadow: bar.glowShadow
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>

      </div>
    </section>
  );
};
