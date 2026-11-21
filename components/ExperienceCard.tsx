interface ExperienceCardProps {
  job: {
    role: string;
    company: string;
    period: string;
    location: string;
    highlights: string[];
  };
}

export default function ExperienceCard({ job }: ExperienceCardProps) {
  return (
    <article className="grid gap-6 border-t border-line py-10 last:border-b md:grid-cols-12 md:gap-8">
      <div className="md:col-span-4">
        <p className="font-mono text-[12px] text-muted">{job.period}</p>
        <p className="mt-2 text-sm text-faint">{job.location}</p>
      </div>
      <div className="md:col-span-8">
        <h3 className="text-xl tracking-[-0.02em]">{job.role}</h3>
        <p className="mt-1 text-muted">{job.company}</p>
        <ul className="mt-5 space-y-2.5">
          {job.highlights.map((highlight) => (
            <li key={highlight} className="grid grid-cols-[0.6rem_1fr] gap-3 text-sm leading-relaxed text-muted">
              <span className="mt-[0.55em] size-1 rounded-full bg-line" aria-hidden />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
