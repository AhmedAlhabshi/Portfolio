import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import type { ExperienceItem } from "@/types/profile";

interface ExperienceProps { experience: ExperienceItem[]; }

export default function Experience({ experience }: ExperienceProps) {
  return (
    <Section id="experience" eyebrow="Experience / Timeline" title="Work that moved beyond theory." className="bg-cobalt text-white" theme="dark">
      <div className="mt-16 border-t border-white/25 sm:mt-24">
        {experience.map((item, index) => (
          <Reveal key={`${item.company}-${index}`} delay={index * 100}>
            <article className="grid gap-7 border-b border-white/25 py-10 sm:py-14 lg:grid-cols-[0.12fr_0.28fr_0.6fr]">
              <span className="font-mono text-xs text-white/45">0{index + 1}</span>
              <div>
                <p className="technical-label text-white/45">{item.period}</p>
                <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.035em]">{item.position}</h3>
                <p className="mt-2 text-sm text-white/60">{item.company} · {item.location}</p>
              </div>
              <div>
                {item.description && <p className="max-w-2xl text-lg leading-8 text-white/75">{item.description}</p>}
                <ul className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex gap-3 text-sm leading-6 text-white/60">
                      <span className="mt-2 size-1.5 shrink-0 bg-white/70" />{responsibility}
                    </li>
                  ))}
                </ul>
                {item.achievements && item.achievements.length > 0 && (
                  <div className="mt-7 border-l-2 border-white pl-5">
                    {item.achievements.map((achievement) => <p key={achievement} className="text-sm leading-6 text-white/80">{achievement}</p>)}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
