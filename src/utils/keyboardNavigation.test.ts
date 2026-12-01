import test from 'node:test';
import assert from 'node:assert/strict';
import { JOURNEY_SECTIONS } from './journeyProgress';
import {
  getAdjacentSection,
  getRovingIndex,
  resolveSectionShortcut
} from './keyboardNavigation';

test('getAdjacentSection clamps cleanly at start and end of journey sections', () => {
  const prevAtStart = getAdjacentSection('hero', 'prev');
  assert.ok(prevAtStart);
  assert.equal(prevAtStart.section.id, 'hero');
  assert.equal(prevAtStart.changed, false);

  const nextFromHero = getAdjacentSection('hero', 'next');
  assert.ok(nextFromHero);
  assert.equal(nextFromHero.section.id, 'understand');
  assert.equal(nextFromHero.index, 1);
  assert.equal(nextFromHero.changed, true);

  const lastId = JOURNEY_SECTIONS[JOURNEY_SECTIONS.length - 1].id;
  const nextAtEnd = getAdjacentSection(lastId, 'next');
  assert.ok(nextAtEnd);
  assert.equal(nextAtEnd.section.id, lastId);
  assert.equal(nextAtEnd.changed, false);
});

test('resolveSectionShortcut handles Alt+Arrow, J/K, brackets, numeric jumps, and help toggle', () => {
  const nextAlt = resolveSectionShortcut(
    { key: 'ArrowDown', altKey: true },
    'understand'
  );
  assert.deepEqual(nextAlt, {
    type: 'navigate',
    sectionId: 'impact',
    index: 2,
    label: 'Impact'
  });

  const prevBracket = resolveSectionShortcut({ key: '[' }, 'impact');
  assert.deepEqual(prevBracket, {
    type: 'navigate',
    sectionId: 'understand',
    index: 1,
    label: 'Understand'
  });

  const nextJ = resolveSectionShortcut({ key: 'j' }, 'action-guide');
  assert.deepEqual(nextJ, {
    type: 'navigate',
    sectionId: 'simulator',
    index: 5,
    label: 'Simulator'
  });

  const num7 = resolveSectionShortcut({ key: '7' }, 'hero');
  assert.deepEqual(num7, {
    type: 'navigate',
    sectionId: 'quiz',
    index: 6,
    label: 'Quiz'
  });

  const num0 = resolveSectionShortcut({ key: '0' }, 'hero');
  assert.deepEqual(num0, {
    type: 'navigate',
    sectionId: 'resources',
    index: JOURNEY_SECTIONS.length - 1,
    label: 'Resources'
  });

  assert.deepEqual(resolveSectionShortcut({ key: '?' }, 'hero'), {
    type: 'toggle-help'
  });
});

test('resolveSectionShortcut ignores editable targets and browser Ctrl/Meta combinations', () => {
  assert.equal(
    resolveSectionShortcut({ key: 'j' }, 'hero', { isEditable: true }),
    null
  );
  assert.equal(
    resolveSectionShortcut({ key: '1' }, 'hero', { isEditable: true }),
    null
  );
  assert.equal(
    resolveSectionShortcut({ key: 'ArrowDown', altKey: true, metaKey: true }, 'hero'),
    null
  );
  assert.equal(
    resolveSectionShortcut({ key: 'ArrowDown', ctrlKey: true }, 'hero', {
      arrowSectionMode: true
    }),
    null
  );
});

test('resolveSectionShortcut supports optional arrowSectionMode while respecting arrow widgets', () => {
  const arrowDownActive = resolveSectionShortcut(
    { key: 'ArrowDown' },
    'hero',
    { arrowSectionMode: true, isArrowWidget: false }
  );
  assert.deepEqual(arrowDownActive, {
    type: 'navigate',
    sectionId: 'understand',
    index: 1,
    label: 'Understand'
  });

  assert.equal(
    resolveSectionShortcut(
      { key: 'ArrowDown' },
      'hero',
      { arrowSectionMode: true, isArrowWidget: true }
    ),
    null
  );

  assert.deepEqual(
    resolveSectionShortcut({ key: 'Escape' }, 'hero', { isHelpOpen: true }),
    { type: 'close-help' }
  );
});

test('getRovingIndex wraps cleanly for horizontal, vertical, Home, and End navigation', () => {
  assert.equal(getRovingIndex(0, 'ArrowRight', 5, 'horizontal'), 1);
  assert.equal(getRovingIndex(4, 'ArrowRight', 5, 'horizontal'), 0);
  assert.equal(getRovingIndex(0, 'ArrowLeft', 5, 'horizontal'), 4);
  assert.equal(getRovingIndex(2, 'ArrowDown', 5, 'vertical'), 3);
  assert.equal(getRovingIndex(0, 'ArrowUp', 5, 'vertical'), 4);
  assert.equal(getRovingIndex(3, 'Home', 5, 'horizontal'), 0);
  assert.equal(getRovingIndex(1, 'End', 5, 'horizontal'), 4);
  assert.equal(getRovingIndex(1, 'ArrowUp', 5, 'horizontal'), null);
});
