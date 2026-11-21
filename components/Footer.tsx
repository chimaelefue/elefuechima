"use client";

import { portfolioData } from "@/data/portfolio";
import { shell } from "./Frame";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";
import { ButtonLink } from "./Button";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <section id="contact" className={`${shell} py-24 md:py-32`}>
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">05 — Contact</p>
          <h2 className="mt-4 max-w-3xl text-4xl tracking-[-0.035em] md:text-6xl md:leading-[1.02]">
            If the interface has to hold up in production, I want to build it.
          </h2>
          <div className="mt-10">
            <ButtonLink href={`mailto:${portfolioData.email}`}>Email me</ButtonLink>
          </div>
          <div className="mt-10 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <SocialLinks />
            <p className="font-mono text-[12px] text-faint">
              {portfolioData.location}
              <span className="mx-3 text-line">/</span>
              {portfolioData.phone}
            </p>
          </div>
        </Reveal>
      </section>

      <div className={`${shell} border-t border-line py-6 text-center font-mono text-[11px] text-faint`}>
        <p>© {year} Chima Elefue</p>
      </div>
    </footer>
  );
}
