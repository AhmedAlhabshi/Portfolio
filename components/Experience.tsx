"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { ExperienceItem } from "@/types/profile";
import styles from "./Experience.module.css";

interface ExperienceProps { experience: ExperienceItem[]; }

function companyLabel(company: string) {
  return company.replace(/\s*\(.*\)$/, "");
}

export default function Experience({ experience }: ExperienceProps) {
  const timeline = [...experience].reverse();
  const [active, setActive] = useState(Math.max(timeline.length - 1, 0));
  const [expanded, setExpanded] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const touchStart = useRef<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = timeline[active];
  if (!item) return null;

  const select = (index: number, focus = false) => {
    const next = Math.max(0, Math.min(timeline.length - 1, index));
    if (next !== active) {
      setDirection(next > active ? "right" : "left");
      setActive(next);
      setExpanded(false);
    }
    if (focus) tabs.current[next]?.focus({ preventScroll: true });
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = event.key === "ArrowRight" ? active + 1 : event.key === "ArrowLeft" ? active - 1 : event.key === "Home" ? 0 : event.key === "End" ? timeline.length - 1 : null;
    if (next !== null) { event.preventDefault(); select(next, true); }
  };
  const hasDetails = item.responsibilities.length > 0 || Boolean(item.achievements?.length);

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.shell}>
        <header className={styles.heading}>
          <h2>Experience</h2>
          <div className={styles.arrows}>
            <button type="button" title="Previous experience" aria-label="Previous experience" onClick={() => select(active - 1)} disabled={active === 0}>←</button>
            <button type="button" title="Next experience" aria-label="Next experience" onClick={() => select(active + 1)} disabled={active === timeline.length - 1}>→</button>
          </div>
        </header>

        <div className={styles.timeline} role="tablist" aria-label="Career timeline" onKeyDown={onKeyDown} style={{ "--timeline-progress": `${timeline.length > 1 ? active / (timeline.length - 1) * 100 : 0}%`, "--timeline-count": timeline.length } as React.CSSProperties}>
          <div className={styles.rail} aria-hidden="true"><div className={styles.fill} /></div>
          {timeline.map((entry, index) => (
            <button
              key={entry.company}
              ref={node => { tabs.current[index] = node; }}
              type="button"
              id={`experience-tab-${index}`}
              role="tab"
              aria-selected={active === index}
              aria-controls="experience-panel"
              tabIndex={active === index ? 0 : -1}
              className={`${styles.milestone} ${active === index ? styles.selected : ""} ${index < active ? styles.past : ""}`}
              onClick={() => select(index)}>
              <span className={styles.period}>{entry.period}</span>
              <span className={styles.node} aria-hidden="true" />
              <span className={styles.company}>{companyLabel(entry.company)}</span>
            </button>
          ))}
        </div>

        <div id="experience-panel" role="tabpanel" aria-labelledby={`experience-tab-${active}`} className={styles.panel} onTouchStart={event => { touchStart.current = event.changedTouches[0].clientX; }} onTouchEnd={event => { if (touchStart.current !== null) { const delta = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(delta) > 55) select(active + (delta < 0 ? 1 : -1)); touchStart.current = null; } }}>
          <article key={active} className={`${styles.entry} ${direction === "right" ? styles.enterRight : styles.enterLeft}`}>
            <div className={styles.identity}>
              <p>{item.company}</p>
              <h3>{item.position}</h3>
              <span>{item.location}</span>
            </div>
            <div className={styles.summary}>
              {item.description && <p>{item.description}</p>}
              {!item.description && <p className={styles.tenure}>{item.period}</p>}
              {hasDetails && <button type="button" className={styles.detailToggle} aria-expanded={expanded} aria-controls="experience-details" onClick={() => setExpanded(value => !value)}>{expanded ? "Less detail" : "Role & achievements"}<span aria-hidden>{expanded ? "−" : "+"}</span></button>}
            </div>
            {hasDetails && expanded && <div id="experience-details" className={styles.details}>
              {item.responsibilities.length > 0 && <div><h4>Responsibilities</h4><ul>{item.responsibilities.map(text => <li key={text}>{text}</li>)}</ul></div>}
              {Boolean(item.achievements?.length) && <div><h4>Achievements</h4><ul>{item.achievements?.map(text => <li key={text}>{text}</li>)}</ul></div>}
            </div>}
          </article>
        </div>
      </div>
    </section>
  );
}
