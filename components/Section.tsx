import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

interface SectionProps {
  id: string;
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  intro?: string;
  theme?: "light" | "dark";
}

export default function Section({ id, title, eyebrow, children, className = "", intro, theme = "light" }: SectionProps) {
  const dark = theme === "dark";

  return (
    <section id={id} className={`relative scroll-mt-20 py-24 sm:py-32 lg:py-40 ${className}`}>
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-10">
        {(eyebrow || title) && (
          <Reveal>
            <header className="grid gap-7 border-t border-current/20 pt-5 lg:grid-cols-[0.32fr_0.68fr]">
              <div>
                {eyebrow && <p className={`technical-label ${dark ? "text-cobalt" : "text-cobalt"}`}>{eyebrow}</p>}
              </div>
              <div>
                {title && <h2 className={`max-w-4xl text-4xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-7xl ${dark ? "text-white" : "text-ink"}`}>{title}</h2>}
                {intro && <p className={`mt-6 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 ${dark ? "text-white/50" : "text-ink/55"}`}>{intro}</p>}
              </div>
            </header>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
