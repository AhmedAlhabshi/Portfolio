"use client";

import { useEffect } from "react";

/** Restores global page state when navigating or returning from browser history. */
export default function NavigationLifecycle() {
  useEffect(() => {
    const restoreBodyScroll = () => {
      document.body.style.overflow = "";
    };

    window.addEventListener("pagehide", restoreBodyScroll);
    window.addEventListener("pageshow", restoreBodyScroll);
    window.addEventListener("popstate", restoreBodyScroll);

    return () => {
      restoreBodyScroll();
      window.removeEventListener("pagehide", restoreBodyScroll);
      window.removeEventListener("pageshow", restoreBodyScroll);
      window.removeEventListener("popstate", restoreBodyScroll);
    };
  }, []);

  return null;
}