import { JOURNEY_SECTIONS, JourneySection } from './journeyProgress';

export type ShortcutAction =
  | { type: 'navigate'; sectionId: string; index: number; label: string }
  | { type: 'toggle-help' }
  | { type: 'close-help' };

export interface KeyboardEventLike {
  key: string;
  altKey?: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  repeat?: boolean;
}

export interface ShortcutDescriptor {
  keys: string[];
  description: string;
}

export const KEYBOARD_SHORTCUT_GROUPS: ReadonlyArray<{
  title: string;
  items: readonly ShortcutDescriptor[];
}> = [
  {
    title: 'Section Navigation',
    items: [
      {
        keys: ['Alt + ↓', 'J', ']'],
        description: 'Jump to next section and focus it'
      },
      {
        keys: ['Alt + ↑', 'K', '['],
        description: 'Jump to previous section and focus it'
      },
      {
        keys: ['1 – 9'],
        description: 'Jump directly to sections 1–9 (Hero through Toolkit)'
      },
      {
        keys: ['0'],
        description: 'Jump to Resources & Helplines'
      }
    ]
  },
  {
    title: 'Menus, Cards & Dialogs',
    items: [
      {
        keys: ['Tab', 'Shift + Tab'],
        description: 'Move through skip links, buttons, cards, and interactive controls'
      },
      {
        keys: ['←', '→'],
        description: 'Move between navigation bar items when focused on the menu'
      },
      {
        keys: ['?'],
        description: 'Open or close this Keyboard Shortcuts & Section Jumper'
      },
      {
        keys: ['Esc'],
        description: 'Close open dialogs or mobile menu'
      }
    ]
  }
];

export function isEditableElement(target: EventTarget | null): boolean {
  if (!target || typeof target !== 'object') return false;
  const el = target as {
    tagName?: string;
    isContentEditable?: boolean;
    getAttribute?: (name: string) => string | null;
    closest?: (selector: string) => unknown;
  };

  if (el.isContentEditable) return true;

  const tag = (el.tagName || '').toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return true;
  }

  if (typeof el.closest === 'function') {
    const editableAncestor = el.closest(
      'input, textarea, select, [contenteditable="true"], [contenteditable=""]'
    );
    if (editableAncestor) return true;
  }

  return false;
}

export function isArrowWidgetElement(target: EventTarget | null): boolean {
  if (!target || typeof target !== 'object') return false;
  const el = target as {
    tagName?: string;
    getAttribute?: (name: string) => string | null;
    closest?: (selector: string) => unknown;
  };

  const tag = (el.tagName || '').toUpperCase();
  if (tag === 'CANVAS') return true;

  const role = typeof el.getAttribute === 'function' ? el.getAttribute('role') : null;
  if (role === 'slider' || role === 'tablist' || role === 'listbox' || role === 'radiogroup') {
    return true;
  }

  if (typeof el.closest === 'function') {
    const widgetAncestor = el.closest(
      'canvas, [role="slider"], [role="tablist"], [role="listbox"], [role="radiogroup"], [role="dialog"]'
    );
    if (widgetAncestor) return true;
  }

  return false;
}

export function getAdjacentSection(
  activeSectionId: string,
  direction: 'next' | 'prev',
  sections: readonly JourneySection[] = JOURNEY_SECTIONS
): { section: JourneySection; index: number; changed: boolean } | null {
  if (sections.length === 0) return null;

  const currentIdx = Math.max(
    0,
    sections.findIndex((s) => s.id === activeSectionId)
  );
  const delta = direction === 'next' ? 1 : -1;
  const targetIdx = Math.min(sections.length - 1, Math.max(0, currentIdx + delta));

  return {
    section: sections[targetIdx],
    index: targetIdx,
    changed: targetIdx !== currentIdx
  };
}

