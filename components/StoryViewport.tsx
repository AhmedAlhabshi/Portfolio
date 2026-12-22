"use client";

import { useEffect, useRef, type ReactNode } from "react";

const SECTION_IDS = ["home", "projects", "about", "experience", "skills", "education", "achievements", "certifications", "contact"];
const STEP = 360;

/** Native document scrolling drives a stationary desktop exhibition viewport. */
export default function StoryViewport({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current, stage = stageRef.current;
    if (!track || !stage) return;
    const panels = SECTION_IDS.flatMap(id => {
      const panel = stage.querySelector<HTMLElement>(`section#${id}`);
      return panel ? [panel] : [];
    });
    if (panels.length < 2) return;

    const desktop = window.matchMedia("(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)");
    let enabled = false, current = -1, frame = 0;
    let wheelLocked = false, wheelTimer: ReturnType<typeof setTimeout> | undefined;
    let wheelStarted = 0;
    const trackTop = () => track.getBoundingClientRect().top + window.scrollY;

    const show = (index: number) => {
      if (!enabled || index === current) return;
      const previous = panels[current];
      if (previous?.contains(document.activeElement)) stage.focus({ preventScroll: true });
      current = index;
      for (const [i, panel] of panels.entries()) {
        const active = i === index;
        panel.dataset.storyActive = String(active);
        panel.inert = !active;
        if (active) {
          panel.removeAttribute("aria-hidden");
          panel.setAttribute("tabindex", "0");
        } else {
          panel.setAttribute("aria-hidden", "true");
          panel.removeAttribute("tabindex");
        }
      }
      track.dataset.storyCurrent = panels[index].id;
      window.dispatchEvent(new Event("story-section-change"));
    };
    const update = () => {
      if (!enabled) return;
      const index = Math.max(0, Math.min(panels.length - 1, Math.round((window.scrollY - trackTop()) / STEP)));
      if (current < 0) { show(index); return; }
      if (index === current) return;
      // Keyboard, scrollbar, and synthetic scroll gestures can bypass wheel events.
      // They still advance by just one panel instead of jumping across the story.
      const next = wheelLocked ? current : current + Math.sign(index - current);
      if (!wheelLocked) {
        wheelLocked = true;
        wheelStarted = performance.now();
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => { wheelLocked = false; }, 450);
      }
      window.scrollTo({ top: trackTop() + next * STEP, behavior: "instant" });
      show(next);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    const goTo = (id: string) => {
      const index = panels.findIndex(panel => panel.id === id);
      if (index < 0 || !enabled) return;
      panels[index].scrollTop = 0;
      window.scrollTo({ top: trackTop() + index * STEP, behavior: "instant" });
      show(index);
    };
    const fromHash = () => {
      if (enabled) goTo(window.location.hash.slice(1) || "home");
    };

    // Treat a continuous wheel/trackpad gesture as one slide change, while
    // retaining native scrolling for overflowing details inside the current slide.
    const onWheel = (event: WheelEvent) => {
      if (!enabled || event.ctrlKey || event.deltaY === 0 || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const position = window.scrollY - trackTop();
      if (position > (panels.length - 1) * STEP + 8 || position < -8) return;
      if (wheelLocked) {
        event.preventDefault();
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => { wheelLocked = false; }, Math.max(180, 450 - (performance.now() - wheelStarted)));
        return;
      }
      const panel = panels[current];
      const direction = Math.sign(event.deltaY);
      const insidePanel = panel && event.target instanceof Node && panel.contains(event.target);
      if (insidePanel) {
        const remaining = direction > 0 ? panel.scrollHeight - panel.clientHeight - panel.scrollTop : panel.scrollTop;
        if (remaining > 3) {
          event.preventDefault();
          const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? panel.clientHeight : 1);
          panel.scrollBy({ top: direction * Math.min(Math.abs(delta), remaining), behavior: "instant" });
          return;
        }
      }
      const next = current + direction;
      if (next < 0 || next >= panels.length) return;
      event.preventDefault();
      wheelLocked = true;
      wheelStarted = performance.now();
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => { wheelLocked = false; }, 450);
      goTo(panels[next].id);
    };

    const disable = () => {
      enabled = false;
      wheelLocked = false;
      clearTimeout(wheelTimer);
      current = -1;
      delete track.dataset.storyEnabled;
      delete track.dataset.storyCurrent;
      track.style.removeProperty("--story-distance");
      for (const panel of panels) {
        delete panel.dataset.storyPanel;
        delete panel.dataset.storyActive;
        panel.inert = false;
        panel.removeAttribute("aria-hidden");
        panel.removeAttribute("tabindex");
      }
      window.dispatchEvent(new Event("story-section-change"));
    };
    const syncMode = () => {
      if (desktop.matches && !enabled) {
        enabled = true;
        track.style.setProperty("--story-distance", `${(panels.length - 1) * STEP}px`);
        for (const panel of panels) panel.dataset.storyPanel = "true";
        track.dataset.storyEnabled = "true";
        const hashId = window.location.hash.slice(1);
        if (panels.some(panel => panel.id === hashId)) goTo(hashId);
        else update();
      } else if (!desktop.matches && enabled) {
        const id = panels[current]?.id;
        disable();
        if (id && id !== "home") document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
      }
    };

    const onLink = (event: MouseEvent) => {
      if (!enabled || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search) return;
      const id = url.hash.slice(1) || "home";
      if (!panels.some(panel => panel.id === id)) return;
      event.preventDefault();
      if (url.hash !== window.location.hash) window.history.pushState(window.history.state, "", url.hash || url.pathname);
      goTo(id);
    };

    syncMode();
    desktop.addEventListener("change", syncMode);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("popstate", fromHash);
    document.addEventListener("click", onLink, true);
    return () => {
      cancelAnimationFrame(frame);
      desktop.removeEventListener("change", syncMode);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener("popstate", fromHash);
      document.removeEventListener("click", onLink, true);
      disable();
    };
  }, []);

  return <div ref={trackRef} className="story-track"><div ref={stageRef} className="story-stage" tabIndex={-1}>{children}</div></div>;
}
