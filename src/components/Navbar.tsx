import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Shield, Volume2, VolumeX, Menu, X, CheckSquare, Keyboard } from 'lucide-react';
import { toggleAudioMute, getAudioMuted, playSound } from '../utils/audio';
import {
  JOURNEY_SECTIONS,
  resolveJourneyStatus,
  JourneyStatus
} from '../utils/journeyProgress';
import { getRovingIndex } from '../utils/keyboardNavigation';
import { usePerformanceMode } from '../utils/PerformanceContext';
import { MagneticButton } from './InteractiveSurface';

interface NavbarProps {
  onNavigate: (sectionId: string, options?: { focusSection?: boolean }) => void;
  onOpenShortcuts: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  onOpenShortcuts,
  activeSection
}) => {
  const { budgets } = usePerformanceMode();
  const [isMuted, setIsMuted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [journey, setJourney] = useState<JourneyStatus>(() =>
    resolveJourneyStatus(0, 1, 1, activeSection)
  );
  const navLinkRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const ringCircleRef = useRef<SVGCircleElement | null>(null);
  const activeSectionRef = useRef(activeSection);
  activeSectionRef.current = activeSection;

  const [navIndicator, setNavIndicator] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  const ringRadius = 6.5;
  const ringCircumference = 2 * Math.PI * ringRadius;

  const syncScrollMetrics = useCallback(() => {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop || 0;
    const nextScrolled = scrollTop > 16;
    const next = resolveJourneyStatus(
      scrollTop,
      doc.scrollHeight,
      doc.clientHeight,
      activeSectionRef.current
    );

    if (progressFillRef.current) {
      progressFillRef.current.style.transform = `scaleX(${next.ratio})`;
    }
    if (ringCircleRef.current) {
      ringCircleRef.current.style.strokeDashoffset = String(
        ringCircumference * (1 - next.ratio)
      );
    }

    setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    setJourney((prev) => {
      if (
        prev.percentage === next.percentage &&
        prev.currentStep === next.currentStep &&
        prev.currentLabel === next.currentLabel &&
        prev.isComplete === next.isComplete
      ) {
        return prev;
      }
      return next;
    });
  }, [ringCircumference]);

  useEffect(() => {
    syncScrollMetrics();
  }, [activeSection, syncScrollMetrics]);

  useEffect(() => {
    setIsMuted(getAudioMuted());
    syncScrollMetrics();

    let rafId: number | null = null;
    const handleScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        syncScrollMetrics();
      });
    };

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [syncScrollMetrics]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileMenuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  const handleAudioToggle = () => {
    const nextMuted = toggleAudioMute();
    setIsMuted(nextMuted);
    if (!nextMuted) {
      playSound('navConfirm');
    }
  };

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'understand', label: 'Understand' },
    { id: 'impact', label: 'Impact' },
    { id: 'action-guide', label: 'Take Action' },
    { id: 'simulator', label: 'Simulator' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'toolkit', label: 'Toolkit' },
    { id: 'resources', label: 'Resources' }
  ];

  const syncNavIndicator = useCallback(() => {
    const activeIdx = navItems.findIndex((item) => item.id === activeSection);
    const activeBtn = activeIdx >= 0 ? navLinkRefs.current[activeIdx] : null;
    if (!activeBtn) {
      setNavIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const nextLeft = activeBtn.offsetLeft;
    const nextWidth = activeBtn.offsetWidth;
    setNavIndicator((prev) =>
      prev.left === nextLeft && prev.width === nextWidth && prev.visible
        ? prev
        : { left: nextLeft, width: nextWidth, visible: true }
    );
  }, [activeSection]);

  useEffect(() => {
    syncNavIndicator();
    window.addEventListener('resize', syncNavIndicator, { passive: true });
    return () => window.removeEventListener('resize', syncNavIndicator);
  }, [syncNavIndicator]);

  const handleNavClick = (id: string, focusSection = true, sound: 'navTransition' | 'uiPrimary' = 'navTransition') => {
    playSound(sound);
    onNavigate(id, { focusSection });
    setMobileMenuOpen(false);
  };

  const handleNavKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const nextIdx = getRovingIndex(idx, e.key, navItems.length, 'horizontal');
    if (nextIdx !== null) {
      e.preventDefault();
      navLinkRefs.current[nextIdx]?.focus();
    }
  };

  const ringOffset = ringCircumference * (1 - journey.ratio);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 ${
        budgets.enableBackdropBlur ? 'backdrop-blur-md' : ''
      } border-b transition-[background-color,border-color,box-shadow] duration-300 no-print ${
        isScrolled
          ? 'bg-[#070B17]/97 border-[#1E2C4A]/85 shadow-xl shadow-black/50'
          : budgets.enableBackdropBlur
          ? 'bg-[#080D1B]/86 border-[#1E2C4A]/50'
          : 'bg-[#080D1B]/95 border-[#1E2C4A]/65'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Brand Wordmark with Shield Emblem */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
          aria-label="CLEARCLICK Home"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#53D8FF]/16 to-[#8B7CFF]/16 border border-[#53D8FF]/35 flex items-center justify-center text-[#53D8FF] group-hover:scale-105 group-hover:border-[#53D8FF]/65 group-hover:shadow-[0_0_16px_-4px_rgba(83,216,255,0.45)] transition-all duration-300">
            <Shield className="w-5 h-5 fill-[#53D8FF]/18 transition-transform duration-300 group-hover:scale-105" />
          </div>
          <div>
            <span className="font-display font-extrabold text-lg tracking-wider text-white inline-block whitespace-nowrap">
              CLEAR<span className="text-[#53D8FF]">CLICK</span>
            </span>
            <span className="hidden sm:block text-[10px] text-[#A7B3C9] uppercase tracking-widest font-mono whitespace-nowrap">
              Think Before You Type
            </span>
          </div>
        </button>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav
          className="relative hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-[#A7B3C9]"
          aria-label="Main Navigation"
        >
          {navItems.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  navLinkRefs.current[idx] = el;
                }}
                type="button"
                aria-current={isActive ? 'location' : undefined}
                onKeyDown={(e) => handleNavKeyDown(e, idx)}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1.5 transition-[color,transform] duration-200 whitespace-nowrap shrink-0 cursor-pointer hover:text-white hover:-translate-y-[0.5px] ${
                  isActive ? 'text-[#53D8FF] font-semibold' : ''
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <span
            aria-hidden="true"
            data-testid="nav-active-indicator"
            className="pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-gradient-to-r from-[#53D8FF] to-[#8B7CFF] shadow-[0_0_10px_rgba(83,216,255,0.55)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{
              width: `${navIndicator.width}px`,
              transform: `translate3d(${navIndicator.left}px, 0, 0)`,
              opacity: navIndicator.visible ? 1 : 0
            }}
          />
        </nav>

        {/* Zone 3: Subtle Journey Readout, Keyboard Shortcuts, Audio Toggle, Quiz CTA, Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Subtle Awareness Journey Progress Readout */}
          <div
            data-testid="nav-journey-status"
            title={`Awareness journey: ${journey.percentage}% complete · ${journey.currentLabel} (${journey.currentStep}/${journey.totalSteps})`}
            aria-label={`Awareness journey ${journey.percentage}% complete, section ${journey.currentStep} of ${journey.totalSteps}: ${journey.currentLabel}`}
            className="flex items-center gap-2 text-xs font-mono tabular-nums text-[#A7B3C9] select-none whitespace-nowrap shrink-0"
          >
            <svg
              className="w-4 h-4 -rotate-90 shrink-0"
              viewBox="0 0 18 18"
              aria-hidden="true"
            >
              <circle
                cx="9"
                cy="9"
                r={ringRadius}
                fill="none"
                stroke="#1E2C4A"
                strokeWidth="2"
              />
              <circle
                ref={ringCircleRef}
                cx="9"
                cy="9"
                r={ringRadius}
                fill="none"
                stroke={journey.isComplete ? '#69E6B1' : '#53D8FF'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="transition-[stroke] duration-150 ease-out motion-reduce:transition-none"
              />
            </svg>
            <span
              className={
                journey.isComplete
                  ? 'text-[#69E6B1] font-semibold'
                  : 'text-[#F4F7FF]/90 font-medium'
              }
            >
              {journey.percentage}%
            </span>
            <span className="hidden xl:inline text-[#A7B3C9]/70" aria-hidden="true">
              ·
            </span>
            <span className="hidden xl:inline text-[#A7B3C9] max-w-[110px] truncate">
              {journey.currentLabel}
            </span>
          </div>

          {/* Keyboard Shortcuts & Section Jumper */}
          <button
            type="button"
            data-testid="nav-keyboard-shortcuts-btn"
            onClick={() => {
              playSound('navMenu');
              onOpenShortcuts();
            }}
            className="group p-2 rounded-lg bg-[#0D1528] border border-[#1E2C4A] text-[#A7B3C9] hover:text-[#53D8FF] hover:border-[#53D8FF]/40 hover:bg-[#111B33] cc-interactive cursor-pointer shrink-0"
            aria-label="Open keyboard shortcuts and section navigator"
            title="Keyboard shortcuts (?)"
          >
            <Keyboard className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
          </button>

          {/* Audio Toggle */}
          <button
            type="button"
            onClick={handleAudioToggle}
            className="group p-2 rounded-lg bg-[#0D1528] border border-[#1E2C4A] text-[#A7B3C9] hover:text-[#53D8FF] hover:border-[#53D8FF]/40 hover:bg-[#111B33] cc-interactive cursor-pointer shrink-0"
            aria-label={isMuted ? 'Unmute procedural sounds' : 'Mute procedural sounds'}
            title={isMuted ? 'Unmute audio effects' : 'Mute audio effects'}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-[#FF7777] transition-transform duration-200 group-hover:scale-110" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#53D8FF] transition-transform duration-200 group-hover:scale-110" />
            )}
          </button>

          {/* Quiz CTA */}
          <MagneticButton
            type="button"
            maxOffsetPx={3.5}
            onClick={() => handleNavClick('quiz', true, 'uiPrimary')}
            className="group hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-[#53D8FF] to-[#8B7CFF] text-[#080D1B] hover:brightness-105 shadow-md shadow-[#53D8FF]/18 hover:shadow-[#53D8FF]/30 cursor-pointer whitespace-nowrap shrink-0"
          >
            <CheckSquare className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" />
            <span>Take the Quiz</span>
          </MagneticButton>

          {/* Mobile Hamburger Toggle */}
          <button
            ref={mobileMenuButtonRef}
            type="button"
            onClick={() => {
              playSound('navMenu');
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden p-2 rounded-lg bg-[#0D1528] border border-[#1E2C4A] text-[#F4F7FF] hover:text-[#53D8FF] cc-interactive cursor-pointer shrink-0"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Integrated Bottom-Edge Awareness Progress Rail */}
      <div
        role="progressbar"
        data-testid="nav-scroll-progress-bar"
        aria-label="Awareness journey scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={journey.percentage}
        aria-valuetext={`${journey.percentage}% of awareness journey completed — ${journey.currentLabel} (${journey.currentStep} of ${journey.totalSteps})`}
        className="relative h-[3px] w-full bg-[#10182A]/95 overflow-hidden pointer-events-none"
      >
        <div
          ref={progressFillRef}
          data-testid="nav-scroll-progress-fill"
          data-progress={journey.percentage}
          className="h-full w-full origin-left bg-gradient-to-r from-[#53D8FF] via-[#8B7CFF] to-[#69E6B1]"
          style={{ transform: `scaleX(${journey.ratio})` }}
        />
        {/* Subtle section step ticks across the rail */}
        <div
          className="absolute inset-0 flex justify-between px-[4%] pointer-events-none"
          aria-hidden="true"
        >
          {JOURNEY_SECTIONS.slice(1, -1).map((section) => (
            <span key={section.id} className="w-px h-full bg-[#080D1B]/65" />
          ))}
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0C1427] border-b border-[#1E2C4A] px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between text-xs text-[#A7B3C9] pb-3 mb-3 border-b border-[#1E2C4A]/70 font-mono tabular-nums">
            <span>
              Journey Progress · {journey.currentLabel}
            </span>
            <span className={journey.isComplete ? 'text-[#69E6B1] font-semibold' : 'text-[#53D8FF]'}>
              {journey.percentage}% ({journey.currentStep}/{journey.totalSteps})
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={activeSection === item.id ? 'location' : undefined}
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
          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => {
                playSound('navMenu');
                setMobileMenuOpen(false);
                onOpenShortcuts();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#141F35] border border-[#1E2C4A] text-[#F4F7FF] font-semibold text-sm rounded-xl cursor-pointer"
            >
              <Keyboard className="w-4 h-4 text-[#53D8FF]" />
              <span>Keyboard Shortcuts &amp; Section Jumper</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('quiz', true, 'uiPrimary')}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#53D8FF] text-[#080D1B] font-bold text-sm rounded-xl cursor-pointer"
            >
              <CheckSquare className="w-4 h-4" />
              <span>Take the Awareness Quiz</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
