import React, { useState } from 'react';
import {
  MessageSquareWarning,
  UserMinus,
  UserX,
  Share2,
  Megaphone,
  Users,
  ChevronDown,
  AlertCircle,
  HelpCircle,
  ShieldAlert,
  ShieldCheck,
  Check
} from 'lucide-react';
import { CYBER_TYPES } from '../data/contentData';
import { playSound } from '../utils/audio';
import { toggleExpandedCardIds } from '../utils/logic';
import { SituationDiagnostic } from './SituationDiagnostic';
import { SmoothCollapse } from './SmoothCollapse';
import { SpotlightButton, SpotlightCard } from './InteractiveSurface';

const iconMap: Record<string, React.ReactNode> = {
  MessageSquareWarning: <MessageSquareWarning className="w-5 h-5 text-[#FF7777]" />,
  UserMinus: <UserMinus className="w-5 h-5 text-[#8B7CFF]" />,
  UserX: <UserX className="w-5 h-5 text-[#53D8FF]" />,
  Share2: <Share2 className="w-5 h-5 text-[#FF7777]" />,
  Megaphone: <Megaphone className="w-5 h-5 text-[#69E6B1]" />,
  Users: <Users className="w-5 h-5 text-[#53D8FF]" />
};

export const UnderstandSection: React.FC = () => {
  const [expandedCardIds, setExpandedCardIds] = useState<string[]>([]);

  const handleCardToggle = (id: string) => {
    const isCurrentlyExpanded = expandedCardIds.includes(id);
    playSound(isCurrentlyExpanded ? 'understandCollapse' : 'understandExpand');
    setExpandedCardIds((prev) => toggleExpandedCardIds(prev, id));
  };

  return (
    <section id="understand" className="py-24 bg-[#080D1B]/94 border-t border-[#1E2C4A]/60 cc-section-edge relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 cc-header-stagger">
          <p className="text-xs uppercase tracking-widest text-[#53D8FF] font-mono font-semibold mb-3">
            Foundations of Digital Safety
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
            BEHIND EVERY SCREEN IS A REAL PERSON.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B3C9] leading-relaxed">
            Understanding cyberbullying begins with empathy. Digital interfaces can feel detached, but the words typed on a keyboard carry tangible emotional weight.
          </p>
        </div>

        {/* Formal Definition & Core Characteristics Box */}
        <SpotlightCard
          tilt={false}
          className="mb-16 bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/45"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#53D8FF] uppercase tracking-wider">
                <AlertCircle className="w-4 h-4" />
                <span>The Core Definition</span>
              </div>
              <div className="p-5 rounded-xl bg-[#090F1E] border border-[#1E2C4A]/80 space-y-3">
                <blockquote className="text-lg sm:text-xl text-white font-medium italic leading-relaxed">
                  “Cyberbullying is the use of digital technologies—including social media, messaging apps, gaming platforms, and online communities—to repeatedly hurt, threaten, embarrass, or target another person.”
                </blockquote>
              </div>
              <p className="text-sm text-[#A7B3C9] leading-relaxed">
                Unlike traditional physical bullying, digital harassment can invade a person’s private home 24 hours a day, follow them across devices, and reach hundreds of peers in seconds.
              </p>
            </div>

            {/* Context vs Cyberbullying Distinction */}
            <div className="lg:col-span-6 bg-[#10192F] rounded-xl p-6 border border-[#1E2C4A]/80">
              <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-[#69E6B1] uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" />
                <span>Context, Repetition &amp; Impact Matter</span>
              </div>
              <h3 className="text-base font-bold text-white mb-2 font-display">
                Not Every Disagreement is Cyberbullying
              </h3>
              <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed mb-4">
                Healthy online communities involve passionate debates and differing viewpoints. A single heated argument or mutual misunderstanding is not automatically cyberbullying. We evaluate:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#F4F7FF]">
                <li className="flex items-center gap-2 bg-[#0B1224] p-2.5 rounded-lg border border-[#1E2C4A]/65">
                  <Check className="w-3.5 h-3.5 text-[#53D8FF] shrink-0" />
                  <span><strong>Repetition:</strong> Ongoing pattern vs isolated incident</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0B1224] p-2.5 rounded-lg border border-[#1E2C4A]/65">
                  <Check className="w-3.5 h-3.5 text-[#53D8FF] shrink-0" />
                  <span><strong>Intention:</strong> Deliberate harm vs awkward phrasing</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0B1224] p-2.5 rounded-lg border border-[#1E2C4A]/65">
                  <Check className="w-3.5 h-3.5 text-[#53D8FF] shrink-0" />
                  <span><strong>Power Imbalance:</strong> Mobbing/doxxing vs equal exchange</span>
                </li>
                <li className="flex items-center gap-2 bg-[#0B1224] p-2.5 rounded-lg border border-[#1E2C4A]/65">
                  <Check className="w-3.5 h-3.5 text-[#53D8FF] shrink-0" />
                  <span><strong>Impact:</strong> Fear &amp; distress caused to the recipient</span>
                </li>
              </ul>
            </div>

          </div>
        {/* Formal Definition Closing */}
        </SpotlightCard>

        {/* 6 Interactive Expandable Common Types Cards */}
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
            Six Common Manifestations of Cyberbullying
          </h3>
          <p className="text-xs text-[#A7B3C9] hidden sm:block">
            Click any card to inspect realistic examples &amp; counter-actions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {CYBER_TYPES.map((card) => {
            const isExpanded = expandedCardIds.includes(card.id);

            return (
              <SpotlightButton
                key={card.id}
                type="button"
                maxTiltDeg={2.2}
                data-card-id={card.id}
                aria-expanded={isExpanded}
                onClick={() => handleCardToggle(card.id)}
                className={`group text-left w-full cursor-pointer rounded-2xl border cc-interactive p-6 min-h-[248px] flex flex-col justify-between ${
                  isExpanded
                    ? 'bg-[#111B33] border-[#53D8FF]/80 shadow-xl shadow-[#53D8FF]/10'
                    : 'bg-[#0D1528]/95 border-[#1E2C4A]/85 hover:border-[#53D8FF]/40 hover:bg-[#10192E] hover:-translate-y-0.5'
                }`}
              >
                <div className="w-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#18243C] border border-[#1E2C4A] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                      {iconMap[card.iconName] || <ShieldAlert className="w-5 h-5 text-[#53D8FF]" />}
                    </div>
                    <span className="text-[11px] font-mono text-[#A7B3C9] uppercase">
                      {card.tag}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-2 font-display group-hover:text-[#53D8FF] transition-colors">
                    {card.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed mb-2">
                    {card.shortDesc}
                  </p>

                  {/* Smoothly Collapsible Analysis Section */}
                  <SmoothCollapse isOpen={isExpanded}>
                    <div className="pt-4 mt-2 border-t border-[#1E2C4A] space-y-3.5">
                      <div>
                        <p className="text-[11px] font-semibold text-[#53D8FF] uppercase tracking-wider mb-1">
                          Full Breakdown
                        </p>
                        <p className="text-xs text-[#F4F7FF] leading-relaxed">
                          {card.fullDesc}
                        </p>
                      </div>

                      <div className="bg-[#0C1324] p-3 rounded-lg border border-[#1E2C4A]/80">
                        <p className="text-[11px] font-semibold text-[#FF7777] uppercase tracking-wider mb-1">
                          Fictional Scenario
                        </p>
                        <p className="text-xs text-[#A7B3C9] italic leading-relaxed">
                          “{card.example}”
                        </p>
                      </div>

                      <div className="bg-[#0D242E] p-3 rounded-lg border border-[#53D8FF]/30">
                        <p className="text-[11px] font-semibold text-[#69E6B1] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#69E6B1]" />
                          <span>Recommended Action</span>
                        </p>
                        <p className="text-xs text-[#E6FFFA] leading-relaxed">
                          {card.counterAction}
                        </p>
                      </div>
                    </div>
                  </SmoothCollapse>
                </div>

                <div className="w-full mt-4 pt-3 flex items-center justify-between text-xs font-semibold text-[#53D8FF]">
                  <span>{isExpanded ? 'Collapse analysis' : 'Explore scenario & action'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isExpanded ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </div>
              </SpotlightButton>
            );
          })}
        </div>

        {/* Interactive Situation Diagnostic Tool */}
        <div className="mt-16">
          <SituationDiagnostic />
        </div>

      </div>
    </section>
  );
};

