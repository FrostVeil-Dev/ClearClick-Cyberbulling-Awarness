import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  EyeOff,
  UserCheck,
  AlertOctagon,
  CheckCircle2,
  Info,
  Copy,
  Check,
  Sparkles,
  Shield
} from 'lucide-react';
import { SAFETY_TOOLKIT_ITEMS } from '../data/contentData';
import { calculateProgress } from '../utils/logic';
import { playSound } from '../utils/audio';
import { SpotlightCard } from './InteractiveSurface';

const AUDIT_CHECKLIST = [
  { id: 'c1', label: 'My main social accounts (Instagram, TikTok, etc.) are set to Private mode.' },
  { id: 'c2', label: 'I have Two-Factor Authentication (2FA) enabled on my email and social apps.' },
  { id: 'c3', label: 'I do not use the same password across multiple online accounts.' },
  { id: 'c4', label: 'Snap Map / location-sharing features are turned off or set to Ghost Mode.' },
  { id: 'c5', label: 'I review my follower lists periodically and remove unfamiliar burner accounts.' },
  { id: 'c6', label: 'I have keyword filters configured to automatically hide insulting or triggering words.' },
  { id: 'c7', label: 'I never click unexpected login or verification links sent through direct messages.' },
  { id: 'c8', label: 'I know exactly how to block and report accounts on every platform I use.' }
];

const PRESET_FILTERS = [
  {
    name: 'Toxic Insults & Harassment',
    words: 'ugly, loser, nobody likes you, kill yourself, kys, die, drop out, trash, stupid, worthless, pathetic',
    count: 11
  },
  {
    name: 'Exclusion & Mobbing',
    words: 'get out, leave group, weirdo, outcast, kicked, unfollow, nobody asked, ratio, clown',
    count: 9
  },
  {
    name: 'Privacy & Doxx Triggers',
    words: 'doxx, leaked, address, phone number, private story, ip address, photo leak, caught in 4k',
    count: 8
  }
];

