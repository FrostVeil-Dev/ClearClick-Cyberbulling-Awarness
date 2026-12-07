import React, { useState, useRef, useEffect } from 'react';
import {
  ShieldAlert,
  PhoneCall,
  Copy,
  Check,
  ExternalLink,
  Search,
  X,
  Mail,
  Globe,
  AlertOctagon,
  ShieldCheck,
  HeartHandshake
} from 'lucide-react';
import {
  CYBER_HELP_ENTRIES,
  CYBER_REGION_TABS
} from '../data/cyberHelplinesData';
import { CyberHelpCategory } from '../data/types';
import {
  filterCyberHelpEntries,
  getCategoryLabel,
  HelplineRegionFilter,
  toTelHref
} from '../utils/helplineDirectory';
import { copyTextToClipboard } from '../utils/share';
import { playSound } from '../utils/audio';
import { SpotlightCard } from './InteractiveSurface';

const categoryStyles: Record<
  CyberHelpCategory,
  { badge: string; border: string; icon: React.ReactNode }
> = {
  emergency: {
    badge: 'bg-[#FF7777]/15 text-[#FF9E9E] border-[#FF7777]/35',
    border: 'border-[#FF7777]/35',
    icon: <AlertOctagon className="w-3.5 h-3.5 text-[#FF7777]" />
  },
  'cyber-cell': {
    badge: 'bg-[#53D8FF]/12 text-[#7CE3FF] border-[#53D8FF]/30',
    border: 'border-[#1E2C4A]',
    icon: <ShieldAlert className="w-3.5 h-3.5 text-[#53D8FF]" />
  },
  'child-safety': {
    badge: 'bg-[#69E6B1]/12 text-[#69E6B1] border-[#69E6B1]/30',
    border: 'border-[#1E2C4A]',
    icon: <ShieldCheck className="w-3.5 h-3.5 text-[#69E6B1]" />
  },
  'crisis-support': {
    badge: 'bg-[#8B7CFF]/15 text-[#B4A9FF] border-[#8B7CFF]/35',
    border: 'border-[#1E2C4A]',
    icon: <HeartHandshake className="w-3.5 h-3.5 text-[#8B7CFF]" />
  }
};

