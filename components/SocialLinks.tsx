"use client";

import { HiChevronRight } from "react-icons/hi2";
import { portfolioData } from "@/data/portfolio";
import { ButtonLink } from "./Button";

const links = [
  { label: "LinkedIn", url: portfolioData.linkedin },
  { label: "GitHub", url: portfolioData.github },
  { label: "WhatsApp", url: portfolioData.whatsapp },
];

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {links.map((link) => {
        const external = link.url.startsWith("http");
        return (
          <ButtonLink
            key={link.label}
            href={link.url}
            variant="secondary"
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
          >
            {link.label}
            <HiChevronRight size={14} aria-hidden />
          </ButtonLink>
        );
      })}
    </div>
  );
}
