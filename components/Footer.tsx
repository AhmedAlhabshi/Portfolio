import Link from "next/link";
import type { SocialLinks } from "@/types/profile";

interface FooterProps { name: string; social: SocialLinks; }

export default function Footer({ name, social }: FooterProps) {
  const links = [
    { label: "LinkedIn", url: social.linkedin },
    { label: "GitHub", url: social.github },
    { label: "Website", url: social.website },
  ].filter((link): link is { label: string; url: string } => Boolean(link.url));

  return (
    <footer className="border-t border-white/15 bg-[#171614] py-8 text-[#eee8dd]">
      <div className="mx-auto flex w-full max-w-content flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-10">
        <div>
          <p className="text-lg font-bold">{name}</p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">AI Specialist / Software Developer</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-xs text-white/45">
          <span>© {new Date().getFullYear()}</span>
          {links.map((link) => <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">{link.label}</a>)}
          <Link href="/#home" className="transition-colors hover:text-white">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
