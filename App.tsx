import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutEducationSection } from './components/AboutEducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeCertificationsSection } from './components/ResumeCertificationsSection';
import { ContactFooter } from './components/ContactFooter';

const SECTION_IDS = [
  'home',
  'about',
  'education',
  'skills',
  'projects',
  'resume',
  'certifications',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-portfolio-canvas min-h-screen text-[#f4f1fa]">
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection onOpenResumeModal={() => setIsResumeModalOpen(true)} />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ResumeCertificationsSection
          isResumeModalOpen={isResumeModalOpen}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
          onCloseResumeModal={() => setIsResumeModalOpen(false)}
        />
        <ContactFooter />
      </main>
    </div>
  );
}
