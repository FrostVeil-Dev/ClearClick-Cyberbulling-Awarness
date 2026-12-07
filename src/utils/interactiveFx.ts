export interface ElementBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface CardTiltGlow {
  rotateX: number;
  rotateY: number;
  glowX: number;
  glowY: number;
}

export interface MagneticOffset {
  x: number;
  y: number;
}

export interface ParsedStatMetric {
  kind: 'number' | 'ratio';
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
  raw: string;
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function easeOutCubic(t: number): number {
  const clamped = clamp(t, 0, 1);
  return 1 - Math.pow(1 - clamped, 3);
}

/**
 * Computes gentle 3D card perspective tilt and cursor-spotlight percentages
 * bounded cleanly so cards respond smoothly without distorting text.
 */
export function computeCardTiltAndGlow(
  clientX: number,
  clientY: number,
  rect: ElementBounds,
  options: { maxTiltDeg?: number; disabled?: boolean } = {}
): CardTiltGlow {
  const maxTiltDeg = options.maxTiltDeg ?? 2.6;
  if (
    options.disabled ||
    !Number.isFinite(rect.width) ||
    !Number.isFinite(rect.height) ||
    rect.width <= 0 ||
    rect.height <= 0
  ) {
    return { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 };
  }

  const ratioX = clamp((clientX - rect.left) / rect.width, 0, 1);
  const ratioY = clamp((clientY - rect.top) / rect.height, 0, 1);

  const rotateY = Number(((ratioX - 0.5) * 2 * maxTiltDeg).toFixed(3));
  const rotateX = Number(((0.5 - ratioY) * 2 * maxTiltDeg).toFixed(3));

  return {
    rotateX,
    rotateY,
    glowX: Number((ratioX * 100).toFixed(2)),
    glowY: Number((ratioY * 100).toFixed(2))
  };
}

/**
 * Computes subtle magnetic pull toward the pointer without making interactive
 * controls slippery or shifting hitboxes far from cursor position.
 */
export function computeMagneticOffset(
  clientX: number,
  clientY: number,
  rect: ElementBounds,
  options: { maxOffsetPx?: number; disabled?: boolean } = {}
): MagneticOffset {
  const maxOffsetPx = options.maxOffsetPx ?? 4.5;
  if (
    options.disabled ||
    !Number.isFinite(rect.width) ||
    !Number.isFinite(rect.height) ||
    rect.width <= 0 ||
    rect.height <= 0
  ) {
    return { x: 0, y: 0 };
  }

  const normX = clamp((clientX - (rect.left + rect.width / 2)) / (rect.width / 2), -1, 1);
  const normY = clamp((clientY - (rect.top + rect.height / 2)) / (rect.height / 2), -1, 1);

  return {
    x: Number((normX * maxOffsetPx).toFixed(2)),
    y: Number((normY * maxOffsetPx).toFixed(2))
  };
}

/**
 * Computes clamped scroll parallax shift in pixels for ambient layers.
 */
export function computeParallaxOffset(
  scrollY: number,
  factor: number,
  maxShiftPx: number = 48
): number {
  if (!Number.isFinite(scrollY) || !Number.isFinite(factor) || maxShiftPx <= 0) {
    return 0;
  }
  const shift = scrollY * factor;
  return Number(clamp(shift, -maxShiftPx, maxShiftPx).toFixed(2));
}

/**
 * Parses concise statistical strings such as "57%", "46%", or "1 in 3" for
 * scroll-triggered reveal animations.
 */
export function parseAnimatedStatMetric(rawMetric: string): ParsedStatMetric {
  const trimmed = rawMetric.trim();

  const ratioMatch = trimmed.match(/^(\d+)\s+in\s+(\d+)$/i);
  if (ratioMatch) {
    return {
      kind: 'ratio',
      prefix: `${ratioMatch[1]} in `,
      target: Number(ratioMatch[2]),
      suffix: '',
      decimals: 0,
      raw: rawMetric
    };
  }

  const numMatch = trimmed.match(/^([^\d-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (numMatch) {
    const [, prefix, numericPart, suffix] = numMatch;
    const dotIndex = numericPart.indexOf('.');
    const decimals = dotIndex >= 0 ? numericPart.length - dotIndex - 1 : 0;
    return {
      kind: 'number',
      prefix,
      target: Number(numericPart),
      suffix,
      decimals,
      raw: rawMetric
    };
  }

  return {
    kind: 'number',
    prefix: '',
    target: 0,
    suffix: trimmed,
    decimals: 0,
    raw: rawMetric
  };
}

/**
 * Formats an animated metric frame for a normalized progress [0..1].
 */
export function formatAnimatedStatMetric(
  parsed: ParsedStatMetric,
  progress: number
): string {
  const p = clamp(progress, 0, 1);
  if (p >= 1) {
    return parsed.raw;
  }

  const eased = easeOutCubic(p);

  if (parsed.kind === 'ratio') {
    const currentDenom = Math.max(1, Math.round(1 + (parsed.target - 1) * eased));
    return `${parsed.prefix}${currentDenom}${parsed.suffix}`;
  }

  if (parsed.target === 0 && parsed.suffix === parsed.raw.trim()) {
    return parsed.raw;
  }

  const currentValue = parsed.target * eased;
  const formatted =
    parsed.decimals > 0
      ? currentValue.toFixed(parsed.decimals)
      : String(Math.round(currentValue));

  return `${parsed.prefix}${formatted}${parsed.suffix}`;
}
