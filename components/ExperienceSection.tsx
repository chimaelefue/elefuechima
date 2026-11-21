"use client";

import { Education } from "@/data/portfolio";
import { Frame, Kicker } from "./Frame";
import ExperienceCard from "./ExperienceCard";
import EducationSection from "./EducationSection";
import Reveal from "./Reveal";

interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

interface ExperienceSectionProps {
  experience: Experience[];
  education: Education[];
}

export default function ExperienceSection({ experience, education }: ExperienceSectionProps) {
  return (
    <Frame id="experience">
      <Reveal>
        <Kicker index="03" label="Experience" hint="Where the systems were built, and what changed." />
      </Reveal>

      <div>
        {experience.map((job) => (
          <Reveal key={`${job.company}-${job.period}`}>
            <ExperienceCard job={job} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted/200">Education</p>
        <div className="mt-6">
          <EducationSection education={education} />
        </div>
      </Reveal>
    </Frame>
  );
}
