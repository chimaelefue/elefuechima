interface ProjectInfoProps {
  project: {
    role: string;
    duration: string;
  };
}

export default function ProjectInfo({ project }: ProjectInfoProps) {
  return (
    <>
      <div>
        <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Role</h2>
        <p className="mt-2 text-sm">{project.role}</p>
      </div>
      <div>
        <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Duration</h2>
        <p className="mt-2 text-sm">{project.duration}</p>
      </div>
    </>
  );
}
