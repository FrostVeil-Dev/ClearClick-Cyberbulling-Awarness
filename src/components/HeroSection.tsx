import React from 'react';
import { ArrowDown, CheckSquare, Sparkles, Shield, HeartHandshake, Eye } from 'lucide-react';
import { Hero3DPhone } from './Hero3DPhone';
import { playSound } from '../utils/audio';

interface HeroSectionProps {
  onExplore: () => void;
  onTakeQuiz: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore, onTakeQuiz }) => {
  return (
    <section id="hero" className="relative min-h-[92vh] pt-24 pb-16 flex items-center overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-[#53D8FF]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-[#8B7CFF]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#69E6B1]/5 rounded-full blur-2xl pointer-events-none" />

      {/* Background Subtle Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#53D8FF 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Narrative & Primary CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left z-10">
            
            {/* Editorial kicker */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#53D8FF] mb-4">
              <span>Global Digital Respect Initiative</span>
              <span aria-hidden="true" className="text-[#A7B3C9]">·</span>
              <span className="text-[#A7B3C9] font-normal normal-case">Evidence-Based Educational Awareness</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6 font-display" style={{ textWrap: 'balance' }}>
              YOUR WORDS HAVE POWER.{' '}
              <span className="bg-gradient-to-r from-[#53D8FF] via-[#8B7CFF] to-[#69E6B1] bg-clip-text text-transparent">
                MAKE THEM COUNT.
              </span>
            </h1>

            {/* Supporting Prose */}
            <p className="text-lg sm:text-xl text-[#A7B3C9] leading-relaxed mb-8 max-w-2xl font-normal">
              The internet connects billions of people. But behind every screen is a real person.
              Discover how cyberbullying affects lives, how to recognise warning signs, and how{' '}
              <strong className="text-white font-semibold">YOU</strong> can help create a safer, more respectful digital community.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={() => {
                  playSound('click');
                  onExplore();
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#53D8FF] hover:bg-[#6be0ff] text-[#080D1B] font-bold text-sm transition-all duration-200 shadow-lg shadow-[#53D8FF]/20 hover:scale-[1.02] cursor-pointer whitespace-nowrap"
              >
                <span>Explore the Mission</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  playSound('click');
                  onTakeQuiz();
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#141F35] hover:bg-[#1A2846] text-[#F4F7FF] border border-[#1E2C4A] hover:border-[#53D8FF]/50 font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <CheckSquare className="w-4 h-4 text-[#53D8FF]" />
                <span>Take the Awareness Quiz</span>
              </button>
            </div>

            {/* Verified Trust Strip */}
            <div className="pt-6 border-t border-[#1E2C4A]/80 grid grid-cols-3 gap-4 max-w-xl text-left">
              <div>
                <p className="font-display font-bold text-xl sm:text-2xl text-white">1 in 3</p>
                <p className="text-xs text-[#A7B3C9] mt-0.5">Youths impacted globally (UNICEF)</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl sm:text-2xl text-[#69E6B1]">57%</p>
                <p className="text-xs text-[#A7B3C9] mt-0.5">Harm stops when upstanders act (UNESCO)</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl sm:text-2xl text-[#53D8FF]">100%</p>
                <p className="text-xs text-[#A7B3C9] mt-0.5">Anonymous, private & educational</p>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Smartphone Experience */}
          <div className="lg:col-span-6 relative w-full flex items-center justify-center">
            <Hero3DPhone onTransformCallback={() => {}} />
          </div>

        </div>
      </div>
    </section>
  );
};
