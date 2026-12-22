"use client";

import { useEffect, useState } from "react";
import styles from "./SectionNavigator.module.css";

const sections = [
  ["home", "Home"], ["projects", "Selected work"], ["about", "About"], ["experience", "Experience"],
  ["skills", "Skills"], ["education", "Education"], ["achievements", "Achievements"], ["certifications", "Certifications"], ["contact", "Contact"],
] as const;

export default function SectionNavigator() {
  const [current, setCurrent] = useState<string>("home");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const story = document.querySelector<HTMLElement>(".story-track[data-story-enabled=true]");
      if (story?.dataset.storyCurrent) { setCurrent(story.dataset.storyCurrent); return; }
      const readingLine = window.innerHeight * .35;
      let next: string = "home";
      for (const [id] of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= readingLine) next = id;
      }
      setCurrent(next);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("story-section-change", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); window.removeEventListener("story-section-change", schedule); };
  }, []);

  return <nav className={styles.rail} aria-label="Page sections">
    {sections.map(([id,label]) => <a key={id} href={`#${id}`} aria-label={label} aria-current={current === id ? "location" : undefined} className={current === id ? styles.active : ""}><span className={styles.tooltip}>{label}</span><span className={styles.dot} aria-hidden="true" /></a>)}
  </nav>;
}
