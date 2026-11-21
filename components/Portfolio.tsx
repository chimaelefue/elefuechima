"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navigation from "./Navigation";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ProjectsSection from "./ProjectsSection";
import ExperienceSection from "./ExperienceSection";
import SkillsSection from "./SkillsSection";
import Footer from "./Footer";
import ProjectDetail from "./ProjectDetail";
import { portfolioData, Project } from "@/data/portfolio";

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const openProject = (project: Project) => {
    lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setMobileMenuOpen(false);
    setSelectedProject(project);
  };

  const closeProject = () => setSelectedProject(null);

  useEffect(() => {
    if (!selectedProject) return;
    const y = window.scrollY;
    const previous = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      overflow: document.body.style.overflow,
    };
    document.body.style.position = "fixed";
    document.body.style.top = `-${y}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.position = previous.position;
      document.body.style.top = previous.top;
      document.body.style.left = previous.left;
      document.body.style.right = previous.right;
      document.body.style.overflow = previous.overflow;
      window.scrollTo(0, y);
      lastFocus.current?.focus();
    };
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-ink text-paper">
      <div inert={selectedProject ? true : undefined}>
        <Navigation mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
        <main>
          <HeroSection />
          <ProjectsSection projects={portfolioData.projects} onSelectProject={openProject} />
          <AboutSection />
          <ExperienceSection experience={portfolioData.experience} education={portfolioData.education} />
          <SkillsSection skills={portfolioData.skills} />
        </main>
        <Footer />
      </div>

      <AnimatePresence>
        {selectedProject ? <ProjectDetail key={selectedProject.title} project={selectedProject} onClose={closeProject} /> : null}
      </AnimatePresence>
    </div>
  );
}
