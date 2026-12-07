import React, { useState } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Award,
  BookOpen,
  MessageSquare,
  Users,
  Eye,
  Check
} from 'lucide-react';
import { SIMULATOR_SCENARIOS } from '../data/contentData';
import { calculateSimulatorScore, SimulatorResult } from '../utils/logic';
import { playSound } from '../utils/audio';
import { SmoothCollapse } from './SmoothCollapse';
import { MagneticButton, SpotlightCard } from './InteractiveSurface';

export const ScenarioSimulator: React.FC = () => {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [hasSubmittedCurrent, setHasSubmittedCurrent] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const scenario = SIMULATOR_SCENARIOS[currentScenarioIndex];
  const totalScenarios = SIMULATOR_SCENARIOS.length;
  const currentAnswerId = selectedAnswers[scenario?.id];

  const handleSelectOption = (optionId: string) => {
    if (hasSubmittedCurrent) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [scenario.id]: optionId
    });
    setHasSubmittedCurrent(true);

    const option = scenario.options.find((o) => o.id === optionId);
    if (option?.isOptimal) {
      playSound('simOptimal');
    } else {
      playSound('simResponse');
    }
  };

  const handleNext = () => {
    if (currentScenarioIndex < totalScenarios - 1) {
      playSound('simTransition');
      setCurrentScenarioIndex(currentScenarioIndex + 1);
      setHasSubmittedCurrent(false);
    } else {
      setIsFinished(true);
      playSound('simResult');
    }
  };

  const handleRestart = () => {
    playSound('uiSecondary');
    setSelectedAnswers({});
    setCurrentScenarioIndex(0);
    setHasSubmittedCurrent(false);
    setIsFinished(false);
  };

  const chosenOption = scenario?.options.find((o) => o.id === currentAnswerId);

  // Calculate current running score
  const currentRunningScore = Object.entries(selectedAnswers).reduce((sum, [scenarioId, optId]) => {
    const sc = SIMULATOR_SCENARIOS.find((s) => s.id === Number(scenarioId));
    const opt = sc?.options.find((o) => o.id === optId);
    return sum + (opt?.score || 0);
  }, 0);

  const result: SimulatorResult = isFinished
    ? calculateSimulatorScore(selectedAnswers, SIMULATOR_SCENARIOS)
    : {
        totalScore: currentRunningScore,
        maxScore: 125,
        percentage: Math.round((currentRunningScore / 125) * 100),
        optimalCount: 0,
        totalScenarios,
        grade: 'developing',
        summary: ''
      };

  return (
    <section id="simulator" className="py-24 bg-[#080D1B]/94 border-t border-[#1E2C4A]/60 cc-section-edge relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header (Anti-Slop Clean Editorial) */}
        <div className="text-center max-w-3xl mx-auto mb-14 cc-header-stagger">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#53D8FF] mb-3">
            <span>Ethical Decision Simulator</span>
            <span aria-hidden="true" className="text-[#A7B3C9]">·</span>
            <span className="text-[#A7B3C9] font-normal normal-case">5 Realistic Dilemmas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-display" style={{ textWrap: 'balance' }}>
            WHAT WOULD YOU DO?
          </h2>
          <p className="text-base text-[#A7B3C9] leading-relaxed">
            Test your real-world instincts in authentic digital dilemmas. Step into the shoes of students facing cyberbullying, and discover the power of thoughtful decisions.
          </p>
        </div>

        {!isFinished ? (
          /* Active Scenario Card */
          <SpotlightCard
            tilt={false}
            className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-10 shadow-2xl shadow-black/50 relative overflow-hidden"
          >
            
            {/* Top Stepper & Live Score Counter */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-[#1E2C4A]">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#53D8FF] font-mono font-bold uppercase tracking-wider mb-1">
                  <span>Scenario {currentScenarioIndex + 1} of {totalScenarios}</span>
                  <span aria-hidden="true" className="text-[#A7B3C9]">·</span>
                  <span className="text-[#A7B3C9] normal-case">{scenario.context}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
                  {scenario.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-[11px] font-mono uppercase text-[#A7B3C9]">Score</p>
                  <p className="text-lg font-bold font-mono text-[#53D8FF] tabular-nums">
                    {currentRunningScore} <span className="text-xs text-[#A7B3C9]">/ 125</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Stepper Progress Bar */}
            <div className="w-full bg-[#141F35] h-1.5 rounded-full mb-8 overflow-hidden">
              <div
                className="w-full bg-gradient-to-r from-[#53D8FF] via-[#8B7CFF] to-[#69E6B1] h-full origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ transform: `scaleX(${(currentScenarioIndex + (hasSubmittedCurrent ? 1 : 0.5)) / totalScenarios})` }}
              />
            </div>

            {/* Active Scenario Body */}
            <div key={scenario.id} className="cc-panel-swap">
              {/* Realistic Digital Platform Mockup Window */}
              <div className="bg-[#0C1325] border border-[#1E2C4A] rounded-xl p-5 sm:p-6 mb-8 relative">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.06] text-xs font-mono text-[#A7B3C9]">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF7777]/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#EAB308]/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#69E6B1]/60" />
                    <span className="ml-2 text-white font-semibold">{scenario.context}</span>
                  </div>
                  <span>Incident in Progress</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#1E2C4A] text-[#53D8FF] flex items-center justify-center font-bold text-sm shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-[#FF7777] font-semibold uppercase tracking-wider mb-1">
                      Observed Scenario
                    </p>
                    <p className="text-base sm:text-lg text-[#F4F7FF] leading-relaxed font-normal">
                      {scenario.situation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Options List */}
              <div className="space-y-3.5 mb-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A7B3C9] font-mono">
                  Choose your response as a bystander or peer:
                </p>
                {scenario.options.map((option) => {
                  const isSelected = currentAnswerId === option.id;

                  let optionStyle = 'bg-[#141F35] border-[#1E2C4A] text-[#F4F7FF] hover:border-[#53D8FF]/40 hover:bg-[#18253F]';
                  if (hasSubmittedCurrent) {
                    if (option.isOptimal) {
                      optionStyle = 'bg-[#0D242E] border-[#69E6B1] text-white';
                    } else if (isSelected && !option.isOptimal) {
                      optionStyle = 'bg-[#29141D] border-[#FF7777] text-white';
                    } else {
                      optionStyle = 'bg-[#0F172A] border-[#1E2C4A] text-[#A7B3C9] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleSelectOption(option.id)}
                      disabled={hasSubmittedCurrent}
                      className={`w-full flex items-start gap-4 p-4 rounded-xl border text-left cc-interactive cursor-pointer ${optionStyle}`}
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#080D1B] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border border-[#1E2C4A]">
                        {option.id.slice(-1).toUpperCase()}
                      </span>
                      <span className="text-sm sm:text-base leading-relaxed flex-1 font-medium">
                        {option.text}
                      </span>
                      {hasSubmittedCurrent && option.isOptimal && (
                        <CheckCircle2 className="w-5 h-5 text-[#69E6B1] shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Educational Feedback (Smooth Reveal) */}
              <SmoothCollapse isOpen={Boolean(hasSubmittedCurrent && chosenOption)}>
                {chosenOption && (
                  <div className="space-y-6">
                    <div className="p-6 rounded-xl bg-[#0B1426] border border-[#1E2C4A] space-y-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded-md ${
                            chosenOption.isOptimal
                              ? 'bg-[#69E6B1]/20 text-[#69E6B1] border border-[#69E6B1]/40'
                              : 'bg-[#FF7777]/20 text-[#FF7777] border border-[#FF7777]/40'
                          }`}
                        >
                          {chosenOption.isOptimal ? '✓ Optimal Upstander Choice (+25 pts)' : `Constructive Alternative (+${chosenOption.score} pts)`}
                        </span>
                      </div>

                      <p className="text-sm text-[#F4F7FF] leading-relaxed">
                        {chosenOption.explanation}
                      </p>

                      <div className="pt-3 border-t border-[#1E2C4A]/60 flex items-start gap-2 text-xs text-[#53D8FF]">
                        <BookOpen className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>
                          <strong>Key Insight:</strong> {chosenOption.learningTakeaway}
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <MagneticButton
                        type="button"
                        maxOffsetPx={3.5}
                        onClick={handleNext}
                        className="flex items-center gap-2 px-6 py-3 bg-[#53D8FF] hover:bg-[#6be0ff] text-[#080D1B] font-bold text-sm rounded-xl shadow-lg shadow-[#53D8FF]/25 cursor-pointer"
                      >
                        <span>{currentScenarioIndex < totalScenarios - 1 ? 'Next Scenario' : 'View Final Results'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </MagneticButton>
                    </div>
                  </div>
                )}
              </SmoothCollapse>
            </div>

          </SpotlightCard>
        ) : (
          /* Final Summary Screen */
          <div className="bg-[#10182A] border border-[#1E2C4A] rounded-2xl p-8 sm:p-12 shadow-2xl text-center relative overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-2xl bg-[#53D8FF]/10 border border-[#53D8FF]/30 mx-auto flex items-center justify-center text-[#53D8FF] mb-6">
              <Award className="w-10 h-10" />
            </div>

            <p className="text-xs uppercase font-mono font-bold tracking-widest text-[#53D8FF] mb-2">
              Simulator Completed
            </p>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-display mb-3">
              {result.percentage >= 80 ? 'Exemplary Digital Ally!' : (result.percentage >= 50 ? 'Proficient Upstander' : 'Developing Digital Citizen')}
            </h3>

            <div className="inline-flex items-center gap-4 bg-[#141F35] px-6 py-3.5 rounded-xl border border-[#1E2C4A] mb-6">
              <span className="text-3xl font-extrabold font-display text-white tabular-nums">
                {result.totalScore} / {result.maxScore}
              </span>
              <span className="text-sm font-semibold text-[#69E6B1]">
                ({result.optimalCount} of {result.totalScenarios} Optimal Decisions)
              </span>
            </div>

            <p className="text-base text-[#A7B3C9] max-w-xl mx-auto leading-relaxed mb-8">
              {result.summary}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={handleRestart}
                className="flex items-center gap-2 px-6 py-3.5 bg-[#141F35] hover:bg-[#1A2846] text-white border border-[#1E2C4A] font-semibold text-sm rounded-xl transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-[#53D8FF]" />
                <span>Replay Scenarios</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
