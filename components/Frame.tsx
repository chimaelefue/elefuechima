import { ReactNode } from "react";

export const shell = "mx-auto w-full max-w-[1120px] px-5 md:px-8";

export function Frame({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`${shell} py-24 md:py-32 ${className}`}>
      {children}
    </section>
  );
}

export function Kicker({ index, label, hint }: { index: string; label: string; hint?: string }) {
  return (
    <div className="mb-14 flex items-end justify-between gap-8">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">{index}</p>
        <h2 className="mt-3 text-3xl tracking-[-0.03em] md:text-4xl">{label}</h2>
      </div>
      {hint ? <p className="hidden max-w-xs text-right text-sm leading-relaxed text-muted md:block">{hint}</p> : null}
    </div>
  );
}
