import test from 'node:test';
import assert from 'node:assert/strict';
import { CYBER_HELP_ENTRIES, CYBER_REGION_TABS } from '../data/cyberHelplinesData';
import {
  filterCyberHelpEntries,
  getCategoryLabel,
  normalizeHelplineQuery,
  toTelHref
} from './helplineDirectory';

test('CYBER_REGION_TABS follows UAE, India, USA, Europe ordering and every tab has entries', () => {
  assert.deepEqual(
    CYBER_REGION_TABS.map((t) => t.id),
    ['uae', 'india', 'usa', 'europe']
  );

  for (const tab of CYBER_REGION_TABS) {
    const matches = filterCyberHelpEntries(CYBER_HELP_ENTRIES, tab.id, '');
    assert.ok(matches.length >= 5, `Expected at least 5 entries for ${tab.id}`);
  }
});

test('toTelHref formats valid domestic/international phone numbers and rejects text instructions', () => {
  assert.equal(toTelHref('999'), 'tel:999');
  assert.equal(toTelHref('800 4444'), 'tel:8004444');
  assert.equal(toTelHref('+971 6 703 4000'), 'tel:+97167034000');
  assert.equal(toTelHref('1-800-225-5324'), 'tel:18002255324');
  assert.equal(toTelHref('0800 274 1000'), 'tel:08002741000');
  assert.equal(toTelHref('Text START to 741741'), null);
  assert.equal(toTelHref(''), null);
  assert.equal(toTelHref(undefined), null);
});

test('filterCyberHelpEntries matches UAE emirates, India 1930, USA FBI/NCMEC, and European portals', () => {
  assert.equal(normalizeHelplineQuery('  Abu   Dhabi '), 'abu dhabi');

  const dubaiMatches = filterCyberHelpEntries(CYBER_HELP_ENTRIES, 'uae', 'Dubai');
  assert.ok(dubaiMatches.some((e) => e.id === 'uae-dubai-ecrime'));
  assert.ok(dubaiMatches.some((e) => e.id === 'uae-dubai-alameen'));

  const abuDhabiMatches = filterCyberHelpEntries(CYBER_HELP_ENTRIES, 'uae', '800 2626');
  assert.equal(abuDhabiMatches.length, 1);
  assert.equal(abuDhabiMatches[0].id, 'uae-abudhabi-aman');

  const india1930 = filterCyberHelpEntries(CYBER_HELP_ENTRIES, 'all', '1930');
  assert.ok(india1930.some((e) => e.id === 'india-1930'));

  const usaNcmec = filterCyberHelpEntries(CYBER_HELP_ENTRIES, 'usa', 'CyberTipline');
  assert.equal(usaNcmec.length, 1);
  assert.equal(usaNcmec[0].id, 'usa-ncmec');

  const spain017 = filterCyberHelpEntries(CYBER_HELP_ENTRIES, 'europe', 'INCIBE');
  assert.equal(spain017.length, 1);
  assert.equal(spain017[0].phone, '017');
});

test('getCategoryLabel returns clean human labels', () => {
  assert.equal(getCategoryLabel('cyber-cell'), 'Cyber Cell & Police');
  assert.equal(getCategoryLabel('emergency'), 'Immediate Emergency');
});
