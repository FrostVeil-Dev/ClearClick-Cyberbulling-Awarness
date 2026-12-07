import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  ChevronDown
} from 'lucide-react';
import { MYTHS_AND_FACTS } from '../data/contentData';
import { playSound } from '../utils/audio';
import { SmoothCollapse } from './SmoothCollapse';
import { SpotlightButton } from './InteractiveSurface';

export const MythsFactsSection: React.FC = () => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({
    'myth-1': true,
    'myth-5': true
  });

  const handleToggleReveal = (id: string) => {
    playSound(revealedIds[id] ? 'understandCollapse' : 'understandExpand');
    setRevealedIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="myths" className="py-24 bg-[#0A1021]/92 border-t border-[#1E2C4A]/65 cc-section-edge relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 cc-header-stagger">
          <p className="text-xs uppercase tracking-widest text-[#FF7777] font-mono font-semibold mb-3">
            Busting Online Misconceptions
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
            LET’S CLEAR UP THE CONFUSION.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B3C9] leading-relaxed">
            Pervasive myths about cyberbullying prevent young people from seeking help and convince bystanders that their actions do not matter. Let’s examine the reality.
          </p>
        </div>

        {/* Myths & Facts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {MYTHS_AND_FACTS.map((item) => {
            const isRevealed = !!revealedIds[item.id];

            return (
              <SpotlightButton
                key={item.id}
                type="button"
                maxTiltDeg={2.2}
                aria-expanded={isRevealed}
                onClick={() => handleToggleReveal(item.id)}
                className={`w-full text-left p-6 rounded-2xl border cc-interactive cursor-pointer flex flex-col justify-between ${
                  isRevealed
                    ? 'bg-[#111B33] border-[#53D8FF]/55 shadow-xl shadow-[#53D8FF]/10'
                    : 'bg-[#0D1528]/95 border-[#1E2C4A]/85 hover:border-[#FF7777]/45 hover:bg-[#10192F] hover:-translate-y-0.5'
                }`}
              >
                <div className="w-full">
                  {/* Myth Header */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-[#FF7777]/20 border border-[#FF7777]/40 text-[#FF7777] flex items-center justify-center shrink-0">
                      <XCircle className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-mono font-bold text-[#FF7777] uppercase tracking-wider">
                      Widespread Myth
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-4 font-display leading-snug">
                    “{item.myth}”
                  </h3>

                  {/* Smooth Fact Reveal */}
                  <SmoothCollapse isOpen={isRevealed}>
                    <div className="space-y-3 pt-3 border-t border-[#1E2C4A]">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-[#69E6B1]/20 border border-[#69E6B1]/40 text-[#69E6B1] flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs font-mono font-bold text-[#69E6B1] uppercase tracking-wider">
                          The Verified Fact
                        </span>
                      </div>

                      <p className="text-sm font-semibold text-[#F4F7FF] leading-relaxed">
                        {item.fact}
                      </p>

                      <p className="text-xs text-[#A7B3C9] leading-relaxed">
                        {item.detail}
                      </p>

                      <p className="text-[10px] text-[#53D8FF] font-mono pt-1">
                        Source: {item.source}
                      </p>
                    </div>
                  </SmoothCollapse>

                  <SmoothCollapse isOpen={!isRevealed}>
                    <div className="py-4 text-center border-t border-[#1E2C4A]/60">
                      <span className="text-xs text-[#53D8FF] font-semibold flex items-center justify-center gap-1">
                        <span>Click to reveal verified fact</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </SmoothCollapse>
                </div>

                <div className="w-full mt-4 pt-2 text-[11px] text-[#A7B3C9] flex items-center justify-between">
                  <span>{isRevealed ? 'Tap to fold' : 'Evidence-backed analysis'}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#53D8FF] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isRevealed ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </div>
              </SpotlightButton>
            );
          })}
        </div>

      </div>
    </section>
  );
};
