import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";

interface ProjectCardProps { project: Project; index: number; }

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const technologies = project.technologies?.flatMap((group) => group.items).slice(0, 4) ?? [];

  return (
    <article>
      <Link
        href={`/projects/${project.slug}`}
        className="group grid overflow-hidden border-y border-ink/20 bg-card text-ink transition-colors hover:bg-paper lg:h-72 lg:grid-cols-[32rem_1fr]"
        aria-label={`View ${project.name} case study`}
      >
        <div className="relative aspect-video overflow-hidden border-b border-ink/15 bg-[#0b0c10] lg:aspect-auto lg:h-72 lg:min-h-0 lg:border-b-0 lg:border-r">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={`${project.name} interface`}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 448px"
              className={project.cardImageFit === "contain" ? "object-contain transition duration-700 group-hover:scale-[1.015]" : "object-cover transition duration-700 group-hover:scale-[1.025]"}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-ink/35">Image coming soon</div>
          )}
          <span className="absolute left-4 top-4 flex size-8 items-center justify-center rounded-full bg-ink font-mono text-[8px] text-paper">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="relative flex min-h-[14rem] flex-col p-5 sm:min-h-[17rem] sm:p-6 lg:h-72 lg:min-h-0">
          <div className="flex items-start justify-between gap-6">
            <p className="max-w-md font-mono text-[8px] uppercase leading-4 tracking-[0.13em] text-cobalt">{project.cardCategory ?? project.category}</p>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-all group-hover:rotate-45 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">↗</span>
          </div>

          <h3 className="mt-4 max-w-xl text-[1.65rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:mt-5 sm:text-3xl">{project.name}</h3>
          <p className="mt-3 line-clamp-2 max-w-xl text-[13px] leading-5 text-ink/55 sm:mt-4 sm:text-sm sm:leading-6">{project.summary}</p>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4 sm:gap-4 sm:pt-5">
            <div>
              {project.cardAchievement && <p className="mb-2 text-[8px] font-bold uppercase tracking-[0.09em] text-clay">● {project.cardAchievement}</p>}
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                {technologies.map((technology) => <li key={technology} className="font-mono text-[8px] uppercase tracking-[0.1em] text-ink/35">{technology}</li>)}
              </ul>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/60 transition-colors group-hover:text-cobalt">View case study →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