export const SafetyToolkitSection: React.FC = () => {
  const [checkedAudit, setCheckedAudit] = useState<Record<string, boolean>>({});
  const [activeToolkitTab, setActiveToolkitTab] = useState<string>('privacy-settings');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleToggleAudit = (id: string) => {
    const next = { ...checkedAudit, [id]: !checkedAudit[id] };
    const count = Object.values(next).filter(Boolean).length;
    playSound(count === AUDIT_CHECKLIST.length ? 'toolkitComplete' : 'toolkitTap');
    setCheckedAudit(next);
  };

  const handleCopyFilter = (words: string, index: number) => {
    navigator.clipboard.writeText(words).then(() => {
      setCopiedIndex(index);
      playSound('copyConfirm');
      setTimeout(() => setCopiedIndex(null), 2000);
    }).catch(() => {
      // Fallback
    });
  };

  const completedCount = Object.values(checkedAudit).filter(Boolean).length;
  const auditPercent = calculateProgress(completedCount, AUDIT_CHECKLIST.length);

  const activeToolkit = SAFETY_TOOLKIT_ITEMS.find((item) => item.id === activeToolkitTab) || SAFETY_TOOLKIT_ITEMS[0];

  let armorLevel = 'Basic Defense';
  let armorColor = '#FF7777';
  if (auditPercent >= 85) {
    armorLevel = 'Ironclad Shield';
    armorColor = '#69E6B1';
  } else if (auditPercent >= 50) {
    armorLevel = 'Reinforced Guard';
    armorColor = '#53D8FF';
  } else if (auditPercent >= 25) {
    armorLevel = 'Active Awareness';
    armorColor = '#8B7CFF';
  }

  // Circular gauge values
  const strokeDash = 2 * Math.PI * 38;
  const strokeOffset = strokeDash - (strokeDash * auditPercent) / 100;

  return (
    <section id="toolkit" className="py-24 bg-[#0A1021]/92 border-t border-[#1E2C4A]/65 cc-section-edge relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 cc-header-stagger">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#53D8FF] mb-3">
            <span>Practical Digital Defense</span>
            <span aria-hidden="true" className="text-[#A7B3C9]">·</span>
            <span className="text-[#A7B3C9] font-normal normal-case">Platform Hardening &amp; Privacy Audit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
            PROTECT YOURSELF IN THE DIGITAL WORLD.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B3C9] leading-relaxed">
            Platform algorithms and defaults often prioritize public exposure. Take back control with proven privacy settings, authentication safeguards, and behavioral hygiene.
          </p>
        </div>

        {/* Realistic Safety Caveat Notice (Zero Thick Borders) */}
        <div className="mb-14 bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-7 flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-[#53D8FF]/10 text-[#53D8FF] shrink-0 mt-0.5">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white mb-1 font-display">
              Technical Settings Are a Shield, Not a Substitute for Support
            </h3>
            <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed">
              These technical measures significantly reduce exposure and protect accounts from unauthorized access, but they cannot prevent all forms of targeted peer hostility. Always pair privacy settings with open dialogue with trusted adults.
            </p>
          </div>
        </div>

        {/* Two-Column Layout: Platform Security Guides on Left, Interactive Audit on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Platform Security Guides */}
          <SpotlightCard
            tilt={false}
            className="lg:col-span-7 bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/35"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#1E2C4A]">
              <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#53D8FF]" />
                <span>Platform Hardening Manual</span>
              </h3>
              <span className="text-xs text-[#A7B3C9] font-mono">6 Core Areas</span>
            </div>

            {/* Quick Segmented Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
              {SAFETY_TOOLKIT_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    playSound('toolkitOpen');
                    setActiveToolkitTab(item.id);
                  }}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg text-left truncate cc-interactive cursor-pointer ${
                    activeToolkitTab === item.id
                      ? 'bg-[#53D8FF] text-[#080D1B] shadow-md shadow-[#53D8FF]/15'
                      : 'bg-[#10192F] text-[#A7B3C9] hover:text-white hover:bg-[#14203B]'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>

            {/* Active Area Details */}
            <div key={activeToolkit.id} className="space-y-4 cc-panel-swap">
              <div>
                <h4 className="text-xl font-bold text-white font-display mb-1.5">
                  {activeToolkit.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed">
                  {activeToolkit.shortDesc}
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <p className="text-xs uppercase font-mono font-bold text-[#53D8FF] tracking-wider">
                  Implementation Steps
                </p>
                {activeToolkit.actionSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-2.5 bg-[#10192F] p-3 rounded-xl border border-[#1E2C4A]/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#53D8FF] mt-2 shrink-0" />
                    <span className="text-xs text-[#F4F7FF] leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>

              <div className="bg-[#090F1E] p-4 rounded-xl border border-[#1E2C4A] mt-4">
                <p className="text-[11px] font-bold text-[#69E6B1] uppercase tracking-wider mb-1">
                  Pro-Tip for Fast Setup
                </p>
                <p className="text-xs text-[#E6FFFA] leading-relaxed">
                  {activeToolkit.platformTip}
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Right Column: Interactive 8-Point Privacy Audit Checklist with Armor Gauge */}
          <SpotlightCard
            tilt={false}
            className="lg:col-span-5 bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/35"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1E2C4A]">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#53D8FF] uppercase tracking-widest">
                  Live Self-Check
                </span>
                <h3 className="text-lg font-bold text-white font-display">
                  Social Privacy Audit
                </h3>
              </div>

              {/* Circular Armor Gauge */}
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 90 90">
                  <circle
                    cx="45"
                    cy="45"
                    r="38"
                    className="stroke-[#141F35]"
                    strokeWidth="6"
                    fill="transparent"
                  />
                  <circle
                    cx="45"
                    cy="45"
                    r="38"
                    stroke={armorColor}
                    strokeWidth="6"
                    strokeDasharray={strokeDash}
                    strokeDashoffset={strokeOffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-500 ease-out"
                  />
                </svg>
                <span className="absolute text-xs font-mono font-bold text-white tabular-nums">
                  {auditPercent}%
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4 px-3 py-2 bg-[#10192F] rounded-xl border border-[#1E2C4A] text-xs">
              <span className="text-[#A7B3C9]">Current Armor Level:</span>
              <span className="font-bold" style={{ color: armorColor }}>
                {armorLevel} ({completedCount}/{AUDIT_CHECKLIST.length})
              </span>
            </div>

            {/* Checklist Items */}
            <div className="space-y-2.5">
              {AUDIT_CHECKLIST.map((item) => {
                const isChecked = !!checkedAudit[item.id];
                return (
                  <button
                    key={item.id}
                    onClick={() => handleToggleAudit(item.id)}
                    className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left cc-interactive cursor-pointer ${
                      isChecked
                        ? 'bg-[#0C2029] border-[#69E6B1]/50 text-white'
                        : 'bg-[#10192F] border-[#1E2C4A] text-[#A7B3C9] hover:text-white hover:border-[#53D8FF]/35'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border transition-all duration-200 ${
                        isChecked
                          ? 'bg-[#69E6B1] border-[#69E6B1] text-[#080D1B] scale-105'
                          : 'border-[#1E2C4A] bg-[#080D1B]'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <span className="text-xs leading-relaxed">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </SpotlightCard>

        </div>

        {/* Feature: One-Click Keyword Filter Generator */}
        <div className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/35">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#1E2C4A]">
            <div>
              <span className="text-xs font-mono font-bold text-[#69E6B1] uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Anti-Harassment Word Lists
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-display mt-1">
                One-Click Keyword Filter Presets
              </h3>
              <p className="text-xs sm:text-sm text-[#A7B3C9] mt-1">
                Copy these curated blocklists and paste them directly into your Instagram "Hidden Words" or TikTok "Filter Comments" settings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PRESET_FILTERS.map((preset, idx) => {
              const isCopied = copiedIndex === idx;
              return (
                <SpotlightCard
                  key={preset.name}
                  maxTiltDeg={2}
                  className="bg-[#111B33]/95 border border-[#1E2C4A]/85 rounded-xl p-5 flex flex-col justify-between glow-card"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-bold text-white font-display">
                        {preset.name}
                      </h4>
                      <span className="text-[11px] font-mono text-[#A7B3C9]">
                        {preset.count} words
                      </span>
                    </div>
                    <p className="text-xs text-[#A7B3C9] font-mono bg-[#080D1B] p-3 rounded-lg border border-[#1E2C4A]/70 mb-4 break-words leading-relaxed">
                      {preset.words}
                    </p>
                  </div>

                  <button
                    onClick={() => handleCopyFilter(preset.words, idx)}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#53D8FF]/10 hover:bg-[#53D8FF]/20 text-[#53D8FF] border border-[#53D8FF]/30 text-xs font-semibold cursor-pointer cc-interactive"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-[#69E6B1]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? 'Copied to Clipboard!' : 'Copy Filter List'}</span>
                  </button>
                </SpotlightCard>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
