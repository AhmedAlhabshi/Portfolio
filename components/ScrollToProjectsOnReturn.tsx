"use client";

import { useEffect } from "react";

/**
 * Consumes the one-shot "scrollToProjects" flag set by ProjectsReturnLink.
 *
 * On mount, if the flag is present, it is removed and the page scrolls to the
 * #projects section once it exists in the DOM. Uses setTimeout polling (which
 * keeps firing even if the tab is briefly backgrounded, unlike requestAnimationFrame)
 * so the scroll is reliable. Renders nothing, so it never affects layout or normal
 * homepage hash navigation.
 */
export default function ScrollToProjectsOnReturn() {
  useEffect(() => {
    let shouldScroll = false;
    try {
      shouldScroll = sessionStorage.getItem("scrollToProjects") === "true";
      if (shouldScroll) sessionStorage.removeItem("scrollToProjects");
    } catch {
      shouldScroll = false;
    }

    if (!shouldScroll) return;

    let attempts = 0;
    let timer: ReturnType<typeof setTimeout>;

    const scrollWhenReady = () => {
      const section = document.getElementById("projects");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      // Wait for the section to mount, then retry (bounded so we never loop forever).
      if (attempts++ < 40) timer = setTimeout(scrollWhenReady, 50);
    };

    scrollWhenReady();

    return () => clearTimeout(timer);
  }, []);

  return null;
}
