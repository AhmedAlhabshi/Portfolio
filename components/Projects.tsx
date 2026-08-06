"use client";

import { useRef, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import type { Project } from "@/types/project";

interface ProjectsProps { projects: Project[]; }

export default function Projects({ projects }: ProjectsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (projects.length === 0) return null;

  const previous = () => setActiveIndex((current) => (current - 1 + projects.length) % projects.length);
  const next = () => setActiveIndex((current) => (current + 1) % projects.length);

  return (
    <section id="projects" className="relative scroll-mt-20 border-y border-ink/15 bg-paper py-10 text-ink sm:py-20">
      <div className="mx-auto grid w-full max-w-content gap-7 px-5 sm:gap-10 sm:px-8 lg:px-10 xl:grid-cols-[0.28fr_0.72fr] xl:gap-14">
        <Reveal>
          <div className="flex h-full flex-col border-t border-ink/20 pt-4">
            <p className="technical-label text-cobalt">Selected work / 01—{String(projects.length).padStart(2, "0")}</p>
            <h2 className="mt-7 max-w-xs text-[2.15rem] font-semibold leading-[0.94] tracking-[-0.055em] sm:mt-10 sm:text-5xl">What I&apos;ve built.</h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-ink/50 sm:mt-5">AI, commerce, and automation built around real business problems.</p>

            <div className="mt-6 flex items-center gap-3 sm:mt-10 lg:mt-auto">
              <button type="button" onClick={previous} className="flex size-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-all hover:border-cobalt hover:bg-cobalt hover:text-white" aria-label="Show previous project">←</button>
              <button type="button" onClick={next} className="flex size-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-all hover:border-cobalt hover:bg-cobalt hover:text-white" aria-label="Show next project">→</button>
              <p className="ml-3 font-mono text-[9px] tracking-[0.14em] text-ink/35" aria-live="polite">
                <span className="text-cobalt">{String(activeIndex + 1).padStart(2, "0")}</span>
                <span className="mx-2">/</span>
                {String(projects.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            className="outline-none"
            role="region"
            aria-roledescription="carousel"
            aria-label="Selected projects"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") previous();
              if (event.key === "ArrowRight") next();
            }}
            onTouchStart={(event) => { touchStartX.current = event.changedTouches[0].clientX; }}
            onTouchEnd={(event) => {
              if (touchStartX.current === null) return;
              const distance = event.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(distance) > 45) {
                if (distance > 0) previous();
                else next();
              }
              touchStartX.current = null;
            }}
          >
            <ProjectCard key={projects[activeIndex].slug} project={projects[activeIndex]} index={activeIndex} />

            <div className="mt-5 flex items-center justify-between">
              <div className="flex gap-1.5" aria-label="Choose project">
                {projects.map((project, index) => (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={index === activeIndex ? "h-1.5 w-8 rounded-full bg-cobalt transition-all" : "h-1.5 w-3 rounded-full bg-ink/15 transition-all hover:bg-ink/35"}
                    aria-label={`Show ${project.name}`}
                    aria-current={index === activeIndex ? "true" : undefined}
                  />
                ))}
              </div>
              <p className="hidden font-mono text-[8px] uppercase tracking-[0.13em] text-ink/30 sm:block">Swipe or use arrow keys</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
