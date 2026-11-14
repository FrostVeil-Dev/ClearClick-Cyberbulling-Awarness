import React from 'react';
import {
  Heart,
  ShieldCheck,
  CheckSquare,
  ArrowUp,
  Sparkles,
  Globe
} from 'lucide-react';
import { playSound } from '../utils/audio';

interface FinalCtaSectionProps {
  onTakePledge: () => void;
  onRetestQuiz: () => void;
  onBackToTop: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({
  onTakePledge,
  onRetestQuiz,
  onBackToTop
}) => {
  return (
    <section className="relative py-28 bg-gradient-to-b from-[#080D1B] via-[#0D1529] to-[#080D1B] border-t border-[#1E2C4A]/60 overflow-hidden text-center">
      
      {/* Decorative Glow Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#53D8FF]/10 via-[#8B7CFF]/10 to-[#69E6B1]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Emblem */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#53D8FF]/20 to-[#69E6B1]/20 border border-[#53D8FF]/40 mx-auto flex items-center justify-center text-[#53D8FF] mb-6 shadow-xl shadow-[#53D8FF]/10">
          <Heart className="w-8 h-8 fill-[#53D8FF]/20" />
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
          THE INTERNET IS WHAT WE MAKE IT.
        </h2>

        {/* Supporting text */}
        <p className="text-lg sm:text-xl text-[#A7B3C9] leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
          Every comment, every message, and every share is a choice. Make yours a positive one.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <button
            onClick={() => {
              playSound('click');
              onTakePledge();
            }}
            className="flex items-center gap-2.5 px-8 py-4 rounded-xl bg-[#53D8FF] hover:bg-[#6be0ff] text-[#080D1B] font-bold text-sm sm:text-base transition-all duration-200 shadow-xl shadow-[#53D8FF]/20 hover:scale-[1.02] cursor-pointer whitespace-nowrap"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>TAKE THE PLEDGE</span>
          </button>

          <button
            onClick={() => {
              playSound('click');
              onRetestQuiz();
            }}
            className="flex items-center gap-2.5 px-8 py-4 rounded-xl bg-[#141F35] hover:bg-[#1A2846] text-[#F4F7FF] border border-[#1E2C4A] hover:border-[#53D8FF]/50 font-semibold text-sm sm:text-base transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            <CheckSquare className="w-5 h-5 text-[#53D8FF]" />
            <span>RETEST YOUR KNOWLEDGE</span>
          </button>
        </div>

        {/* Final Brand Anchor */}
        <div className="pt-8 border-t border-[#1E2C4A]/80 max-w-xl mx-auto">
          <p className="text-xs uppercase font-mono font-bold tracking-widest text-[#53D8FF] mb-1">
            CLEARCLICK DIGITAL RESPECT MOTTO
          </p>
          <p className="text-xl sm:text-2xl font-extrabold text-white font-display">
            THINK BEFORE YOU TYPE. MAKE EVERY CLICK COUNT.
          </p>
        </div>

        {/* Back to Top */}
        <div className="mt-12">
          <button
            onClick={() => {
              playSound('click');
              onBackToTop();
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#A7B3C9] hover:text-[#53D8FF] transition-colors py-2 px-4 rounded-lg bg-[#10182A] border border-[#1E2C4A] cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Back to Top</span>
          </button>
        </div>

      </div>
    </section>
  );
};
