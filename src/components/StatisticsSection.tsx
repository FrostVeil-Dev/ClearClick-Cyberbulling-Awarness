import React from 'react';
import {
  BarChart3,
  ExternalLink,
  ShieldAlert,
  Info,
  Globe,
  Users,
  CheckCircle2
} from 'lucide-react';
import { VERIFIED_STATISTICS } from '../data/contentData';

export const StatisticsSection: React.FC = () => {
  return (
    <section id="statistics" className="py-24 bg-[#080D1B] border-t border-[#1E2C4A]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-[#53D8FF] font-mono font-semibold mb-3">
            Evidence-Based Research
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
            UNDERSTANDING THE BIGGER PICTURE.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B3C9] leading-relaxed">
            Rigorous research from global youth agencies and academic institutions shows the prevalence of online harassment—and the transformative impact of community intervention.
          </p>
        </div>

        {/* Rigorous Sourcing Policy Note */}
        <div className="mb-14 bg-[#10182A] border border-[#1E2C4A] rounded-2xl p-6 sm:p-7 flex items-start gap-4 shadow-xl">
          <div className="p-2.5 rounded-xl bg-[#69E6B1]/10 text-[#69E6B1] shrink-0 mt-0.5">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white mb-1.5 font-display">
              Research Standards &amp; Verified Data Integrity
            </h3>
            <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed">
              Every numerical claim below is drawn directly from published peer-reviewed studies or official reports by international bodies (UNICEF, UNESCO, Pew Research Center, Cyberbullying Research Center). Populations, years, and methodology links are explicitly stated.
            </p>
          </div>
        </div>

        {/* 4 Verified Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {VERIFIED_STATISTICS.map((stat) => (
            <div
              key={stat.id}
              className="bg-[#10182A] border border-[#1E2C4A] rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#53D8FF]/40 transition-all shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl sm:text-5xl font-extrabold font-display text-white tracking-tight">
                    {stat.metric}
                  </span>
                  <span className="text-xs font-mono px-3 py-1 bg-[#141F35] text-[#53D8FF] rounded-md border border-[#1E2C4A]">
                    {stat.sourceYear}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#F4F7FF] mb-2 font-display">
                  {stat.label}
                </h3>

                <p className="text-xs sm:text-sm text-[#A7B3C9] leading-relaxed mb-6">
                  {stat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1E2C4A] space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#F4F7FF]">
                  <Globe className="w-3.5 h-3.5 text-[#69E6B1] shrink-0" />
                  <span className="text-[11px] text-[#A7B3C9]">
                    <strong>Survey Population:</strong> {stat.population}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-[#53D8FF] font-medium">
                    {stat.sourceName}
                  </span>
                  <a
                    href={stat.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-[11px] text-[#A7B3C9] hover:text-[#53D8FF] transition-colors"
                  >
                    <span>View Primary Source</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Bar Comparison / Takeaway Insight */}
        <div className="bg-[#10182A] border border-[#1E2C4A] rounded-2xl p-6 sm:p-10 shadow-2xl">
          <h3 className="text-xl font-bold text-white font-display mb-2">
            Key Academic Takeaway: The Bystander Effect Online
          </h3>
          <p className="text-xs sm:text-sm text-[#A7B3C9] mb-8 max-w-2xl">
            In physical environments, bystanders often hesitate due to social diffusion. Online, however, peer intervention is statistically decisive:
          </p>

          <div className="space-y-4 max-w-3xl">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-white">Incidents Stopped when Peers Intervene within 10s (UNESCO)</span>
                <span className="text-[#69E6B1] font-mono">57%</span>
              </div>
              <div className="w-full bg-[#141F35] h-3 rounded-full overflow-hidden">
                <div className="bg-[#69E6B1] h-full rounded-full" style={{ width: '57%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-white">Victims Who First Confide in a Peer / Friend (CBRC)</span>
                <span className="text-[#53D8FF] font-mono">69%</span>
              </div>
              <div className="w-full bg-[#141F35] h-3 rounded-full overflow-hidden">
                <div className="bg-[#53D8FF] h-full rounded-full" style={{ width: '69%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-white">Teens Reporting Offensive Name-Calling Online (Pew Research)</span>
                <span className="text-[#FF7777] font-mono">31%</span>
              </div>
              <div className="w-full bg-[#141F35] h-3 rounded-full overflow-hidden">
                <div className="bg-[#FF7777] h-full rounded-full" style={{ width: '31%' }} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
