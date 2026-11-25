"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { shell } from "./Frame";
import { portfolioData } from "@/data/portfolio";
import { Button, ButtonLink } from "./Button";

const navItems = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

interface NavigationProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
}

export default function Navigation({ mobileMenuOpen, setMobileMenuOpen }: NavigationProps) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const nodes = navItems
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`border-b border-line ${mobileMenuOpen ? "bg-ink" : "bg-ink/85 backdrop-blur-md"}`}>
        <div className={`${shell} flex h-14 items-center justify-between`}>
        <a
          href="#home"
          aria-label="Home"
          className="inline-flex size-9 items-center justify-center rounded-full border border-paper bg-paper text-[11px] font-medium tracking-wide text-ink transition-colors hover:bg-transparent hover:text-paper"
        >
          CE
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Page">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                active === item.id ? "text-paper" : "text-muted hover:text-paper"
              }`}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href={`mailto:${portfolioData.email}`} variant="secondary">
            Email Me
          </ButtonLink>
        </div>

        <div className="md:hidden">
          <Button
            type="button"
            variant="secondary"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? "Close" : "Menu"}
          </Button>
        </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav"
            className="fixed inset-x-0 top-14 z-40 flex h-[calc(100dvh-3.5rem)] flex-col justify-between bg-ink px-5 pb-10 pt-8 md:hidden"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile"
          >
            <div>
              {navItems.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex items-baseline justify-between border-b border-line py-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-3xl tracking-[-0.03em]">{item.label}</span>
                  <span className="font-mono text-[11px] text-faint">{String(index + 1).padStart(2, "0")}</span>
                </a>
              ))}
            </div>
            <ButtonLink href={`mailto:${portfolioData.email}`} variant="secondary">
              Email
            </ButtonLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
