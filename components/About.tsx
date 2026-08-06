import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import type { Profile } from "@/types/profile";

interface AboutProps { profile: Profile; }

export default function About({ profile }: AboutProps) {
  const storyTitles = ["Background", "What I Build", "How I Work"];

  return (
    <Section id="about" eyebrow="About / The story" title="Engineering with purpose." intro={profile.aboutShort}>
      <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-[0.68fr_0.32fr] lg:gap-20">
        <div>
          {profile.aboutFull.map((paragraph, index) => (
            <Reveal key={index} delay={index * 70}>
              <article className="group grid gap-5 border-t border-ink/20 py-9 sm:grid-cols-[5rem_1fr] sm:py-12">
                <span className="text-4xl font-light tracking-[-0.06em] text-ink/20 transition-colors group-hover:text-cobalt">0{index + 1}</span>
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.025em] text-ink">{storyTitles[index]}</h3>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/60">{paragraph}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <aside className="relative overflow-hidden bg-cobalt p-7 text-white sm:p-9 lg:sticky lg:top-28 lg:self-start">
            <div className="absolute -right-16 -top-16 size-44 rounded-full border border-white/20" />
            <div className="absolute -right-7 -top-7 size-24 rounded-full border border-white/20" />
            <p className="technical-label text-white/55">Core strengths</p>
            <ul className="mt-16">
              {profile.strengths.map((strength, index) => (
                <li key={strength} className="grid grid-cols-[2rem_1fr] gap-3 border-t border-white/25 py-4 text-sm leading-6">
                  <span className="font-mono text-[9px] text-white/45">0{index + 1}</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
            <p className="mt-12 text-right text-3xl font-semibold leading-none tracking-[-0.05em]" dir="rtl">{profile.arabicName}</p>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