export function resolveSectionShortcut(
  event: KeyboardEventLike,
  activeSectionId: string,
  options: {
    isEditable?: boolean;
    isArrowWidget?: boolean;
    isHelpOpen?: boolean;
    arrowSectionMode?: boolean;
  } = {},
  sections: readonly JourneySection[] = JOURNEY_SECTIONS
): ShortcutAction | null {
  if (event.ctrlKey || event.metaKey) return null;
  if (event.repeat) return null;

  if (options.isHelpOpen) {
    if (event.key === 'Escape') {
      return { type: 'close-help' };
    }
    if (event.key === '?' && !options.isEditable) {
      return { type: 'toggle-help' };
    }
    return null;
  }

  if (options.isEditable) {
    return null;
  }

  if (event.key === '?') {
    return { type: 'toggle-help' };
  }

  // Alt + Arrow keys always jump sections reliably without fighting native scroll
  if (event.altKey) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      const target = getAdjacentSection(activeSectionId, 'next', sections);
      if (!target) return null;
      return {
        type: 'navigate',
        sectionId: target.section.id,
        index: target.index,
        label: target.section.label
      };
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      const target = getAdjacentSection(activeSectionId, 'prev', sections);
      if (!target) return null;
      return {
        type: 'navigate',
        sectionId: target.section.id,
        index: target.index,
        label: target.section.label
      };
    }
    return null;
  }

  // Optional bare ArrowUp/ArrowDown section jumping when user enables Arrow-Key Section Mode
  if (
    options.arrowSectionMode &&
    !options.isArrowWidget &&
    (event.key === 'ArrowDown' || event.key === 'ArrowUp')
  ) {
    const dir = event.key === 'ArrowDown' ? 'next' : 'prev';
    const target = getAdjacentSection(activeSectionId, dir, sections);
    if (!target) return null;
    return {
      type: 'navigate',
      sectionId: target.section.id,
      index: target.index,
      label: target.section.label
    };
  }

  // Single-key shortcuts (no shift except '?', no alt)
  const lowerKey = event.key.toLowerCase();
  if (lowerKey === 'j' || event.key === ']') {
    const target = getAdjacentSection(activeSectionId, 'next', sections);
    if (!target) return null;
    return {
      type: 'navigate',
      sectionId: target.section.id,
      index: target.index,
      label: target.section.label
    };
  }

  if (lowerKey === 'k' || event.key === '[') {
    const target = getAdjacentSection(activeSectionId, 'prev', sections);
    if (!target) return null;
    return {
      type: 'navigate',
      sectionId: target.section.id,
      index: target.index,
      label: target.section.label
    };
  }

  if (/^[1-9]$/.test(event.key) && !event.shiftKey) {
    const idx = Number(event.key) - 1;
    const section = sections[idx];
    if (!section) return null;
    return {
      type: 'navigate',
      sectionId: section.id,
      index: idx,
      label: section.label
    };
  }

  if (event.key === '0' && !event.shiftKey && sections.length > 0) {
    const lastIdx = sections.length - 1;
    const section = sections[lastIdx];
    return {
      type: 'navigate',
      sectionId: section.id,
      index: lastIdx,
      label: section.label
    };
  }

  return null;
}

export function getRovingIndex(
  currentIndex: number,
  key: string,
  total: number,
  orientation: 'horizontal' | 'vertical' | 'both' = 'both'
): number | null {
  if (total <= 0) return null;
  const clamped = Math.min(total - 1, Math.max(0, currentIndex));

  const nextKeys =
    orientation === 'horizontal'
      ? ['ArrowRight']
      : orientation === 'vertical'
        ? ['ArrowDown']
        : ['ArrowRight', 'ArrowDown'];

  const prevKeys =
    orientation === 'horizontal'
      ? ['ArrowLeft']
      : orientation === 'vertical'
        ? ['ArrowUp']
        : ['ArrowLeft', 'ArrowUp'];

  if (nextKeys.includes(key)) {
    return (clamped + 1) % total;
  }
  if (prevKeys.includes(key)) {
    return (clamped - 1 + total) % total;
  }
  if (key === 'Home') {
    return 0;
  }
  if (key === 'End') {
    return total - 1;
  }
  return null;
}
