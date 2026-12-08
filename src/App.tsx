import React, { lazy, Suspense, useState, useEffect, useRef, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/Footer';
import { LazySection } from './components/LazySection';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { usePerformanceMode } from './utils/PerformanceContext';

const UnderstandSection = lazy(() =>
  import('./components/UnderstandSection').then((m) => ({
    default: m.UnderstandSection
  }))
);
const ImpactSection = lazy(() =>
  import('./components/ImpactSection').then((m) => ({
    default: m.ImpactSection
  }))
);
const WarningSignsSection = lazy(() =>
  import('./components/WarningSignsSection').then((m) => ({
    default: m.WarningSignsSection
  }))
);
const ActionGuideSection = lazy(() =>
  import('./components/ActionGuideSection').then((m) => ({
    default: m.ActionGuideSection
  }))
);
const ScenarioSimulator = lazy(() =>
  import('./components/ScenarioSimulator').then((m) => ({
    default: m.ScenarioSimulator
  }))
);
const AwarenessQuiz = lazy(() =>
  import('./components/AwarenessQuiz').then((m) => ({
    default: m.AwarenessQuiz
  }))
);
const DigitalCitizenSection = lazy(() =>
  import('./components/DigitalCitizenSection').then((m) => ({
    default: m.DigitalCitizenSection
  }))
);
const SafetyToolkitSection = lazy(() =>
  import('./components/SafetyToolkitSection').then((m) => ({
    default: m.SafetyToolkitSection
  }))
);
const DigitalPledgeSection = lazy(() =>
  import('./components/DigitalPledgeSection').then((m) => ({
    default: m.DigitalPledgeSection
  }))
);
const MythsFactsSection = lazy(() =>
  import('./components/MythsFactsSection').then((m) => ({
    default: m.MythsFactsSection
  }))
);
const StatisticsSection = lazy(() =>
  import('./components/StatisticsSection').then((m) => ({
    default: m.StatisticsSection
  }))
);
const ResourcesSection = lazy(() =>
  import('./components/ResourcesSection').then((m) => ({
    default: m.ResourcesSection
  }))
);
const FinalCtaSection = lazy(() =>
  import('./components/FinalCtaSection').then((m) => ({
    default: m.FinalCtaSection
  }))
);
const KeyboardShortcutsModal = lazy(() =>
  import('./components/KeyboardShortcutsModal').then((m) => ({
    default: m.KeyboardShortcutsModal
  }))
);

import {
  JOURNEY_SECTIONS,
  SectionOffset,
  resolveActiveSectionId
} from './utils/journeyProgress';
import { collectSectionsToReveal } from './utils/scrollReveal';
import {
  isEditableElement,
  isArrowWidgetElement,
  resolveSectionShortcut
} from './utils/keyboardNavigation';
import {
  NAVBAR_SCROLL_OFFSET_PX,
  computeScrollDurationMs,
  computeTargetScrollTop,
  easeOutQuintic,
  shouldHoldProgrammaticSection
} from './utils/smoothScroll';
import {
  playSound,
  preloadSounds,
  primeAudioOnFirstGesture
} from './utils/audio';
import { PledgeCertificateSummary } from './utils/share';

export default function App() {
  const { budgets } = usePerformanceMode();
  const [activeSection, setActiveSection] = useState('hero');
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [arrowSectionMode, setArrowSectionMode] = useState(false);
  const [pledgeCertificate, setPledgeCertificate] =
    useState<PledgeCertificateSummary | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [navHud, setNavHud] = useState<{
    step: number;
    total: number;
    label: string;
  } | null>(null);

  const mainRef = useRef<HTMLElement | null>(null);
  const hudTimerRef = useRef<number | null>(null);
  const scrollAnimRef = useRef<number | null>(null);
  const sectionOffsetsRef = useRef<SectionOffset[]>([]);
  const programmaticNavRef = useRef<{ active: boolean; targetY: number }>({
    active: false,
    targetY: 0
  });
  const revealSyncRef = useRef<(() => void) | null>(null);
  const revealTargetRef = useRef<((sectionId: string) => void) | null>(null);

  const focusSectionLandmark = useCallback((el: HTMLElement) => {
    if (!el.hasAttribute('tabindex')) {
      el.setAttribute('tabindex', '-1');
    }
    el.focus({ preventScroll: true });
  }, []);

  const cancelSmoothScroll = useCallback(() => {
    if (scrollAnimRef.current !== null) {
      window.cancelAnimationFrame(scrollAnimRef.current);
      scrollAnimRef.current = null;
    }
    programmaticNavRef.current.active = false;
    document.documentElement.classList.remove('is-nav-gliding');
  }, []);

  const scrollTo = useCallback(
    (
      sectionId: string,
      options: { focusSection?: boolean; announce?: boolean } = {}
    ) => {
      window.dispatchEvent(new CustomEvent('cc:load-section', { detail: sectionId }));

      const el =
        document.getElementById(sectionId) ||
        (sectionId === 'cyber-helplines' ? document.getElementById('resources') : null);
      if (!el) return;

      cancelSmoothScroll();

      const doc = document.documentElement;
      const startY = window.scrollY || doc.scrollTop || 0;
      const maxScrollY = Math.max(0, doc.scrollHeight - doc.clientHeight);
      const navOffset = sectionId === 'hero' ? 0 : NAVBAR_SCROLL_OFFSET_PX;
      const targetY = computeTargetScrollTop(
        el.getBoundingClientRect().top,
        startY,
        maxScrollY,
        navOffset
      );

      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const idx = JOURNEY_SECTIONS.findIndex((s) => s.id === sectionId);
      if (idx >= 0) {
        setActiveSection(sectionId);
        if (options.announce) {
          const section = JOURNEY_SECTIONS[idx];
          const step = idx + 1;
          const total = JOURNEY_SECTIONS.length;
          setLiveAnnouncement(`Section ${step} of ${total}: ${section.label}`);
          setNavHud({ step, total, label: section.label });
          if (hudTimerRef.current !== null) {
            window.clearTimeout(hudTimerRef.current);
          }
          hudTimerRef.current = window.setTimeout(() => {
            setNavHud(null);
          }, 3200);
        }
      }

      if (options.focusSection !== false) {
        focusSectionLandmark(el);
      }

      const distance = targetY - startY;
      const durationMs = prefersReducedMotion ? 0 : computeScrollDurationMs(distance);

      if (durationMs <= 0) {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
        revealTargetRef.current?.(sectionId);
        revealSyncRef.current?.();
        return;
      }

      programmaticNavRef.current = { active: true, targetY };
      doc.classList.add('is-nav-gliding');
      const startTime = performance.now();
      let targetRevealed = false;

      const stepFrame = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = easeOutQuintic(progress);

        const liveEl =
          document.getElementById(sectionId) ||
          (sectionId === 'cyber-helplines' ? document.getElementById('resources') : null);
        const currentY = window.scrollY || doc.scrollTop || 0;
        const liveMaxY = Math.max(0, doc.scrollHeight - doc.clientHeight);
        const liveTargetY = liveEl
          ? computeTargetScrollTop(
              liveEl.getBoundingClientRect().top,
              currentY,
              liveMaxY,
              navOffset
            )
          : targetY;
        programmaticNavRef.current.targetY = liveTargetY;

        const nextY = Math.round(startY + (liveTargetY - startY) * eased);
        window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });

        if (!targetRevealed && progress >= 0.28) {
          targetRevealed = true;
          revealTargetRef.current?.(sectionId);
        }

        if (progress < 1) {
          scrollAnimRef.current = window.requestAnimationFrame(stepFrame);
        } else {
          scrollAnimRef.current = null;
          programmaticNavRef.current.active = false;
          doc.classList.remove('is-nav-gliding');
          revealSyncRef.current?.();
        }
      };

      scrollAnimRef.current = window.requestAnimationFrame(stepFrame);
    },
    [cancelSmoothScroll, focusSectionLandmark]
  );

  useEffect(() => {
    const handleUserInterrupt = () => {
      if (programmaticNavRef.current.active) {
        cancelSmoothScroll();
      }
    };

    window.addEventListener('wheel', handleUserInterrupt, { passive: true });
    window.addEventListener('touchstart', handleUserInterrupt, { passive: true });

    return () => {
      cancelSmoothScroll();
      window.removeEventListener('wheel', handleUserInterrupt);
      window.removeEventListener('touchstart', handleUserInterrupt);
      if (hudTimerRef.current !== null) {
        window.clearTimeout(hudTimerRef.current);
      }
    };
  }, [cancelSmoothScroll]);

  useEffect(() => {
    preloadSounds();
    primeAudioOnFirstGesture();
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const action = resolveSectionShortcut(e, activeSection, {
        isEditable: isEditableElement(e.target),
        isArrowWidget: isArrowWidgetElement(e.target),
        isHelpOpen: shortcutsOpen,
        arrowSectionMode
      });

      if (!action) return;

      if (action.type === 'toggle-help') {
        e.preventDefault();
        playSound('navMenu');
        setShortcutsOpen((prev) => !prev);
        return;
      }

      if (action.type === 'close-help') {
        e.preventDefault();
        playSound('uiSecondary');
        setShortcutsOpen(false);
        return;
      }

      if (action.type === 'navigate') {
        e.preventDefault();
        playSound('navTransition');
        scrollTo(action.sectionId, { focusSection: true, announce: true });
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [activeSection, shortcutsOpen, arrowSectionMode, scrollTo]);

  // Active section scroll spy using cached section offsets (no per-scroll reflows)
  useEffect(() => {
    let rafId: number | null = null;
    let measureRafId: number | null = null;
    const mainEl = mainRef.current;

    const measureSectionOffsets = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      sectionOffsetsRef.current = JOURNEY_SECTIONS.flatMap((section) => {
        const el = document.getElementById(section.id);
        if (!el) return [];
        return [{ id: section.id, top: el.getBoundingClientRect().top + scrollTop }];
      });
    };

    const updateActiveSection = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;

      if (shouldHoldProgrammaticSection(programmaticNavRef.current, scrollTop)) {
        return;
      }
      if (programmaticNavRef.current.active && scrollAnimRef.current === null) {
        programmaticNavRef.current.active = false;
      }

      if (sectionOffsetsRef.current.length === 0) {
        measureSectionOffsets();
      }

      const nextActive = resolveActiveSectionId(
        scrollTop,
        doc.scrollHeight,
        doc.clientHeight,
        sectionOffsetsRef.current,
        'hero'
      );

      setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateActiveSection();
      });
    };

    const scheduleRemeasure = () => {
      if (measureRafId !== null) return;
      measureRafId = window.requestAnimationFrame(() => {
        measureRafId = null;
        measureSectionOffsets();
        updateActiveSection();
      });
    };

    measureSectionOffsets();
    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleRemeasure, { passive: true });

    let mutationObserver: MutationObserver | null = null;
    if (mainEl && typeof MutationObserver !== 'undefined') {
      mutationObserver = new MutationObserver(scheduleRemeasure);
      mutationObserver.observe(mainEl, { childList: true });
    }

    let resizeObserver: ResizeObserver | null = null;
    if (mainEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleRemeasure);
      resizeObserver.observe(mainEl);
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleRemeasure);
      mutationObserver?.disconnect();
      resizeObserver?.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (measureRafId !== null) window.cancelAnimationFrame(measureRafId);
    };
  }, []);

  // Section reveal via IntersectionObserver (avoids per-scroll getBoundingClientRect loops)
  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const markRevealed = (el: HTMLElement) => {
      el.classList.add('reveal-section', 'is-revealed');
      el.setAttribute('data-reveal', 'revealed');
    };

    const getRevealCandidates = (): HTMLElement[] =>
      Array.from(
        mainEl.querySelectorAll<HTMLElement>(
          ':scope > section:not([data-skeleton="true"])'
        )
      ).filter((section) => section.id !== 'hero');

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      getRevealCandidates().forEach(markRevealed);
      return;
    }

    const revealedSet = new WeakSet<HTMLElement>();
    const observedSet = new WeakSet<HTMLElement>();
    let observer: IntersectionObserver | null = null;
    let syncRafId: number | null = null;

    const registerAndSyncSections = () => {
      const candidates = getRevealCandidates();
      if (candidates.length === 0) return;

      candidates.forEach((section) => {
        if (!revealedSet.has(section) && !observedSet.has(section)) {
          section.classList.add('reveal-section');
          section.setAttribute('data-reveal', 'pending');
        }
      });

      if (!programmaticNavRef.current.active) {
        const viewportHeight =
          window.innerHeight || document.documentElement.clientHeight;
        const flags = candidates.map((s) => revealedSet.has(s));
        const metrics = candidates.map((section) => {
          const rect = section.getBoundingClientRect();
          return { top: rect.top, bottom: rect.bottom };
        });

        const indicesToReveal = collectSectionsToReveal(
          metrics,
          flags,
          viewportHeight,
          -90
        );

        indicesToReveal.forEach((idx) => {
          const target = candidates[idx];
          revealedSet.add(target);
          markRevealed(target);
          if (observedSet.has(target)) {
            observer?.unobserve(target);
          }
        });
      }

      candidates.forEach((section) => {
        if (!revealedSet.has(section) && !observedSet.has(section)) {
          observedSet.add(section);
          observer?.observe(section);
        }
      });
    };

    const scheduleRevealSync = () => {
      if (syncRafId !== null) return;
      syncRafId = window.requestAnimationFrame(() => {
        syncRafId = null;
        registerAndSyncSections();
      });
    };

    revealSyncRef.current = registerAndSyncSections;
    revealTargetRef.current = (targetId: string) => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const sectionEl = el.matches('main > section')
        ? el
        : (el.closest('main > section') as HTMLElement | null);
      if (!sectionEl || sectionEl.id === 'hero' || sectionEl.getAttribute('data-skeleton') === 'true') {
        return;
      }
      revealedSet.add(sectionEl);
      markRevealed(sectionEl);
      if (observedSet.has(sectionEl)) {
        observer?.unobserve(sectionEl);
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (programmaticNavRef.current.active) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            const target = entry.target as HTMLElement;
            if (!revealedSet.has(target)) {
              revealedSet.add(target);
              markRevealed(target);
              observer?.unobserve(target);
            }
          }
        });
      },
      {
        rootMargin: '0px 0px 90px 0px',
        threshold: 0.01
      }
    );

    registerAndSyncSections();

    let mutationObserver: MutationObserver | null = null;
    if (typeof MutationObserver !== 'undefined') {
      mutationObserver = new MutationObserver(() => {
        scheduleRevealSync();
      });
      mutationObserver.observe(mainEl, { childList: true });
    }

    return () => {
      revealSyncRef.current = null;
      revealTargetRef.current = null;
      observer?.disconnect();
      mutationObserver?.disconnect();
      if (syncRafId !== null) {
        window.cancelAnimationFrame(syncRafId);
      }
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#080D1B] text-[#F4F7FF] flex flex-col font-sans selection:bg-[#53D8FF]/20 selection:text-[#53D8FF]">
      {/* Accessible Skip Links for Tab-Only Navigation */}
      <div className="no-print">
        <a
          href="#main-content"
          onClick={(e) => {
            e.preventDefault();
            mainRef.current?.focus();
            scrollTo('hero', { focusSection: true, announce: true });
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#53D8FF] focus:text-[#080D1B] focus:font-bold focus:text-sm focus:shadow-xl"
        >
          Skip to main content
        </a>
        <a
          href="#quiz"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('quiz', { focusSection: true, announce: true });
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-48 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#141F35] focus:text-[#53D8FF] focus:border focus:border-[#53D8FF] focus:font-semibold focus:text-sm focus:shadow-xl"
        >
          Jump to Quiz
        </a>
        <button
          type="button"
          onClick={() => setShortcutsOpen(true)}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-80 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#141F35] focus:text-[#F4F7FF] focus:border focus:border-[#53D8FF] focus:font-semibold focus:text-sm focus:shadow-xl cursor-pointer"
        >
          Keyboard shortcuts (?)
        </button>
      </div>

      {/* Screen Reader Live Region for Section Shortcut Jumps */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        data-testid="keyboard-nav-announcer"
        className="sr-only"
      >
        {liveAnnouncement}
      </div>

      <AmbientBackdrop />
      {budgets.enableCustomCursor && <CustomCursor />}

      {/* Sticky Navigation Bar */}
      <Navbar
        onNavigate={scrollTo}
        onOpenShortcuts={() => setShortcutsOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Page Flow */}
      <main ref={mainRef} id="main-content" tabIndex={-1} className="relative z-10 flex-1 outline-none">
        {/* Section 1 & 2: Hero with 3D Smartphone Experience */}
        <HeroSection
          onExplore={() => scrollTo('understand')}
          onTakeQuiz={() => scrollTo('quiz')}
        />

        {/* Section 3: Understand Cyberbullying */}
        <LazySection id="understand" variant="cards" bgOverride="bg-[#080D1B]/94">
          <UnderstandSection />
        </LazySection>

        {/* Section 4: The Impact of Cyberbullying */}
        <LazySection id="impact" variant="cards" bgOverride="bg-[#0A1021]/92">
          <ImpactSection />
        </LazySection>

        {/* Section 5: Warning Signs */}
        <LazySection id="warning-signs" variant="cards" bgOverride="bg-[#080D1B]/94">
          <WarningSignsSection />
        </LazySection>

        {/* Section 6: Action Guide (5-Step Protocol & Upstander Guide) */}
        <LazySection id="action-guide" variant="cards" bgOverride="bg-[#0A1021]/92">
          <ActionGuideSection />
        </LazySection>

        {/* Section 7: Standout Interactive Scenario Simulator */}
        <LazySection id="simulator" variant="simulator">
          <ScenarioSimulator />
        </LazySection>

        {/* Section 8: Standout Awareness Quiz (10 MCQs) */}
        <LazySection id="quiz" variant="quiz">
          <AwarenessQuiz />
        </LazySection>

        {/* Section 9: Become a Digital Citizen & Habit Checklist */}
        <LazySection id="citizenship" variant="cards" bgOverride="bg-[#080D1B]/94">
          <DigitalCitizenSection />
        </LazySection>

        {/* Section 10: Social Media Safety Toolkit & Privacy Audit */}
        <LazySection id="toolkit" variant="cards" bgOverride="bg-[#0A1021]/92">
          <SafetyToolkitSection />
        </LazySection>

        {/* Section 11: My Digital Pledge & Certificate Generator */}
        <LazySection id="pledge" variant="cards" bgOverride="bg-[#080D1B]/94">
          <DigitalPledgeSection onCertificateChange={setPledgeCertificate} />
        </LazySection>

        {/* Section 12: Myths vs Facts */}
        <LazySection id="myths" variant="cards" bgOverride="bg-[#0A1021]/92">
          <MythsFactsSection />
        </LazySection>

        {/* Section 13: Educational Statistics & Awareness */}
        <LazySection id="statistics" variant="cards" bgOverride="bg-[#080D1B]/94">
          <StatisticsSection />
        </LazySection>

        {/* Section 14: Resources & Getting Help */}
        <LazySection id="resources" variant="cards" bgOverride="bg-[#0A1021]/92">
          <ResourcesSection />
        </LazySection>

        {/* Section 15: Final Call to Action */}
        <LazySection id="final-cta" variant="cards" bgOverride="bg-[#080D1B]/94">
          <FinalCtaSection
            onTakePledge={() => scrollTo('pledge')}
            onRetestQuiz={() => scrollTo('quiz')}
            onBackToTop={() => scrollTo('hero')}
          />
        </LazySection>
      </main>

      {/* Transient Keyboard Section Jump Feedback HUD */}
      {navHud && (
        <div
          data-testid="keyboard-nav-hud"
          aria-hidden="true"
          className={`fixed bottom-5 left-5 z-40 pointer-events-none flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#0C1427]/95 border border-[#53D8FF]/40 shadow-2xl shadow-black/60 ${
            budgets.enableBackdropBlur ? 'backdrop-blur-md' : ''
          } text-xs font-mono no-print animate-in fade-in-50`}
        >
          <span className="text-[#53D8FF] font-bold tabular-nums">
            {String(navHud.step).padStart(2, '0')} / {navHud.total}
          </span>
          <span className="text-[#F4F7FF] font-sans font-semibold text-sm">
            {navHud.label}
          </span>
          <span className="hidden sm:inline text-[#A7B3C9] border-l border-[#1E2C4A] pl-3">
            Alt+↑ / Alt+↓ · ? Help
          </span>
        </div>
      )}

      {/* Keyboard Shortcuts & Interactive Section Navigator Dialog (lazy-loaded when opened) */}
      {shortcutsOpen && (
        <Suspense fallback={null}>
          <KeyboardShortcutsModal
            isOpen={shortcutsOpen}
            activeSection={activeSection}
            arrowSectionMode={arrowSectionMode}
            onToggleArrowSectionMode={() => setArrowSectionMode((prev) => !prev)}
            onSelectSection={(sectionId) =>
              scrollTo(sectionId, { focusSection: true, announce: true })
            }
            onClose={() => setShortcutsOpen(false)}
          />
        </Suspense>
      )}

      {/* Global Footer */}
      <Footer onNavigate={scrollTo} pledgeCertificate={pledgeCertificate} />
    </div>
  );
}
