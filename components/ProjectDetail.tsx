"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Project } from "@/data/portfolio";
import { shell } from "./Frame";
import ImageGallery from "./ImageGallery";
import ProjectOverview from "./ProjectOverview";
import ProjectFeatures from "./ProjectFeatures";
import ProjectMetrics from "./ProjectMetrics";
import { Button, ButtonLink } from "./Button";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-ink text-paper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
    >
      <div className="sticky top-0 z-10 border-b border-line bg-ink/90 backdrop-blur-md">
        <div className={`${shell} flex h-14 items-center justify-between`}>
          <Button ref={closeRef} type="button" variant="secondary" onClick={onClose}>
            <HiChevronLeft size={14} aria-hidden />
            Index
          </Button>
          {project.liveUrl ? (
            <ButtonLink href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              View live
              <HiChevronRight size={14} aria-hidden />
            </ButtonLink>
          ) : null}
        </div>
      </div>

      <article className={`${shell} pb-16 pt-8 md:pt-10`}>
        <div className="flex flex-col gap-6 border-b border-line pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">{project.subtitle}</p>
            <h1 id="case-title" className="mt-2 text-3xl tracking-[-0.03em] md:text-4xl">
              {project.title}
            </h1>
            <p className="mt-3 text-sm text-muted">
              {project.role}
              <span className="mx-2 text-faint">·</span>
              {project.duration}
            </p>
            <p className="mt-1 font-mono text-[11px] leading-relaxed text-faint">{project.tech.join("  /  ")}</p>
          </div>
          <ProjectMetrics project={project} />
        </div>

        <ImageGallery
          images={project.images}
          title={project.title}
          currentIndex={currentImageIndex}
          setCurrentIndex={setCurrentImageIndex}
        />

        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ProjectOverview project={project} />
          </div>
          <div className="lg:col-span-5">
            <ProjectFeatures project={project} />
          </div>
        </div>
      </article>
    </motion.div>
  );
}
