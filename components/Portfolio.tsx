'use client';

import { useState, useEffect } from 'react';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ProjectsSection from './ProjectsSection';
import ExperienceSection from './ExperienceSection';
import SkillsSection from './SkillsSection';
import Footer from './Footer';
import BackgroundEffects from './BackgroundEffects';
import ProjectDetail from './ProjectDetail';
import { portfolioData } from '@/data/portfolio';
import EducationSection from './EducationSection';

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<typeof portfolioData.projects[0] | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  if (selectedProject) {
    return <ProjectDetail project={selectedProject} onClose={() => setSelectedProject(null)} />;
  }

  return (
    <div className="min-h-screen bg-charcoal-dark text-soft-white">
      <BackgroundEffects mousePosition={mousePosition} />
      <Navigation mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <HeroSection scrollY={scrollY} />
      <AboutSection />
      <ProjectsSection projects={portfolioData.projects} onSelectProject={setSelectedProject} />
      <ExperienceSection experience={portfolioData.experience} />
      <SkillsSection skills={portfolioData.skills} />
      <EducationSection education={portfolioData.education} />
      <Footer />

      
    </div>
  );
}