export const CyberHelplineDirectory: React.FC = () => {
  const [selectedRegion, setSelectedRegion] =
    useState<HelplineRegionFilter>('uae');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleRegionSelect = (region: HelplineRegionFilter) => {
    playSound('resourceSelect');
    setSelectedRegion(region);
  };

  const handleCopyContact = async (entryId: string, textToCopy: string) => {
    const ok = await copyTextToClipboard(textToCopy);
    if (!ok) return;
    playSound('copyConfirm');
    setCopiedId(entryId);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
    }, 2200);
  };

  const activeRegionMeta =
    selectedRegion === 'all'
      ? null
      : CYBER_REGION_TABS.find((t) => t.id === selectedRegion) || null;

  const filteredEntries = filterCyberHelpEntries(
    CYBER_HELP_ENTRIES,
    selectedRegion,
    searchQuery
  );

  return (
    <div
      id="cyber-helplines"
      className="mb-16 scroll-mt-24 bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/35"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-[#1E2C4A]">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#53D8FF] mb-2">
            <Globe className="w-4 h-4" />
            <span>Official Cyber Cell &amp; Regional Security Helplines</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight">
            Where to Call &amp; Report by Country
          </h3>
          <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed mt-2">
            Direct emergency numbers, cybercrime units, and verified government reporting portals for{' '}
            <strong className="text-white">UAE</strong> (Dubai, Abu Dhabi, Sharjah &amp; Northern Emirates),{' '}
            <strong className="text-white">India</strong>,{' '}
            <strong className="text-white">USA</strong>, and{' '}
            <strong className="text-white">Europe</strong>.
          </p>
        </div>

        {/* Search Input */}
        <div className="w-full lg:w-80 shrink-0">
          <label htmlFor="cyber-helpline-search" className="sr-only">
            Filter cyber cell helplines by city, emirate, country, or number
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-[#A7B3C9] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="cyber-helpline-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Dubai, 1930, FBI, 3018..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#090F1E] border border-[#1E2C4A] text-xs sm:text-sm text-white placeholder:text-[#7B8AA6] focus:border-[#53D8FF] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  playSound('uiSecondary');
                  setSearchQuery('');
                }}
                aria-label="Clear helpline search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#A7B3C9] hover:text-white hover:bg-[#18243C] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Region Tabs */}
      <div
        role="tablist"
        aria-label="Select region for cyber cell and security helplines"
        className="flex flex-wrap items-center gap-2 pt-6 pb-6"
      >
        {CYBER_REGION_TABS.map((tab) => {
          const isSelected = selectedRegion === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`region-tab-${tab.id}`}
              onClick={() => handleRegionSelect(tab.id)}
              className={`px-3.5 py-2 rounded-xl border text-left cc-interactive cursor-pointer flex items-center gap-2 ${
                isSelected
                  ? 'bg-[#53D8FF] border-[#53D8FF] text-[#080D1B] shadow-md'
                  : 'bg-[#10192F] border-[#1E2C4A] text-[#D7E0F0] hover:border-[#53D8FF]/45 hover:text-white'
              }`}
            >
              <span className="text-xs sm:text-sm font-bold whitespace-nowrap">{tab.label}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#080D1B]/15 text-[#080D1B] font-bold'
                    : 'bg-[#080D1B] text-[#A7B3C9]'
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          role="tab"
          aria-selected={selectedRegion === 'all'}
          data-testid="region-tab-all"
          onClick={() => handleRegionSelect('all')}
          className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cc-interactive cursor-pointer ${
            selectedRegion === 'all'
              ? 'bg-[#53D8FF] border-[#53D8FF] text-[#080D1B] shadow-md'
              : 'bg-[#10192F] border-[#1E2C4A] text-[#A7B3C9] hover:border-[#53D8FF]/45 hover:text-white'
          }`}
        >
          All Regions ({CYBER_HELP_ENTRIES.length})
        </button>
      </div>

      {/* Region Summary Banner */}
      <div
        key={`${selectedRegion}-${searchQuery ? 'filtered' : 'full'}`}
        className="cc-panel-swap space-y-6"
      >
        {activeRegionMeta && (
          <div className="bg-[#090F1E]/95 border border-[#1E2C4A] rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-base sm:text-lg font-bold text-white font-display">
                {activeRegionMeta.headline}
              </h4>
              <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed">
                {activeRegionMeta.summary}
              </p>
            </div>
            <div className="shrink-0 bg-[#10192F] border border-[#53D8FF]/30 rounded-xl px-4 py-3 md:text-right">
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#53D8FF] font-semibold">
                Quick Emergency Dial
              </p>
              <p className="text-lg font-extrabold font-mono text-white">
                {activeRegionMeta.emergencyCode}
              </p>
              <p className="text-[11px] text-[#A7B3C9]">
                {activeRegionMeta.emergencyNote}
              </p>
            </div>
          </div>
        )}

        {/* Helpline Cards Grid */}
        {filteredEntries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredEntries.map((entry) => {
              const catStyle = categoryStyles[entry.category];
              const telHref = toTelHref(entry.phone);
              const copyValue = entry.phone || entry.email || entry.portalUrl || '';
              const isCopied = copiedId === entry.id;

              return (
                <SpotlightCard
                  key={entry.id}
                  maxTiltDeg={2}
                  data-testid={`helpline-card-${entry.id}`}
                  className={`bg-[#10192F]/95 border ${catStyle.border} rounded-xl p-5 flex flex-col justify-between gap-4 glow-card`}
                >
                  <div className="space-y-3">
                    {/* Jurisdiction & Category */}
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold text-[#53D8FF] uppercase tracking-wide leading-snug">
                        {entry.jurisdiction}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md border shrink-0 ${catStyle.badge}`}
                      >
                        {catStyle.icon}
                        <span>{getCategoryLabel(entry.category)}</span>
                      </span>
                    </div>

                    {/* Title & Authority */}
                    <div>
                      <h4 className="text-base font-bold text-white font-display leading-snug">
                        {entry.serviceName}
                      </h4>
                      <p className="text-[11px] text-[#A7B3C9] mt-0.5">
                        {entry.authority} · <span className="text-[#69E6B1]">{entry.availability}</span>
                      </p>
                    </div>

                    {/* Primary Contact Highlights */}
                    {(entry.phone || entry.email || entry.secondaryChannel) && (
                      <div className="bg-[#090F1E] border border-[#1E2C4A] rounded-lg p-3 space-y-1.5">
                        {entry.phone && (
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className="text-[10px] uppercase font-mono text-[#A7B3C9] block">
                                Helpline / Call
                              </span>
                              <span className="text-base font-extrabold font-mono text-[#69E6B1] tracking-tight">
                                {entry.phone}
                              </span>
                            </div>
                            {copyValue && (
                              <button
                                type="button"
                                onClick={() => handleCopyContact(entry.id, entry.phone!)}
                                aria-label={`Copy phone number ${entry.phone} for ${entry.serviceName}`}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold cc-interactive cursor-pointer shrink-0 ${
                                  isCopied
                                    ? 'bg-[#69E6B1]/15 border-[#69E6B1] text-[#69E6B1]'
                                    : 'bg-[#0D1528] border-[#1E2C4A] text-[#D7E0F0] hover:border-[#53D8FF]/50 hover:text-white'
                                }`}
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        )}

                        {entry.phoneNote && (
                          <p className="text-[11px] text-[#A7B3C9] leading-snug">
                            {entry.phoneNote}
                          </p>
                        )}

                        {entry.email && (
                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#1E2C4A]/70">
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#53D8FF] truncate">
                              <Mail className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{entry.email}</span>
                            </span>
                            {!entry.phone && (
                              <button
                                type="button"
                                onClick={() => handleCopyContact(entry.id, entry.email!)}
                                aria-label={`Copy email ${entry.email}`}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold cc-interactive cursor-pointer shrink-0 ${
                                  isCopied
                                    ? 'bg-[#69E6B1]/15 border-[#69E6B1] text-[#69E6B1]'
                                    : 'bg-[#0D1528] border-[#1E2C4A] text-[#D7E0F0] hover:border-[#53D8FF]/50'
                                }`}
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        )}

                        {entry.secondaryChannel && (
                          <p className="text-[11px] text-[#D7E0F0] pt-1 border-t border-[#1E2C4A]/70 leading-relaxed">
                            {entry.secondaryChannel}
                          </p>
                        )}
                      </div>
                    )}

                    {/* When to Use */}
                    <p className="text-xs text-[#A7B3C9] leading-relaxed">
                      {entry.whenToUse}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-2 border-t border-[#1E2C4A]/70 flex flex-wrap items-center justify-between gap-2">
                    {telHref ? (
                      <a
                        href={telHref}
                        onClick={() => playSound('resourceOpen')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#69E6B1]/12 border border-[#69E6B1]/35 text-xs font-bold text-[#69E6B1] hover:bg-[#69E6B1]/20 cc-interactive"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Call {entry.phone}</span>
                      </a>
                    ) : (
                      <span className="text-[11px] font-mono text-[#A7B3C9]">
                        Online / SMS Channel
                      </span>
                    )}

                    {entry.portalUrl && (
                      <a
                        href={entry.portalUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        onClick={() => playSound('resourceOpen')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#53D8FF] hover:underline ml-auto"
                      >
                        <span>{entry.portalLabel || 'Official Portal'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#090F1E] border border-[#1E2C4A] rounded-xl p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-white">
              No helplines match “{searchQuery}” in the selected region.
            </p>
            <p className="text-xs text-[#A7B3C9]">
              Try searching across All Regions or clearing your filter.
            </p>
            <div className="flex items-center justify-center gap-3 pt-1">
              {selectedRegion !== 'all' && (
                <button
                  type="button"
                  onClick={() => handleRegionSelect('all')}
                  className="px-4 py-2 rounded-lg bg-[#53D8FF] text-[#080D1B] text-xs font-bold cc-interactive cursor-pointer"
                >
                  Search All Regions
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  playSound('uiSecondary');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-[#10192F] border border-[#1E2C4A] text-white text-xs font-semibold hover:border-[#53D8FF]/50 cc-interactive cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Evidence Preservation Note */}
      <p className="mt-6 pt-4 border-t border-[#1E2C4A]/70 text-[11px] text-[#A7B3C9] leading-relaxed">
        <strong className="text-[#F4F7FF]">Before calling or filing a report:</strong> Take uncropped screenshots showing usernames, URLs, timestamps, and chat logs, and keep bank transaction IDs handy if money or account access was compromised. Always dial local emergency services immediately if there is an imminent threat to physical safety.
      </p>
    </div>
  );
};
