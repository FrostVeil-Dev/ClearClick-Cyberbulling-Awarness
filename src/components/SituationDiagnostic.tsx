import React, { useState } from 'react';
import {
  HelpCircle,
  AlertTriangle,
  CheckCircle,
  ShieldAlert,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Info,
  ExternalLink
} from 'lucide-react';
import { playSound } from '../utils/audio';
import { SpotlightCard } from './InteractiveSurface';

interface DiagnosticQuestion {
  id: string;
  question: string;
  hint: string;
  options: {
    label: string;
    value: number; // 0 (low risk/healthy), 1 (borderline/contextual), 2 (high risk/bullying indicator)
    description: string;
  }[];
}

const QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'frequency',
    question: 'How often does this behavior occur?',
    hint: 'Frequency and pattern are key legal and psychological markers.',
    options: [
      {
        label: 'Single / Isolated Incident',
        value: 0,
        description: 'Happened once during a heated moment or one-off misunderstanding.'
      },
      {
        label: 'Occasional / Unpredictable',
        value: 1,
        description: 'Happened 2–3 times over a few weeks or follows specific events.'
      },
      {
        label: 'Persistent & Repeated',
        value: 2,
        description: 'Ongoing pattern over days, weeks, or across multiple platforms.'
      }
    ]
  },
  {
    id: 'intent',
    question: 'What is the apparent tone and intent?',
    hint: 'Examine whether mutual respect still exists beneath the conflict.',
    options: [
      {
        label: 'Mutual Teasing with Equal Respect',
        value: 0,
        description: 'Both parties joke back and forth without fear or genuine distress.'
      },
      {
        label: 'Heated Argument or Frustration',
        value: 1,
        description: 'Emotional conflict about a specific event, but not intended to destroy self-worth.'
      },
      {
        label: 'Deliberate Cruelty, Humiliation or Intimidation',
        value: 2,
        description: 'Intentional cruelty, insults about appearance/identity, or threatening messages.'
      }
    ]
  },
  {
    id: 'power',
    question: 'Is there an imbalance of power or mobbing?',
    hint: 'Power imbalances make it feel impossible for the target to defend themselves.',
    options: [
      {
        label: 'Equal 1-on-1 Dynamic',
        value: 0,
        description: 'Two peers can speak equally and walk away whenever they want.'
      },
      {
        label: 'Subtle Social Pressure',
        value: 1,
        description: 'One person has slightly more social standing or group influence.'
      },
      {
        label: 'Severe Imbalance (Dogpiling / Anon / Doxxing)',
        value: 2,
        description: 'Multiple people targeting one, burner accounts, or sharing private photos/secrets.'
      }
    ]
  },
  {
    id: 'impact',
    question: 'What is the impact on the person being targeted?',
    hint: 'How the recipient experiences the behavior is the ultimate test.',
    options: [
      {
        label: 'Mild Annoyance or Disagreement',
        value: 0,
        description: 'Not losing sleep, not afraid of opening apps, feels able to respond.'
      },
      {
        label: 'Noticeable Stress or Uncertainty',
        value: 1,
        description: 'Feeling uneasy, wondering if friends are turning against them.'
      },
      {
        label: 'Significant Distress, Fear, or Withdrawal',
        value: 2,
        description: 'Dreading notifications, crying, avoiding school, or feeling hopeless.'
      }
    ]
  }
];

