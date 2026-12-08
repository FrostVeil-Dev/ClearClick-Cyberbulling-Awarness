import { CertificateTheme } from './share';
import { deriveDynamicSignature } from './signature';

export interface CertificatePalette {
  id: CertificateTheme;
  label: string;
  accentPrimary: string;
  accentSecondary: string;
  highlight: string;
  glowSoft: string;
  borderTint: string;
}

export const CERTIFICATE_PALETTES: Record<CertificateTheme, CertificatePalette> = {
  cyan: {
    id: 'cyan',
    label: 'Cyber Cyan',
    accentPrimary: '#53D8FF',
    accentSecondary: '#8B7CFF',
    highlight: '#D6F5FF',
    glowSoft: 'rgba(83, 216, 255, 0.14)',
    borderTint: 'rgba(83, 216, 255, 0.45)'
  },
  violet: {
    id: 'violet',
    label: 'Royal Violet',
    accentPrimary: '#8B7CFF',
    accentSecondary: '#53D8FF',
    highlight: '#E6E0FF',
    glowSoft: 'rgba(139, 124, 255, 0.16)',
    borderTint: 'rgba(139, 124, 255, 0.48)'
  },
  emerald: {
    id: 'emerald',
    label: 'Guardian Mint',
    accentPrimary: '#69E6B1',
    accentSecondary: '#53D8FF',
    highlight: '#DCFFEF',
    glowSoft: 'rgba(105, 230, 177, 0.14)',
    borderTint: 'rgba(105, 230, 177, 0.45)'
  }
};

export function getCertificatePalette(theme: CertificateTheme): CertificatePalette {
  return CERTIFICATE_PALETTES[theme] ?? CERTIFICATE_PALETTES.cyan;
}

export interface CertificateRenderInput {
  recipientName: string;
  theme: CertificateTheme;
  commitments: string[];
  confirmedDateLabel: string;
  certificateId: string;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const testLine = current ? `${current} ${word}` : word;
    if (ctx.measureText(testLine).width <= maxWidth) {
      current = testLine;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawCornerBracket(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dirX: 1 | -1,
  dirY: 1 | -1,
  primary: string,
  secondary: string
): void {
  const arm = 76;
  const innerOffset = 18;

  ctx.save();
  ctx.strokeStyle = primary;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y + dirY * arm);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dirX * arm, y);
  ctx.stroke();

