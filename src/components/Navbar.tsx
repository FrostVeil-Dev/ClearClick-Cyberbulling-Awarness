import React, { useState, useEffect } from 'react';
import { Shield, Volume2, VolumeX, Menu, X, CheckSquare, Sparkles } from 'lucide-react';
import { toggleAudioMute, getAudioMuted, playSound } from '../utils/audio';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeSection }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setIsMuted(getAudioMuted());

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAudioToggle = () => {
    const nextMuted = toggleAudioMute();
    setIsMuted(nextMuted);
    if (!nextMuted) {
      playSound('click');
    }
  };

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'understand', label: 'Understand' },
    { id: 'impact', label: 'Impact' },
    { id: 'action-guide', label: 'Take Action' },
    { id: 'simulator', label: 'Scenario Simulator' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'toolkit', label: 'Toolkit & Pledge' },
    { id: 'resources', label: 'Resources' }
  ];

  const handleNavClick = (id: string) => {
    playSound('click');
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[#10182A] z-50">
        <div
          className="h-full bg-gradient-to-r from-[#53D8FF] via-[#8B7CFF] to-[#69E6B1] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Main Sticky Navbar */}
      <header className="fixed top-1 left-0 right-0 z-40 bg-[#080D1B]/85 backdrop-blur-md border-b border-[#1E2C4A]/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          
          {/* Zone 1: Brand Wordmark with Shield/Cursor Emblem */}
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
            aria-label="CLEARCLICK Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#53D8FF]/20 to-[#8B7CFF]/20 border border-[#53D8FF]/40 flex items-center justify-center text-[#53D8FF] group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 fill-[#53D8FF]/20" />
            </div>
            <div>
              <span className="font-display font-extrabold text-lg tracking-wider text-white flex items-center gap-1.5">
                CLEAR<span className="text-[#53D8FF]">CLICK</span>
              </span>
              <span className="hidden sm:block text-[10px] text-[#A7B3C9] uppercase tracking-widest font-mono">
                Think Before You Type
              </span>
            </div>
          </button>

          {/* Zone 2: Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#A7B3C9]" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 transition-colors whitespace-nowrap cursor-pointer hover:text-white ${
                    isActive ? 'text-[#53D8FF] font-semibold' : ''
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#53D8FF] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Audio Toggle, Quiz CTA, Mobile Menu Button */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Audio Toggle */}
            <button
              onClick={handleAudioToggle}
              className="p-2 rounded-lg bg-[#141F35] border border-[#1E2C4A] text-[#A7B3C9] hover:text-[#53D8FF] transition-colors cursor-pointer"
              aria-label={isMuted ? 'Unmute procedural sounds' : 'Mute procedural sounds'}
              title={isMuted ? 'Unmute audio effects' : 'Mute audio effects'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-[#FF7777]" /> : <Volume2 className="w-4 h-4 text-[#53D8FF]" />}
            </button>

            {/* Quiz CTA */}
            <button
              onClick={() => handleNavClick('quiz')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-[#53D8FF] to-[#8B7CFF] text-[#080D1B] hover:opacity-90 transition-opacity shadow-md cursor-pointer whitespace-nowrap"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Take the Quiz</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#141F35] border border-[#1E2C4A] text-[#F4F7FF] hover:text-[#53D8FF] transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0C1427] border-b border-[#1E2C4A] px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-2 gap-2 mb-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-[#53D8FF]/10 text-[#53D8FF] font-semibold border border-[#53D8FF]/30'
                      : 'text-[#A7B3C9] hover:bg-[#141F35] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => handleNavClick('quiz')}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#53D8FF] text-[#080D1B] font-bold text-sm rounded-xl cursor-pointer"
            >
              <CheckSquare className="w-4 h-4" />
              <span>Take the Awareness Quiz</span>
            </button>
          </div>
        )}
      </header>
    </>
  );
};
