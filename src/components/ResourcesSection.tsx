import React, { useState } from 'react';
import {
  LifeBuoy,
  PhoneCall,
  ExternalLink,
  GraduationCap,
  Heart,
  Users,
  ShieldAlert,
  AlertTriangle,
  HelpCircle,
  Clock
} from 'lucide-react';
import { HELPLINE_RESOURCES } from '../data/contentData';
import { playSound } from '../utils/audio';
import { CyberHelplineDirectory } from './CyberHelplineDirectory';
import { SpotlightCard } from './InteractiveSurface';

export const ResourcesSection: React.FC = () => {
  const [activeAudience, setActiveAudience] = useState<'students' | 'parents' | 'teachers'>('students');

  const handleAudienceChange = (aud: 'students' | 'parents' | 'teachers') => {
    playSound('resourceSelect');
    setActiveAudience(aud);
  };

  return (
    <section id="resources" className="py-24 bg-[#0A1021]/92 border-t border-[#1E2C4A]/65 cc-section-edge relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 cc-header-stagger">
          <p className="text-xs uppercase tracking-widest text-[#69E6B1] font-mono font-semibold mb-3">
            Cyber Cell Helplines &amp; Support Networks
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 font-display" style={{ textWrap: 'balance' }}>
            YOU ARE NOT ALONE.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B3C9] leading-relaxed">
            Reach official cybercrime cells, police security lines, and confidential counseling across UAE, India, the United States, and Europe—plus tailored action steps for students, parents, and educators.
          </p>
        </div>

        {/* Emergency Guidance Disclaimer */}
        <div className="mb-14 bg-[#160D17]/95 border border-[#FF7777]/38 rounded-2xl p-6 sm:p-7 flex items-start gap-4 shadow-xl shadow-black/30">
          <div className="p-2.5 rounded-xl bg-[#FF7777]/20 text-[#FF7777] shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white mb-1.5 font-display">
              Emergency &amp; Crisis Advisory Notice
            </h3>
            <p className="text-xs sm:text-sm text-[#FFBDBD] leading-relaxed">
              <strong>If someone is in immediate physical danger, self-harm crisis, or emergency distress, please contact emergency services (such as 999 in UAE, 112 in India/EU, 911 in US) or call a crisis hotline immediately.</strong> CLEARCLICK is an educational social awareness project designed to teach digital respect; it is not an emergency psychiatric, medical, or law enforcement reporting service.
            </p>
          </div>
        </div>

        {/* Regional Cyber Cell & Security Helpline Directory (UAE, India, USA, Europe) */}
        <CyberHelplineDirectory />

        {/* Audience Navigator Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl">
            {[
              { id: 'students', label: 'For Students', icon: <GraduationCap className="w-4 h-4" /> },
              { id: 'parents', label: 'For Parents & Guardians', icon: <Heart className="w-4 h-4" /> },
              { id: 'teachers', label: 'For Teachers & Schools', icon: <Users className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleAudienceChange(tab.id as 'students' | 'parents' | 'teachers')}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold cc-interactive cursor-pointer ${
                  activeAudience === tab.id
                    ? 'bg-[#53D8FF] text-[#080D1B] shadow-md'
                    : 'text-[#A7B3C9] hover:text-white'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Audience Detailed Cards */}
        <div className="mb-16">
          {activeAudience === 'students' && (
            <div key="aud-students" className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-10 shadow-xl shadow-black/35 cc-panel-swap">
              <h3 className="text-2xl font-bold text-white font-display mb-4">
                Practical Steps for Students Experiencing Cyberbullying
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/85">
                  <span className="w-7 h-7 rounded-lg bg-[#53D8FF]/20 text-[#53D8FF] font-mono font-bold text-xs flex items-center justify-center mb-3">
                    01
                  </span>
                  <h4 className="text-base font-bold text-white mb-2">It Is Not Your Fault</h4>
                  <p className="text-xs text-[#A7B3C9] leading-relaxed">
                    Perpetrators bully to project their own insecurities or gain peer attention. Cruel comments do not reflect your true value, intelligence, or worth as a person.
                  </p>
                </div>

                <div className="bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/85">
                  <span className="w-7 h-7 rounded-lg bg-[#53D8FF]/20 text-[#53D8FF] font-mono font-bold text-xs flex items-center justify-center mb-3">
                    02
                  </span>
                  <h4 className="text-base font-bold text-white mb-2">Preserve the Trail</h4>
                  <p className="text-xs text-[#A7B3C9] leading-relaxed">
                    Capture full uncropped screenshots with dates and account handles before blocking. Having objective proof protects you if school administration needs to step in.
                  </p>
                </div>

                <div className="bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/85">
                  <span className="w-7 h-7 rounded-lg bg-[#53D8FF]/20 text-[#53D8FF] font-mono font-bold text-xs flex items-center justify-center mb-3">
                    03
                  </span>
                  <h4 className="text-base font-bold text-white mb-2">Confide in an Adult</h4>
                  <p className="text-xs text-[#A7B3C9] leading-relaxed">
                    Tell a parent, school counselor, or favorite teacher. Say clearly: "I’m dealing with persistent harassment online and I need help handling it safely."
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeAudience === 'parents' && (
            <div key="aud-parents" className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-10 shadow-xl shadow-black/35 cc-panel-swap">
              <h3 className="text-2xl font-bold text-white font-display mb-4">
                Parental Guidance: Listening Without Judgment or Device Penalties
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/85">
                  <span className="w-7 h-7 rounded-lg bg-[#69E6B1]/20 text-[#69E6B1] font-mono font-bold text-xs flex items-center justify-center mb-3">
                    01
                  </span>
                  <h4 className="text-base font-bold text-white mb-2">Do Not Confiscate Phones</h4>
                  <p className="text-xs text-[#A7B3C9] leading-relaxed">
                    Taking away their device punishes the victim and guarantees they will hide future online crises from you. Reassure them that coming to you will not lead to digital grounding.
                  </p>
                </div>

                <div className="bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/85">
                  <span className="w-7 h-7 rounded-lg bg-[#69E6B1]/20 text-[#69E6B1] font-mono font-bold text-xs flex items-center justify-center mb-3">
                    02
                  </span>
                  <h4 className="text-base font-bold text-white mb-2">Validate Their Emotion First</h4>
                  <p className="text-xs text-[#A7B3C9] leading-relaxed">
                    Avoid saying "Just turn it off, it's only online." To teenagers, digital channels are their primary social reality. Validate how painful and exhausting it feels.
                  </p>
                </div>

                <div className="bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/85">
                  <span className="w-7 h-7 rounded-lg bg-[#69E6B1]/20 text-[#69E6B1] font-mono font-bold text-xs flex items-center justify-center mb-3">
                    03
                  </span>
                  <h4 className="text-base font-bold text-white mb-2">Partner with the School</h4>
                  <p className="text-xs text-[#A7B3C9] leading-relaxed">
                    Contact the school counselor or principal calmly. Share the timestamped documentation and request a collaborative, safe remediation plan for the school day.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeAudience === 'teachers' && (
            <div key="aud-teachers" className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-2xl p-6 sm:p-10 shadow-xl shadow-black/35 cc-panel-swap">
              <h3 className="text-2xl font-bold text-white font-display mb-4">
                Educator Protocol: Fostering Safe Digital Classrooms
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/85">
                  <span className="w-7 h-7 rounded-lg bg-[#8B7CFF]/20 text-[#8B7CFF] font-mono font-bold text-xs flex items-center justify-center mb-3">
                    01
                  </span>
                  <h4 className="text-base font-bold text-white mb-2">Notice Social Micro-Shifts</h4>
                  <p className="text-xs text-[#A7B3C9] leading-relaxed">
                    Watch for subtle group freezing, sudden seating changes, or students appearing anxious during lab partner assignments. Online feuds usually spill into hallway dynamics.
                  </p>
                </div>

                <div className="bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/85">
                  <span className="w-7 h-7 rounded-lg bg-[#8B7CFF]/20 text-[#8B7CFF] font-mono font-bold text-xs flex items-center justify-center mb-3">
                    02
                  </span>
                  <h4 className="text-base font-bold text-white mb-2">Establish Anonymous Reporting</h4>
                  <p className="text-xs text-[#A7B3C9] leading-relaxed">
                    Students fear social retaliation for "snitching". Providing secure, anonymous digital reporting boxes or trusted counselor drop-in times encourages early flags.
                  </p>
                </div>

                <div className="bg-[#10192F] p-5 rounded-xl border border-[#1E2C4A]/85">
                  <span className="w-7 h-7 rounded-lg bg-[#8B7CFF]/20 text-[#8B7CFF] font-mono font-bold text-xs flex items-center justify-center mb-3">
                    03
                  </span>
                  <h4 className="text-base font-bold text-white mb-2">Embed Digital Citizenship</h4>
                  <p className="text-xs text-[#A7B3C9] leading-relaxed">
                    Integrate media literacy and upstander training into homeroom or advisory periods. Celebrate students who demonstrate kindness and inclusion.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Verified Support Services & Helplines */}
        <div>
          <h3 className="text-xl font-bold text-white font-display mb-6 flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-[#53D8FF]" />
            <span>Verified Confidential Support Services</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HELPLINE_RESOURCES.map((hl, idx) => (
              <SpotlightCard
                key={idx}
                maxTiltDeg={2.2}
                className="bg-[#0D1528]/95 border border-[#1E2C4A]/85 rounded-xl p-5 flex flex-col justify-between glow-card"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-[#53D8FF] tracking-wider mb-1 block">
                    {hl.region}
                  </span>
                  <h4 className="text-base font-bold text-white mb-1.5 font-display">
                    {hl.service}
                  </h4>
                  <p className="text-sm font-extrabold text-[#69E6B1] mb-2 font-mono">
                    {hl.contact}
                  </p>
                  <p className="text-xs text-[#A7B3C9] leading-relaxed mb-4">
                    {hl.description}
                  </p>
                </div>

                <a
                  href={hl.website}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() => playSound('resourceOpen')}
                  className="inline-flex items-center gap-1.5 text-xs text-[#53D8FF] hover:underline font-semibold"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </SpotlightCard>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
