import type { ReactNode } from "react";
import type { Project } from "@/types/project";
import Reveal from "@/components/Reveal";
import ProjectImageViewer from "@/components/ProjectImageViewer";
import { CrmPreview } from "@/components/ProjectStudio";

interface ProjectDetailsProps { project: Project; }

function CaseSection({ number, title, children, className = "" }: { number: string; title: string; children: ReactNode; className?: string }) {
  return (
    <Reveal>
      <section className={`grid gap-5 border-t border-white/[0.09] py-12 sm:py-16 lg:grid-cols-[0.28fr_0.72fr] ${className}`}>
        <div><span className="font-mono text-xs text-accent">{number}</span><h2 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h2></div>
        <div>{children}</div>
      </section>
    </Reveal>
  );
}

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  const totalTechnologies = project.technologies?.reduce((sum, group) => sum + group.items.length, 0) ?? 0;
  // Only keep real, non-empty gallery paths so the gallery never renders with missing images.
  const galleryImages = (project.gallery ?? []).filter((src) => typeof src === "string" && src.trim().length > 0);

  return (
    <article>
      <header className="relative overflow-hidden pb-12 pt-12 sm:pb-16 sm:pt-16">
        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[70%] -translate-x-1/2 rounded-full bg-violet/10 blur-[130px]" />
        <div className="relative mx-auto w-full max-w-content px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{project.category}</p>
              {project.status && <p className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-white/45">{project.status}</p>}
            </div>
            <h1 className="mt-7 max-w-5xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl lg:text-7xl">{project.name}</h1>
            {project.arabicName && <p className="mt-3 text-xl text-white/30">{project.arabicName}</p>}
            <p className="mt-7 max-w-3xl text-lg leading-8 text-white/60 sm:text-xl">{project.summary}</p>
            {project.links && project.links.length > 0 && <div className="mt-8 flex flex-wrap gap-3">{project.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-accent">{link.label}<span className="transition-transform group-hover:translate-x-0.5">↗</span></a>)}</div>}
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-12">
              {project.slug === "dit-crm" ? <div className="studio-media max-w-4xl"><CrmPreview /></div> : <ProjectImageViewer key={`${project.slug}-cover`} images={[project.coverImage]} projectName={project.name} variant="cover" />}
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[{ label: "Role areas", value: project.role?.length ?? 0 }, { label: "Features", value: project.features?.length ?? 0 }, { label: "Technologies", value: totalTechnologies }, { label: "Challenges solved", value: project.challenges?.length ?? 0 }].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5"><p className="text-2xl font-semibold text-white">{String(stat.value).padStart(2, "0")}</p><p className="mt-1 text-[11px] uppercase tracking-wider text-white/35">{stat.label}</p></div>
              ))}
            </div>
          </Reveal>
        </div>
      </header>

      <div className="mx-auto w-full max-w-content px-5 pb-20 sm:px-8 lg:px-10">
        {project.problem && <CaseSection number="01" title="The problem"><p className="max-w-3xl text-base leading-8 text-white/60 sm:text-lg">{project.problem}</p></CaseSection>}
        {project.solution && <CaseSection number="02" title="The solution"><div className="rounded-3xl border border-accent/15 bg-accent/[0.055] p-6 sm:p-8"><p className="text-base leading-8 text-white/70 sm:text-lg">{project.solution}</p></div></CaseSection>}
        {project.role && project.role.length > 0 && <CaseSection number="03" title="My role"><ul className="grid gap-3 sm:grid-cols-2">{project.role.map((role, index) => <li key={role} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-sm text-white/60"><span className="font-mono text-[10px] text-accent">{String(index + 1).padStart(2, "0")}</span>{role}</li>)}</ul></CaseSection>}
        {project.features && project.features.length > 0 && <CaseSection number="04" title="Key features"><ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">{project.features.map((feature) => <li key={feature} className="flex gap-3 border-b border-white/[0.07] pb-4 text-sm leading-6 text-white/60"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />{feature}</li>)}</ul></CaseSection>}
        {project.technologies && project.technologies.length > 0 && <CaseSection number="05" title="Technology"><div className="grid gap-4 sm:grid-cols-2">{project.technologies.map((group) => <div key={group.category} className="rounded-2xl border border-white/[0.08] bg-card/60 p-5"><h3 className="text-sm font-semibold text-white/80">{group.category}</h3><ul className="mt-4 flex flex-wrap gap-2">{group.items.map((item) => <li key={item} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/50">{item}</li>)}</ul></div>)}</div></CaseSection>}

        {(project.challenges?.length || project.howSolved?.length) && (
          <CaseSection number="06" title="Challenges & decisions">
            <div className="grid gap-5 lg:grid-cols-2">
              {project.challenges && project.challenges.length > 0 && <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6"><h3 className="text-sm font-semibold text-white/80">The constraints</h3><ul className="mt-5 space-y-4">{project.challenges.map((challenge) => <li key={challenge} className="flex gap-3 text-sm leading-6 text-white/55"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300/70" />{challenge}</li>)}</ul></div>}
              {project.howSolved && project.howSolved.length > 0 && <div className="rounded-3xl border border-accent/15 bg-accent/[0.045] p-6"><h3 className="text-sm font-semibold text-accent">The approach</h3><ul className="mt-5 space-y-4">{project.howSolved.map((solution) => <li key={solution} className="flex gap-3 text-sm leading-6 text-white/60"><span className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full border border-accent/30 text-[9px] text-accent">✓</span>{solution}</li>)}</ul></div>}
            </div>
          </CaseSection>
        )}

        {project.result && <CaseSection number="07" title="The outcome"><div className="relative overflow-hidden rounded-3xl border border-violet/20 bg-gradient-to-br from-violet/10 to-accent/[0.06] p-7 sm:p-10"><p className="relative text-lg leading-8 text-white/75 sm:text-xl sm:leading-9">{project.result}</p></div></CaseSection>}

        {galleryImages.length > 0 && (
          <CaseSection number="08" title="Product gallery">
            <ProjectImageViewer key={`${project.slug}-gallery`} images={galleryImages} projectName={project.name} variant="gallery" />
          </CaseSection>
        )}
      </div>
    </article>
  );
}
