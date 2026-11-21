"use client";

import { Frame, Kicker } from "./Frame";
import Reveal from "./Reveal";

const notes = [
  { term: "Now", detail: "Software Engineer, Crown Interactive" },
  { term: "Also", detail: "Independent Data Annotation" },
  { term: "Focus", detail: "Digital Product Development" },
  { term: "Domains", detail: "Business, Energy, Operations" },
  { term: "Regions", detail: "Nigeria and Kenya" },
];

export default function AboutSection() {
  return (
    <Frame id="about">
      <Reveal>
        <Kicker
          index="02"
          label="About"
          hint="The work is the screen someone has to trust with a real task."
        />
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="space-y-6 lg:col-span-7">
          <p className="text-xl leading-relaxed tracking-[-0.02em] md:text-2xl md:leading-snug">
            At Crown Interactive, I build enterprise and SaaS products.
          </p>
          <p className="max-w-xl leading-relaxed text-muted">
          The enterprise products include Gov EAM, Gov ECMS, and Gov InMail, while the SaaS products include Customer Order Management and the Logistics Partner Portal. I've also led the development of a solar platform and built internal tools for housing and events.
          </p>
          <p className="max-w-xl leading-relaxed text-muted">
            Most of the engineering is React and TypeScript, and I have mentored interns on that
            stack. Outside client work, I also work independently as a data annotator across various platforms, including Luel, CrowdGen by Appen, and Maven by Appen. I listen to audio and correct the transcript, record speech for models to learn from, make motion videos for training,
            and label audio.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.08}>
          <dl className="border-t border-line">
            {notes.map((note) => (
              <div key={note.term} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{note.term}</dt>
                <dd className="text-sm leading-relaxed">{note.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Frame>
  );
}
