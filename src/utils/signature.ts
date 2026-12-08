import { normalizePledgerName } from './logic';

export interface SignatureFlourishPoints {
  startX: number;
  startY: number;
  cp1x: number;
  cp1y: number;
  cp2x: number;
  cp2y: number;
  midX: number;
  midY: number;
  tailCp1x: number;
  tailCp1y: number;
  endX: number;
  endY: number;
}

export interface DynamicSignatureData {
  signedName: string;
  signatureMark: string;
  isPlaceholder: boolean;
  initials: string;
  tiltDeg: number;
  flourishPoints: SignatureFlourishPoints;
  flourishSvgPath: string;
}

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function extractInitials(rawName: string): string {
  const clean = normalizePledgerName(rawName);
  if (!clean) return 'CC';
  const parts = clean.split(' ').filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Generates deterministic calligraphic signature metadata and Bezier flourish
 * coordinates from the user's input name so both the live SVG preview and the
 * high-resolution PNG export reflect the signatory's name consistently.
 */
export function deriveDynamicSignature(rawName: string): DynamicSignatureData {
  const clean = normalizePledgerName(rawName);
  const isPlaceholder = clean.length === 0;
  const seed = hashSeed((clean || 'ClearClick Preview').toLowerCase());

  const n1 = (seed & 0xff) / 255;
  const n2 = ((seed >>> 8) & 0xff) / 255;
  const n3 = ((seed >>> 16) & 0xff) / 255;

  const tiltDeg = Number((-1.1 - n1 * 1.4).toFixed(2));
  const midX = Math.round(138 + n2 * 18);
  const startY = Math.round(23 + (n1 - 0.5) * 4);
  const cp1y = Math.round(12 + n3 * 6);
  const cp2y = Math.round(25 - n2 * 6);
  const midY = Math.round(18 + (n3 - 0.5) * 4);

  const flourishPoints: SignatureFlourishPoints = {
    startX: 12,
    startY,
    cp1x: Math.round(52 + n1 * 14),
    cp1y,
    cp2x: Math.round(98 + n2 * 14),
    cp2y,
    midX,
    midY,
    tailCp1x: Math.round(166 + n3 * 16),
    tailCp1y: Math.round(midY - 6 + n1 * 4),
    endX: Math.round(196 + n2 * 14),
    endY: Math.round(14 + n3 * 6)
  };

  const p = flourishPoints;
  const flourishSvgPath = `M${p.startX} ${p.startY} C${p.cp1x} ${p.cp1y}, ${p.cp2x} ${p.cp2y}, ${p.midX} ${p.midY} Q${p.tailCp1x} ${p.tailCp1y}, ${p.endX} ${p.endY}`;

  return {
    signedName: isPlaceholder ? 'Your Name Here' : clean,
    signatureMark: isPlaceholder ? 'Your Signature' : clean,
    isPlaceholder,
    initials: extractInitials(clean),
    tiltDeg,
    flourishPoints,
    flourishSvgPath
  };
}
