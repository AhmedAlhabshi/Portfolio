import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import type { Achievement } from "@/types/profile";

interface AchievementsProps { achievements: Achievement[]; }

export default function Achievements({ achievements }: AchievementsProps) {
  if (achievements.length === 0) return null;

  return (
    <Section id="achievements" eyebrow="Recognition / Proof" title="Milestones worth marking.">
      <div className="mt-16 border-t border-ink/20 sm:mt-24">
        {achievements.map((achievement, index) => (
          <Reveal key={`${achievement.title}-${index}`}>
            <article className="grid gap-8 border-b border-ink/20 py-10 sm:py-14 lg:grid-cols-[0.12fr_0.36fr_0.52fr]">
              <span className="font-mono text-xs text-cobalt">0{index + 1}</span>
              <div>
                {achievement.date && <p className="technical-label text-ink/40">{achievement.date}</p>}
                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em]">{achievement.title}</h3>
                {achievement.organizer && <p className="mt-3 text-sm text-ink/45">{achievement.organizer}</p>}
                {achievement.project && <p className="mt-5 text-sm font-semibold text-cobalt">Project — {achievement.project}</p>}
              </div>
              <div>
                <p className="text-lg leading-8 text-ink/60">{achievement.description}</p>
                {achievement.highlights && (
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {achievement.highlights.map((highlight) => <li key={highlight} className="flex gap-3 text-sm leading-6 text-ink/55"><span className="mt-2 size-1.5 shrink-0 bg-clay" />{highlight}</li>)}
                  </ul>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
