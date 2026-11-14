import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { UnderstandSection } from './components/UnderstandSection';
import { ImpactSection } from './components/ImpactSection';
import { WarningSignsSection } from './components/WarningSignsSection';
import { ActionGuideSection } from './components/ActionGuideSection';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { AwarenessQuiz } from './components/AwarenessQuiz';
import { DigitalCitizenSection } from './components/DigitalCitizenSection';
import { SafetyToolkitSection } from './components/SafetyToolkitSection';
import { DigitalPledgeSection } from './components/DigitalPledgeSection';
import { MythsFactsSection } from './components/MythsFactsSection';
import { StatisticsSection } from './components/StatisticsSection';
import { ResourcesSection } from './components/ResourcesSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  const scrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const sectionIds = [
      'hero',
      'understand',
      'impact',
      'warning-signs',
      'action-guide',
      'simulator',
      'quiz',
      'citizenship',
      'toolkit',
      'pledge',
      'myths',
      'statistics',
      'resources'
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -60% 0px'
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#080D1B] text-[#F4F7FF] flex flex-col font-sans selection:bg-[#53D8FF]/20 selection:text-[#53D8FF]">
      {/* Sticky Navigation Bar */}
      <Navbar onNavigate={scrollTo} activeSection={activeSection} />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* Section 1 & 2: Hero with 3D Smartphone Experience */}
        <HeroSection
          onExplore={() => scrollTo('understand')}
          onTakeQuiz={() => scrollTo('quiz')}
        />

        {/* Section 3: Understand Cyberbullying */}
        <UnderstandSection />

        {/* Section 4: The Impact of Cyberbullying */}
        <ImpactSection />

        {/* Section 5: Warning Signs */}
        <WarningSignsSection />

        {/* Section 6: Action Guide (5-Step Protocol & Upstander Guide) */}
        <ActionGuideSection />

        {/* Section 7: Standout Interactive Scenario Simulator */}
        <ScenarioSimulator />

        {/* Section 8: Standout Awareness Quiz (10 MCQs) */}
        <AwarenessQuiz />

        {/* Section 9: Become a Digital Citizen & Habit Checklist */}
        <DigitalCitizenSection />

        {/* Section 10: Social Media Safety Toolkit & Privacy Audit */}
        <SafetyToolkitSection />

        {/* Section 11: My Digital Pledge & Certificate Generator */}
        <DigitalPledgeSection />

        {/* Section 12: Myths vs Facts */}
        <MythsFactsSection />

        {/* Section 13: Educational Statistics & Awareness */}
        <StatisticsSection />

        {/* Section 14: Resources & Getting Help */}
        <ResourcesSection />

        {/* Section 15: Final Call to Action */}
        <FinalCtaSection
          onTakePledge={() => scrollTo('pledge')}
          onRetestQuiz={() => scrollTo('quiz')}
          onBackToTop={() => scrollTo('hero')}
        />
      </main>

      {/* Global Footer */}
      <Footer onNavigate={scrollTo} />
    </div>
  );
}
