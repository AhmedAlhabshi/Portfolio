"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import BrandMark from "@/components/BrandMark";

interface NavLink { label: string; href: string; }
interface NavbarProps { name: string; links?: NavLink[]; }

const defaultLinks: NavLink[] = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar({ name, links = defaultLinks }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onProjectPage = pathname.startsWith("/projects/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ink = onProjectPage ? "text-white" : "text-ink";
  const muted = onProjectPage ? "text-white/55 hover:text-white" : "text-ink/55 hover:text-ink";
  const shell = onProjectPage ? "border-white/10 bg-[#090a0d]/90" : "border-ink/10 bg-paper/90";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? `border-b backdrop-blur-xl ${shell}` : "bg-transparent"}`}>
      <nav className="mx-auto flex h-20 w-full max-w-content items-center justify-between px-5 sm:px-8 lg:px-10" aria-label="Primary navigation">
        <Link href="/" className={`group flex items-center gap-3 ${ink}`} onClick={() => setOpen(false)}>
          <BrandMark className="size-9 shrink-0 transition-transform group-hover:rotate-6" />
          <span className="leading-none">
            <span className="block text-sm font-bold tracking-[-0.02em]">{name}</span>
            <span className={`mt-1 block font-mono text-[8px] uppercase tracking-[0.24em] ${onProjectPage ? "text-white/35" : "text-ink/40"}`}>AI / Software</span>
          </span>
        </Link>

        <ul className={`hidden items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.13em] md:flex ${muted}`}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="relative py-2 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100">{link.label}</Link>
            </li>
          ))}
        </ul>

        <Link href="/#contact" className={`hidden items-center gap-2 border-b pb-1 text-xs font-semibold md:inline-flex ${onProjectPage ? "border-white text-white" : "border-ink text-ink"}`}>
          Let&apos;s talk <span aria-hidden>↗</span>
        </Link>

        <button type="button" className={`relative flex size-10 items-center justify-center md:hidden ${ink}`} onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle navigation">
          <span className={`absolute h-px w-6 bg-current transition-transform ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute h-px w-6 bg-current transition-transform ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </nav>

      <div id="mobile-menu" className={`overflow-hidden transition-all duration-300 md:hidden ${open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"} ${shell}`}>
        <ul className="px-5 pb-6 pt-2">
          {links.map((link, index) => (
            <li key={link.href} className={`border-t ${onProjectPage ? "border-white/10" : "border-ink/10"}`}>
              <Link href={link.href} onClick={() => setOpen(false)} className={`flex items-center justify-between py-4 text-xl font-semibold ${ink}`}>
                {link.label}<span className="font-mono text-[10px] opacity-35">0{index + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
