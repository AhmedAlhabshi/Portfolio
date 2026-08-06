import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import type { SkillCategory } from "@/types/profile";

interface SkillsProps { skills: SkillCategory[]; }

export default function Skills({ skills }: SkillsProps) {
  return (
    <Section id="skills" eyebrow="Capabilities / Toolkit" title="Technology in service of the outcome." intro="From intelligent models to production interfaces and automated workflows—the tools change, but the focus stays on useful products.">
      <div className="mt-16 grid border-t border-ink/20 sm:mt-24 lg:grid-cols-2">
        {skills.map((group, index) => (
          <Reveal key={group.category} delay={(index % 2) * 80}>
            <article className={`group min-h-full border-b border-ink/20 py-9 sm:p-10 lg:min-h-[22rem] ${index % 2 === 0 ? "lg:border-r" : ""}`}>
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] text-cobalt">0{index + 1}</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink/35">{group.skills.length} capabilities</span>
              </div>
              <h3 className="mt-12 max-w-sm text-3xl font-semibold leading-none tracking-[-0.045em] transition-colors group-hover:text-cobalt">{group.category}</h3>
              <ul className="mt-8 flex max-w-xl flex-wrap gap-x-5 gap-y-3">
                {group.skills.map((skill) => <li key={skill} className="border-b border-ink/20 pb-1 text-sm text-ink/55">{skill}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
