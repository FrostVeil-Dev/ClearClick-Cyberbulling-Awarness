import React from 'react';
import { Award, BadgeCheck, PenTool, ShieldCheck } from 'lucide-react';
import { getCertificatePalette } from '../utils/certificateRenderer';
import { CertificateTheme } from '../utils/share';
import { deriveDynamicSignature } from '../utils/signature';

interface CertificatePreviewProps {
  recipientName: string;
  theme: CertificateTheme;
  commitments: Array<{ id: string; text: string }>;
  totalCommitmentsCount: number;
  issuedDateLabel: string;
  certificateId: string;
  variant: 'preview' | 'issued';
}

export const CertificatePreview: React.FC<CertificatePreviewProps> = ({
  recipientName,
  theme,
  commitments,
  totalCommitmentsCount,
  issuedDateLabel,
  certificateId,
  variant
}) => {
  const palette = getCertificatePalette(theme);
  const sig = deriveDynamicSignature(recipientName);
  const isPreview = variant === 'preview';
  const yearLabel = certificateId.split('-')[1] || String(new Date().getUTCFullYear());

  return (
    <div
      data-testid={isPreview ? 'pledge-certificate-preview' : 'pledge-certificate-card'}
      className={`relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#060A16] via-[#0B152C] to-[#060A16] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)] transition-[border-color] duration-300 ${
        isPreview ? 'p-3 sm:p-4' : 'p-4 sm:p-6'
      }`}
      style={{
        border: `1.5px solid ${palette.borderTint}`
      }}
    >
      {/* Subtle Ambient Radial Spotlight (zero CSS blur filters) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full opacity-85 transition-opacity duration-300"
        style={{
          background: `radial-gradient(ellipse at center, ${palette.glowSoft} 0%, transparent 72%)`
        }}
      />

      {/* Architectural Faint Grid & Central Crest Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: isPreview ? '36px 36px' : '44px 44px'
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] text-white ${
          isPreview ? 'w-[260px] h-[260px]' : 'w-[360px] h-[360px]'
        }`}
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
      <div
        className={`relative rounded-2xl border border-[#1E2C4A] bg-[#080E1E]/72 ${
          isPreview ? 'pt-7 pb-6 px-4 sm:p-7' : 'pt-9 pb-7 px-5 sm:p-10 lg:p-12'
        }`}
      >
        {/* Inner Micro-Line */}
        <div className="pointer-events-none absolute inset-2 rounded-xl border border-white/[0.06]" />

        {/* Corner Filigree L-Brackets */}
        {[
          'top-3 left-3',
          'top-3 right-3 rotate-90',
          'bottom-3 left-3 -rotate-90',
          'bottom-3 right-3 rotate-180'
        ].map((posClass, idx) => (
          <svg
            key={idx}
            aria-hidden="true"
            viewBox="0 0 36 36"
            className={`pointer-events-none absolute ${posClass} ${
              isPreview ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-5 h-5 sm:w-7 sm:h-7'
            }`}
            style={{ color: palette.accentPrimary }}
          >
            <path d="M2 34 V2 H34" fill="none" stroke="currentColor" strokeWidth="2" />
            <path
              d="M8 26 V8 H26"
              fill="none"
              stroke={palette.accentSecondary}
              strokeWidth="1.2"
              opacity="0.85"
            />
            <circle cx="8" cy="8" r="2" fill="currentColor" />
          </svg>
        ))}

        {/* Certificate Authority Header */}
        <div
          className={`relative text-center border-b border-white/[0.08] ${
            isPreview ? 'space-y-2 pb-5' : 'space-y-3 pb-7'
          }`}
        >
          <div
            className={`rounded-2xl mx-auto flex items-center justify-center border shadow-lg ${
              isPreview ? 'w-11 h-11' : 'w-14 h-14'
            }`}
            style={{
              backgroundColor: palette.glowSoft,
              borderColor: palette.borderTint,
              color: palette.accentPrimary
            }}
          >
            <ShieldCheck className={isPreview ? 'w-5 h-5' : 'w-7 h-7'} />
          </div>

          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-10 bg-white/15" />
            <p
              className="text-[10px] sm:text-xs uppercase tracking-[0.22em] font-mono font-bold"
              style={{ color: palette.accentPrimary }}
            >
              CLEARCLICK · DIGITAL RESPECT INITIATIVE
            </p>
            <span className="hidden sm:block h-px w-10 bg-white/15" />
          </div>

          <h3
            className={`font-extrabold text-white font-display tracking-tight ${
              isPreview ? 'text-xl sm:text-2xl lg:text-[28px]' : 'text-2xl sm:text-4xl'
            }`}
            style={{ textWrap: 'balance' }}
          >
            Certificate of Digital Respect
          </h3>

          <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#A7B3C9]">
            Official Honour &amp; Anti-Cyberbullying Credential
          </p>
        </div>

        {/* Hero Recipient Conferral Block */}
        <div
          className={`relative text-center ${
            isPreview ? 'py-5 px-2 space-y-2.5' : 'py-8 px-2 sm:px-6 space-y-4'
          }`}
        >
          <p
            className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.2em]"
            style={{ color: palette.accentSecondary }}
          >
            This Credential Is Proudly Conferred Upon
          </p>

          <div className="inline-block max-w-full">
            <p
              data-testid={isPreview ? 'preview-recipient-name' : 'certificate-recipient-name'}
              className={`font-extrabold font-display tracking-tight break-words bg-clip-text text-transparent pb-1.5 transition-opacity duration-200 ${
                sig.isPlaceholder ? 'opacity-50' : 'opacity-100'
              } ${isPreview ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-3xl sm:text-5xl'}`}
              style={{
                backgroundImage: `linear-gradient(95deg, #FFFFFF 15%, ${palette.highlight} 55%, ${palette.accentPrimary} 100%)`
              }}
            >
              {sig.signedName}
            </p>
            <div
              className={`h-[2px] w-full max-w-md mx-auto rounded-full ${
                sig.isPlaceholder ? 'opacity-40' : 'opacity-100'
              }`}
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${palette.accentPrimary} 50%, transparent 100%)`
              }}
            />
          </div>

          <p
            className={`text-[#E2E8F0] max-w-2xl mx-auto leading-relaxed ${
              isPreview ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
            }`}
          >
            In recognition of{' '}
            <strong className={sig.isPlaceholder ? 'text-[#A7B3C9] font-semibold' : 'text-white font-bold'}>
              {sig.isPlaceholder ? 'this signatory' : sig.signedName}
            </strong>
            ’s signed commitment to uphold empathy, online safety, and accountability across digital communities.
          </p>

          <p className="text-[11px] sm:text-xs text-[#A7B3C9] italic font-medium">
            “I Choose Kindness. I Choose Respect. I Choose Responsibility.”
          </p>
        </div>

        {/* Signed Commitments Grid */}
        <div
          className={`relative rounded-2xl bg-[#070C19]/85 border border-[#1E2C4A]/90 ${
            isPreview ? 'p-3.5 sm:p-4 mb-5' : 'p-5 sm:p-6 mb-8'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-white/[0.06]">
            <span
              className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: palette.accentPrimary }}
            >
              <BadgeCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Signed Commitments</span>
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono text-[#A7B3C9] tabular-nums">
              {commitments.length} of {totalCommitmentsCount} Affirmed
            </span>
          </div>

          {commitments.length === 0 ? (
            <p className="text-xs text-[#A7B3C9] text-center py-4">
              Select at least 3 commitments to display them on your official credential.
            </p>
          ) : (
            <div
              className={`grid grid-cols-1 ${
                isPreview ? 'sm:grid-cols-2 gap-2' : 'md:grid-cols-2 gap-3'
              } text-left`}
            >
              {commitments.map((stmt, idx) => {
                const isCenteredLast =
                  commitments.length % 2 === 1 && idx === commitments.length - 1;
                return (
                  <div
                    key={stmt.id}
                    className={`flex items-start gap-2 rounded-xl bg-[#0C1428]/70 border border-white/[0.05] ${
                      isPreview ? 'p-2' : 'p-2.5'
                    } ${
                      isCenteredLast
                        ? isPreview
                          ? 'sm:col-span-2 sm:max-w-md sm:mx-auto sm:w-full'
                          : 'md:col-span-2 md:max-w-lg md:mx-auto md:w-full'
                        : ''
                    }`}
                  >
                    <span
                      className={`rounded-full flex items-center justify-center shrink-0 mt-0.5 font-bold border ${
                        isPreview ? 'w-4 h-4 text-[9px]' : 'w-5 h-5 text-[11px]'
                      }`}
                      style={{
                        backgroundColor: palette.glowSoft,
                        borderColor: palette.borderTint,
                        color: palette.accentPrimary
                      }}
                    >
                      ✓
                    </span>
                    <span
                      className={`text-[#E2E8F0] leading-snug ${
                        isPreview ? 'text-[11px] line-clamp-2' : 'text-xs sm:text-[13px] leading-relaxed'
                      }`}
                    >
                      {stmt.text}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Ceremonial Verification Footer: Dynamic User Signature · Seal · Board & Serial */}
        <div
          className={`relative border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 items-center text-center ${
            isPreview ? 'pt-4 gap-4' : 'pt-6 gap-6'
          }`}
        >
          {/* Left: Dynamic Signatory Signature */}
          <div className="space-y-1">
            <div
              data-testid={isPreview ? 'preview-dynamic-signature' : 'certificate-dynamic-signature'}
              className="relative flex flex-col items-center justify-end min-h-[54px] px-2"
            >
              {sig.isPlaceholder ? (
                <div className="flex items-center gap-1.5 text-[#A7B3C9]/65 italic font-serif text-base sm:text-lg pb-1">
                  <PenTool className="w-3.5 h-3.5 not-italic opacity-70" />
                  <span>{sig.signatureMark}</span>
                </div>
              ) : (
                <span
                  className={`font-serif italic font-semibold tracking-wide leading-none pb-0.5 transition-all duration-200 max-w-full truncate ${
                    isPreview ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-[28px]'
                  }`}
                  style={{
                    color: palette.highlight,
                    transform: `rotate(${sig.tiltDeg}deg)`
                  }}
                >
                  {sig.signatureMark}
                </span>
              )}

              {/* Bespoke Name-Seeded Inked Flourish */}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 32"
                className={`w-36 h-4 transition-opacity duration-200 ${
                  sig.isPlaceholder ? 'opacity-30' : 'opacity-85'
                }`}
                style={{ color: palette.accentPrimary }}
              >
                <path
                  d={sig.flourishSvgPath}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeDasharray={sig.isPlaceholder ? '4 4' : undefined}
                />
              </svg>
            </div>

            <div className="h-px w-40 mx-auto bg-[#28375A]" />
            <p className="text-xs font-bold text-white font-display truncate px-2">
              {sig.signedName}
            </p>
            <p className="text-[10px] sm:text-[11px] text-[#A7B3C9] font-mono">
              {sig.isPlaceholder ? 'Pending Signature' : 'Digital Citizen Signatory'}
            </p>
          </div>

          {/* Center: Scalloped SVG Verification Seal */}
          <div className="flex flex-col items-center justify-center">
            <div className={`relative flex items-center justify-center ${isPreview ? 'w-18 h-18' : 'w-24 h-24'}`}>
              <svg aria-hidden="true" viewBox="0 0 120 120" className="w-full h-full">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="#0B1429"
                  stroke={palette.accentPrimary}
                  strokeWidth="2"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="45"
                  fill="none"
                  stroke={palette.accentSecondary}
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
                  className="text-[7px] sm:text-[8px] font-mono font-bold tracking-widest uppercase"
                  style={{ color: palette.accentPrimary }}
                >
                  VERIFIED
                </span>
                <Award
                  className={isPreview ? 'w-4 h-4 my-0.5' : 'w-5 h-5 my-0.5'}
                  style={{ color: '#FFFFFF' }}
                />
                <span
                  className="text-[8px] sm:text-[9px] font-mono font-bold tabular-nums"
                  style={{ color: palette.accentSecondary }}
                >
                  {yearLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Board Countersignature & Credential Serial */}
          <div className="space-y-1">
            <div className="flex flex-col items-center justify-end min-h-[54px]">
              <svg
                aria-hidden="true"
                viewBox="0 0 180 42"
                className="w-32 h-8 mx-auto"
                style={{ color: palette.highlight }}
              >
                <path
                  d="M14 29 C28 10, 38 32, 52 17 C64 5, 72 28, 88 18 C100 11, 112 24, 134 19 C146 16, 156 22, 168 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="h-px w-40 mx-auto bg-[#28375A]" />
            <p className="text-xs font-bold text-white font-display">
              ClearClick Safety Board
            </p>
            <p
              data-testid={isPreview ? 'preview-serial-id' : 'certificate-serial-id'}
              className="text-[10px] sm:text-[11px] font-mono font-semibold tabular-nums whitespace-nowrap"
              style={{ color: palette.accentPrimary }}
            >
              {certificateId}
            </p>
            <p className="text-[10px] text-[#A7B3C9] font-mono">
              Issued {issuedDateLabel}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
