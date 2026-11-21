import { Education } from "@/data/portfolio";

interface EducationSectionProps {
  education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
  return (
    <div className="border-t border-line">
      {education.map(({ title, institution, period }) => (
        <article key={title} className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-8">
          <p className="font-mono text-[12px] text-muted md:col-span-4">{period}</p>
          <div className="md:col-span-8">
            <h3 className="text-base tracking-[-0.01em]">{title}</h3>
            <p className="mt-1 text-sm text-muted">{institution}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
