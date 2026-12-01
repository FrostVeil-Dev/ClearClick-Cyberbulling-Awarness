export type CursorMode = 'default' | 'interactive' | 'text' | 'orbit';

export interface CursorTargetInfo {
  tagName?: string;
  inputType?: string;
  role?: string | null;
  hasPointerClass?: boolean;
  insideInteractive?: boolean;
  insideOrbitCanvas?: boolean;
  insideTextInput?: boolean;
}

export function classifyCursorMode(info: CursorTargetInfo | null): CursorMode {
  if (!info) return 'default';

  const tag = (info.tagName ?? '').toLowerCase();
  const type = (info.inputType ?? '').toLowerCase();

  if (
    info.insideTextInput ||
    tag === 'textarea' ||
    (tag === 'input' && type !== 'range' && type !== 'checkbox' && type !== 'radio' && type !== 'button' && type !== 'submit')
  ) {
    return 'text';
  }

  if (info.insideOrbitCanvas) {
    return 'orbit';
  }

  if (
    info.insideInteractive ||
    tag === 'button' ||
    tag === 'a' ||
    tag === 'select' ||
    (tag === 'input' && type === 'range') ||
    info.role === 'button' ||
    info.role === 'link' ||
    info.hasPointerClass
  ) {
    return 'interactive';
  }

  return 'default';
}

export function resolveCursorModeFromElement(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return 'default';

  const textEl = target.closest('textarea, input:not([type="range"]):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), [contenteditable="true"]');
  if (textEl) {
    return 'text';
  }

  const interactiveEl = target.closest('button, a, select, label, [role="button"], [role="link"], input[type="range"], .cursor-pointer');
  if (interactiveEl) {
    return 'interactive';
  }

  const orbitEl = target.closest('[data-testid="hero-3d-canvas-mount"]');
  if (orbitEl) {
    return 'orbit';
  }

  return 'default';
}
