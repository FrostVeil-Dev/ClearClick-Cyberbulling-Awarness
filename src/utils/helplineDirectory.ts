import {
  CyberHelpCategory,
  CyberHelpEntry,
  CyberRegionId
} from '../data/types';

export type HelplineRegionFilter = CyberRegionId | 'all';

export function toTelHref(phone?: string): string | null {
  if (!phone) return null;
  const trimmed = phone.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z]/.test(trimmed)) return null;

  const cleaned = trimmed.replace(/[\s()-]/g, '');
  if (!/^\+?\d{3,15}$/.test(cleaned)) {
    return null;
  }
  return `tel:${cleaned}`;
}

export function normalizeHelplineQuery(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function filterCyberHelpEntries(
  entries: readonly CyberHelpEntry[],
  regionFilter: HelplineRegionFilter,
  searchQuery: string
): CyberHelpEntry[] {
  const normalizedQuery = normalizeHelplineQuery(searchQuery);

  return entries.filter((entry) => {
    if (regionFilter !== 'all' && entry.region !== regionFilter) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      entry.region,
      entry.jurisdiction,
      entry.authority,
      entry.serviceName,
      entry.phone,
      entry.phoneNote,
      entry.secondaryChannel,
      entry.email,
      entry.portalLabel,
      entry.whenToUse
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getCategoryLabel(category: CyberHelpCategory): string {
  switch (category) {
    case 'emergency':
      return 'Immediate Emergency';
    case 'cyber-cell':
      return 'Cyber Cell & Police';
    case 'child-safety':
      return 'Child & Youth Protection';
    case 'crisis-support':
      return 'Crisis & Counseling';
  }
}
