"use client";

import { useEffect } from "react";

/**
 * The router ignores a click on a link to the hash already in the address bar.
 * This makes such links (Book a Ride, menu items) scroll to their section every time.
 */
export function SectionLinkScroll() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link?.hash || link.target === "_blank" || link.href !== window.location.href) return;

      const section = document.getElementById(link.hash.slice(1));
      // Next frame, so an open menu or dialog has closed and released the page scroll.
      requestAnimationFrame(() => section?.scrollIntoView());
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
