import React, { useState } from 'react';
import {
  Heart,
  Users,
  GraduationCap,
  Globe,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  MessageCircle
} from 'lucide-react';
import { IMPACT_CATEGORIES, IMPACT_SCENARIOS } from '../data/contentData';
import { playSound } from '../utils/audio';
import { SmoothCollapse } from './SmoothCollapse';
import {
  MagneticButton,
  SpotlightButton,
  SpotlightCard
} from './InteractiveSurface';

export const ImpactSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'emotional' | 'social' | 'academic' | 'digital'>('emotional');
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(0);
  const [activeTimeline, setActiveTimeline] = useState<'immediate' | 'oneWeek' | 'oneMonth'>('immediate');
  const [showIntervention, setShowIntervention] = useState(false);

  const currentScenario = IMPACT_SCENARIOS[selectedScenarioIndex];

  const categoryIcons = {
    emotional: <Heart className="w-5 h-5 text-[#FF7777]" />,
    social: <Users className="w-5 h-5 text-[#8B7CFF]" />,
    academic: <GraduationCap className="w-5 h-5 text-[#53D8FF]" />,
    digital: <Globe className="w-5 h-5 text-[#69E6B1]" />
  };

  const handleScenarioChange = (index: number) => {
    playSound('impactLayer');
    setSelectedScenarioIndex(index);
    setShowIntervention(false);
  };

  const handleTimelineChange = (timeline: 'immediate' | 'oneWeek' | 'oneMonth') => {
    playSound('impactLayer');
    setActiveTimeline(timeline);
  };

  const handleToggleIntervention = () => {
    playSound(showIntervention ? 'uiSecondary' : 'impactReveal');
    setShowIntervention(!showIntervention);
  };

  return (
    <section id="impact" className="py-24 bg-[#0A1021]/92 border-t border-[#1E2C4A]/60 cc-section-edge relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 cc-header-stagger">
          <p className="text-xs uppercase tracking-widest text-[#FF7777] font-mono font-semibold mb-3">
            The Ripple Effect
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
            THE DAMAGE DOESN’T END WHEN YOU CLOSE THE APP.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B3C9] leading-relaxed">
            The screen turns black, but the nervous system remains on alert. Cyberbullying affects young minds across emotional, social, academic, and behavioral dimensions.
          </p>
        </div>

        {/* 4 Interactive Impact Category Tabs & Cards */}
        <div className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            {IMPACT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <SpotlightButton
                  key={cat.id}
                  type="button"
                  tilt={false}
                  onClick={() => {
                    playSound('impactCategory');
                    setActiveCategory(cat.id);
                  }}
                  className={`flex items-center gap-3 p-4 rounded-xl border text-left cc-interactive cursor-pointer ${
                    isActive
                      ? 'bg-[#111B33] border-[#53D8FF]/80 shadow-lg shadow-[#53D8FF]/10 text-white'
                      : 'bg-[#0D1528]/95 border-[#1E2C4A]/85 text-[#A7B3C9] hover:bg-[#10192E] hover:text-white hover:border-[#53D8FF]/40'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-[#080D1B]">
                    {categoryIcons[cat.id]}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold">
                      {cat.id}
                    </p>
                    <p className="text-sm font-bold truncate">
                      {cat.title.split('&')[0]}
                    </p>
                  </div>
                </SpotlightButton>
              );
            })}
          </div>

          {/* Active Category Detailed Showcase Card */}
          {(() => {
            const currentCat = IMPACT_CATEGORIES.find((c) => c.id === activeCategory)!;
            return (
              <SpotlightCard
                key={currentCat.id}
                tilt={false}
                className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/45 cc-panel-swap"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-[#53D8FF] uppercase">
                      {categoryIcons[currentCat.id]}
                      <span>Dimension Focus</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 font-display">
                      {currentCat.title}
                    </h3>
                    <p className="text-sm text-[#A7B3C9] mb-6">
                      {currentCat.subtitle}
                    </p>

                    <div className="space-y-3">
                      {currentCat.points.map((pt, i) => (
                        <div key={i} className="flex items-start gap-3 bg-[#10192F] p-3.5 rounded-xl border border-[#1E2C4A]/70">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#53D8FF] mt-2 shrink-0" />
                          <p className="text-xs sm:text-sm text-[#F4F7FF] leading-relaxed">
                            {pt}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-[#10192F] border border-[#1E2C4A]/80 rounded-2xl p-6 flex flex-col justify-center text-center">
                    <span className="text-3xl text-[#53D8FF] font-serif mb-2">“</span>
                    <p className="text-base sm:text-lg text-[#F4F7FF] italic font-medium leading-relaxed mb-4">
                      {currentCat.quote.replace(/"/g, '')}
                    </p>
                    <p className="text-xs text-[#A7B3C9] uppercase tracking-wider font-mono">
                      Student Voice Reflection
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            );
          })()}
        </div>

        {/* Standout Interactive Storytelling: "ONE MESSAGE. DIFFERENT CONSEQUENCES." */}
        <SpotlightCard
          tilt={false}
          className="bg-[#0B1224]/96 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/50 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -top-12 -right-12 w-96 h-96 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(83, 216, 255, 0.06) 0%, transparent 70%)'
            }}
          />

          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#53D8FF] font-mono">
                <Clock className="w-4 h-4 text-[#53D8FF]" />
                Interactive Ripple Timeline
              </span>
              <div className="flex items-center gap-2">
                {IMPACT_SCENARIOS.map((sc, idx) => (
                  <button
                    key={sc.id}
                    onClick={() => handleScenarioChange(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedScenarioIndex === idx
                        ? 'bg-[#53D8FF] text-[#080D1B]'
                        : 'bg-[#141F35] text-[#A7B3C9] hover:text-white'
                    }`}
                  >
                    Case {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              ONE MESSAGE. DIFFERENT CONSEQUENCES.
            </h3>
            <p className="text-xs sm:text-sm text-[#A7B3C9] mt-1">
              Explore how a single hurtful incident ripples out over time—and witness how active peer intervention fundamentally shifts the future outcome.
            </p>
          </div>

          {/* Trigger Message Card */}
          <div key={currentScenario.id} className="bg-[#141F35] border border-[#FF7777]/30 rounded-xl p-5 mb-8 cc-panel-swap">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#FF7777] uppercase tracking-wider flex items-center gap-1.5">
                <MessageCircle className="w-3.5 h-3.5" />
                The Incident: {currentScenario.title}
              </span>
              <span className="text-xs text-[#A7B3C9] font-mono">{currentScenario.context}</span>
            </div>
            <p className="text-lg font-bold text-white italic mb-2">
              {currentScenario.triggerMessage}
            </p>
          </div>

          {/* Timeline Selector Buttons */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">
            {[
              { id: 'immediate', label: 'Day 1: Immediate Shock' },
              { id: 'oneWeek', label: 'Week 1: Social Withdrawal' },
              { id: 'oneMonth', label: 'Month 1: Lingering Drift' }
            ].map((time) => {
              const isSelected = activeTimeline === time.id;
              return (
                <button
                  key={time.id}
                  onClick={() => handleTimelineChange(time.id as 'immediate' | 'oneWeek' | 'oneMonth')}
                  className={`py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold cc-interactive text-center cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E2C4A] border-2 border-[#53D8FF] text-white shadow-md'
                      : 'bg-[#10182A] border border-[#1E2C4A] text-[#A7B3C9] hover:bg-[#141F35] hover:border-[#53D8FF]/40'
                  }`}
                >
                  {time.label}
                </button>
              );
            })}
          </div>

          {/* Trajectory Display */}
          <div className="bg-[#10182A] border border-[#1E2C4A] rounded-xl p-6 mb-6 min-h-[120px] flex items-center">
            <div key={`${currentScenario.id}-${activeTimeline}`} className="w-full cc-panel-swap">
              <p className="text-xs uppercase tracking-wider font-semibold text-[#FF7777] mb-1">
                Without Peer Support (Trajectory)
              </p>
              <p className="text-base text-[#F4F7FF] leading-relaxed">
                {currentScenario.impacts[activeTimeline]}
              </p>
            </div>
          </div>

          {/* Intervention Button & Showcase */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#141F35] p-5 rounded-xl border border-[#1E2C4A]">
            <div>
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#69E6B1]" />
                <span>What if a bystander steps in?</span>
              </h4>
              <p className="text-xs text-[#A7B3C9]">
                See how a single responsible message from an ally changes everything.
              </p>
            </div>

            <MagneticButton
              type="button"
              maxOffsetPx={3.5}
              onClick={handleToggleIntervention}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap ${
                showIntervention
                  ? 'bg-[#69E6B1] text-[#080D1B] shadow-md shadow-[#69E6B1]/25'
                  : 'bg-[#69E6B1]/20 text-[#69E6B1] hover:bg-[#69E6B1]/30 border border-[#69E6B1]/40'
              }`}
            >
              {showIntervention ? '✓ Ally Intervention Active' : 'Simulate Ally Intervention'}
            </MagneticButton>
          </div>

          <SmoothCollapse isOpen={showIntervention}>
            <div className="mt-4 p-5 rounded-xl bg-[#0D242E] border border-[#69E6B1]/40">
              <p className="text-xs uppercase tracking-wider font-bold text-[#69E6B1] mb-1 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#69E6B1]" />
                <span>The Upstander Difference</span>
              </p>
              <p className="text-sm text-[#E6FFFA] leading-relaxed">
                {currentScenario.interventionOutcome}
              </p>
            </div>
          </SmoothCollapse>

        </SpotlightCard>

      </div>
    </section>
  );
};