  ctx.strokeStyle = secondary;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + dirX * innerOffset, y + dirY * (arm - 18));
  ctx.lineTo(x + dirX * innerOffset, y + dirY * innerOffset);
  ctx.lineTo(x + dirX * (arm - 18), y + dirY * innerOffset);
  ctx.stroke();

  // Corner diamond stud
  ctx.fillStyle = primary;
  ctx.beginPath();
  ctx.arc(x + dirX * 18, y + dirY * 18, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawVerificationSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  yearLabel: string,
  palette: CertificatePalette
): void {
  ctx.save();

  // Soft outer glow
  const glow = ctx.createRadialGradient(cx, cy, 12, cx, cy, 118);
  glow.addColorStop(0, palette.glowSoft);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 118, 0, Math.PI * 2);
  ctx.fill();

  // Scalloped rosette perimeter
  const teeth = 28;
  const outerR = 86;
  const innerR = 78;
  ctx.beginPath();
  for (let i = 0; i <= teeth * 2; i += 1) {
    const angle = (i * Math.PI) / teeth;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = '#0B1429';
  ctx.fill();
  ctx.strokeStyle = palette.accentPrimary;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Concentric rings
  ctx.strokeStyle = palette.accentSecondary;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 67, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.setLineDash([4, 5]);
  ctx.beginPath();
  ctx.arc(cx, cy, 56, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Seal Typography
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accentPrimary;
  ctx.font = '700 15px "IBM Plex Mono", monospace';
  ctx.fillText('VERIFIED', cx, cy - 16);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CLEARCLICK', cx, cy + 8);

  ctx.fillStyle = palette.accentSecondary;
  ctx.font = '700 15px "IBM Plex Mono", monospace';
  ctx.fillText(yearLabel, cx, cy + 31);

  ctx.restore();
}

/**
 * Renders a high-resolution (2400x1600) PNG data URL for the personalized
 * ClearClick Digital Respect Certificate.
 */
export async function renderCertificatePngDataUrl(
  input: CertificateRenderInput
): Promise<string | null> {
  if (typeof document === 'undefined') return null;

  try {
    if ('fonts' in document && document.fonts?.ready) {
      await document.fonts.ready;
    }
  } catch {
    // Proceed cleanly with system fallback fonts if font readiness fails
  }

  const width = 2400;
  const height = 1600;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const palette = getCertificatePalette(input.theme);

  // 1. Deep dark navy canvas backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#050915');
  bgGrad.addColorStop(0.5, '#0B1429');
  bgGrad.addColorStop(1, '#060B18');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient radial spotlight behind recipient block
  const centerGlow = ctx.createRadialGradient(
    width / 2,
    560,
    40,
    width / 2,
    560,
    760
  );
  centerGlow.addColorStop(0, palette.glowSoft);
  centerGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = centerGlow;
  ctx.fillRect(0, 0, width, height);

  // Architectural subtle grid lines
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.024)';
  ctx.lineWidth = 1;
  for (let gx = 120; gx < width - 120; gx += 80) {
    ctx.beginPath();
    ctx.moveTo(gx, 90);
    ctx.lineTo(gx, height - 90);
    ctx.stroke();
  }
  for (let gy = 120; gy < height - 120; gy += 80) {
    ctx.beginPath();
    ctx.moveTo(90, gy);
    ctx.lineTo(width - 90, gy);
    ctx.stroke();
  }
  ctx.restore();

  // Faint central geometric crest watermark
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.032)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(width / 2, height / 2 + 20, 340, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(width / 2, height / 2 + 20, 290, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 2. Triple architectural border & ornamental corner filigree
  ctx.strokeStyle = palette.accentPrimary;
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  ctx.strokeStyle = '#1E2C4A';
  ctx.lineWidth = 2;
  ctx.strokeRect(78, 78, width - 156, height - 156);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  ctx.strokeRect(94, 94, width - 188, height - 188);

  drawCornerBracket(ctx, 68, 68, 1, 1, palette.accentPrimary, palette.accentSecondary);
  drawCornerBracket(ctx, width - 68, 68, -1, 1, palette.accentPrimary, palette.accentSecondary);
  drawCornerBracket(ctx, 68, height - 68, 1, -1, palette.accentPrimary, palette.accentSecondary);
  drawCornerBracket(ctx, width - 68, height - 68, -1, -1, palette.accentPrimary, palette.accentSecondary);

  // 3. Top Authority Header
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accentPrimary;
  ctx.font = '700 24px "IBM Plex Mono", monospace';
  ctx.fillText('CLEARCLICK  ·  DIGITAL RESPECT INITIATIVE', width / 2, 180);

  // Flanking hairlines next to sub-kicker
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(440, 171);
  ctx.lineTo(700, 171);
  ctx.moveTo(width - 700, 171);
  ctx.lineTo(width - 440, 171);
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 66px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Certificate of Digital Respect', width / 2, 264);

  ctx.fillStyle = '#A7B3C9';
  ctx.font = '500 21px "IBM Plex Mono", monospace';
  ctx.fillText('OFFICIAL HONOUR & ANTI-CYBERBULLYING CREDENTIAL', width / 2, 312);

  // 4. Personalized Mandatory Recipient Block
  ctx.fillStyle = palette.accentSecondary;
  ctx.font = '700 22px "IBM Plex Mono", monospace';
  ctx.fillText('THIS CREDENTIAL IS PROUDLY CONFERRED UPON', width / 2, 412);

  // Fit large name gracefully inside 1800px width
  let nameFontSize = 96;
  ctx.font = `800 ${nameFontSize}px "Plus Jakarta Sans", sans-serif`;
  while (ctx.measureText(input.recipientName).width > 1800 && nameFontSize > 48) {
    nameFontSize -= 4;
    ctx.font = `800 ${nameFontSize}px "Plus Jakarta Sans", sans-serif`;
  }

  const nameGrad = ctx.createLinearGradient(width / 2 - 420, 440, width / 2 + 420, 520);
  nameGrad.addColorStop(0, '#FFFFFF');
  nameGrad.addColorStop(0.55, palette.highlight);
  nameGrad.addColorStop(1, palette.accentPrimary);
  ctx.fillStyle = nameGrad;
  ctx.fillText(input.recipientName, width / 2, 514);

  // Glowing underline rule beneath recipient name
  const nameLineGrad = ctx.createLinearGradient(520, 546, width - 520, 546);
  nameLineGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
  nameLineGrad.addColorStop(0.5, palette.accentPrimary);
  nameLineGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.strokeStyle = nameLineGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(520, 546);
  ctx.lineTo(width - 520, 546);
  ctx.stroke();

  // Formal Attestation explicitly naming the recipient
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 28px "DM Sans", sans-serif';
  const attestation = `In recognition of ${input.recipientName}’s signed commitment to uphold empathy, online safety, and digital accountability.`;
  const attestLines = wrapCanvasText(ctx, attestation, 1780);
  attestLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 602 + idx * 38);
  });

  // Motto citation
  ctx.fillStyle = '#A7B3C9';
  ctx.font = 'italic 26px "DM Sans", sans-serif';
  ctx.fillText(
    '“I Choose Kindness. I Choose Respect. I Choose Responsibility.”',
    width / 2,
    688
  );

  // 5. Signed Commitments Section (clean 2-column grid)
  const panelTop = 735;
  const panelHeight = 470;
  ctx.fillStyle = 'rgba(8, 13, 27, 0.72)';
  ctx.strokeStyle = 'rgba(30, 44, 74, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(190, panelTop, width - 380, panelHeight, 24);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accentPrimary;
  ctx.font = '700 20px "IBM Plex Mono", monospace';
  ctx.fillText(
    `SIGNED DIGITAL CITIZENSHIP COMMITMENTS (${input.commitments.length} OF 7)`,
    width / 2,
    panelTop + 48
  );

  const items = input.commitments.slice(0, 7);
  const colWidth = 920;
  const leftColX = 248;
  const rightColX = width / 2 + 44;

  ctx.textAlign = 'left';
  items.forEach((stmt, index) => {
    const isCenteredLast = items.length % 2 === 1 && index === items.length - 1;
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = isCenteredLast ? width / 2 - 360 : col === 0 ? leftColX : rightColX;
    const y = panelTop + 104 + row * 92;

    // Checkmark badge circle
    ctx.fillStyle = palette.glowSoft;
    ctx.strokeStyle = palette.accentPrimary;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + 14, y - 8, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = palette.accentPrimary;
    ctx.font = '700 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✓', x + 14, y - 1);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#F4F7FF';
    ctx.font = '500 22px "DM Sans", sans-serif';
    const lines = wrapCanvasText(ctx, stmt, (isCenteredLast ? 780 : colWidth) - 60);
    lines.slice(0, 2).forEach((line, lIdx) => {
      ctx.fillText(line, x + 44, y + lIdx * 29);
    });
  });

  // 6. Official Verification Footer (Dynamic User Signature · Seal · Board & Serial)
  const footerY = 1358;
  const sig = deriveDynamicSignature(input.recipientName);

  // Left: Personalized Dynamic Signatory Signature
  ctx.save();
  const sigCenterX = 445;
  let sigFontSize = 46;
  ctx.font = `italic 600 ${sigFontSize}px Georgia, "Times New Roman", serif`;
  while (ctx.measureText(sig.signatureMark).width > 390 && sigFontSize > 26) {
    sigFontSize -= 2;
    ctx.font = `italic 600 ${sigFontSize}px Georgia, "Times New Roman", serif`;
  }
  ctx.translate(sigCenterX, footerY - 26);
  ctx.rotate((sig.tiltDeg * Math.PI) / 180);
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.highlight;
  ctx.fillText(sig.signatureMark, 0, 0);
  ctx.restore();

  // Calligraphic Bezier flourish beneath user's signature
  ctx.save();
  const fp = sig.flourishPoints;
  const fScaleX = 1.95;
  const fOffsetX = 230;
  const fOffsetY = footerY - 36;
  ctx.strokeStyle = palette.accentPrimary;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(fOffsetX + fp.startX * fScaleX, fOffsetY + fp.startY);
  ctx.bezierCurveTo(
    fOffsetX + fp.cp1x * fScaleX,
    fOffsetY + fp.cp1y,
    fOffsetX + fp.cp2x * fScaleX,
    fOffsetY + fp.cp2y,
    fOffsetX + fp.midX * fScaleX,
    fOffsetY + fp.midY
  );
  ctx.quadraticCurveTo(
    fOffsetX + fp.tailCp1x * fScaleX,
    fOffsetY + fp.tailCp1y,
    fOffsetX + fp.endX * fScaleX,
    fOffsetY + fp.endY
  );
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = '#2B3B60';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(230, footerY + 10);
  ctx.lineTo(660, footerY + 10);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(sig.signedName, 445, footerY + 46);
  ctx.fillStyle = '#A7B3C9';
  ctx.font = '500 17px "IBM Plex Mono", monospace';
  ctx.fillText('Digital Citizen Signatory', 445, footerY + 78);

  // Center: Authentic Multi-Ring Scalloped Verification Seal
  const yearNum = input.certificateId.split('-')[1] || '2026';
  drawVerificationSeal(ctx, width / 2, footerY + 12, yearNum, palette);

  // Right: ClearClick Board Countersignature & Credential Serial
  ctx.save();
  ctx.strokeStyle = palette.highlight;
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  const rx = width - 640;
  ctx.beginPath();
  ctx.moveTo(rx + 40, footerY - 14);
  ctx.bezierCurveTo(rx + 80, footerY - 52, rx + 110, footerY + 4, rx + 145, footerY - 32);
  ctx.bezierCurveTo(rx + 175, footerY - 60, rx + 205, footerY - 8, rx + 250, footerY - 24);
  ctx.bezierCurveTo(rx + 285, footerY - 36, rx + 320, footerY - 18, rx + 370, footerY - 24);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = '#2B3B60';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width - 660, footerY + 10);
  ctx.lineTo(width - 230, footerY + 10);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ClearClick Safety & Respect Board', width - 445, footerY + 46);
  ctx.fillStyle = palette.accentPrimary;
  ctx.font = '700 18px "IBM Plex Mono", monospace';
  ctx.fillText(`${input.certificateId} · ${input.confirmedDateLabel}`, width - 445, footerY + 78);

  return canvas.toDataURL('image/png');
}
