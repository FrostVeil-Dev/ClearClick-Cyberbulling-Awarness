import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Download,
  Printer,
  RotateCcw,
  Sparkles,
  Copy,
  Check,
  AlertCircle,
  Award,
  BadgeCheck
} from 'lucide-react';
import { PLEDGE_STATEMENTS } from '../data/contentData';
import {
  isPledgeValid,
  isPledgeNameValid,
  normalizePledgerName,
  generateCertificateId,
  formatPledgeDate
} from '../utils/logic';
import { playSound } from '../utils/audio';
import {
  buildPlatformShareUrl,
  CertificateTheme,
  copyTextToClipboard,
  formatCertificateClipboardText,
  PledgeCertificateSummary
} from '../utils/share';
import {
  getCertificatePalette,
  renderCertificatePngDataUrl
} from '../utils/certificateRenderer';
import confetti from 'canvas-confetti';
import { MagneticButton, SpotlightCard } from './InteractiveSurface';

interface DigitalPledgeSectionProps {
  onCertificateChange?: (certificate: PledgeCertificateSummary | null) => void;
}

export const DigitalPledgeSection: React.FC<DigitalPledgeSectionProps> = ({
  onCertificateChange
}) => {
  const [selectedPledges, setSelectedPledges] = useState<string[]>(
    PLEDGE_STATEMENTS.map((p) => p.id)
  );
  const [pledgerName, setPledgerName] = useState('');
  const [nameTouched, setNameTouched] = useState(false);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [certificateTheme, setCertificateTheme] = useState<CertificateTheme>('cyan');
  const [pledgeGenerated, setPledgeGenerated] = useState(false);
  const [generatedDate, setGeneratedDate] = useState<Date>(new Date());
  const [issuedName, setIssuedName] = useState('');
  const [certificateId, setCertificateId] = useState('');
  const [copiedCert, setCopiedCert] = useState(false);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const normalizedName = normalizePledgerName(pledgerName);
  const nameIsValid = isPledgeNameValid(pledgerName, 2);
  const commitmentsValid = isPledgeValid(selectedPledges, 3);
  const showNameError = (hasAttemptedSubmit || nameTouched) && !nameIsValid;

  const handleTogglePledge = (id: string) => {
    playSound('uiToggle');
    if (selectedPledges.includes(id)) {
      setSelectedPledges(selectedPledges.filter((item) => item !== id));
    } else {
      setSelectedPledges([...selectedPledges, id]);
    }
  };

  const handleSelectAll = () => {
    playSound('actionSelect');
    setSelectedPledges(PLEDGE_STATEMENTS.map((p) => p.id));
  };

  const handleGeneratePledge = (e?: React.FormEvent) => {
    e?.preventDefault();
    setHasAttemptedSubmit(true);

    if (!nameIsValid) {
      playSound('notification');
      nameInputRef.current?.focus();
      return;
    }

    if (!commitmentsValid) {
      playSound('notification');
      return;
    }

    playSound('pledgeComplete');
    const now = new Date();
    const certSerial = generateCertificateId(normalizedName, now);

    setIssuedName(normalizedName);
    setCertificateId(certSerial);
    setGeneratedDate(now);
    setPledgeGenerated(true);

    const chosenStatements = PLEDGE_STATEMENTS.filter((p) =>
      selectedPledges.includes(p.id)
    ).map((p) => p.text);

    onCertificateChange?.({
      recipientName: normalizedName,
      theme: certificateTheme,
      commitmentCount: chosenStatements.length,
      commitments: chosenStatements,
      confirmedAtIso: now.toISOString(),
      confirmedDateLabel: formatPledgeDate(now),
      certificateId: certSerial
    });

    try {
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.6 },
        colors:
          certificateTheme === 'emerald'
            ? ['#69E6B1', '#53D8FF', '#FFFFFF']
            : certificateTheme === 'violet'
            ? ['#8B7CFF', '#53D8FF', '#FFD700']
            : ['#53D8FF', '#8B7CFF', '#69E6B1']
      });
    } catch {
      // Confetti fallback
    }
  };

  const handleReset = () => {
    playSound('uiSecondary');
    setPledgeGenerated(false);
    setCopiedCert(false);
    setHasAttemptedSubmit(false);
    setNameTouched(false);
    setSelectedPledges(PLEDGE_STATEMENTS.map((p) => p.id));
    onCertificateChange?.(null);
  };

  const handleDownloadCertificate = async () => {
    const recipient = issuedName || normalizedName;
    if (!recipient || isExportingPng) return;

    playSound('actionReport');
    setIsExportingPng(true);
    try {
      const chosenStatements = PLEDGE_STATEMENTS.filter((p) =>
        selectedPledges.includes(p.id)
      ).map((p) => p.text);

      const dataUrl = await renderCertificatePngDataUrl({
        recipientName: recipient,
        theme: certificateTheme,
        commitments: chosenStatements,
        confirmedDateLabel: formatPledgeDate(generatedDate),
        certificateId: certificateId || generateCertificateId(recipient, generatedDate)
      });

      if (!dataUrl) return;
      const link = document.createElement('a');
      link.download = `ClearClick-Digital-Pledge-${recipient.replace(/\s+/g, '-')}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setIsExportingPng(false);
    }
  };

  const handlePrint = () => {
    playSound('uiSecondary');
    window.print();
  };

  const handleCopyCertificate = async () => {
    const recipient = issuedName || normalizedName;
    if (!recipient) return;

    const chosenStatements = PLEDGE_STATEMENTS.filter((p) =>
      selectedPledges.includes(p.id)
    ).map((p) => p.text);

    const platformUrl = buildPlatformShareUrl(
      window.location.origin,
      window.location.pathname
    );
    const text = formatCertificateClipboardText(
      {
        recipientName: recipient,
        theme: certificateTheme,
        commitmentCount: chosenStatements.length,
        commitments: chosenStatements,
        confirmedAtIso: generatedDate.toISOString(),
        confirmedDateLabel: formatPledgeDate(generatedDate),
        certificateId
      },
      platformUrl
    );

    const ok = await copyTextToClipboard(text);
    if (ok) {
      playSound('copyConfirm');
      setCopiedCert(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedCert(false), 2600);
    }
  };

  const activePalette = getCertificatePalette(certificateTheme);
  const displayName = issuedName || normalizedName;
  const confirmedCommitments = PLEDGE_STATEMENTS.filter((p) =>
    selectedPledges.includes(p.id)
  );
  const yearLabel = certificateId.split('-')[1] || String(generatedDate.getUTCFullYear());

  return (
    <section
      id="pledge"
      className="py-24 bg-[#080D1B]/94 border-t border-[#1E2C4A]/65 cc-section-edge relative"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 cc-header-stagger">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#69E6B1] mb-3">
            <span>Community Honor Code</span>
            <span aria-hidden="true" className="text-[#A7B3C9]">
              ·
            </span>
            <span className="text-[#A7B3C9] font-normal normal-case">
              Official Commitment &amp; Certificate
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-display"
            style={{ textWrap: 'balance' }}
          >
            TAKE THE CLEARCLICK PLEDGE.
          </h2>
          <p className="text-base text-[#A7B3C9] leading-relaxed">
            A safer internet begins with the choices we make every day. Enter your full name, select your personal commitments, and earn your official verified digital respect certificate.
          </p>
        </div>

        {!pledgeGenerated ? (
          /* Step 1: Mandatory Name Entry, Theme & Commitment Selection */
          <SpotlightCard
            tilt={false}
            className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-10 shadow-2xl shadow-black/40"
          >
            <form onSubmit={handleGeneratePledge} noValidate className="space-y-8">
              {/* Name Input & Theme Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pb-6 border-b border-[#1E2C4A]">
                <div className="sm:col-span-7">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="pledge-recipient-name"
                      className="block text-xs font-mono font-bold text-[#53D8FF] uppercase tracking-wider"
                    >
                      Recipient Full Name <span className="text-[#FF7777]">*</span>
                    </label>
                    <span className="text-[11px] font-mono text-[#A7B3C9]">
                      Required for Certificate
                    </span>
                  </div>
                  <input
                    ref={nameInputRef}
                    id="pledge-recipient-name"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={showNameError}
                    aria-describedby={
                      showNameError ? 'pledge-name-error' : 'pledge-name-helper'
                    }
                    value={pledgerName}
                    onChange={(e) => {
                      setPledgerName(e.target.value);
                    }}
                    onBlur={() => setNameTouched(true)}
                    placeholder="Enter your full name (e.g., Jordan Alvarez)"
                    maxLength={48}
                    className={`w-full px-4 py-2.5 rounded-xl bg-[#090F1E] border text-white placeholder-[#A7B3C9]/50 text-sm focus:outline-none transition-colors ${
                      showNameError
                        ? 'border-[#FF7777] focus:border-[#FF7777]'
                        : 'border-[#1E2C4A] focus:border-[#53D8FF]'
                    }`}
                  />
                  {showNameError ? (
                    <p
                      id="pledge-name-error"
                      role="alert"
                      data-testid="pledge-name-error"
                      className="mt-2 flex items-center gap-1.5 text-xs text-[#FF8C8C] font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Please enter your full name (at least 2 characters) so it can be inscribed on your certificate.
                      </span>
                    </p>
                  ) : (
                    <p
                      id="pledge-name-helper"
                      className="mt-2 text-[11px] text-[#A7B3C9]"
                    >
                      Your name will be officially inscribed on your certificate and high-resolution PNG export.
                    </p>
                  )}
                </div>

                <div className="sm:col-span-5">
                  <label className="block text-xs font-mono font-bold text-[#A7B3C9] uppercase tracking-wider mb-2">
                    Certificate Style Theme
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playSound('actionSelect');
                        setCertificateTheme('cyan');
                      }}
                      className={`py-2.5 px-2 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                        certificateTheme === 'cyan'
                          ? 'bg-[#53D8FF]/20 border-[#53D8FF] text-[#53D8FF]'
                          : 'bg-[#10192F] border-[#1E2C4A] text-[#A7B3C9] hover:text-white'
                      }`}
                    >
                      Cyber Cyan
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playSound('actionSelect');
                        setCertificateTheme('violet');
                      }}
                      className={`py-2.5 px-2 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                        certificateTheme === 'violet'
                          ? 'bg-[#8B7CFF]/20 border-[#8B7CFF] text-[#8B7CFF]'
                          : 'bg-[#10192F] border-[#1E2C4A] text-[#A7B3C9] hover:text-white'
                      }`}
                    >
                      Royal Violet
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playSound('actionSelect');
                        setCertificateTheme('emerald');
                      }}
                      className={`py-2.5 px-2 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                        certificateTheme === 'emerald'
                          ? 'bg-[#69E6B1]/20 border-[#69E6B1] text-[#69E6B1]'
                          : 'bg-[#10192F] border-[#1E2C4A] text-[#A7B3C9] hover:text-white'
                      }`}
                    >
                      Guardian Mint
                    </button>
                  </div>
                </div>
              </div>

              {/* Checklist */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#A7B3C9]">
                    Select your commitments ({selectedPledges.length} of{' '}
                    {PLEDGE_STATEMENTS.length} Selected)
                  </p>
                  <button
                    type="button"
                    onClick={handleSelectAll}
                    className="text-xs text-[#53D8FF] hover:underline cursor-pointer"
                  >
                    Select All 7 Statements
                  </button>
                </div>

                <div className="space-y-3">
                  {PLEDGE_STATEMENTS.map((stmt) => {
                    const isChecked = selectedPledges.includes(stmt.id);
                    return (
                      <button
                        type="button"
                        key={stmt.id}
                        onClick={() => handleTogglePledge(stmt.id)}
                        className={`w-full flex items-start gap-4 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-[#10192F] border-[#53D8FF]/60 text-white'
                            : 'bg-[#090F1E] border-[#1E2C4A] text-[#A7B3C9] opacity-80'
                        }`}
                      >
                        <div
                          className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                            isChecked
                              ? 'bg-[#53D8FF] border-[#53D8FF] text-[#080D1B]'
                              : 'border-[#1E2C4A] bg-[#080D1B]'
                          }`}
                        >
                          {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                        </div>
                        <p className="text-sm sm:text-base leading-relaxed flex-1">
                          {stmt.text}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Generate Trigger */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#1E2C4A]">
                <div className="text-xs text-[#A7B3C9] space-y-0.5">
                  <p>
                    Full name + minimum 3 commitments required to issue your official certificate.
                  </p>
                  {!commitmentsValid && (
                    <p className="text-[#FF8C8C] font-medium">
                      Select at least {3 - selectedPledges.length} more commitment
                      {3 - selectedPledges.length === 1 ? '' : 's'}.
                    </p>
                  )}
                </div>
                <MagneticButton
                  type="submit"
                  maxOffsetPx={3.5}
                  disabled={!commitmentsValid}
                  data-testid="generate-pledge-btn"
                  className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#53D8FF] to-[#69E6B1] text-[#080D1B] font-bold text-sm rounded-xl shadow-lg shadow-[#53D8FF]/25 hover:brightness-105 disabled:opacity-50 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate My Pledge Certificate</span>
                </MagneticButton>
              </div>
            </form>
          </SpotlightCard>
        ) : (
          /* Step 2: High-Quality Official Digital Respect Certificate */
          <div className="space-y-8 animate-in zoom-in-95 duration-300">
            <div
              data-testid="pledge-certificate-card"
              className="relative rounded-3xl p-4 sm:p-6 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)] overflow-hidden bg-gradient-to-br from-[#060A16] via-[#0B152C] to-[#060A16]"
              style={{
                border: `1.5px solid ${activePalette.borderTint}`
              }}
            >
              {/* Ambient Radial Spotlight Behind Conferral Header */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full blur-3xl opacity-75"
                style={{ backgroundColor: activePalette.glowSoft }}
              />

              {/* Architectural Faint Grid & Central Crest Watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                  backgroundSize: '44px 44px'
                }}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] opacity-[0.035] text-white"
              >
                <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="100" cy="100" r="72" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <path
                  d="M100 32 L148 54 V98 C148 134 126 160 100 172 C74 160 52 134 52 98 V54 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>

              {/* Inner Architectural Frame */}
              <div className="relative rounded-2xl border border-[#1E2C4A] bg-[#080E1E]/65 pt-9 pb-7 px-5 sm:p-10 lg:p-12">
                {/* Inner Micro-Line */}
                <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-white/[0.06]" />

                {/* Corner Filigree L-Brackets */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="pointer-events-none absolute top-3 left-3 w-5 h-5 sm:top-4 sm:left-4 sm:w-7 sm:h-7"
                  style={{ color: activePalette.accentPrimary }}
                >
                  <path d="M2 34 V2 H34" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M8 26 V8 H26" fill="none" stroke={activePalette.accentSecondary} strokeWidth="1.2" opacity="0.85" />
                  <circle cx="8" cy="8" r="2" fill="currentColor" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="pointer-events-none absolute top-3 right-3 w-5 h-5 sm:top-4 sm:right-4 sm:w-7 sm:h-7 rotate-90"
                  style={{ color: activePalette.accentPrimary }}
                >
                  <path d="M2 34 V2 H34" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M8 26 V8 H26" fill="none" stroke={activePalette.accentSecondary} strokeWidth="1.2" opacity="0.85" />
                  <circle cx="8" cy="8" r="2" fill="currentColor" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 sm:bottom-4 sm:left-4 sm:w-7 sm:h-7 -rotate-90"
                  style={{ color: activePalette.accentPrimary }}
                >
                  <path d="M2 34 V2 H34" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M8 26 V8 H26" fill="none" stroke={activePalette.accentSecondary} strokeWidth="1.2" opacity="0.85" />
                  <circle cx="8" cy="8" r="2" fill="currentColor" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 sm:bottom-4 sm:right-4 sm:w-7 sm:h-7 rotate-180"
                  style={{ color: activePalette.accentPrimary }}
                >
                  <path d="M2 34 V2 H34" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M8 26 V8 H26" fill="none" stroke={activePalette.accentSecondary} strokeWidth="1.2" opacity="0.85" />
                  <circle cx="8" cy="8" r="2" fill="currentColor" />
                </svg>

                {/* Certificate Top Authority Header */}
                <div className="relative text-center space-y-3 pb-7 border-b border-white/[0.08]">
                  <div
                    className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center border shadow-lg"
                    style={{
                      backgroundColor: activePalette.glowSoft,
                      borderColor: activePalette.borderTint,
                      color: activePalette.accentPrimary
                    }}
                  >
                    <ShieldCheck className="w-7 h-7" />
                  </div>

                  <div className="flex items-center justify-center gap-3">
                    <span className="hidden sm:block h-px w-12 bg-white/15" />
                    <p
                      className="text-[11px] sm:text-xs uppercase tracking-[0.22em] font-mono font-bold"
                      style={{ color: activePalette.accentPrimary }}
                    >
                      CLEARCLICK · DIGITAL RESPECT INITIATIVE
                    </p>
                    <span className="hidden sm:block h-px w-12 bg-white/15" />
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
                    CERTIFICATE OF DIGITAL RESPECT
                  </h3>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#A7B3C9]">
                    Official Honour &amp; Anti-Cyberbullying Credential
                  </p>
                </div>

                {/* Hero Recipient Conferral Block */}
                <div className="relative text-center py-8 px-2 sm:px-6 space-y-4">
                  <p
                    className="text-[11px] font-mono font-bold uppercase tracking-[0.2em]"
                    style={{ color: activePalette.accentSecondary }}
                  >
                    This Credential Is Proudly Conferred Upon
                  </p>

                  <div className="inline-block max-w-full">
                    <p
                      data-testid="certificate-recipient-name"
                      className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight break-words bg-clip-text text-transparent pb-2"
                      style={{
                        backgroundImage: `linear-gradient(95deg, #FFFFFF 15%, ${activePalette.highlight} 55%, ${activePalette.accentPrimary} 100%)`
                      }}
                    >
                      {displayName}
                    </p>
                    <div
                      className="h-[2px] w-full max-w-md mx-auto rounded-full"
                      style={{
                        background: `linear-gradient(90deg, transparent 0%, ${activePalette.accentPrimary} 50%, transparent 100%)`
                      }}
                    />
                  </div>

                  <p className="text-sm sm:text-base text-[#E2E8F0] max-w-2xl mx-auto leading-relaxed">
                    In recognition of{' '}
                    <strong className="text-white font-bold">{displayName}</strong>
                    ’s signed commitment to uphold empathy, safety, and accountability across all digital communities.
                  </p>

                  <p className="text-xs sm:text-sm text-[#A7B3C9] italic font-medium">
                    “I Choose Kindness. I Choose Respect. I Choose Responsibility.”
                  </p>
                </div>

                {/* Signed Commitments Showcase Grid */}
                <div className="relative rounded-2xl bg-[#070C19]/85 border border-[#1E2C4A]/90 p-5 sm:p-6 mb-8">
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/[0.06]">
                    <span
                      className="text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5"
                      style={{ color: activePalette.accentPrimary }}
                    >
                      <BadgeCheck className="w-4 h-4" />
                      <span>Signed Commitments</span>
                    </span>
                    <span className="text-[11px] font-mono text-[#A7B3C9]">
                      {confirmedCommitments.length} of {PLEDGE_STATEMENTS.length} Affirmed
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
                    {confirmedCommitments.map((stmt, idx) => {
                      const isCenteredLast =
                        confirmedCommitments.length % 2 === 1 &&
                        idx === confirmedCommitments.length - 1;
                      return (
                        <div
                          key={stmt.id}
                          className={`flex items-start gap-2.5 p-2.5 rounded-xl bg-[#0C1428]/70 border border-white/[0.05] ${
                            isCenteredLast ? 'md:col-span-2 md:max-w-lg md:mx-auto md:w-full' : ''
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-bold border"
                            style={{
                              backgroundColor: activePalette.glowSoft,
                              borderColor: activePalette.borderTint,
                              color: activePalette.accentPrimary
                            }}
                          >
                            ✓
                          </span>
                          <span className="text-xs sm:text-[13px] text-[#E2E8F0] leading-relaxed">
                            {stmt.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Verification Footer: Signature · Official Rosette Seal · Credential Serial */}
                <div className="relative pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6 items-center text-center">
                  {/* Authorized Board Signature */}
                  <div className="space-y-1.5">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 180 42"
                      className="w-36 h-9 mx-auto"
                      style={{ color: activePalette.highlight }}
                    >
                      <path
                        d="M14 29 C28 10, 38 32, 52 17 C64 5, 72 28, 88 18 C100 11, 112 24, 134 19 C146 16, 156 22, 168 18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="h-px w-44 mx-auto bg-[#28375A]" />
                    <p className="text-xs font-bold text-white font-display">
                      ClearClick Safety &amp; Respect Board
                    </p>
                    <p className="text-[11px] text-[#A7B3C9] font-mono">
                      Issued on {formatPledgeDate(generatedDate)}
                    </p>
                  </div>

                  {/* Scalloped SVG Verification Seal */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="relative w-24 h-24 flex items-center justify-center">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 120 120"
                        className="w-full h-full"
                      >
                        <circle
                          cx="60"
                          cy="60"
                          r="54"
                          fill="#0B1429"
                          stroke={activePalette.accentPrimary}
                          strokeWidth="2"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="45"
                          fill="none"
                          stroke={activePalette.accentSecondary}
                          strokeWidth="1.2"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="36"
                          fill="none"
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth="1"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">
                        <span
                          className="text-[8px] font-mono font-bold tracking-widest uppercase"
                          style={{ color: activePalette.accentPrimary }}
                        >
                          VERIFIED
                        </span>
                        <Award
                          className="w-5 h-5 my-0.5"
                          style={{ color: '#FFFFFF' }}
                        />
                        <span
                          className="text-[9px] font-mono font-bold"
                          style={{ color: activePalette.accentSecondary }}
                        >
                          {yearLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Credential Registry & Serial */}
                  <div className="space-y-1.5">
                    <p
                      data-testid="certificate-serial-id"
                      className="text-sm font-mono font-bold tracking-wider"
                      style={{ color: activePalette.accentPrimary }}
                    >
                      {certificateId}
                    </p>
                    <div className="h-px w-44 mx-auto bg-[#28375A]" />
                    <p className="text-xs font-bold text-white font-display">
                      Official Verified Credential
                    </p>
                    <p className="text-[11px] text-[#A7B3C9] font-mono">
                      Holder: {displayName}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-center gap-4 no-print">
              <MagneticButton
                type="button"
                maxOffsetPx={3.5}
                onClick={handleDownloadCertificate}
                disabled={isExportingPng}
                className="flex items-center gap-2 px-6 py-3.5 bg-[#53D8FF] hover:bg-[#6be0ff] text-[#080D1B] font-bold text-sm rounded-xl shadow-md shadow-[#53D8FF]/25 cursor-pointer disabled:opacity-60"
              >
                <Download className="w-4 h-4" />
                <span>
                  {isExportingPng ? 'Preparing High-Res PNG...' : 'Download High-Res PNG'}
                </span>
              </MagneticButton>

              <button
                type="button"
                data-testid="pledge-copy-certificate-btn"
                onClick={handleCopyCertificate}
                className={`flex items-center gap-2 px-6 py-3.5 border font-semibold text-sm rounded-xl transition-all cursor-pointer ${
                  copiedCert
                    ? 'bg-[#69E6B1]/15 border-[#69E6B1]/60 text-[#69E6B1]'
                    : 'bg-[#0D1528] hover:bg-[#131F3A] text-white border-[#1E2C4A]'
                }`}
              >
                {copiedCert ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4 text-[#53D8FF]" />
                )}
                <span>{copiedCert ? 'Certificate Copied' : 'Copy Certificate'}</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="flex items-center gap-2 px-6 py-3.5 bg-[#0D1528] hover:bg-[#131F3A] text-white border border-[#1E2C4A] font-semibold text-sm rounded-xl transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Certificate</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-2 px-6 py-3.5 bg-transparent hover:bg-white/5 text-[#A7B3C9] hover:text-white text-sm rounded-xl transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Customize Commitments</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
