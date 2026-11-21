"use client";

import { Skill } from "@/data/portfolio";
import { Frame, Kicker } from "./Frame";
import Reveal from "./Reveal";

interface SkillsSectionProps {
  skills: Skill[];
}

const practice = [
  "Agile",
  "Git",
  "REST",
  "Responsive layout",
  "Web performance",
  "Component libraries",
  "State management",
  "Cross-browser compatibility",
];

export default function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <Frame id="stack">
      <Reveal>
        <Kicker index="04" label="Stack" hint="What I reach for when the interface has to hold up." />
      </Reveal>

      <Reveal>
        <ul className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ name, icon: Icon }) => (
            <li
              key={name}
              className="flex items-center gap-3 bg-ink px-4 py-4 transition-colors hover:bg-surface"
            >
              <Icon size={18} className="shrink-0 text-muted" aria-hidden />
              <span className="text-sm">{name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 font-mono text-[12px] leading-loose text-faint">{practice.join("   ·   ")}</p>
      </Reveal>
    </Frame>
  );
}
