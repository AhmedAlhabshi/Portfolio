import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import type { EducationItem } from "@/types/profile";

interface EducationProps { education: EducationItem[]; }

export default function Education({ education }: EducationProps) {
  return (
    <Section id="education" eyebrow="Education / Foundation" title="Where the thinking started." className="border-y border-ink/15 bg-card">
      <div className="mt-16 space-y-8 sm:mt-24">
        {education.map((item, index) => (
          <Reveal key={`${item.institution}-${index}`}>
            <article className="grid gap-10 border-t border-ink/20 pt-8 lg:grid-cols-[0.38fr_0.62fr]">
              <div>
                <p className="technical-label text-cobalt">{item.period}</p>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.04em]">{item.institution}</h3>
                <p className="mt-3 max-w-sm leading-7 text-ink/55">{item.degree}</p>
                <p className="mt-3 text-sm text-ink/35">{item.location}</p>
              </div>
              <div className="lg:border-l lg:border-ink/20 lg:pl-10">
                {item.topics && item.topics.length > 0 && (
                  <>
                    <p className="technical-label text-ink/40">Areas of study</p>
                    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                      {item.topics.map((topic) => <li key={topic} className="border-b border-ink/20 pb-1 text-sm text-ink/55">{topic}</li>)}
                    </ul>
                  </>
                )}
                {item.graduationProject && (
                  <div className="mt-10 bg-ink p-6 text-paper sm:p-8">
                    <p className="technical-label text-cobalt">Graduation project</p>
                    <h4 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">{item.graduationProject.name}</h4>
                    {item.graduationProject.category && <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">{item.graduationProject.category}</p>}
                    <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55">{item.graduationProject.description}</p>
                    {item.graduationProject.technologies && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {item.graduationProject.technologies.map((technology) => <li key={technology} className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] text-white/55">{technology}</li>)}
                      </ul>
                    )}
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
