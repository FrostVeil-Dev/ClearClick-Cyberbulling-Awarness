import React, { useState, useEffect, useRef } from 'react';
import {
  Shield,
  Share2,
  Link2,
  Award,
  Check,
  X,
  ArrowUpRight
} from 'lucide-react';
import { playSound } from '../utils/audio';
import {
  buildPlatformShareUrl,
  copyTextToClipboard,
  formatCertificateClipboardText,
  PledgeCertificateSummary
} from '../utils/share';
import { usePerformanceMode } from '../utils/PerformanceContext';
import { PerformancePreference } from '../utils/performance';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  pledgeCertificate?: PledgeCertificateSummary | null;
}

type CopyTarget = 'link' | 'certificate' | 'error' | null;

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  pledgeCertificate = null
}) => {
  const { mode, preference, recommendedMode, setPreference } = usePerformanceMode();
  const [shareOpen, setShareOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<CopyTarget>(null);
  const shareContainerRef = useRef<HTMLDivElement | null>(null);
  const shareButtonRef = useRef<HTMLButtonElement | null>(null);
  const statusTimerRef = useRef<number | null>(null);

  const handleNav = (id: string) => {
    playSound('navTransition');
    onNavigate(id);
  };

  useEffect(() => {
    return () => {
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!shareOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShareOpen(false);
        shareButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        shareContainerRef.current &&
        !shareContainerRef.current.contains(e.target as Node)
      ) {
        setShareOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handlePointerDown);
    };
  }, [shareOpen]);

  const setTransientStatus = (target: CopyTarget) => {
    setCopyStatus(target);
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setCopyStatus(null);
    }, 2800);
  };

  const getPlatformUrl = () => {
    if (typeof window === 'undefined') return 'https://clearclick.app/';
    return buildPlatformShareUrl(
      window.location.origin,
      window.location.pathname
    );
  };

  const handleCopyPlatformLink = async () => {
    const ok = await copyTextToClipboard(getPlatformUrl());
    if (ok) {
      playSound('copyConfirm');
      setTransientStatus('link');
    } else {
      setTransientStatus('error');
    }
  };

  const handleCopyCertificate = async () => {
    if (!pledgeCertificate) return;
    const summaryText = formatCertificateClipboardText(
      pledgeCertificate,
      getPlatformUrl()
    );
    const ok = await copyTextToClipboard(summaryText);
    if (ok) {
      playSound('copyConfirm');
      setTransientStatus('certificate');
    } else {
      setTransientStatus('error');
    }
  };

  const handleGoToPledge = () => {
    playSound('navTransition');
    setShareOpen(false);
    onNavigate('pledge');
  };

  return (
    <footer className="relative z-10 bg-[#050811]/95 border-t border-[#1E2C4A] cc-section-edge py-12 text-[#A7B3C9] no-print">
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
                <button type="button" onClick={() => handleNav('understand')} className="hover:text-white transition-colors cursor-pointer">
                  Understanding Cyberbullying
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('impact')} className="hover:text-white transition-colors cursor-pointer">
                  The Ripple Effect &amp; Impact
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('action-guide')} className="hover:text-white transition-colors cursor-pointer">
                  5-Step Action Protocol
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('simulator')} className="hover:text-white transition-colors cursor-pointer">
                  Interactive Scenario Simulator
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('quiz')} className="hover:text-white transition-colors cursor-pointer">
                  Digital Awareness Quiz
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('cyber-helplines')} className="hover:text-white transition-colors cursor-pointer">
                  Cyber Cell &amp; Regional Helplines
                </button>
              </li>
            </ul>
          </div>

          {/* Privacy & Share Action */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold font-mono uppercase text-white tracking-wider">
              Educational Privacy Guarantee
            </p>
            <p className="text-xs text-[#A7B3C9] leading-relaxed">
              CLEARCLICK is built strictly for student awareness and public education. We do not require registration, collect personal data, or store identifiable information.
            </p>
            <div className="text-[11px] text-[#69E6B1] flex items-center gap-1.5">
              <span>✓ 100% Client-Side Evaluation &amp; Privacy Safe</span>
            </div>

            {/* Share Platform / Completion Certificate Control */}
            <div ref={shareContainerRef} className="relative pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  ref={shareButtonRef}
                  type="button"
                  data-testid="footer-share-button"
                  aria-expanded={shareOpen}
                  aria-haspopup="dialog"
                  onClick={() => {
                    playSound('navMenu');
                    setShareOpen((prev) => !prev);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold cc-btn-sheen cc-interactive cursor-pointer ${
                    shareOpen
                      ? 'bg-[#53D8FF]/15 border-[#53D8FF] text-[#53D8FF]'
                      : 'bg-[#0D1528] border-[#1E2C4A] text-white hover:border-[#53D8FF]/55 hover:text-[#53D8FF]'
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Platform or Certificate</span>
                </button>

                {pledgeCertificate && (
                  <span className="text-[11px] text-[#69E6B1] font-mono">
                    Certificate ready
                  </span>
                )}
              </div>

              {shareOpen && (
                <div
                  role="dialog"
                  aria-label="Share CLEARCLICK link or completion certificate"
                  data-testid="footer-share-panel"
                  className="mt-3 sm:absolute sm:bottom-full sm:right-0 sm:mb-3 sm:w-96 z-30 rounded-2xl bg-[#090F1E] border border-[#1E2C4A] p-4 shadow-2xl shadow-black/75 space-y-3 animate-in fade-in-50"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#1E2C4A]/80">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      Share to Clipboard
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setShareOpen(false);
                        shareButtonRef.current?.focus();
                      }}
                      aria-label="Close share options"
                      className="p-1 rounded-lg text-[#A7B3C9] hover:text-white hover:bg-[#10192F] transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Option 1: Copy Direct Link */}
                  <button
                    type="button"
                    data-testid="footer-share-link-btn"
                    onClick={handleCopyPlatformLink}
                    className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      copyStatus === 'link'
                        ? 'bg-[#69E6B1]/10 border-[#69E6B1]/50 text-white'
                        : 'bg-[#0D1528] border-[#1E2C4A] hover:border-[#53D8FF]/50 text-[#F4F7FF]'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#53D8FF]/10 border border-[#53D8FF]/30 flex items-center justify-center text-[#53D8FF] shrink-0">
                      {copyStatus === 'link' ? (
                        <Check className="w-4 h-4 text-[#69E6B1]" />
                      ) : (
                        <Link2 className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-white">
                        {copyStatus === 'link'
                          ? 'Direct platform link copied!'
                          : 'Copy Direct Platform Link'}
                      </p>
                      <p className="text-[11px] text-[#A7B3C9] mt-0.5 truncate">
                        {getPlatformUrl()}
                      </p>
                    </div>
                  </button>

                  {/* Option 2: Share Digital Pledge Completion Certificate */}
                  {pledgeCertificate ? (
                    <button
                      type="button"
                      data-testid="footer-share-certificate-btn"
                      onClick={handleCopyCertificate}
                      className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        copyStatus === 'certificate'
                          ? 'bg-[#69E6B1]/10 border-[#69E6B1]/50 text-white'
                          : 'bg-[#0D1528] border-[#1E2C4A] hover:border-[#69E6B1]/50 text-[#F4F7FF]'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#69E6B1]/10 border border-[#69E6B1]/30 flex items-center justify-center text-[#69E6B1] shrink-0">
                        {copyStatus === 'certificate' ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Award className="w-4 h-4" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-white">
                          {copyStatus === 'certificate'
                            ? 'Certificate copied to clipboard!'
                            : 'Copy Completion Certificate'}
                        </p>
                        <p className="text-[11px] text-[#A7B3C9] mt-0.5">
                          {pledgeCertificate.recipientName} · {pledgeCertificate.commitmentCount} commitments · {pledgeCertificate.confirmedDateLabel}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <div className="p-3 rounded-xl bg-[#0B1222] border border-[#1E2C4A] space-y-2">
                      <div className="flex items-start gap-2.5">
                        <Award className="w-4 h-4 text-[#A7B3C9] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-[#F4F7FF]">
                            Completion Certificate Not Signed Yet
                          </p>
                          <p className="text-[11px] text-[#A7B3C9] mt-0.5 leading-relaxed">
                            Generate your certificate in the Digital Pledge section first to copy it to your clipboard.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        data-testid="footer-go-to-pledge-btn"
                        onClick={handleGoToPledge}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#53D8FF] hover:underline cursor-pointer"
                      >
                        <span>Go to Digital Pledge</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <div role="status" aria-live="polite" className="sr-only">
                    {copyStatus === 'link'
                      ? 'Direct link to CLEARCLICK copied to clipboard.'
                      : copyStatus === 'certificate'
                      ? 'Digital Respect Pledge completion certificate copied to clipboard.'
                      : copyStatus === 'error'
                      ? 'Could not copy to clipboard.'
                      : ''}
                  </div>

                  {copyStatus === 'error' && (
                    <p className="text-[11px] text-[#FF7777]">
                      Clipboard access was blocked by the browser. Please allow clipboard permissions and try again.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Legal / Copyright & Graphics Mode Strip */}
        <div className="pt-8 border-t border-[#1E2C4A]/60 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-[#718096]">
          <p>© {new Date().getFullYear()} CLEARCLICK Initiative. Built for educational social awareness.</p>

          <div
            data-testid="perf-mode-switcher"
            role="group"
            aria-label="Graphics performance mode"
            className="flex flex-wrap items-center justify-center gap-1.5 text-[11px]"
          >
            <span className="text-[#A7B3C9] font-mono mr-1">
              Graphics:
            </span>
            {(
              [
                { id: 'auto', label: `Auto (${recommendedMode[0].toUpperCase()}${recommendedMode.slice(1)})` },
                { id: 'high', label: 'High' },
                { id: 'balanced', label: 'Balanced' },
                { id: 'low', label: 'Low' }
              ] as Array<{ id: PerformancePreference; label: string }>
            ).map((opt) => {
              const isSelected = preference === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`perf-mode-btn-${opt.id}`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    playSound('uiToggle');
                    setPreference(opt.id);
                  }}
                  className={`px-2.5 py-1 rounded-md border font-mono transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#53D8FF]/15 border-[#53D8FF]/60 text-[#53D8FF] font-semibold'
                      : 'bg-[#0B1222] border-[#1E2C4A] text-[#A7B3C9] hover:text-white hover:border-[#53D8FF]/35'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
            <span className="sr-only">Active performance mode: {mode}</span>
          </div>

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
