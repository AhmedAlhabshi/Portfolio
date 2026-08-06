import Link from "next/link";
import type { Profile } from "@/types/profile";
import Reveal from "@/components/Reveal";

interface HeroProps {
  profile: Profile;
}

interface QuickLink {
  label: string;
  description: string;
  href: string;
  external?: boolean;
  download?: boolean;
}

export default function Hero({ profile }: HeroProps) {
  const [firstName, ...lastNameParts] = profile.name.split(" ");
  const lastName = lastNameParts.join(" ");

  const quickLinks: QuickLink[] = [
    {
      label: "Portfolio",
      description: "Explore selected projects",
      href: "/#projects",
    },
    ...(profile.cvUrl
      ? [{ label: "Download CV", description: "Resume / PDF", href: profile.cvUrl, download: true }]
      : []),
    ...(profile.social.linkedin
      ? [{ label: "LinkedIn", description: "Professional profile", href: profile.social.linkedin, external: true }]
      : []),
    ...(profile.social.github
      ? [{ label: "GitHub", description: "Code and repositories", href: profile.social.github, external: true }]
      : []),
  ];

  const linkClass =
    "group -mx-2 flex items-center justify-between gap-5 border-b border-ink/15 px-2 py-4 transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white sm:py-5";

  return (
    <section id="home" className="relative flex scroll-mt-20 overflow-hidden pb-12 pt-24 sm:pb-16 sm:pt-32">
      <div className="mx-auto flex w-full max-w-content flex-col px-5 sm:px-8 lg:px-10">
<div className="grid gap-10 pb-10 sm:gap-14 sm:pb-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(19rem,0.55fr)] lg:items-start lg:gap-20">
          <Reveal delay={70}>
            <p className="mb-6 flex items-center gap-3 text-sm font-semibold text-cobalt sm:text-base">
              <span className="h-px w-8 bg-cobalt" /> {profile.title}
            </p>
            <h1 className="text-[clamp(3.5rem,9vw,8.5rem)] font-bold leading-[0.78] tracking-[-0.075em] text-ink">
              <span className="block">{firstName}</span>
              {lastName && <span className="outline-text block">{lastName}</span>}
            </h1>

            <div className="mt-9 grid gap-6 border-t border-ink/20 pt-5 sm:grid-cols-[0.32fr_0.68fr] sm:gap-8">
              <div>
                <p className="technical-label mb-2 text-cobalt">Current focus / 2026</p>
                <p className="max-w-xs text-xs leading-5 text-ink/45">AI systems, scalable software, and automation designed around real users.</p>
              </div>

              <div>
                <h2 className="max-w-2xl text-2xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-3xl">
                  Building intelligent products <span className="text-cobalt">that work beyond the demo.</span>
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/50">{profile.shortIntro}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="border-t border-ink/25">
              <div className="flex items-center justify-between py-3">
                <p className="technical-label text-cobalt">Quick access</p>
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/30">Choose a destination</p>
              </div>

              <nav aria-label="Quick access links">
                {quickLinks.map((item, index) => {
                  const content = (
                    <>
                      <span className="flex min-w-0 items-center gap-4">
                        <span className="font-mono text-[8px] tracking-[0.14em] text-cobalt group-hover:text-white/60">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>
                          <span className="block text-xl font-semibold tracking-[-0.03em] sm:text-2xl">{item.label}</span>
                          <span className="mt-1 block text-[10px] text-ink/40 group-hover:text-white/65">{item.description}</span>
                        </span>
                      </span>
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/20 text-sm transition-transform group-hover:rotate-45 group-hover:border-white/40">
                        {item.external ? "\u2197" : "\u2193"}
                      </span>
                    </>
                  );

                  if (item.external) {
                    return (
                      <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {content}
                      </a>
                    );
                  }

                  if (item.download) {
                    return (
                      <a key={item.label} href={item.href} download className={linkClass}>
                        {content}
                      </a>
                    );
                  }

                  return (
                    <Link key={item.label} href={item.href} className={linkClass}>
                      {content}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}