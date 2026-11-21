"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HiChevronDown } from "react-icons/hi2";
import { shell } from "./Frame";
import SocialLinks from "./SocialLinks";

const facts = [
  { value: "5 yrs", label: "Building interfaces in production" },
  { value: "6+", label: "Organisations on the enterprise & SaaS platforms" },
  { value: "60%", label: "Less processing time, at the top end" },
];

export default function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section id="home" className={`${shell} flex min-h-svh flex-col pb-10 pt-28`}>
      <motion.div
        className="flex flex-1 flex-col justify-center"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
          Elefue Chima Rosemary
        </p>

        <div className="mt-6 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(3.4rem,8vw,6.6rem)] leading-[0.88] tracking-[-0.045em]">
              Chima
              <br />
              Elefue
            </h1>
            <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.16em] text-muted/200">
              Software Engineer · Data Annotator · Lagos
            </p>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              I build Enterprise and SaaS products. Enterprise covers assets, documents, and mail. SaaS covers orders and logistics.
            </p>
            <SocialLinks className="mt-8" />
          </div>

          <dl className="border-t border-line lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10">
            {facts.map((fact) => (
              <div key={fact.value} className="flex flex-col border-b border-line py-5 last:border-b-0 last:pb-0 lg:first:pt-0">
                <dt className="order-2 mt-2 text-sm leading-snug text-muted">{fact.label}</dt>
                <dd className="order-1 text-3xl tracking-[-0.04em] md:text-4xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>

      <a
        href="#work"
        className="mt-12 flex items-center justify-between border-t border-line pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-faint transition-colors hover:text-paper"
      >
        <span>Selected work</span>
        <HiChevronDown size={16} aria-hidden />
      </a>
    </section>
  );
}
