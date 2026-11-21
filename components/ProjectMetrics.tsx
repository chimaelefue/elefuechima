interface ProjectMetricsProps {
  project: {
    metrics: Array<{ label: string; value: string }>;
  };
}

export default function ProjectMetrics({ project }: ProjectMetricsProps) {
  return (
    <dl className="grid grid-cols-3 gap-x-5 lg:max-w-md lg:shrink-0">
      {project.metrics.map((metric) => (
        <div key={metric.label}>
          <dd className="text-xl tracking-[-0.03em] md:text-2xl">{metric.value}</dd>
          <dt className="mt-1 font-mono text-[10px] uppercase leading-snug tracking-[0.12em] text-faint">{metric.label}</dt>
        </div>
      ))}
    </dl>
  );
}
