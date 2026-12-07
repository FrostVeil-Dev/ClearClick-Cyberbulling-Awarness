import React, { useEffect, useRef, useState } from 'react';
import { Keyboard, X, ArrowUpDown, CornerDownLeft, Check } from 'lucide-react';
import { JOURNEY_SECTIONS } from '../utils/journeyProgress';
import {
  KEYBOARD_SHORTCUT_GROUPS,
  getRovingIndex
} from '../utils/keyboardNavigation';
import { playSound } from '../utils/audio';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  activeSection: string;
  arrowSectionMode: boolean;
  onToggleArrowSectionMode: () => void;
  onSelectSection: (sectionId: string) => void;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  activeSection,
  arrowSectionMode,
  onToggleArrowSectionMode,
  onSelectSection,
  onClose
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const skipRestoreRef = useRef(false);

  const activeSectionRef = useRef(activeSection);
  activeSectionRef.current = activeSection;

  const [focusedIndex, setFocusedIndex] = useState(() =>
    Math.max(
      0,
      JOURNEY_SECTIONS.findIndex((s) => s.id === activeSection)
    )
  );

  useEffect(() => {
    if (!isOpen) return;

    skipRestoreRef.current = false;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    const initialIdx = Math.max(
      0,
      JOURNEY_SECTIONS.findIndex((s) => s.id === activeSectionRef.current)
    );
    setFocusedIndex(initialIdx);

    const raf = window.requestAnimationFrame(() => {
      const targetBtn = itemRefs.current[initialIdx] ?? closeButtonRef.current;
      targetBtn?.focus();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      if (skipRestoreRef.current) return;
      const prev = previouslyFocusedRef.current;
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) {
        prev.focus();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleListKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const nextIdx = getRovingIndex(
      idx,
      e.key,
      JOURNEY_SECTIONS.length,
      'vertical'
    );
    if (nextIdx !== null) {
      e.preventDefault();
      setFocusedIndex(nextIdx);
      itemRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040711]/80 backdrop-blur-sm animate-in fade-in-50 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="keyboard-nav-dialog-title"
        aria-describedby="keyboard-nav-dialog-desc"
        data-testid="keyboard-shortcuts-dialog"
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0C1427] border border-[#1E2C4A] rounded-2xl shadow-2xl shadow-black/70 text-[#F4F7FF] animate-in zoom-in-95"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#1E2C4A] bg-[#10182A]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#53D8FF]/12 border border-[#53D8FF]/30 text-[#53D8FF] flex items-center justify-center shrink-0">
              <Keyboard className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="keyboard-nav-dialog-title"
                className="font-display font-bold text-lg sm:text-xl text-white tracking-tight"
              >
                Keyboard Navigation &amp; Shortcuts
              </h2>
              <p
                id="keyboard-nav-dialog-desc"
                className="text-xs sm:text-sm text-[#A7B3C9]"
              >
                Use arrow keys or shortcuts to move effortlessly between sections without a mouse.
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => {
              playSound('uiSecondary');
              onClose();
            }}
            aria-label="Close keyboard shortcuts dialog"
            className="p-2 rounded-lg bg-[#141F35] border border-[#1E2C4A] text-[#A7B3C9] hover:text-white hover:border-[#53D8FF]/50 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6">
          {/* Interactive Section Jumper */}
          <div className="md:col-span-5 flex flex-col">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#53D8FF]">
                Jump to Section
              </span>
              <span className="text-[11px] font-mono text-[#A7B3C9] flex items-center gap-1">
                <ArrowUpDown className="w-3 h-3" />
                <span>↑ / ↓ + Enter</span>
              </span>
            </div>

            <div
              role="listbox"
              aria-label="Page sections"
              className="space-y-1 bg-[#080D1B] border border-[#1E2C4A] rounded-xl p-2 max-h-[375px] overflow-y-auto"
            >
              {JOURNEY_SECTIONS.map((section, idx) => {
                const isCurrent = activeSection === section.id;
                const isFocused = focusedIndex === idx;
                return (
                  <button
                    key={section.id}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isCurrent}
                    tabIndex={isFocused ? 0 : -1}
                    onKeyDown={(e) => handleListKeyDown(e, idx)}
                    onFocus={() => setFocusedIndex(idx)}
                    onClick={() => {
                      playSound('navConfirm');
                      skipRestoreRef.current = true;
                      onSelectSection(section.id);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#53D8FF]/15 text-[#53D8FF] font-semibold border border-[#53D8FF]/30'
                        : 'text-[#F4F7FF]/90 hover:bg-[#141F35] border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-[11px] text-[#A7B3C9] w-5 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate">{section.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      {idx < 9 && (
                        <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#141F35] border border-[#1E2C4A] text-[#A7B3C9]">
                          {idx + 1}
                        </kbd>
                      )}
                      {idx === JOURNEY_SECTIONS.length - 1 && (
                        <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#141F35] border border-[#1E2C4A] text-[#A7B3C9]">
                          0
                        </kbd>
                      )}
                      <CornerDownLeft className="w-3 h-3 text-[#53D8FF]/60" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Shortcut Reference & Arrow Mode Toggle */}
          <div className="md:col-span-7 space-y-5">
            {/* Arrow-Key Section Mode Switch */}
            <div className="p-4 rounded-xl bg-[#10182A] border border-[#1E2C4A] flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  Arrow-Key Section Navigation (↑ / ↓)
                </p>
                <p className="text-xs text-[#A7B3C9] mt-0.5 leading-relaxed">
                  When enabled, pressing <kbd className="px-1 py-0.5 text-[10px] font-mono rounded bg-[#141F35] border border-[#1E2C4A] text-[#F4F7FF]">↑</kbd> or{' '}
                  <kbd className="px-1 py-0.5 text-[10px] font-mono rounded bg-[#141F35] border border-[#1E2C4A] text-[#F4F7FF]">↓</kbd> anywhere jumps directly between sections instead of line-scrolling.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={arrowSectionMode}
                aria-label="Toggle Arrow-Key Section Navigation"
                data-testid="toggle-arrow-section-mode"
                onClick={() => {
                  playSound('uiToggle');
                  onToggleArrowSectionMode();
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                  arrowSectionMode
                    ? 'bg-[#53D8FF] border-[#53D8FF]'
                    : 'bg-[#141F35] border-[#263759]'
                }`}
              >
                <span
                  className={`inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#080D1B] transition-transform ${
                    arrowSectionMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                >
                  {arrowSectionMode && <Check className="w-2.5 h-2.5 text-[#53D8FF]" />}
                </span>
              </button>
            </div>

            {KEYBOARD_SHORTCUT_GROUPS.map((group) => (
              <div key={group.title} className="space-y-2">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#A7B3C9]">
                  {group.title}
                </h3>
                <div className="bg-[#080D1B] border border-[#1E2C4A] rounded-xl divide-y divide-[#1E2C4A]/60">
                  {group.items.map((item) => (
                    <div
                      key={item.description}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                    >
                      <span className="text-[#F4F7FF]/90">{item.description}</span>
                      <span className="flex items-center gap-1 shrink-0">
                        {item.keys.map((keyLabel) => (
                          <kbd
                            key={keyLabel}
                            className="px-2 py-0.5 font-mono text-[11px] rounded-md bg-[#141F35] border border-[#1E2C4A] text-[#53D8FF] whitespace-nowrap"
                          >
                            {keyLabel}
                          </kbd>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
