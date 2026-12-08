import React, { useState, useEffect, useRef } from 'react';
import {
  Download,
  Printer,
  RotateCcw,
  Sparkles,
  Copy,
  Check,
  AlertCircle,
  Eye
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
import { usePerformanceMode } from '../utils/PerformanceContext';
import { MagneticButton, SpotlightCard } from './InteractiveSurface';
import { CertificatePreview } from './CertificatePreview';

interface DigitalPledgeSectionProps {
  onCertificateChange?: (certificate: PledgeCertificateSummary | null) => void;
}

const THEME_OPTIONS: Array<{
  id: CertificateTheme;
  label: string;
  activeClass: string;
}> = [
  {
    id: 'cyan',
    label: 'Cyber Cyan',
    activeClass: 'bg-[#53D8FF]/20 border-[#53D8FF] text-[#53D8FF]'
  },
  {
    id: 'violet',
    label: 'Royal Violet',
    activeClass: 'bg-[#8B7CFF]/20 border-[#8B7CFF] text-[#8B7CFF]'
  },
  {
    id: 'emerald',
    label: 'Guardian Mint',
    activeClass: 'bg-[#69E6B1]/20 border-[#69E6B1] text-[#69E6B1]'
  }
];

export const DigitalPledgeSection: React.FC<DigitalPledgeSectionProps> = ({
  onCertificateChange
}) => {
  const { budgets } = usePerformanceMode();
  const [selectedPledges, setSelectedPledges] = useState<string[]>(
    PLEDGE_STATEMENTS.map((p) => p.id)
  );
  const [pledgerName, setPledgerName] = useState('');
  const [nameTouched, setNameTouched] = useState(false);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [certificateTheme, setCertificateTheme] = useState<CertificateTheme>('cyan');
  const [pledgeGenerated, setPledgeGenerated] = useState(false);
  const [generatedDate, setGeneratedDate] = useState<Date>(() => new Date());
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

  const confirmedCommitments = PLEDGE_STATEMENTS.filter((p) =>
    selectedPledges.includes(p.id)
  );
  const previewDate = generatedDate;
  const previewDateLabel = formatPledgeDate(previewDate);
  const previewSerialId = generateCertificateId(normalizedName || 'ClearClick Preview', previewDate);
  const activePalette = getCertificatePalette(certificateTheme);
  const displayName = issuedName || normalizedName;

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

  const handleThemeSelect = (nextTheme: CertificateTheme) => {
    playSound('actionSelect');
    setCertificateTheme(nextTheme);

    if (pledgeGenerated && (issuedName || normalizedName)) {
      const recipient = issuedName || normalizedName;
      const chosenStatements = confirmedCommitments.map((p) => p.text);
      onCertificateChange?.({
        recipientName: recipient,
        theme: nextTheme,
        commitmentCount: chosenStatements.length,
        commitments: chosenStatements,
        confirmedAtIso: generatedDate.toISOString(),
        confirmedDateLabel: formatPledgeDate(generatedDate),
        certificateId: certificateId || generateCertificateId(recipient, generatedDate)
      });
    }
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

    const chosenStatements = confirmedCommitments.map((p) => p.text);

    onCertificateChange?.({
      recipientName: normalizedName,
      theme: certificateTheme,
      commitmentCount: chosenStatements.length,
      commitments: chosenStatements,
      confirmedAtIso: now.toISOString(),
      confirmedDateLabel: formatPledgeDate(now),
      certificateId: certSerial
    });

    if (budgets.enableConfetti) {
      import('canvas-confetti')
        .then(({ default: confetti }) => {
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
        })
        .catch(() => {
          // Confetti fallback
        });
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
      const chosenStatements = confirmedCommitments.map((p) => p.text);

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

    const chosenStatements = confirmedCommitments.map((p) => p.text);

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

  return (
    <section
      id="pledge"
      className="py-24 bg-[#080D1B]/94 border-t border-[#1E2C4A]/65 cc-section-edge relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 cc-header-stagger">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#69E6B1] mb-3">
            <span>Community Honor Code</span>
            <span aria-hidden="true" className="text-[#A7B3C9]">
              ·
            </span>
            <span className="text-[#A7B3C9] font-normal normal-case">
              Official Commitment &amp; Certificate Studio
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-display"
            style={{ textWrap: 'balance' }}
          >
            TAKE THE CLEARCLICK PLEDGE.
          </h2>
          <p className="text-base text-[#A7B3C9] leading-relaxed">
            Personalize your Digital Respect Pledge below and watch your credential preview and dynamic signature update live before issuing or downloading.
          </p>
        </div>

        {!pledgeGenerated ? (
          /* Step 1: Split Studio — Form Controls + Live Interactive Certificate Preview */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Configurator Form */}
            <SpotlightCard
              tilt={false}
              className="lg:col-span-5 bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-5 sm:p-7 shadow-2xl shadow-black/40"
            >
              <form onSubmit={handleGeneratePledge} noValidate className="space-y-6">
                {/* Recipient Name */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="pledge-recipient-name"
                      className="block text-xs font-mono font-bold text-[#53D8FF] uppercase tracking-wider"
                    >
                      Recipient Full Name <span className="text-[#FF7777]">*</span>
                    </label>
                    <span className="text-[11px] font-mono text-[#A7B3C9]">
                      Required · Syncs Signature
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
                      Updates your nameplate, attestation, and signatory signature live in the preview.
                    </p>
                  )}
                </div>

                {/* Theme Selector */}
                <div className="pt-4 border-t border-[#1E2C4A]">
                  <label className="block text-xs font-mono font-bold text-[#A7B3C9] uppercase tracking-wider mb-2.5">
                    Certificate Accent Theme
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {THEME_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleThemeSelect(option.id)}
                        className={`py-2.5 px-2 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer whitespace-nowrap ${
                          certificateTheme === option.id
                            ? option.activeClass
                            : 'bg-[#10192F] border-[#1E2C4A] text-[#A7B3C9] hover:text-white'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Commitments Checklist */}
                <div className="pt-4 border-t border-[#1E2C4A]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#A7B3C9] tabular-nums">
                      Commitments ({selectedPledges.length} of {PLEDGE_STATEMENTS.length})
                    </p>
                    <button
                      type="button"
                      onClick={handleSelectAll}
                      className="text-xs text-[#53D8FF] hover:underline cursor-pointer"
                    >
                      Select All 7
                    </button>
                  </div>

                  <div className="space-y-2">
                    {PLEDGE_STATEMENTS.map((stmt) => {
                      const isChecked = selectedPledges.includes(stmt.id);
                      return (
                        <button
                          type="button"
                          key={stmt.id}
                          onClick={() => handleTogglePledge(stmt.id)}
                          aria-pressed={isChecked}
                          className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-[#10192F] border-[#53D8FF]/55 text-white'
                              : 'bg-[#090F1E] border-[#1E2C4A] text-[#A7B3C9] opacity-80 hover:opacity-100'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                              isChecked
                                ? 'bg-[#53D8FF] border-[#53D8FF] text-[#080D1B]'
                                : 'border-[#1E2C4A] bg-[#080D1B]'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <p className="text-xs sm:text-[13px] leading-snug flex-1">
                            {stmt.text}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Generate / Issue Trigger */}
                <div className="pt-4 border-t border-[#1E2C4A] space-y-3">
                  {!commitmentsValid && (
                    <p className="text-xs text-[#FF8C8C] font-medium">
                      Select at least {3 - selectedPledges.length} more commitment
                      {3 - selectedPledges.length === 1 ? '' : 's'} to unlock issuance.
                    </p>
                  )}

                  <MagneticButton
                    type="submit"
                    maxOffsetPx={3.5}
                    disabled={!commitmentsValid}
                    data-testid="generate-pledge-btn"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#53D8FF] to-[#69E6B1] text-[#080D1B] font-bold text-sm rounded-xl shadow-lg shadow-[#53D8FF]/25 hover:brightness-105 disabled:opacity-50 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Issue My Official Certificate</span>
                  </MagneticButton>

                  <p className="text-[11px] text-[#A7B3C9] text-center">
                    Minimum 3 commitments &amp; full name required before downloading PNG.
                  </p>
                </div>
              </form>
            </SpotlightCard>

            {/* Right Column: Live Certificate Preview Stage */}
            <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-3">
              {/* Unboxed Studio Metadata Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-[#F4F7FF] font-semibold">
                  <Eye className="w-3.5 h-3.5 text-[#53D8FF]" />
                  <span>Live Certificate Preview</span>
                </span>
                <span className="text-[#A7B3C9] tabular-nums">
                  {activePalette.label} · {confirmedCommitments.length}/{PLEDGE_STATEMENTS.length} Signed · 2400×1600 PNG Ready
                </span>
              </div>

              <CertificatePreview
                variant="preview"
                recipientName={pledgerName}
                theme={certificateTheme}
                commitments={confirmedCommitments}
                totalCommitmentsCount={PLEDGE_STATEMENTS.length}
                issuedDateLabel={previewDateLabel}
                certificateId={previewSerialId}
              />

              <p className="text-[11px] text-[#A7B3C9] text-center font-mono">
                Preview matches final high-resolution download · Dynamic signatory signature updates in real time
              </p>
            </div>
          </div>
        ) : (
          /* Step 2: Official Issued Digital Respect Certificate & Export Bar */
          <div className="max-w-5xl mx-auto space-y-8 animate-in zoom-in-95 duration-300">
            <CertificatePreview
              variant="issued"
              recipientName={displayName}
              theme={certificateTheme}
              commitments={confirmedCommitments}
              totalCommitmentsCount={PLEDGE_STATEMENTS.length}
              issuedDateLabel={formatPledgeDate(generatedDate)}
              certificateId={certificateId}
            />

            {/* Theme Quick-Switch & Export Action Bar */}
            <div className="flex flex-col items-center gap-5 no-print">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="text-xs font-mono text-[#A7B3C9] mr-1">
                  Theme:
                </span>
                {THEME_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleThemeSelect(option.id)}
                    aria-pressed={certificateTheme === option.id}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      certificateTheme === option.id
                        ? option.activeClass
                        : 'bg-[#0D1528] border-[#1E2C4A] text-[#A7B3C9] hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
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
          </div>
        )}
      </div>
    </section>
  );
};
