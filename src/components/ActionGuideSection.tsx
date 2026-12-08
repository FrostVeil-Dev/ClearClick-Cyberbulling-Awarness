import React, { useState } from 'react';
import {
  PauseCircle,
  ShieldOff,
  Camera,
  UserX,
  MessageCircleHeart,
  CheckCircle2,
  ChevronRight,
  ShieldAlert,
  Sparkles,
  Users
} from 'lucide-react';
import { ACTION_STEPS } from '../data/contentData';
import { playSound } from '../utils/audio';
import { SpotlightButton, SpotlightCard } from './InteractiveSurface';

const stepIcons = [
  <PauseCircle key="1" className="w-6 h-6 text-[#53D8FF]" />,
  <ShieldOff key="2" className="w-6 h-6 text-[#FF7777]" />,
  <Camera key="3" className="w-6 h-6 text-[#8B7CFF]" />,
  <UserX key="4" className="w-6 h-6 text-[#69E6B1]" />,
  <MessageCircleHeart key="5" className="w-6 h-6 text-[#53D8FF]" />
];

export const ActionGuideSection: React.FC = () => {
  const [selectedStepIndex, setSelectedStepIndex] = useState(0);

  const currentStep = ACTION_STEPS[selectedStepIndex];

  const handleStepClick = (index: number) => {
    playSound('actionSelect');
    setSelectedStepIndex(index);
  };

  return (
    <section id="action-guide" className="py-24 bg-[#0A1021]/92 border-t border-[#1E2C4A]/60 cc-section-edge relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 cc-header-stagger">
          <p className="text-xs uppercase tracking-widest text-[#69E6B1] font-mono font-semibold mb-3">
            Practical Emergency Playbook
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
            WHEN IT HAPPENS, KNOW WHAT TO DO.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B3C9] leading-relaxed">
            Harassment triggers an instinct to strike back or retreat into silence. Follow this tested 5-step protocol to protect yourself, preserve evidence, and defuse toxicity.
          </p>
        </div>

        {/* Interactive 5-Step Journey Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          
          {/* Left Column: Interactive Step Navigator */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold text-[#A7B3C9] uppercase tracking-wider font-mono mb-2">
              Action Journey (Click Steps to Inspect)
            </p>

            {ACTION_STEPS.map((step, idx) => {
              const isSelected = selectedStepIndex === idx;

              return (
                <SpotlightButton
                  key={step.stepNumber}
                  type="button"
                  tilt={false}
                  onClick={() => handleStepClick(idx)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left cc-interactive cursor-pointer ${
                    isSelected
                      ? 'bg-[#111B33] border-[#53D8FF]/80 shadow-lg shadow-[#53D8FF]/10 text-white'
                      : 'bg-[#0D1528]/95 border-[#1E2C4A]/85 text-[#A7B3C9] hover:bg-[#10192E] hover:text-white hover:border-[#53D8FF]/40'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2.5 rounded-lg transition-colors duration-200 ${isSelected ? 'bg-[#53D8FF]/18 text-[#53D8FF]' : 'bg-[#080D1B] text-[#A7B3C9]'}`}>
                      {stepIcons[idx]}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#53D8FF]">
                        Step {step.stepNumber}
                      </span>
                      <h3 className="text-base font-bold text-white font-display">
                        {step.title.split('—')[0]}
                      </h3>
                      <p className="text-xs text-[#A7B3C9] truncate max-w-[220px]">
                        {step.tagline}
                      </p>
                    </div>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isSelected ? 'text-[#53D8FF] translate-x-1' : 'text-[#1E2C4A]'}`} />
                </SpotlightButton>
              );
            })}
          </div>

          {/* Right Column: Active Step In-Depth Card */}
          <SpotlightCard
            tilt={false}
            className="lg:col-span-7 bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/45 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-10 -right-10 w-80 h-80 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(83, 216, 255, 0.06) 0%, transparent 70%)'
              }}
            />

            <div key={currentStep.stepNumber} className="cc-panel-swap">
              <div className="flex items-center gap-2 mb-3 text-xs font-mono font-bold text-[#53D8FF] uppercase">
                <span>Detailed Execution Protocol</span>
                <span>·</span>
                <span>Step {currentStep.stepNumber} of 05</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 font-display">
                {currentStep.title}
              </h3>

              <p className="text-sm font-medium text-[#69E6B1] mb-6">
                {currentStep.tagline}
              </p>

            <div className="mb-6">
              <p className="text-xs font-semibold text-[#A7B3C9] uppercase tracking-wider mb-2">
                Why this step is critical
              </p>
              <p className="text-sm text-[#F4F7FF] leading-relaxed">
                {currentStep.description}
              </p>
            </div>

            {/* Practical Checklist Tips */}
            <div className="mb-6 bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/80">
              <p className="text-xs font-bold text-[#53D8FF] uppercase tracking-wider mb-3">
                Action Checklist
              </p>
              <ul className="space-y-2.5">
                {currentStep.practicalTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-[#F4F7FF]">
                    <CheckCircle2 className="w-4 h-4 text-[#69E6B1] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Real World Concrete Action Example */}
            <div className="bg-[#090F1E] p-4 rounded-xl border border-[#1E2C4A]/80">
              <p className="text-[11px] font-bold text-[#FF7777] uppercase tracking-wider mb-1">
                Concrete Script / Example
              </p>
              <p className="text-xs text-[#A7B3C9] italic leading-relaxed">
                “{currentStep.exampleAction}”
              </p>
            </div>
            </div>

          </SpotlightCard>

        </div>

        {/* Separate Dedicated Section: The Responsible Bystander (Upstander) Guide */}
        <div className="bg-gradient-to-br from-[#0B1224] to-[#0E172D] border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-10 shadow-2xl shadow-black/50 relative overflow-hidden">
          <div className="max-w-3xl mb-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#69E6B1] mb-3">
              <span>Upstander Mobilization</span>
              <span aria-hidden="true" className="text-[#A7B3C9]">·</span>
              <span className="text-[#A7B3C9] font-normal normal-case">Peer Intervention Framework</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display mb-3">
              IF YOU SEE SOMEONE BEING CYBERBULLIED
            </h3>
            <p className="text-lg sm:text-xl font-bold text-[#53D8FF] italic mb-3">
              “YOU DON’T HAVE TO BE THE VICTIM TO MAKE A DIFFERENCE.”
            </p>
            <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed">
              When peers remain silent, bullies interpret that silence as tacit social approval. A single compassionate private message or platform report can completely break a victim’s isolation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: 'Refuse to Like or Share',
                desc: 'Never give algorithmic engagement, likes, or shares to cruel posts or mocking memes.',
                icon: <ShieldOff className="w-4 h-4 text-[#FF7777]" />
              },
              {
                title: 'Avoid Joining Group Attacks',
                desc: 'Resist peer pressure to comment laughing emojis or echo cruel roasts in group threads.',
                icon: <UserX className="w-4 h-4 text-[#8B7CFF]" />
              },
              {
                title: 'Reach Out Privately',
                desc: 'Send a quiet direct message: "Hey, I saw what they said. You didn’t deserve that and I have your back."',
                icon: <MessageCircleHeart className="w-4 h-4 text-[#69E6B1]" />
              },
              {
                title: 'Report Harmful Content',
                desc: 'Use in-app tools to flag harassment and request server moderators remove toxic posts.',
                icon: <ShieldAlert className="w-4 h-4 text-[#53D8FF]" />
              },
              {
                title: 'Encourage Trusted Adults',
                desc: 'Gently accompany your peer to speak with a school counselor, favorite teacher, or parent.',
                icon: <Users className="w-4 h-4 text-[#8B7CFF]" />
              },
              {
                title: 'Create Digital Inclusion',
                desc: 'Actively invite excluded peers into positive gaming lobbies, study groups, and team activities.',
                icon: <Sparkles className="w-4 h-4 text-[#69E6B1]" />
              }
            ].map((item, i) => (
              <SpotlightCard
                key={i}
                maxTiltDeg={2.2}
                className="bg-[#080D1B]/72 p-4 rounded-xl border border-[#1E2C4A]/85 glow-card"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-lg bg-[#141F35]">
                    {item.icon}
                  </div>
                  <h4 className="text-sm font-bold text-white font-display">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs text-[#A7B3C9] leading-relaxed">
                  {item.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
