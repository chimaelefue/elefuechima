"use client";

import Image from "next/image";
import { HiChevronRight } from "react-icons/hi2";
import { Project } from "@/data/portfolio";
import { buttonClass } from "./Button";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index: number;
}

export default function ProjectCard({ project, onSelect, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="border-t border-line py-12 last:border-b md:py-16">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect(project);
          }
        }}
        className="group grid cursor-pointer items-start gap-8 text-left md:grid-cols-12"
        aria-label={`Open case study: ${project.title}`}
      >
        <div className="md:col-span-5">
          <p className="font-mono text-[11px] tracking-[0.18em] text-faint transition-colors group-hover:text-paper">
            {number}
          </p>
          <h3 className="mt-4 text-3xl tracking-[-0.03em] md:text-[2.4rem] md:leading-[1.05]">{project.title}</h3>
          <p className="mt-3 text-sm text-muted">{project.subtitle}</p>
          <p className="mt-2 font-mono text-[11px] text-faint">
            {project.role} · {project.duration}
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">{project.description}</p>
          <p className="mt-6 text-sm text-paper">{project.impact}</p>
          <p className="mt-6 font-mono text-[11px] leading-relaxed text-faint">{project.tech.join("  /  ")}</p>
          <span className={`${buttonClass()} mt-8`}>
            Case study
            <HiChevronRight size={14} aria-hidden />
          </span>
        </div>

        {project.images[0] ? (
          <div className="overflow-hidden rounded-md border border-line bg-surface md:col-span-7">
            <Image
              src={project.images[0]}
              alt=""
              width={1600}
              height={1000}
              sizes="(min-width: 768px) 55vw, 100vw"
              priority={index === 0}
              className="h-auto w-full"
            />
          </div>
        ) : (
          <ProductSurface project={project} />
        )}
      </div>
    </article>
  );
}

function ProductSurface({ project }: { project: Project }) {
  return (
    <div className="flex aspect-[16/10] flex-col overflow-hidden border border-line bg-line md:col-span-7">
      <div className="flex items-center justify-between bg-surface px-4 py-3">
        <p className="text-sm">{project.subtitle}</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">Modules</p>
      </div>
      <ul className="grid flex-1 grid-cols-1 gap-px sm:grid-cols-2">
        {project.features.slice(0, 6).map((feature) => (
          <li key={feature} className="bg-surface px-4 py-3 text-sm leading-snug text-muted">
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
