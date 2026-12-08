import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Flame,
  Gamepad2,
  Lock,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { playSound } from '../utils/audio';
import {
  CHASSIS_FINISHES,
  PHONE_SCENARIOS,
  getFinishById,
  getStageVisualProfile,
} from './phone3d/scenarios';
import { FinishId, StoryStage } from './phone3d/types';

interface Phone2DFallbackProps {
  onTransformCallback?: () => void;
  badgeLabel?: string;
  isLoading3D?: boolean;
}

function hexToCss(hexNum: number): string {
  return `#${hexNum.toString(16).padStart(6, '0')}`;
}

export const Phone2DFallback: React.FC<Phone2DFallbackProps> = ({
  onTransformCallback,
  badgeLabel = 'Lite Interactive',
  isLoading3D = false,
}) => {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [storyStage, setStoryStage] = useState<StoryStage>('hurtful');
  const [finishId, setFinishId] = useState<FinishId>('obsidian');
  const [drawerExpanded, setDrawerExpanded] = useState(true);
  const [hudVisible, setHudVisible] = useState(true);

  const activeScenario = PHONE_SCENARIOS[activeScenarioIdx] ?? PHONE_SCENARIOS[0];
  const stageProfile = getStageVisualProfile(storyStage);
  const activeFinish = getFinishById(finishId);
  const activeData =
    storyStage === 'supportive'
      ? activeScenario.supportive
      : storyStage === 'escalated'
      ? activeScenario.escalated
      : activeScenario.hurtful;

  const badgeAccent =
    storyStage === 'supportive'
      ? '#69E6B1'
      : storyStage === 'escalated'
      ? '#FFB057'
      : storyStage === 'transforming'
      ? '#53D8FF'
      : '#FF7777';

  const handleTransform = () => {
    playSound('transform');
    setStoryStage('transforming');
    window.setTimeout(() => {
      setStoryStage('supportive');
      playSound('actionReport');
      onTransformCallback?.();
    }, 320);
  };

  const handleEscalate = () => {
    playSound('notification');
    setStoryStage('escalated');
  };

  const handleResetStory = () => {
    playSound('uiSecondary');
    setStoryStage('hurtful');
  };

  const handleSwitchScenario = (idx: number) => {
    playSound('simScenario');
    setActiveScenarioIdx(idx);
    setStoryStage('hurtful');
  };

  const handleFinishChange = (id: FinishId) => {
    playSound('uiToggle');
    setFinishId(id);
  };

  const personMatch = activeData.sender.match(/^Person\s+(\d+)/i);
  const avatarText = personMatch
    ? `P${personMatch[1]}`
    : activeData.sender.charAt(0).toUpperCase();

  return (
    <div
      className="relative w-full flex flex-col items-center select-none"
      data-testid="hero-2d-fallback"
      data-scenario={activeScenario.id}
      data-stage={storyStage}
      data-finish={finishId}
    >
      {/* Viewport Container matching exact 3D height for zero CLS */}
      <div className="relative w-full h-[500px] sm:h-[560px] rounded-3xl border border-[#1E2C4A]/75 bg-gradient-to-b from-[#090F20]/90 via-[#070B17]/95 to-[#0B1224]/90 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.8)] overflow-hidden flex items-center justify-center p-4">
        {/* Subtle decorative radial ring (pure CSS gradient, zero blur filter) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 48%, ${stageProfile.accentHex}16 0%, transparent 62%)`,
          }}
        />

        {/* Top HUD Row */}
        {hudVisible ? (
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none z-10">
            <div className="max-w-[235px] sm:max-w-[260px] bg-[#090F1E]/95 border border-[#1E2C4A]/85 rounded-xl px-3 py-2 shadow-xl">
              <div className="flex items-center gap-2 text-[11px] font-semibold mb-0.5">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: stageProfile.accentHex }}
                />
                <span style={{ color: stageProfile.accentHex }}>{stageProfile.statusText}</span>
                <span aria-hidden="true" className="text-[#A7B3C9]">·</span>
                <span className="text-[#A7B3C9] font-mono">
                  {isLoading3D ? 'Loading 3D' : badgeLabel}
                </span>
              </div>
              <p className="text-[11px] text-[#E2E8F0] leading-snug">{stageProfile.summaryText}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                playSound('uiToggle');
                setHudVisible(false);
              }}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#090F1E]/95 hover:bg-[#111B33] border border-[#1E2C4A]/85 text-[11px] font-medium text-[#A7B3C9] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label="Hide phone viewport overlays"
            >
              <span>Zen View</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              playSound('uiToggle');
              setHudVisible(true);
            }}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090F1E]/95 hover:bg-[#111B33] border border-[#1E2C4A]/85 text-[11px] font-semibold text-[#53D8FF] cursor-pointer z-10 whitespace-nowrap"
            aria-label="Show phone viewport overlays"
          >
            <span>Show HUD</span>
          </button>
        )}

        {/* Lightweight 2D Smartphone Chassis */}
        <div
          className="relative w-[240px] sm:w-[252px] scale-[0.90] sm:scale-[0.92] mt-3 rounded-[34px] p-[6px] shadow-[0_22px_50px_-14px_rgba(0,0,0,0.9)] transition-colors duration-200"
          style={{
            background: `linear-gradient(145deg, ${hexToCss(activeFinish.rimColor)}, #0d1528 55%, ${hexToCss(activeFinish.bodyColor)})`,
            border: `1.5px solid ${hexToCss(activeFinish.accentColor)}55`,
          }}
        >
          <div className="rounded-[28px] bg-[#080F1E] px-3.5 pt-3 pb-4 border border-white/[0.06]">
            {/* Status bar & Dynamic Island */}
            <div className="flex items-center justify-between text-[10px] font-semibold text-slate-300 mb-2.5">
              <span>9:41</span>
              <span className="w-16 h-3.5 rounded-full bg-[#03060E] border border-white/10 inline-flex items-center justify-end pr-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#53D8FF]" />
              </span>
              <span className="font-mono text-[9px]" style={{ color: badgeAccent }}>
                5G
              </span>
            </div>

            {/* App header */}
            <div className="mb-2">
              <p className="text-[11px] font-extrabold tracking-wider text-white">CLEARCLICK</p>
              <p className="text-[9px] font-bold uppercase tracking-wider" style={{ color: badgeAccent }}>
                {activeScenario.contextTag}
              </p>
            </div>

            {/* Safety Score Bar */}
            <div className="rounded-xl bg-white/[0.05] px-2.5 py-2 mb-2.5">
              <div className="flex items-center justify-between text-[9px] mb-1">
                <span className="text-[#A7B3C9] font-semibold">SAFETY SCORE</span>
                <span className="font-bold" style={{ color: badgeAccent }}>
                  {activeData.impactScore}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-[width,background-color] duration-300"
                  style={{
                    width: `${Math.max(8, activeData.impactScore)}%`,
                    backgroundColor: badgeAccent,
                  }}
                />
              </div>
            </div>

            {/* Scenario Thread Card */}
            <div
              className="rounded-2xl p-3 mb-2.5 border transition-colors duration-200"
              style={{
                backgroundColor:
                  storyStage === 'supportive'
                    ? 'rgba(15, 42, 54, 0.9)'
                    : storyStage === 'escalated'
                    ? 'rgba(48, 18, 28, 0.9)'
                    : 'rgba(22, 28, 48, 0.9)',
                borderColor: badgeAccent,
              }}
            >
              <div className="flex items-center gap-2 pb-2 mb-2 border-b border-white/10">
                <span
                  className="w-6 h-6 rounded-full text-[10px] font-extrabold text-[#080D1B] flex items-center justify-center shrink-0"
                  style={{ backgroundColor: badgeAccent }}
                >
                  {avatarText}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-white truncate">{activeData.sender}</p>
                  <p className="text-[9px] text-[#A7B3C9] truncate">{activeData.handle}</p>
                </div>
              </div>

              <div className="text-[11px] font-semibold text-slate-100 leading-snug space-y-0.5 mb-2.5">
                {activeData.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              {activeData.replyLine && (
                <p className="text-[10px] font-medium text-[#FFD4C9] bg-[#FF7757]/20 border border-[#FF7757] rounded-lg px-2 py-1 mb-2">
                  {activeData.replyLine}
                </p>
              )}

              <div
                className="rounded-lg px-2 py-1 text-center text-[9px] font-extrabold text-[#07101F] uppercase tracking-wide"
                style={{ backgroundColor: badgeAccent }}
              >
                {activeData.actionTag}
              </div>
            </div>

            {/* Insight snippet */}
            <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-2.5 py-2 text-[10px] text-[#CBD5E1] leading-snug">
              <p className="text-[9px] font-bold text-[#53D8FF] uppercase mb-0.5">
                SafeNet Defence Insight
              </p>
              <p>
                {storyStage === 'supportive'
                  ? '57% of harassment stops quickly when a peer ally steps in calmly.'
                  : storyStage === 'escalated'
                  ? 'Public clapbacks boost engagement signals and fuel viral piling.'
                  : 'Pause 10s, save uncropped proof, and activate Ally Shield.'}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Primary Action Strip */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#090F1E]/96 border border-[#1E2C4A]/90 rounded-full p-1.5 shadow-2xl z-10 max-w-[96%] overflow-x-auto">
          {storyStage !== 'supportive' ? (
            <button
              type="button"
              onClick={handleTransform}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-[#53D8FF] to-[#69E6B1] hover:opacity-95 text-[#060B18] font-bold text-xs rounded-full transition-opacity cursor-pointer whitespace-nowrap"
              aria-label="Activate Ally Shield and transform into kindness"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Ally Shield</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleResetStory}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#69E6B1]/20 hover:bg-[#69E6B1]/30 text-[#69E6B1] font-semibold text-xs rounded-full transition-colors cursor-pointer whitespace-nowrap"
              aria-label="Replay scenario from incoming message"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>
          )}

          {storyStage === 'hurtful' && (
            <button
              type="button"
              onClick={handleEscalate}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF7757]/15 hover:bg-[#FF7757]/25 border border-[#FF7757]/40 text-[#FFB057] font-semibold text-xs rounded-full transition-colors cursor-pointer whitespace-nowrap"
              aria-label="Simulate what happens if you retaliate"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Retaliate?</span>
            </button>
          )}

          {storyStage === 'escalated' && (
            <button
              type="button"
              onClick={handleResetStory}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111B33] hover:bg-[#1A2642] text-[#CBD5E1] font-semibold text-xs rounded-full transition-colors cursor-pointer whitespace-nowrap"
              aria-label="Reset escalated thread"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          <div className="h-4 w-px bg-[#1E2C4A] shrink-0" />

          <button
            type="button"
            onClick={() => {
              playSound('uiToggle');
              setDrawerExpanded((prev) => !prev);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-[#A7B3C9] hover:text-white hover:bg-[#111B33] transition-colors cursor-pointer shrink-0"
            aria-expanded={drawerExpanded}
            aria-label={drawerExpanded ? 'Collapse studio dock' : 'Expand studio dock'}
          >
            {drawerExpanded ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Unified Studio Dock Below Viewport */}
      {drawerExpanded && (
        <div
          className="w-full mt-3 rounded-2xl bg-[#0B1224]/95 border border-[#1E2C4A]/85 p-3.5 space-y-3 shadow-xl shadow-black/50"
          data-testid="hero-2d-studio-dock"
        >
          <div className="grid grid-cols-3 gap-2">
            {PHONE_SCENARIOS.map((sc, idx) => {
              const isActive = activeScenarioIdx === idx;
              return (
                <button
                  type="button"
                  key={sc.id}
                  onClick={() => handleSwitchScenario(idx)}
                  aria-pressed={isActive}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#141F35] border-[#53D8FF] text-white shadow-sm'
                      : 'bg-[#090F1E] border-[#1E2C4A] text-[#A7B3C9] hover:text-white hover:border-[#53D8FF]/40'
                  }`}
                >
                  {sc.icon === 'chat' && <MessageSquare className="w-3.5 h-3.5 text-[#53D8FF]" />}
                  {sc.icon === 'gaming' && <Gamepad2 className="w-3.5 h-3.5 text-[#8B7CFF]" />}
                  {sc.icon === 'leak' && <Lock className="w-3.5 h-3.5 text-[#FF7777]" />}
                  <span className="truncate">{sc.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1E2C4A]/70">
            <div className="flex items-center gap-2 text-[11px]">
              <span className="font-semibold text-[#A7B3C9]">Chassis Finish:</span>
              <span className="font-mono text-white">{activeFinish.label}</span>
            </div>

            <div className="flex items-center gap-2">
              {CHASSIS_FINISHES.map((fin) => {
                const isFin = finishId === fin.id;
                return (
                  <button
                    type="button"
                    key={fin.id}
                    onClick={() => handleFinishChange(fin.id)}
                    aria-label={`Select ${fin.label} titanium finish`}
                    aria-pressed={isFin}
                    title={fin.label}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-transform cursor-pointer ${
                      isFin ? 'border-white scale-110' : 'border-[#1E2C4A] hover:scale-105'
                    }`}
                    style={{ backgroundColor: fin.swatchHex }}
                  >
                    {isFin && <Sparkles className="w-2.5 h-2.5 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
