"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import MetalSculpture from "@/components/MetalSculpture";
import type { Profile } from "@/types/profile";
import type { Project } from "@/types/project";

const shortNames: Record<string, string> = {
  misnad: "Misnad", "dit-crm": "DIT CRM", "diamond-tools": "Diamond Tools", "purchase-order-management": "Purchase Orders", "automated-booking-system": "Automation", "fraud-detection": "Fraud Detection",
};
const label = (project: Project) => shortNames[project.slug] ?? project.name;

export function CrmPreview() {
  const [conversation, setConversation] = useState(0);
  const examples = [
    { name: "Customer A", branch: "Jeddah · Alnakheel", question: "Hello, is this item in stock?", reply: "Thank you for reaching out. Let me check availability." },
    { name: "Customer B", branch: "Riyadh · Ar Rail", question: "Can I request a quotation?", reply: "Of course. Please share the item specifications." },
    { name: "Customer C", branch: "Jeddah · Albaladiya", question: "Can you confirm my order?", reply: "Our sales team is checking the order details." },
  ];
  const item = examples[conversation];
  return <div className="crm-preview">
    <header><span>DIT <strong>CRM</strong></span><small>Illustrative demo · sample data</small></header>
    <div className="crm-preview-grid">
      <aside><h4>Conversations</h4>{examples.map((example, index) => <button type="button" key={example.name} aria-pressed={index === conversation} onClick={() => setConversation(index)}><span>{example.name}</span><small>{example.branch}</small></button>)}</aside>
      <div className="crm-chat"><h4>{item.name}</h4><small>{item.branch}</small><p>{item.question}</p><p>{item.reply}</p><footer>Read-only conversation view</footer></div>
    </div>
  </div>;
}

export default function ProjectStudio({ profile, projects }: { profile: Profile; projects: Project[] }) {
  const [active, setActive] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const swipe = useRef<number | null>(null);
  const project = projects[active];
  const gallery = [...new Set([project.coverImage, ...(project.gallery ?? [])].filter(Boolean))];
  const select = (index: number) => { setActive((index + projects.length) % projects.length); setImageIndex(0); };
  const onKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); select(active + (event.key === "ArrowRight" ? 1 : -1)); }
  };
  const [first, ...rest] = profile.name.split(" ");

  return <div className="portfolio-studio">
    <section id="home" className="studio-hero">
      <div className="studio-shell studio-hero-grid">
        <div className="studio-intro">
          <p className="studio-location"><span /> {profile.location}</p>
          <h1>{first}<br />{rest.join(" ")}</h1>
          <p className="studio-role">{profile.title}</p>
          <p className="studio-intro-copy">I build practical AI systems and elegant software that solve real problems and create lasting impact.</p>
          <div className="studio-actions"><a className="studio-underline" href="#projects">Explore my work <span aria-hidden>↗</span></a>{profile.cvUrl && <a className="studio-text-link" href={profile.cvUrl} download>Download CV <span aria-hidden>↓</span></a>}</div>
        </div>
        <div className="studio-object">
          <div className="studio-spotlight" />
          <MetalSculpture selection={active} />
          <div className="studio-plinth" aria-hidden="true" />
          <div className="studio-hotspots" aria-label="Explore featured projects">
            {projects.slice(0, 3).map((item, index) => <button key={item.slug} className={`studio-hotspot studio-hotspot-${index} ${active === index ? "active" : ""}`} type="button" aria-pressed={active === index} onClick={() => select(index)}><span className="studio-hotspot-dot" /><span>{label(item)}</span></button>)}
          </div>
          <div className="studio-object-caption"><span>{label(project)}</span><span>{project.cardCategory ?? project.category}</span><a href="#projects" aria-label={`Explore ${project.name}`}>↘</a></div>
        </div>
      </div>
      <div className="studio-shell studio-hero-footer"><span>AI · Software · Automation</span><a href="#projects">Scroll to explore <span aria-hidden>↓</span></a></div>
    </section>
    <section id="projects" className="studio-work">
      <div className="studio-shell">
        <header className="studio-work-header"><h2>Selected work</h2><p>Real problems. Thoughtful engineering.</p></header>
        <div className="studio-project-tabs" role="group" aria-label="Choose a project" onKeyDown={onKeys}>{projects.map((item, index) => <button key={item.slug} type="button" aria-pressed={active === index} onClick={() => select(index)} className={active === index ? "active" : ""}>{label(item)}</button>)}</div>
        <div className="studio-project-grid" key={project.slug}>
          <div className="studio-project-info" aria-live="polite">
            <p className="studio-category">{project.cardCategory ?? project.category}</p>
            <h3>{project.name}</h3>
            <p className="studio-summary">{project.summary}</p>
            {project.cardAchievement && <p className="studio-achievement">{project.cardAchievement}</p>}
            <ul className="studio-tech">{project.technologies?.flatMap(group => group.items).slice(0, 5).map(tech => <li key={tech}>{tech}</li>)}</ul>
            <Link className="studio-primary" href={`/projects/${project.slug}`}>Explore project <span aria-hidden>↗</span></Link>
          </div>
          <div className="studio-media-group" onTouchStart={event => { swipe.current = event.changedTouches[0].clientX; }} onTouchEnd={event => { if (swipe.current !== null) { const distance = event.changedTouches[0].clientX - swipe.current; if (Math.abs(distance) > 60) select(active + (distance < 0 ? 1 : -1)); swipe.current = null; } }}>
            <div className="studio-media">
              {project.slug === "dit-crm" ? <CrmPreview /> : gallery.length > 0 ? <Image src={gallery[imageIndex]} alt={`${project.name} product screenshot ${imageIndex + 1}`} fill sizes="(max-width: 900px) 92vw, 58vw" className="studio-project-image" /> : <div className="studio-missing">{project.name}</div>}
            </div>
            {gallery.length > 1 && <div className="studio-gallery" aria-label="Project screenshots">{gallery.map((src, index) => <button key={src} type="button" onClick={() => setImageIndex(index)} aria-pressed={imageIndex === index} aria-label={`Show screenshot ${index + 1}`}><Image src={src} alt="" fill sizes="84px" /></button>)}</div>}
          </div>
        </div>
        <div className="studio-work-footer"><span>{active + 1} / {projects.length}</span><div><button type="button" aria-label="Previous project" onClick={() => select(active - 1)}>←</button><button type="button" aria-label="Next project" onClick={() => select(active + 1)}>→</button></div></div>
      </div>
    </section>
  </div>;
}
