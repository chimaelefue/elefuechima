interface ProjectFeaturesProps {
  project: {
    features: string[];
  };
}

export default function ProjectFeatures({ project }: ProjectFeaturesProps) {
  return (
    <div>
      <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">What I built</h2>
      <ol className="mt-4 border-t border-line">
        {project.features.map((feature, index) => (
          <li key={feature} className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-line py-3 text-sm leading-relaxed">
            <span className="font-mono text-[11px] text-faint">{String(index + 1).padStart(2, "0")}</span>
            <span>{feature}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
