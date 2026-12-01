import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Download,
  Printer,
  RotateCcw,
  Sparkles,
  Copy,
  Check
} from 'lucide-react';
import { PLEDGE_STATEMENTS } from '../data/contentData';
import { isPledgeValid, formatPledgeDate } from '../utils/logic';
import { playSound } from '../utils/audio';
import {
  buildPlatformShareUrl,
  CertificateTheme,
  copyTextToClipboard,
  formatCertificateClipboardText,
  PledgeCertificateSummary
} from '../utils/share';
import confetti from 'canvas-confetti';

interface DigitalPledgeSectionProps {
  onCertificateChange?: (certificate: PledgeCertificateSummary | null) => void;
}

export const DigitalPledgeSection: React.FC<DigitalPledgeSectionProps> = ({
  onCertificateChange
}) => {
  const [selectedPledges, setSelectedPledges] = useState<string[]>(
    PLEDGE_STATEMENTS.map((p) => p.id) // Default all selected
  );
  const [pledgerName, setPledgerName] = useState('');
  const [certificateTheme, setCertificateTheme] = useState<CertificateTheme>('cyan');
  const [pledgeGenerated, setPledgeGenerated] = useState(false);
  const [generatedDate, setGeneratedDate] = useState<Date>(new Date());
  const [copiedCert, setCopiedCert] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleTogglePledge = (id: string) => {
    playSound('click');
    if (selectedPledges.includes(id)) {
      setSelectedPledges(selectedPledges.filter((item) => item !== id));
    } else {
      setSelectedPledges([...selectedPledges, id]);
    }
  };

  const handleSelectAll = () => {
    playSound('click');
    setSelectedPledges(PLEDGE_STATEMENTS.map((p) => p.id));
  };

  const handleGeneratePledge = () => {
    if (!isPledgeValid(selectedPledges, 3)) return;
    playSound('pledgeComplete');
    const now = new Date();
    setGeneratedDate(now);
    setPledgeGenerated(true);

    const chosenStatements = PLEDGE_STATEMENTS.filter((p) =>
      selectedPledges.includes(p.id)
    ).map((p) => p.text);

    onCertificateChange?.({
      recipientName: pledgerName.trim() || 'A Mindful Digital Citizen',
      theme: certificateTheme,
      commitmentCount: chosenStatements.length,
      commitments: chosenStatements,
      confirmedAtIso: now.toISOString(),
      confirmedDateLabel: formatPledgeDate(now)
    });

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: certificateTheme === 'emerald'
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
    playSound('click');
    setPledgeGenerated(false);
    setCopiedCert(false);
    setSelectedPledges(PLEDGE_STATEMENTS.map((p) => p.id));
    onCertificateChange?.(null);
  };

  const handleDownloadCertificate = () => {
    playSound('click');
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const accentPrimary =
      certificateTheme === 'emerald' ? '#69E6B1' : certificateTheme === 'violet' ? '#8B7CFF' : '#53D8FF';
    const accentSecondary =
      certificateTheme === 'emerald' ? '#53D8FF' : certificateTheme === 'violet' ? '#FFD700' : '#8B7CFF';

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 800);
    bgGrad.addColorStop(0, '#060A16');
    bgGrad.addColorStop(0.5, '#0E172A');
    bgGrad.addColorStop(1, '#060A16');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1200, 800);

    // Outer decorative border
    ctx.strokeStyle = accentPrimary;
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, 1120, 720);

    // Inner subtle border
    ctx.strokeStyle = '#1E2C4A';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 52, 1096, 696);

    // Corner decorative accents
    const cornerSize = 24;
    ctx.strokeStyle = accentSecondary;
    ctx.lineWidth = 3;
    // Top-left
    ctx.strokeRect(46, 46, cornerSize, cornerSize);
    // Top-right
    ctx.strokeRect(1154 - cornerSize, 46, cornerSize, cornerSize);
    // Bottom-left
    ctx.strokeRect(46, 754 - cornerSize, cornerSize, cornerSize);
    // Bottom-right
    ctx.strokeRect(1154 - cornerSize, 754 - cornerSize, cornerSize, cornerSize);

    // Header kicker
    ctx.fillStyle = accentPrimary;
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CLEARCLICK · OFFICIAL COMMITMENT OF RESPECT', 600, 115);

    // Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText('DIGITAL RESPECT PLEDGE', 600, 170);

    // Personal Name Stamped
    const displayName = pledgerName.trim() || 'A Mindful Digital Citizen';
    ctx.fillStyle = accentSecondary;
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`Conferred Upon: ${displayName}`, 600, 215);

    // Subtitle motto
    ctx.fillStyle = '#A7B3C9';
    ctx.font = 'italic 18px sans-serif';
    ctx.fillText('“I Choose Kindness. I Choose Respect. I Choose Responsibility.”', 600, 250);

    // Hairline divider
    ctx.strokeStyle = '#1E2C4A';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(250, 275);
    ctx.lineTo(950, 275);
    ctx.stroke();

    // Commitments list
    ctx.fillStyle = '#F4F7FF';
    ctx.font = '19px sans-serif';
    ctx.textAlign = 'left';

    const chosenStatements = PLEDGE_STATEMENTS.filter((p) => selectedPledges.includes(p.id));
    let yPos = 325;
    chosenStatements.slice(0, 6).forEach((stmt) => {
      ctx.fillStyle = accentPrimary;
      ctx.fillText('✓', 180, yPos);
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText(stmt.text, 220, yPos);
      yPos += 45;
    });

    // Verification Seal Bottom Right
    ctx.strokeStyle = accentPrimary;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(1020, 670, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = accentPrimary;
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VERIFIED', 1020, 666);
    ctx.fillText('PLEDGE', 1020, 680);

    // Footer signature & date
    ctx.textAlign = 'center';
    ctx.fillStyle = '#A7B3C9';
    ctx.font = '15px sans-serif';
    ctx.fillText(`Confirmed on ${formatPledgeDate(generatedDate)} · ClearClick Digital Respect Initiative`, 560, 680);

    // Download trigger
    const link = document.createElement('a');
    link.download = `ClearClick-Digital-Pledge-${displayName.replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handlePrint = () => {
    playSound('click');
    window.print();
  };

  const handleCopyCertificate = async () => {
    const chosenStatements = PLEDGE_STATEMENTS.filter((p) =>
      selectedPledges.includes(p.id)
    ).map((p) => p.text);

    const platformUrl = buildPlatformShareUrl(
      window.location.origin,
      window.location.pathname
    );
    const text = formatCertificateClipboardText(
      {
        recipientName: pledgerName.trim() || 'A Mindful Digital Citizen',
        theme: certificateTheme,
        commitmentCount: chosenStatements.length,
        commitments: chosenStatements,
        confirmedAtIso: generatedDate.toISOString(),
        confirmedDateLabel: formatPledgeDate(generatedDate)
      },
      platformUrl
    );

    const ok = await copyTextToClipboard(text);
    if (ok) {
      playSound('quizCorrect');
      setCopiedCert(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedCert(false), 2600);
    }
  };

  const displayName = pledgerName.trim() || 'A Mindful Digital Citizen';

  return (
    <section id="pledge" className="py-24 bg-[#080D1B] border-t border-[#1E2C4A]/60 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#69E6B1] mb-3">
            <span>Community Honor Code</span>
            <span aria-hidden="true" className="text-[#A7B3C9]">·</span>
            <span className="text-[#A7B3C9] font-normal normal-case">Official Commitment &amp; Certificate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-display" style={{ textWrap: 'balance' }}>
            TAKE THE CLEARCLICK PLEDGE.
          </h2>
          <p className="text-base text-[#A7B3C9] leading-relaxed">
            A safer internet begins with the choices we make every day. Select your personal commitments and generate your official digital respect certificate.
          </p>
        </div>

        {!pledgeGenerated ? (
          /* Step 1: Commitment Selection & Personalization Form */
          <div className="bg-[#10182A] border border-[#1E2C4A] rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8">
            
            {/* Name Input & Theme Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pb-6 border-b border-[#1E2C4A]">
              <div className="sm:col-span-7">
                <label className="block text-xs font-mono font-bold text-[#53D8FF] uppercase tracking-wider mb-2">
                  Personalize Your Certificate
                </label>
                <input
                  type="text"
                  value={pledgerName}
                  onChange={(e) => setPledgerName(e.target.value)}
                  placeholder="Enter your name or initials (optional)"
                  maxLength={40}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#141F35] border border-[#1E2C4A] text-white placeholder-[#A7B3C9]/50 text-sm focus:outline-none focus:border-[#53D8FF] transition-colors"
                />
              </div>

              <div className="sm:col-span-5">
                <label className="block text-xs font-mono font-bold text-[#A7B3C9] uppercase tracking-wider mb-2">
                  Certificate Style Theme
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => {
                      playSound('click');
                      setCertificateTheme('cyan');
                    }}
                    className={`py-2 px-2 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                      certificateTheme === 'cyan'
                        ? 'bg-[#53D8FF]/20 border-[#53D8FF] text-[#53D8FF]'
                        : 'bg-[#141F35] border-[#1E2C4A] text-[#A7B3C9]'
                    }`}
                  >
                    Cyber Cyan
                  </button>
                  <button
                    onClick={() => {
                      playSound('click');
                      setCertificateTheme('violet');
                    }}
                    className={`py-2 px-2 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                      certificateTheme === 'violet'
                        ? 'bg-[#8B7CFF]/20 border-[#8B7CFF] text-[#8B7CFF]'
                        : 'bg-[#141F35] border-[#1E2C4A] text-[#A7B3C9]'
                    }`}
                  >
                    Royal Violet
                  </button>
                  <button
                    onClick={() => {
                      playSound('click');
                      setCertificateTheme('emerald');
                    }}
                    className={`py-2 px-2 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                      certificateTheme === 'emerald'
                        ? 'bg-[#69E6B1]/20 border-[#69E6B1] text-[#69E6B1]'
                        : 'bg-[#141F35] border-[#1E2C4A] text-[#A7B3C9]'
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
                  Select your commitments ({selectedPledges.length} of {PLEDGE_STATEMENTS.length} Selected)
                </p>
                <button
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
                      key={stmt.id}
                      onClick={() => handleTogglePledge(stmt.id)}
                      className={`w-full flex items-start gap-4 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-[#141F35] border-[#53D8FF]/60 text-white'
                          : 'bg-[#0B1222] border-[#1E2C4A] text-[#A7B3C9] opacity-75'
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
              <span className="text-xs text-[#A7B3C9]">
                Minimum 3 commitments required to sign.
              </span>
              <button
                onClick={handleGeneratePledge}
                disabled={!isPledgeValid(selectedPledges, 3)}
                className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#53D8FF] to-[#69E6B1] text-[#080D1B] font-bold text-sm rounded-xl transition-all shadow-lg shadow-[#53D8FF]/20 hover:scale-[1.02] disabled:opacity-50 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate My Pledge Certificate</span>
              </button>
            </div>

          </div>
        ) : (
          /* Step 2: The Generated Certificate Card */
          <div className="space-y-8 animate-in zoom-in-95 duration-300">
            
            {/* Visual Certificate Container */}
            <div
              className={`p-8 sm:p-12 rounded-3xl border shadow-2xl relative overflow-hidden bg-gradient-to-b from-[#0C152B] via-[#0E1B38] to-[#0A1124] ${
                certificateTheme === 'emerald'
                  ? 'border-[#69E6B1]/50'
                  : certificateTheme === 'violet'
                  ? 'border-[#8B7CFF]/50'
                  : 'border-[#53D8FF]/50'
              }`}
            >
              {/* Inner Double Line */}
              <div className="border border-white/10 rounded-2xl p-6 sm:p-10 text-center relative">
                
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 mx-auto flex items-center justify-center text-[#53D8FF] mb-4">
                  <ShieldCheck
                    className="w-8 h-8"
                    style={{
                      color:
                        certificateTheme === 'emerald'
                          ? '#69E6B1'
                          : certificateTheme === 'violet'
                          ? '#8B7CFF'
                          : '#53D8FF'
                    }}
                  />
                </div>

                <p
                  className="text-xs uppercase tracking-widest font-mono font-bold mb-1"
                  style={{
                    color:
                      certificateTheme === 'emerald'
                        ? '#69E6B1'
                        : certificateTheme === 'violet'
                        ? '#8B7CFF'
                        : '#53D8FF'
                  }}
                >
                  CLEARCLICK · OFFICIAL COMMITMENT
                </p>

                <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-display mb-2">
                  DIGITAL RESPECT PLEDGE
                </h3>

                <p className="text-base sm:text-lg font-bold text-white mb-2">
                  Issued to: <span className="text-[#53D8FF]">{displayName}</span>
                </p>

                <p className="text-xs sm:text-sm text-[#A7B3C9] italic max-w-lg mx-auto mb-8">
                  “I CHOOSE KINDNESS. I CHOOSE RESPECT. I CHOOSE RESPONSIBILITY.”
                </p>

                {/* Selected Statements */}
                <div className="max-w-xl mx-auto space-y-3 text-left mb-8">
                  {PLEDGE_STATEMENTS.filter((p) => selectedPledges.includes(p.id)).map((stmt) => (
                    <div key={stmt.id} className="flex items-start gap-3 text-xs sm:text-sm text-[#E2E8F0]">
                      <span
                        className="font-bold text-base mt-[-2px]"
                        style={{
                          color:
                            certificateTheme === 'emerald'
                              ? '#69E6B1'
                              : certificateTheme === 'violet'
                              ? '#8B7CFF'
                              : '#53D8FF'
                        }}
                      >
                        ✓
                      </span>
                      <span>{stmt.text}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/10 text-xs text-[#A7B3C9] font-mono">
                  Confirmed on {formatPledgeDate(generatedDate)} · Think Before You Type Initiative
                </div>

              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleDownloadCertificate}
                className="flex items-center gap-2 px-6 py-3.5 bg-[#53D8FF] hover:bg-[#6be0ff] text-[#080D1B] font-bold text-sm rounded-xl transition-all shadow-md cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Image (PNG)</span>
              </button>

              <button
                type="button"
                data-testid="pledge-copy-certificate-btn"
                onClick={handleCopyCertificate}
                className={`flex items-center gap-2 px-6 py-3.5 border font-semibold text-sm rounded-xl transition-all cursor-pointer ${
                  copiedCert
                    ? 'bg-[#69E6B1]/15 border-[#69E6B1]/60 text-[#69E6B1]'
                    : 'bg-[#141F35] hover:bg-[#1A2846] text-white border-[#1E2C4A]'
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
                className="flex items-center gap-2 px-6 py-3.5 bg-[#141F35] hover:bg-[#1A2846] text-white border border-[#1E2C4A] font-semibold text-sm rounded-xl transition-all cursor-pointer"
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
