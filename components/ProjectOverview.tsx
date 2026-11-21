interface ProjectOverviewProps {
  project: {
    fullDescription: string;
  };
}

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <div>
      <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Overview</h2>
      <p className="mt-4 text-lg leading-relaxed text-paper/90">{project.fullDescription}</p>
    </div>
  );
}
