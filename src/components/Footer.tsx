import React from 'react';
import { Shield, Heart, ExternalLink } from 'lucide-react';
import { playSound } from '../utils/audio';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (id: string) => {
    playSound('click');
    onNavigate(id);
  };

  return (
    <footer className="bg-[#050811] border-t border-[#1E2C4A] py-12 text-[#A7B3C9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#53D8FF]/10 border border-[#53D8FF]/30 flex items-center justify-center text-[#53D8FF]">
                <Shield className="w-4 h-4 fill-[#53D8FF]/20" />
              </div>
              <span className="font-display font-extrabold text-lg text-white">
                CLEAR<span className="text-[#53D8FF]">CLICK</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed max-w-sm">
              An educational digital awareness initiative dedicated to preventing cyberbullying, cultivating empathy, and promoting responsible digital citizenship.
            </p>
            <p className="text-xs font-mono text-[#53D8FF]">
              Think Before You Type · Make Every Click Count
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2">
            <p className="text-xs font-bold font-mono uppercase text-white tracking-wider mb-2">
              Exploration
            </p>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => handleNav('understand')} className="hover:text-white transition-colors cursor-pointer">
                  Understanding Cyberbullying
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('impact')} className="hover:text-white transition-colors cursor-pointer">
                  The Ripple Effect &amp; Impact
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('action-guide')} className="hover:text-white transition-colors cursor-pointer">
                  5-Step Action Protocol
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('simulator')} className="hover:text-white transition-colors cursor-pointer">
                  Interactive Scenario Simulator
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('quiz')} className="hover:text-white transition-colors cursor-pointer">
                  Digital Awareness Quiz
                </button>
              </li>
            </ul>
          </div>

          {/* Privacy & Educational Safety */}
          <div className="md:col-span-4 space-y-2">
            <p className="text-xs font-bold font-mono uppercase text-white tracking-wider mb-2">
              Educational Privacy Guarantee
            </p>
            <p className="text-xs text-[#A7B3C9] leading-relaxed">
              CLEARCLICK is built strictly for student awareness and public education. We do not require registration, collect personal data, or store identifiable information.
            </p>
            <div className="pt-2 text-[11px] text-[#69E6B1] flex items-center gap-1.5">
              <span>✓ 100% Client-Side Evaluation &amp; Privacy Safe</span>
            </div>
          </div>

        </div>

        {/* Bottom Legal / Copyright Strip */}
        <div className="pt-8 border-t border-[#1E2C4A]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#718096]">
          <p>© {new Date().getFullYear()} CLEARCLICK Initiative. Built for educational social awareness.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Non-Commercial Educational Platform</span>
            <span>·</span>
            <span>WCAG Accessible</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
