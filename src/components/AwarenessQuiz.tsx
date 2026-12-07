import React, { useState } from 'react';
import {
  CheckSquare,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Trophy,
  Shield,
  HelpCircle,
  Lightbulb,
  Check,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/contentData';
import { calculateQuizScore, QuizResult } from '../utils/logic';
import { playSound } from '../utils/audio';
import { SmoothCollapse } from './SmoothCollapse';
import { MagneticButton, SpotlightCard } from './InteractiveSurface';

export const AwarenessQuiz: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const question = QUIZ_QUESTIONS[currentQuestionIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentAnswer = selectedAnswers[question?.id];

  const handleSelectOption = (optionId: string) => {
    if (showExplanation) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [question.id]: optionId
    });
    setShowExplanation(true);

    if (optionId === question.correctOptionId) {
      playSound('quizCorrect');
    } else {
      playSound('quizIncorrect');
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      playSound('quizNext');
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
      playSound('quizComplete');
    }
  };

  const handleRestart = () => {
    playSound('uiSecondary');
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setShowExplanation(false);
    setIsFinished(false);
    setReviewMode(false);
  };

  const result: QuizResult = isFinished
    ? calculateQuizScore(selectedAnswers, QUIZ_QUESTIONS)
    : {
        score: 0,
        total: 10,
        percentage: 0,
        tier: 'learner',
        title: '',
        feedback: ''
      };

  // Calculate circular SVG progress values
  const strokeDash = 2 * Math.PI * 46;
  const strokeOffset = strokeDash - (strokeDash * result.percentage) / 100;

  return (
    <section id="quiz" className="py-24 bg-[#0A1021]/92 border-t border-[#1E2C4A]/60 cc-section-edge relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header (Anti-Slop Clean Editorial) */}
        <div className="text-center max-w-3xl mx-auto mb-14 cc-header-stagger">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#8B7CFF] mb-3">
            <span>Knowledge Evaluation</span>
            <span aria-hidden="true" className="text-[#A7B3C9]">·</span>
            <span className="text-[#A7B3C9] font-normal normal-case">10 Verified Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-display" style={{ textWrap: 'balance' }}>
            HOW DIGITALLY AWARE ARE YOU?
          </h2>
          <p className="text-base text-[#A7B3C9] leading-relaxed">
            Ten questions to test your understanding of digital respect, cyberbullying mechanics, and online safety.
          </p>
        </div>

        {!isFinished ? (
          /* Active Question Card */
          <SpotlightCard
            tilt={false}
            className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-10 shadow-2xl shadow-black/50 relative overflow-hidden"
          >
            
            {/* Header / Category & Counter */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#1E2C4A]">
              <span className="text-xs font-mono font-bold text-[#53D8FF] uppercase tracking-wider">
                Question {currentQuestionIndex + 1} of {totalQuestions}
              </span>

              <span className="text-xs font-mono text-[#A7B3C9] bg-[#141F35] px-3 py-1 rounded-md border border-[#1E2C4A]">
                {question.category}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-[#141F35] h-1.5 rounded-full mb-8 overflow-hidden">
              <div
                className="w-full bg-gradient-to-r from-[#53D8FF] to-[#8B7CFF] h-full origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ transform: `scaleX(${(currentQuestionIndex + 1) / totalQuestions})` }}
              />
            </div>

            {/* Question Body */}
            <div key={question.id} className="cc-panel-swap">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-8 font-display leading-snug">
                {question.question}
              </h3>

              {/* 4 Choices */}
              <div className="space-y-3.5 mb-8">
                {question.options.map((opt) => {
                  const isSelected = currentAnswer === opt.id;
                  const isCorrect = opt.id === question.correctOptionId;

                  let cardStyle = 'bg-[#141F35] border-[#1E2C4A] text-[#F4F7FF] hover:border-[#53D8FF]/40 hover:bg-[#17243E]';
                  if (showExplanation) {
                    if (isCorrect) {
                      cardStyle = 'bg-[#0D242E] border-[#69E6B1] text-white';
                    } else if (isSelected && !isCorrect) {
                      cardStyle = 'bg-[#29141D] border-[#FF7777] text-white';
                    } else {
                      cardStyle = 'bg-[#0F172A] border-[#1E2C4A] text-[#A7B3C9] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt.id)}
                      disabled={showExplanation}
                      className={`w-full flex items-start gap-4 p-4 rounded-xl border text-left cc-interactive cursor-pointer ${cardStyle}`}
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#080D1B] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border border-[#1E2C4A]">
                        {opt.id.slice(-1).toUpperCase()}
                      </span>
                      <span className="text-sm sm:text-base leading-relaxed flex-1">
                        {opt.text}
                      </span>
                      {showExplanation && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-[#69E6B1] shrink-0 mt-0.5" />
                      )}
                      {showExplanation && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-[#FF7777] shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Smooth Explanation & Next CTA */}
              <SmoothCollapse isOpen={showExplanation}>
                <div className="space-y-6">
                  <div className="p-5 rounded-xl bg-[#0C1427] border border-[#1E2C4A] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#53D8FF] uppercase tracking-wider">
                      <Lightbulb className="w-4 h-4 text-[#53D8FF]" />
                      <span>Educational Context</span>
                    </div>
                    <p className="text-sm text-[#F4F7FF] leading-relaxed">
                      {question.explanation}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <MagneticButton
                      type="button"
                      maxOffsetPx={3.5}
                      onClick={handleNext}
                      className="flex items-center gap-2 px-6 py-3 bg-[#53D8FF] hover:bg-[#6be0ff] text-[#080D1B] font-bold text-sm rounded-xl shadow-lg shadow-[#53D8FF]/25 cursor-pointer"
                    >
                      <span>{currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'See Final Evaluation'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>
                  </div>
                </div>
              </SmoothCollapse>
            </div>

          </SpotlightCard>
        ) : (
          /* Final Quiz Results Screen with Circular Score Gauge */
          <div className="bg-[#10182A] border border-[#1E2C4A] rounded-2xl p-8 sm:p-12 shadow-2xl text-center relative overflow-hidden animate-in zoom-in-95 duration-300">
            
            {/* Circular Gauge */}
            <div className="relative w-36 h-36 mx-auto mb-6 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  className="stroke-[#141F35]"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  className="stroke-[#53D8FF] transition-all duration-1000 ease-out"
                  strokeWidth="8"
                  strokeDasharray={strokeDash}
                  strokeDashoffset={strokeOffset}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold font-display text-white tabular-nums">
                  {result.percentage}%
                </span>
                <span className="text-[10px] font-mono text-[#A7B3C9] uppercase">Awareness</span>
              </div>
            </div>

            <p className="text-xs uppercase font-mono font-bold tracking-widest text-[#53D8FF] mb-2">
              Evaluation Completed
            </p>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-display mb-3">
              {result.title}
            </h3>

            <div className="inline-flex items-center gap-3 bg-[#141F35] px-6 py-2.5 rounded-xl border border-[#1E2C4A] mb-6">
              <span className="text-lg font-bold font-display text-white">
                {result.score} / {result.total} Questions Correct
              </span>
            </div>

            <p className="text-base text-[#A7B3C9] max-w-xl mx-auto leading-relaxed mb-8">
              {result.feedback}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              <MagneticButton
                type="button"
                maxOffsetPx={3.5}
                onClick={handleRestart}
                className="flex items-center gap-2 px-6 py-3 bg-[#53D8FF] hover:bg-[#6be0ff] text-[#080D1B] font-bold text-sm rounded-xl shadow-md shadow-[#53D8FF]/25 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </MagneticButton>

              <button
                onClick={() => {
                  playSound('quizSelect');
                  setReviewMode(!reviewMode);
                }}
                className="flex items-center gap-2 px-6 py-3 bg-[#141F35] hover:bg-[#1A2846] text-white border border-[#1E2C4A] font-semibold text-sm rounded-xl transition-all cursor-pointer"
              >
                <span>{reviewMode ? 'Hide Answer Review' : 'Review Answers & Lessons'}</span>
                {reviewMode ? <ChevronUp className="w-4 h-4 text-[#53D8FF]" /> : <ChevronDown className="w-4 h-4 text-[#53D8FF]" />}
              </button>
            </div>

            {/* Review All Questions Dropdown */}
            {reviewMode && (
              <div className="mt-8 pt-8 border-t border-[#1E2C4A] text-left space-y-4 animate-in fade-in-50">
                <h4 className="text-lg font-bold text-white font-display mb-4">
                  Full Question Review & Solutions
                </h4>
                {QUIZ_QUESTIONS.map((q, idx) => {
                  const userAns = selectedAnswers[q.id];
                  const isCorrect = userAns === q.correctOptionId;
                  const correctOption = q.options.find((o) => o.id === q.correctOptionId);

                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl bg-[#0D1528] border border-[#1E2C4A] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-bold text-[#A7B3C9]">
                          Q{idx + 1}. {q.category}
                        </span>
                        <span
                          className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
                            isCorrect ? 'bg-[#69E6B1]/20 text-[#69E6B1]' : 'bg-[#FF7777]/20 text-[#FF7777]'
                          }`}
                        >
                          {isCorrect ? '✓ Correct' : '✗ Missed'}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-white">{q.question}</p>
                      <p className="text-xs text-[#69E6B1]">
                        <strong>Correct Answer:</strong> {correctOption?.text}
                      </p>
                      <p className="text-xs text-[#A7B3C9] leading-relaxed pt-1 border-t border-white/[0.05]">
                        {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
};
