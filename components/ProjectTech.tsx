interface ProjectTechProps {
  project: {
    tech: string[];
  };
}

export default function ProjectTech({ project }: ProjectTechProps) {
  return (
    <div className="sm:col-span-2 lg:col-span-1">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Stack</h2>
      <p className="mt-2 text-sm leading-relaxed">{project.tech.join("  /  ")}</p>
    </div>
  );
}
