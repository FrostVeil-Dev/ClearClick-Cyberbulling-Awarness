import React, { useState } from 'react';
import {
  Eye,
  AlertTriangle,
  Heart,
  HelpCircle,
  CheckCircle2,
  Info,
  Shield,
  MessageSquare
} from 'lucide-react';
import {
  WARNING_SIGNS_EXPERIENCING,
  WARNING_SIGNS_PARTICIPATING
} from '../data/contentData';
import { playSound } from '../utils/audio';
import { SmoothCollapse } from './SmoothCollapse';
import { SpotlightButton } from './InteractiveSurface';

export const WarningSignsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experiencing' | 'participating'>('experiencing');
  const [expandedId, setExpandedId] = useState<string | null>('exp-1');

  const handleTabChange = (tab: 'experiencing' | 'participating') => {
    playSound('actionSelect');
    setActiveTab(tab);
    setExpandedId(tab === 'experiencing' ? 'exp-1' : 'part-1');
  };

  const handleExpand = (id: string) => {
    playSound(expandedId === id ? 'understandCollapse' : 'understandExpand');
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="warning-signs" className="py-24 bg-[#080D1B]/94 border-t border-[#1E2C4A]/60 cc-section-edge relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 cc-header-stagger">
          <p className="text-xs uppercase tracking-widest text-[#53D8FF] font-mono font-semibold mb-3">
            Early Detection &amp; Empathy
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
            NOTICE THE SIGNS. OFFER SUPPORT.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B3C9] leading-relaxed">
            Cyberbullying rarely announces itself loudly. It manifests in quiet behavioral shifts, subtle anxiety around devices, and relational withdrawal.
          </p>
        </div>

        {/* Essential Compassion Caveat Banner */}
        <div className="mb-12 bg-[#0D1528]/95 border border-[#53D8FF]/28 rounded-2xl p-6 sm:p-7 flex items-start gap-4 shadow-xl shadow-black/45">
          <div className="p-2.5 rounded-xl bg-[#53D8FF]/10 text-[#53D8FF] shrink-0 mt-0.5 border border-[#53D8FF]/20">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white mb-1.5 font-display">
              Critical Guidance: Approach with Compassion, Not Accusations
            </h3>
            <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed">
              These signs do not prove that someone is being bullied or bullying someone. Teenagers navigate complex developmental shifts. Approach people with care, listen without judgement, and avoid making rushed assumptions.
            </p>
          </div>
        </div>

        {/* Panel Switcher Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 bg-[#0D1528] border border-[#1E2C4A]/85 rounded-2xl shadow-lg shadow-black/35">
            <button
              onClick={() => handleTabChange('experiencing')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'experiencing'
                  ? 'bg-[#53D8FF] text-[#080D1B] shadow-md'
                  : 'text-[#A7B3C9] hover:text-white'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Panel A: Signs Someone May Be Experiencing Bullying</span>
            </button>

            <button
              onClick={() => handleTabChange('participating')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'participating'
                  ? 'bg-[#FF7777] text-[#080D1B] shadow-md'
                  : 'text-[#A7B3C9] hover:text-white'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Panel B: Signs Someone May Be Participating</span>
            </button>
          </div>
        </div>

        {/* Active Panel Content */}
        {activeTab === 'experiencing' ? (
          <div key="panel-experiencing" className="space-y-4 cc-panel-swap">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#53D8FF] uppercase tracking-wider font-mono">
                Observational Indicators for Friends, Parents &amp; Teachers (6 Key Signals)
              </span>
              <span className="text-xs text-[#A7B3C9] hidden sm:block">Click any row to reveal nuanced context</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {WARNING_SIGNS_EXPERIENCING.map((item, idx) => {
                const isExpanded = expandedId === item.id;
                return (
                  <SpotlightButton
                    key={item.id}
                    type="button"
                    maxTiltDeg={2}
                    aria-expanded={isExpanded}
                    onClick={() => handleExpand(item.id)}
                    className={`w-full text-left p-5 rounded-2xl border cc-interactive cursor-pointer ${
                      isExpanded
                        ? 'bg-[#111B33] border-[#53D8FF]/80 shadow-lg shadow-[#53D8FF]/10'
                        : 'bg-[#0D1528]/95 border-[#1E2C4A]/85 hover:bg-[#10192E] hover:border-[#53D8FF]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-lg bg-[#1A2642] text-[#53D8FF] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                          0{idx + 1}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-white font-display">
                          {item.sign}
                        </h4>
                      </div>
                      <span className="text-xs text-[#53D8FF] font-semibold shrink-0">
                        {isExpanded ? 'Less' : 'More'}
                      </span>
                    </div>

                    <p className="text-xs text-[#A7B3C9] leading-relaxed mb-1">
                      {item.detail}
                    </p>

                    <SmoothCollapse isOpen={isExpanded}>
                      <div className="pt-3 mt-2 border-t border-[#1E2C4A]">
                        <p className="text-[11px] font-semibold text-[#69E6B1] uppercase tracking-wider mb-1">
                          Empathetic Context
                        </p>
                        <p className="text-xs text-[#F4F7FF] leading-relaxed">
                          {item.context}
                        </p>
                      </div>
                    </SmoothCollapse>
                  </SpotlightButton>
                );
              })}
            </div>
          </div>
        ) : (
          <div key="panel-participating" className="space-y-4 cc-panel-swap">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#FF7777] uppercase tracking-wider font-mono">
                Behavioral Clues of Online Aggression or Mobbing (5 Key Signals)
              </span>
              <span className="text-xs text-[#A7B3C9] hidden sm:block">Click any row to reveal corrective guidance</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {WARNING_SIGNS_PARTICIPATING.map((item, idx) => {
                const isExpanded = expandedId === item.id;
                return (
                  <SpotlightButton
                    key={item.id}
                    type="button"
                    maxTiltDeg={2}
                    aria-expanded={isExpanded}
                    onClick={() => handleExpand(item.id)}
                    className={`w-full text-left p-5 rounded-2xl border cc-interactive cursor-pointer ${
                      isExpanded
                        ? 'bg-[#111B33] border-[#FF7777]/80 shadow-lg shadow-[#FF7777]/10'
                        : 'bg-[#0D1528]/95 border-[#1E2C4A]/85 hover:bg-[#10192E] hover:border-[#FF7777]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-lg bg-[#1E2C4A] text-[#FF7777] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                          0{idx + 1}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-white font-display">
                          {item.sign}
                        </h4>
                      </div>
                      <span className="text-xs text-[#FF7777] font-semibold shrink-0">
                        {isExpanded ? 'Less' : 'More'}
                      </span>
                    </div>

                    <p className="text-xs text-[#A7B3C9] leading-relaxed mb-1">
                      {item.detail}
                    </p>

                    <SmoothCollapse isOpen={isExpanded}>
                      <div className="pt-3 mt-2 border-t border-[#1E2C4A]">
                        <p className="text-[11px] font-semibold text-[#FF7777] uppercase tracking-wider mb-1">
                          Underlying Dynamic
                        </p>
                        <p className="text-xs text-[#F4F7FF] leading-relaxed">
                          {item.context}
                        </p>
                      </div>
                    </SmoothCollapse>
                  </SpotlightButton>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
