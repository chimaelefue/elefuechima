"use client";

import { Project } from "@/data/portfolio";
import { Frame, Kicker } from "./Frame";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export default function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  return (
    <Frame id="work">
      <Reveal>
        <Kicker
          index="01"
          label="Selected work"
          hint="Enterprise and SaaS products."
        />
      </Reveal>

      <div>
        {projects.map((project, index) => (
          <Reveal key={project.title}>
            <ProjectCard project={project} index={index} onSelect={onSelectProject} />
          </Reveal>
        ))}
      </div>
    </Frame>
  );
}
