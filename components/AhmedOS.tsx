"use client";

import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import MetalSculpture from "@/components/MetalSculpture";
import { CrmPreview } from "@/components/ProjectStudio";
import { profile, education, contact } from "@/data/profile";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import "./AhmedOS.css";
import CinematicIntro, { BOOT_DURATION, LivingWallpaper, trackLight, resetLight } from "./CinematicIntro";

type App = "about" | "experience" | "projects" | "skills" | "education" | "resume" | "contact" | "assistant" | "terminal" | "settings";
type Mode = "off" | "booting" | "desktop";
const apps: { id: App; title: string; color: string; detail: string }[] = [
  { id: "about", title: "About me", color: "#789fff", detail: "Profile" },
  { id: "experience", title: "Experience", color: "#e3ad7e", detail: "Career" },
  { id: "projects", title: "Projects", color: "#82e2cc", detail: "Selected work" },
  { id: "skills", title: "Skills", color: "#c5a4ff", detail: "Tech stack" },
  { id: "education", title: "Credentials", color: "#d5b7ef", detail: "Education & awards" },
  { id: "resume", title: "Resume", color: "#e7eaee", detail: "PDF document" },
  { id: "contact", title: "Contact", color: "#83c9f3", detail: "Get in touch" },
  { id: "assistant", title: "Ask Ahmed OS", color: "#a3b8ff", detail: "Portfolio guide" },
  { id: "terminal", title: "Terminal", color: "#96e5ab", detail: "Command line" },
  { id: "settings", title: "Settings", color: "#b6c0d1", detail: "Personalize" },
];
const paths: Record<string, React.ReactNode> = {
  power: <><path d="M12 2v10"/><path d="M7 5a9 9 0 1 0 10 0"/></>,
  about: <><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></>,
  experience: <><rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V4h8v3M3 13h18M10 13v2h4v-2"/></>,
  projects: <><path d="M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M3 10h18"/></>,
  skills: <><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/></>,
  education: <><path d="m2 8 10-5 10 5-10 5ZM6 10v7c4 4 8 4 12 0v-7"/></>,
  resume: <><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></>,
  contact: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 7 9-7"/></>,
  assistant: <><path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/><path d="M19 2v5m-2.5-2.5h5"/></>,
  terminal: <><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 4 3-4 3m6 0h4"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/><circle cx="12" cy="12" r="7"/></>,
  home: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>, minimize: <path d="M5 12h14"/>, maximize: <rect x="5" y="5" width="14" height="14" rx="2"/>, search: <><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></>, download: <><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></>,
};
function Icon({ name, size = 22 }: { name: string; size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>; }
function Glyph({ app }: { app: typeof apps[number] }) { return <span className="os-glyph" style={{ "--app-color": app.color } as React.CSSProperties}><Icon name={app.id} size={27}/></span>; }
function hashApp(): App | null { const hash = window.location.hash.slice(1); return apps.some(a => a.id === hash) ? hash as App : hash === "certifications" || hash === "achievements" ? "education" : null; }

function ProjectsApp() {
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState("");
  const [shot, setShot] = useState(0);
  const project = projects.find(p => p.slug === selected);
  if (project) {
    const gallery = [...new Set([project.coverImage, ...(project.gallery ?? [])].filter(Boolean))];
    return <div className="os-app-content"><button className="os-back" onClick={() => setSelected(null)}>← All projects</button><p className="os-kicker">{project.category}</p><h2>{project.name}</h2><p>{project.summary}</p><div className="os-preview">{project.slug === "dit-crm" ? <CrmPreview/> : gallery.length ? <Image src={gallery[shot]} alt={`${project.name} preview`} fill sizes="(max-width: 700px) 90vw, 800px"/> : <Icon name="projects" size={60}/>}</div>{gallery.length > 1 && <div className="os-thumbs">{gallery.map((src,i)=><button key={src} onClick={()=>setShot(i)} aria-label={`View screenshot ${i+1}`} aria-pressed={shot===i}><Image src={src} alt="" fill sizes="100px"/></button>)}</div>}<div className="os-tags">{project.technologies?.flatMap(t=>t.items).map(t=><span key={t}>{t}</span>)}</div><Link className="os-primary" href={`/projects/${project.slug}`}>Read case study <Icon name="arrow"/></Link></div>;
  }
  const visible = projects.filter(p=>`${p.name} ${p.category}`.toLowerCase().includes(filter.toLowerCase()));
  return <div className="os-app-content"><div className="os-content-heading"><div><h2>Project explorer</h2><p>Real systems, built from idea to deployment.</p></div><label className="os-search"><Icon name="search" size={17}/><input placeholder="Find a project" value={filter} onChange={e=>setFilter(e.target.value)}/></label></div><div className="os-project-grid">{visible.map(p=><button className="os-project" key={p.slug} onClick={()=>{setSelected(p.slug);setShot(0)}}><div className="os-project-cover">{p.coverImage ? <Image src={p.coverImage} alt="" fill sizes="(max-width: 700px) 80vw, 400px"/> : <div className="os-crm-cover"><Icon name="contact" size={42}/><span>DIT CRM</span></div>}</div><div><small>{p.category}</small><h3>{p.name}</h3><p>{p.summary}</p></div><span className="os-project-arrow"><Icon name="arrow"/></span></button>)}</div>{!visible.length && <p>No matching projects.</p>}</div>;
}
function Terminal({ launch }: { launch: (app: App)=>void }) {
  const [input,setInput] = useState(""); const [lines,setLines] = useState<{command:string;result:string}[]>([]);
  function submit(e:FormEvent) { e.preventDefault(); const command=input.trim(); if(!command)return; setInput(""); const c=command.toLowerCase(); if(c==="clear"){setLines([]);return;} let result = "Unknown command. Type help."; if(c==="help")result="whoami · skills · projects · contact · open [app] · clear"; else if(c==="whoami")result=`${profile.name} — ${profile.title}`; else if(c==="skills")result=skills.map(s=>s.category).join(" / "); else if(c==="projects")result=projects.map(p=>p.name).join("\n"); else if(c==="contact")result=profile.email; else if(c.startsWith("open ")){const id=c.slice(5) as App;if(apps.some(a=>a.id===id)){launch(id);result=`Opened ${id}.`;}} setLines(old=>[...old,{command,result}]); }
  return <div className="os-terminal"><p>Ahmed OS shell</p><p>Type <b>help</b> to explore available commands.</p>{lines.map((l,i)=><div key={i}><p className="os-mono-prompt">guest@ahmed:~ $ {l.command}</p><pre>{l.result}</pre></div>)}<form onSubmit={submit}><span>guest@ahmed:~ $</span><input aria-label="Terminal command" value={input} onChange={e=>setInput(e.target.value)} autoComplete="off" spellCheck={false}/><button type="submit">Run</button></form></div>;
}
function Assistant({ launch }: {launch:(id:App)=>void}) {
  const [question,setQuestion]=useState("");const [messages,setMessages]=useState<{q:string;a:string;target:App}[]>([]);
  function ask(q:string){if(!q.trim())return; const s=q.toLowerCase(); let a=profile.aboutShort;let target:App="about"; if(/project|build|work sample|crm|misnad/.test(s)){target="projects";a=`Ahmed's portfolio includes ${projects.map(p=>p.name).join(", ")}. Explore the projects to see the details.`;}else if(/career|experience|job|btc|work/.test(s)){target="experience";a=experience.map(e=>`${e.position} at ${e.company} (${e.period})`).join(". ");}else if(/skill|tech|python|ai tool/.test(s)){target="skills";a=skills.map(s=>`${s.category}: ${s.skills.slice(0,4).join(", ")}`).join(". ");}else if(/education|degree|certif/.test(s)){target="education";a=education.map(e=>`${e.degree}, ${e.institution}`).join(". ");}else if(/contact|email|hire/.test(s)){target="contact";a=`You can contact Ahmed at ${contact.email}.`;}else if(/cv|resume/.test(s)){target="resume";a="Ahmed's resume is available in the Resume app.";}else if(!/about|who|ahmed/.test(s)){a="I can guide you through Ahmed's portfolio. Try asking about his work experience, projects, technical skills, education or contact details.";}setMessages(m=>[...m,{q,a,target}]);setQuestion("");}
  return <div className="os-app-content os-assistant"><div className="os-assistant-mark"><Icon name="assistant" size={40}/></div><h2>Ask Ahmed OS</h2><p>Explore Ahmed&apos;s portfolio with a local, topic-based guide.</p><div className="os-suggestions">{["What has Ahmed built?","What is his experience?","What are his skills?","How can I contact him?"].map(q=><button key={q} onClick={()=>ask(q)}>{q}<Icon name="arrow" size={15}/></button>)}</div>{messages.map((m,i)=><div className="os-chat" key={i}><strong>{m.q}</strong><p>{m.a}</p><button className="os-back" onClick={()=>launch(m.target)}>Open {apps.find(a=>a.id===m.target)?.title} →</button></div>)}<form className="os-ask" onSubmit={e=>{e.preventDefault();ask(question)}}><input placeholder="Ask about Ahmed…" aria-label="Ask about Ahmed" value={question} onChange={e=>setQuestion(e.target.value)}/><button type="submit" aria-label="Send question"><Icon name="arrow"/></button></form></div>;
}

export default function AhmedOS() {
  const [mode,setMode]=useState<Mode>("off"); const [active,setActive]=useState<App|null>(null); const [running,setRunning]=useState<App[]>([]); const [max,setMax]=useState(false); const [position,setPosition]=useState({x:0,y:0}); const [theme,setTheme]=useState("cobalt"); const [clock,setClock]=useState(""); const [date,setDate]=useState(""); const [query,setQuery]=useState("");
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);const drag=useRef<{x:number;y:number;startX:number;startY:number}|null>(null);
  function launch(id:App){setMode("desktop");setActive(id);setRunning(old=>old.includes(id)?old:[...old,id]);setMax(false);setPosition({x:0,y:0});window.history.replaceState(null,"",`#${id}`);}
  function home(){setActive(null);window.history.replaceState(null,"",window.location.pathname);}
  function close(){setRunning(old=>old.filter(a=>a!==active));home();}
  function boot(skip=false){if(timer.current)clearTimeout(timer.current);if(skip||window.matchMedia("(prefers-reduced-motion: reduce)").matches){setMode("desktop");return;}setMode("booting");timer.current=setTimeout(()=>setMode("desktop"),BOOT_DURATION);}
  function powerOff(){if(timer.current)clearTimeout(timer.current);home();setRunning([]);setMode("off");}
  useEffect(()=>{const sync=()=>{const id=hashApp();if(id){setMode("desktop");setActive(id);setRunning(old=>old.includes(id)?old:[...old,id]);setPosition({x:0,y:0});setMax(false);}else setActive(null);}; const t=setTimeout(sync,0);window.addEventListener("hashchange",sync);return()=>{clearTimeout(t);window.removeEventListener("hashchange",sync);if(timer.current)clearTimeout(timer.current);};},[]);
  useEffect(()=>{const tick=()=>{const d=new Date();setClock(d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}));setDate(d.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}));};const t=setTimeout(tick,0);const interval=setInterval(tick,15000);return()=>{clearTimeout(t);clearInterval(interval);};},[]);
  useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setActive(null);window.history.replaceState(null,"",window.location.pathname);}};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key);},[]);
  function startDrag(e:ReactPointerEvent<HTMLDivElement>){if(max||window.innerWidth<760||e.button!==0||(e.target as HTMLElement).closest("button"))return;drag.current={x:e.clientX,y:e.clientY,startX:position.x,startY:position.y};e.currentTarget.setPointerCapture(e.pointerId);}
  function moveDrag(e:ReactPointerEvent<HTMLDivElement>){if(!drag.current)return;const dx=drag.current.startX+e.clientX-drag.current.x,dy=drag.current.startY+e.clientY-drag.current.y;setPosition({x:Math.max(-window.innerWidth*.15,Math.min(window.innerWidth*.15,dx)),y:Math.max(-45,Math.min(window.innerHeight*.12,dy))});}
  const selected=apps.find(a=>a.id===(active??running[0]));const featured=projects.find(p=>p.slug==="misnad")!;
  const appContent=(id:App)=>{switch(id){
    case "about":return <div className="os-app-content"><p className="os-kicker">{profile.location}</p><h2>{profile.name}</h2><p className="os-lead">{profile.title}</p><p>{profile.aboutShort}</p>{profile.aboutFull.map(p=><p key={p}>{p}</p>)}<h3>Strengths</h3><div className="os-tags">{profile.strengths.map(s=><span key={s}>{s}</span>)}</div><h3>Languages</h3><div className="os-tags">{profile.languages.map(l=><span key={l.name}>{l.name} · {l.level}</span>)}</div></div>;
    case "experience":return <div className="os-app-content"><h2>My career journey</h2><div className="os-timeline">{experience.map(e=><article key={e.company}><div className="os-timeline-dot"/><small>{e.period}</small><h3>{e.position}</h3><strong>{e.company}</strong><p>{e.description}</p>{e.responsibilities.length>0&&<details><summary>Responsibilities & achievements</summary><ul>{[...e.responsibilities,...(e.achievements??[])].map(r=><li key={r}>{r}</li>)}</ul></details>}</article>)}</div></div>;
    case "skills":return <div className="os-app-content"><h2>Technical toolkit</h2><div className="os-skill-grid">{skills.map(s=><article key={s.category}><Icon name="skills"/><h3>{s.category}</h3><div className="os-tags">{s.skills.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></div>;
    case "projects":return <ProjectsApp/>;
    case "education":return <div className="os-app-content"><h2>Education & credentials</h2>{education.map(e=><article className="os-info-card" key={e.institution}><p className="os-kicker">{e.period}</p><h3>{e.degree}</h3><p>{e.institution} · {e.location}</p><div className="os-tags">{e.topics?.map(t=><span key={t}>{t}</span>)}</div>{e.graduationProject&&<><h3>{e.graduationProject.name}</h3><p>{e.graduationProject.description}</p></>}</article>)}<h3>Achievements</h3>{achievements.map(a=><article key={a.title} className="os-info-card"><strong>{a.title}</strong><p>{a.description}</p></article>)}<h3>Certifications</h3>{certifications.map(c=><a className="os-cert" href={c.credentialUrl} target="_blank" rel="noreferrer" key={c.name}><span>{c.name}<small>{c.issuer} · {c.date}</small></span><Icon name="arrow"/></a>)}</div>;
    case "resume":return <div className="os-app-content"><h2>Resume</h2><p>Ahmed Alhebshi — professional CV</p><div className="os-resume-actions"><a href={profile.cvUrl} target="_blank" rel="noreferrer" className="os-primary">Open PDF <Icon name="arrow"/></a><a href={profile.cvUrl} download className="os-secondary">Download <Icon name="download"/></a></div><iframe className="os-pdf" src={profile.cvUrl} title="Ahmed Alhebshi resume PDF"/></div>;
    case "contact":return <div className="os-app-content"><h2>Let&apos;s connect.</h2><p>{contact.message}</p><a className="os-primary" href={`mailto:${contact.email}`}>Send an email <Icon name="arrow"/></a><div className="os-contact-list"><a href={`mailto:${contact.email}`}><Icon name="contact"/>{contact.email}</a>{Object.entries(contact.social).map(([k,v])=>v&&<a key={k} href={v} target="_blank" rel="noreferrer">{k}<Icon name="arrow"/></a>)}</div><p>{contact.location}</p></div>;
    case "assistant":return <Assistant launch={launch}/>;
    case "terminal":return <Terminal launch={launch}/>;
    case "settings":return <div className="os-app-content"><h2>Personalize your workspace</h2><h3>Appearance</h3><div className="os-themes">{["cobalt","graphite","aurora"].map(t=><button className={`os-theme-swatch ${t}`} key={t} aria-pressed={theme===t} onClick={()=>setTheme(t)}><i/>{t}{theme===t?" ✓":""}</button>)}</div><h3>Session</h3><button className="os-secondary" onClick={powerOff}><Icon name="power"/> Shut down</button></div>;
  }};
  return <div className={`os-root os-${theme} os-mode-${mode}`} id="home">
    {mode!=="desktop" ? <CinematicIntro booting={mode==="booting"} boot={boot}/> : <div className="os-desktop" onPointerMove={trackLight} onPointerLeave={resetLight}><LivingWallpaper/>
      <header className="os-systembar"><button className="os-wordmark" onClick={home} aria-label="Ahmed OS home"><span className="os-logo">A<span>.</span></span> AHMED<span>OS</span></button><span className="os-date">{date} <b>{clock}</b></span><div className="os-system-actions"><button onClick={()=>launch("settings")} aria-label="Settings"><Icon name="settings" size={19}/></button><button onClick={powerOff} aria-label="Shut down"><Icon name="power" size={19}/></button></div></header>
      <div className="os-workspace"><div className="os-identity"><div className="os-hero-scene"><div className="os-orbit"/><MetalSculpture selection={Math.max(0,apps.findIndex(a=>a.id===active))}/></div><div className="os-intro"><p className="os-kicker"><i/> {profile.location}</p><h1>Ahmed<br/><span>Alhebshi.</span></h1><p className="os-role">{profile.title}</p><p className="os-intro-copy">{profile.shortIntro}</p><button className="os-primary" onClick={()=>launch("projects")}>Explore my work <Icon name="arrow"/></button></div></div><div className="os-launcher"><div className="os-launcher-head"><h2>Applications</h2><label className="os-search"><Icon name="search" size={17}/><input aria-label="Search applications" placeholder="Search apps" value={query} onChange={e=>setQuery(e.target.value)}/></label></div><div className={`os-app-grid ${query ? "os-filtered" : ""}`}>{apps.filter(a=>`${a.title} ${a.detail}`.toLowerCase().includes(query.toLowerCase())).map(a=><button key={a.id} className={`os-app-button os-app-${a.id}`} onPointerMove={trackLight} onPointerLeave={resetLight} onClick={()=>launch(a.id)}><Glyph app={a}/><span><b>{a.title}</b><small>{a.detail}</small></span></button>)}</div>{!apps.some(a=>`${a.title} ${a.detail}`.toLowerCase().includes(query.toLowerCase()))&&<p>No matching applications.</p>}<button className="os-feature" onClick={()=>launch("projects")}><div className="os-feature-image"><Image src={featured.coverImage} alt="" fill sizes="170px"/></div><div><small>Featured project</small><h3>Misnad</h3><p>{featured.cardAchievement}</p></div><Icon name="arrow"/></button></div></div>
      <nav className="os-dock" aria-label="Application dock"><button className="os-dock-home" onClick={home} title="Home" aria-label="Home"><Icon name="home"/></button><i/>{apps.filter(a=>["about","experience","projects","skills","contact","assistant","terminal"].includes(a.id)).map(a=><button key={a.id} className={active===a.id?"active":""} onClick={()=>launch(a.id)} title={a.title} aria-label={a.title}><Glyph app={a}/>{running.includes(a.id)&&<span className="os-running"/>}</button>)}<i/><button onClick={()=>launch("settings")} title="Settings" aria-label="Open settings"><Icon name="settings"/></button></nav>
      {selected&&<div className="os-window-layer" hidden={!active}><div className="os-window-backdrop" onClick={home}/><section aria-label={`${selected.title} application`} className={`os-window ${max?"os-maximized":""}`} style={{"--window-x":`${position.x}px`,"--window-y":`${position.y}px`} as React.CSSProperties}><header className="os-window-header" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}}><div><Glyph app={selected}/><b>{selected.title}</b></div><div className="os-window-buttons"><button onClick={home} title="Minimize" aria-label="Minimize"><Icon name="minimize" size={18}/></button><button className="os-max-button" onClick={()=>{setMax(v=>!v);setPosition({x:0,y:0})}} title={max?"Restore":"Maximize"} aria-label={max?"Restore":"Maximize"}><Icon name="maximize" size={18}/></button><button onClick={close} title="Close" aria-label="Close"><Icon name="close" size={20}/></button></div></header><div className="os-window-body">{running.map(id=><div key={id} hidden={active!==id}>{appContent(id)}</div>)}</div></section></div>}
    </div>}
  </div>;
}


