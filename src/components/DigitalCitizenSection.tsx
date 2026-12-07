import React, { useState } from 'react';
import {
  HeartHandshake,
  Brain,
  ShieldCheck,
  CheckCircle2,
  Globe,
  Footprints,
  Sparkles,
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import { CITIZEN_PRINCIPLES } from '../data/contentData';
import { calculateProgress } from '../utils/logic';
import { playSound } from '../utils/audio';
import { SmoothCollapse } from './SmoothCollapse';
import { SpotlightButton, SpotlightCard } from './InteractiveSurface';

const iconMap: Record<string, React.ReactNode> = {
  HeartHandshake: <HeartHandshake className="w-5 h-5 text-[#FF7777]" />,
  Brain: <Brain className="w-5 h-5 text-[#53D8FF]" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-[#69E6B1]" />,
  CheckCircle2: <CheckCircle2 className="w-5 h-5 text-[#8B7CFF]" />,
  Globe: <Globe className="w-5 h-5 text-[#53D8FF]" />,
  Footprints: <Footprints className="w-5 h-5 text-[#69E6B1]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#53D8FF]" />
};

const HABIT_ITEMS = [
  'I pause at least 30 seconds before sending any heated comment or DM.',
  'I ask permission before sharing photos or screenshots of my friends.',
  'I never forward unverified rumors or leaked private chat threads.',
  'I use platform privacy settings to keep my personal accounts secure.',
  'I actively support and validate friends receiving online hate.',
  'I treat online disagreements with the same respect I’d show in person.',
  'I regularly untag or delete old comments that do not reflect kindness.'
];

export const DigitalCitizenSection: React.FC = () => {
  const [selectedPrincipleId, setSelectedPrincipleId] = useState(1);
  const [checkedHabits, setCheckedHabits] = useState<Record<number, boolean>>({});

  const activePrinciple = CITIZEN_PRINCIPLES.find((p) => p.id === selectedPrincipleId)!;

  const handleToggleHabit = (index: number) => {
    const next = { ...checkedHabits, [index]: !checkedHabits[index] };
    const nextCompletedCount = Object.values(next).filter(Boolean).length;
    playSound(nextCompletedCount === HABIT_ITEMS.length ? 'actionComplete' : 'uiToggle');
    setCheckedHabits(next);
  };

  const completedCount = Object.values(checkedHabits).filter(Boolean).length;
  const progressPercent = calculateProgress(completedCount, HABIT_ITEMS.length);

  return (
    <section id="citizenship" className="py-24 bg-[#080D1B]/94 border-t border-[#1E2C4A]/60 cc-section-edge relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 cc-header-stagger">
          <p className="text-xs uppercase tracking-widest text-[#53D8FF] font-mono font-semibold mb-3">
            Character &amp; Culture
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
            BE THE CHANGE YOU WANT TO SEE ONLINE.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B3C9] leading-relaxed">
            The internet reflects the collective choices of its users. Cultivating high-standard digital citizenship creates spaces where everyone can create, express, and connect without fear.
          </p>
        </div>

        {/* 7 Core Principles Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          
          {/* Left Column: 7 Principles Selector */}
          <div className="lg:col-span-5 space-y-2.5">
            <p className="text-xs font-semibold text-[#A7B3C9] uppercase tracking-wider font-mono mb-2">
              7 Pillars of Digital Citizenship
            </p>

            {CITIZEN_PRINCIPLES.map((principle) => {
              const isSelected = selectedPrincipleId === principle.id;

              return (
                <SpotlightButton
                  key={principle.id}
                  type="button"
                  tilt={false}
                  onClick={() => {
                    playSound('actionSelect');
                    setSelectedPrincipleId(principle.id);
                  }}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left cc-interactive cursor-pointer ${
                    isSelected
                      ? 'bg-[#111B33] border-[#53D8FF]/80 shadow-lg shadow-[#53D8FF]/10 text-white'
                      : 'bg-[#0D1528]/95 border-[#1E2C4A]/85 text-[#A7B3C9] hover:bg-[#10192E] hover:text-white hover:border-[#53D8FF]/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#080D1B]">
                      {iconMap[principle.iconName]}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#53D8FF]">
                        Principle 0{principle.id}
                      </span>
                      <h3 className="text-sm font-bold text-white font-display">
                        {principle.title}
                      </h3>
                    </div>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isSelected ? 'text-[#53D8FF] translate-x-1' : 'text-[#1E2C4A]'}`} />
                </SpotlightButton>
              );
            })}
          </div>

          {/* Right Column: In-Depth Principle Card */}
          <SpotlightCard
            tilt={false}
            className="lg:col-span-7 bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/45 relative overflow-hidden"
          >
            <div key={activePrinciple.id} className="cc-panel-swap">
              <div className="flex items-center gap-2 mb-3 text-xs font-mono font-bold text-[#53D8FF] uppercase">
                <span>Principle 0{activePrinciple.id} Breakdown</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 font-display">
                {activePrinciple.title}
              </h3>

              <p className="text-base text-[#F4F7FF] leading-relaxed mb-6">
                {activePrinciple.summary}
              </p>

              <div className="bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/80 mb-6">
                <p className="text-xs font-bold text-[#69E6B1] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#69E6B1]" />
                  <span>My Personal Commitment</span>
                </p>
                <p className="text-sm text-[#E6FFFA] leading-relaxed font-medium">
                  “{activePrinciple.actionableCommitment}”
                </p>
              </div>

              <div className="bg-[#090F1E] p-5 rounded-xl border border-[#1E2C4A]/80">
                <p className="text-xs font-bold text-[#53D8FF] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Brain className="w-4 h-4 text-[#53D8FF]" />
                  <span>Real-World Scenario Test</span>
                </p>
                <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed">
                  {activePrinciple.realWorldScenario}
                </p>
              </div>
            </div>
          </SpotlightCard>

        </div>

        {/* Mini Interactive Checklist: "MY DIGITAL RESPONSIBILITY CHECKLIST" */}
        <div className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-10 shadow-2xl shadow-black/50">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#69E6B1]">
                Self-Audit Challenge
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display mt-0.5">
                MY DIGITAL RESPONSIBILITY CHECKLIST
              </h3>
              <p className="text-xs sm:text-sm text-[#A7B3C9] mt-1">
                Check off the positive habits you currently practice in your online life.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-[#141F35] px-4 py-2.5 rounded-xl border border-[#1E2C4A] shrink-0">
              <div className="text-right">
                <p className="text-[10px] text-[#A7B3C9] uppercase font-mono">Progress</p>
                <p className="text-lg font-bold font-display text-white">{progressPercent}%</p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-[#1E2C4A] flex items-center justify-center text-xs font-bold text-[#53D8FF]">
                {completedCount}/7
              </div>
            </div>
          </div>

          {/* Progress Bar (GPU scaleX) */}
          <div className="w-full bg-[#141F35] h-2 rounded-full mb-8 overflow-hidden">
            <div
              className="w-full bg-gradient-to-r from-[#53D8FF] to-[#69E6B1] h-full origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `scaleX(${progressPercent / 100})` }}
            />
          </div>

          {/* Habit Checkboxes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
            {HABIT_ITEMS.map((item, idx) => {
              const isChecked = !!checkedHabits[idx];

              return (
                <button
                  key={idx}
                  onClick={() => handleToggleHabit(idx)}
                  className={`flex items-start gap-3 p-4 rounded-xl border text-left cc-interactive cursor-pointer ${
                    isChecked
                      ? 'bg-[#0D242E] border-[#69E6B1]/60 text-white'
                      : 'bg-[#141F35] border-[#1E2C4A] text-[#A7B3C9] hover:bg-[#18253F] hover:text-white hover:border-[#53D8FF]/40'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 ${
                    isChecked
                      ? 'bg-[#69E6B1] border-[#69E6B1] text-[#080D1B] scale-105'
                      : 'border-[#1E2C4A] bg-[#080D1B]'
                  }`}>
                    {isChecked && <CheckCircle2 className="w-4 h-4 fill-[#080D1B] text-[#69E6B1]" />}
                  </div>
                  <span className="text-xs sm:text-sm leading-relaxed">
                    {item}
                  </span>
                </button>
              );
            })}
          </div>

          <SmoothCollapse isOpen={progressPercent === 100}>
            <div className="p-4 rounded-xl bg-[#0D242E] border border-[#69E6B1]/60 text-center">
              <p className="text-sm font-bold text-[#69E6B1] flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>All 7 digital responsibility habits confirmed! You are a true role model online.</span>
              </p>
            </div>
          </SmoothCollapse>

        </div>

      </div>
    </section>
  );
};