export const SituationDiagnostic: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentStep, setCurrentStep] = useState(0);

  const totalQuestions = QUESTIONS.length;
  const currentQ = QUESTIONS[currentStep];
  const isComplete = Object.keys(answers).length === totalQuestions;

  const handleSelect = (qId: string, val: number) => {
    const newAnswers = { ...answers, [qId]: val };
    setAnswers(newAnswers);

    if (currentStep < totalQuestions - 1) {
      playSound('understandCard');
      setCurrentStep(currentStep + 1);
    } else {
      playSound('understandComplete');
    }
  };

  const handleReset = () => {
    playSound('uiSecondary');
    setAnswers({});
    setCurrentStep(0);
  };

  // Evaluate result
  const totalScore = Object.values(answers).reduce((sum, v) => sum + v, 0);

  let verdict = {
    title: 'Interpersonal Disagreement or Awkward Interaction',
    color: '#69E6B1',
    badge: 'Low Risk',
    summary:
      'This situation appears to be an isolated interpersonal conflict, mutual misunderstanding, or boundary clash rather than systematic cyberbullying. Healthy online interactions can sometimes get tense.',
    actionHeader: 'Constructive Resolution Steps',
    actions: [
      'Take a 24-hour break from the chat to let tempers cool down.',
      'Communicate clearly: "Hey, that comment didn’t feel good to me. Please don’t say that again."',
      'If the behavior continues after you establish boundaries, re-evaluate as repeated behavior.'
    ]
  };

  if (totalScore >= 6) {
    verdict = {
      title: 'High-Probability Cyberbullying or Severe Harassment',
      color: '#FF7777',
      badge: 'Action Needed',
      summary:
        'The combination of repetition, cruel intent, power imbalance, and deep emotional distress strongly indicates cyberbullying. This goes beyond a regular disagreement and warrants immediate protective intervention.',
      actionHeader: 'Immediate Protective Protocol',
      actions: [
        'Do NOT reply or strike back—bullies feed on retaliatory anger.',
        'Take full uncropped screenshots showing date, timestamps, and usernames before any content is deleted.',
        'Block and report accounts on the platform immediately.',
        'Show the evidence to a trusted adult (parent, school counselor, or teacher) today.'
      ]
    };
  } else if (totalScore >= 3) {
    verdict = {
      title: 'Borderline Toxicity / Emerging Pattern',
      color: '#53D8FF',
      badge: 'Caution Advised',
      summary:
        'This incident exhibits warning signs of escalating hostility. While it may not yet meet the strict definition of sustained cyberbullying, it is unsupportive and causes genuine distress.',
      actionHeader: 'De-escalation & Monitoring Protocol',
      actions: [
        'Document the messages privately just in case the behavior continues.',
        'Establish a firm boundary in writing once, then disengage.',
        'Confide in a close peer or family member so you do not carry the stress alone.',
        'Consider muting or restricting the user rather than engaging in group drama.'
      ]
    };
  }

  return (
    <SpotlightCard
      tilt={false}
      className="bg-[#10182A]/95 border border-[#1E2C4A] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/35 relative overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#1E2C4A]">
        <div>
          <span className="text-xs font-mono font-bold text-[#53D8FF] uppercase tracking-wider flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" />
            Quick Situation Evaluator
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-display mt-1">
            Is It Cyberbullying or a Heated Argument?
          </h3>
        </div>
        <button
          onClick={handleReset}
          className="text-xs font-mono text-[#A7B3C9] hover:text-[#53D8FF] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Diagnostic</span>
        </button>
      </div>

      {!isComplete ? (
        <div key={currentStep} className="cc-panel-swap">
          {/* Question Stepper Indicator */}
          <div className="flex items-center gap-2 mb-6">
            {QUESTIONS.map((q, idx) => (
              <div
                key={q.id}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  idx < currentStep
                    ? 'bg-[#53D8FF]'
                    : idx === currentStep
                    ? 'bg-gradient-to-r from-[#53D8FF] to-[#8B7CFF]'
                    : 'bg-[#141F35]'
                }`}
              />
            ))}
          </div>

          <div className="mb-6">
            <span className="text-xs text-[#A7B3C9] font-mono">
              Step {currentStep + 1} of {totalQuestions}
            </span>
            <h4 className="text-lg sm:text-xl font-bold text-white font-display mt-1">
              {currentQ.question}
            </h4>
            <p className="text-xs sm:text-sm text-[#A7B3C9] mt-1">
              {currentQ.hint}
            </p>
          </div>

          {/* Option Choices */}
          <div className="space-y-3 mb-6">
            {currentQ.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelect(currentQ.id, opt.value)}
                className="w-full text-left p-4 rounded-xl bg-[#141F35] border border-[#1E2C4A] hover:border-[#53D8FF]/50 hover:bg-[#18253F] cc-interactive cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-white group-hover:text-[#53D8FF] transition-colors">
                      {opt.label}
                    </p>
                    <p className="text-xs text-[#A7B3C9] mt-1 leading-relaxed">
                      {opt.description}
                    </p>
                  </div>
                  <span className="w-5 h-5 rounded-full border border-[#1E2C4A] flex items-center justify-center text-xs text-[#A7B3C9] group-hover:border-[#53D8FF] group-hover:text-[#53D8FF] group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5">
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Evaluation Result Card */
        <div className="space-y-6 animate-in fade-in-50 duration-300">
          <div
            className="p-6 rounded-2xl border"
            style={{
              backgroundColor: `${verdict.color}0D`,
              borderColor: `${verdict.color}40`
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs font-mono font-bold uppercase px-2.5 py-0.5 rounded-md"
                style={{
                  backgroundColor: `${verdict.color}20`,
                  color: verdict.color
                }}
              >
                {verdict.badge}
              </span>
              <span className="text-xs text-[#A7B3C9] font-mono">
                Evaluated across 4 legal & psychological dimensions
              </span>
            </div>

            <h4
              className="text-xl sm:text-2xl font-extrabold font-display mb-3"
              style={{ color: verdict.color }}
            >
              {verdict.title}
            </h4>

            <p className="text-sm sm:text-base text-[#F4F7FF] leading-relaxed mb-6">
              {verdict.summary}
            </p>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <p className="text-xs uppercase font-mono font-bold tracking-wider text-white">
                {verdict.actionHeader}
              </p>
              <div className="space-y-2">
                {verdict.actions.map((act, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E2E8F0]">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                      style={{ backgroundColor: verdict.color }}
                    />
                    <span>{act}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-[#A7B3C9]">
              Remember: When in doubt, talking to a school counselor, parent, or calling a helpline is always safe.
            </p>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#141F35] hover:bg-[#1A2846] text-white border border-[#1E2C4A] rounded-xl text-xs font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#53D8FF]" />
              <span>Evaluate Another Incident</span>
            </button>
          </div>
        </div>
      )}
    </SpotlightCard>
  );
};
