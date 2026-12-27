"use client";

import { useEffect, useState } from "react";

/** How far down the viewport the "current" line sits. */
const LINE = 0.38;

/**
 * The id of the page section crossing the upper-middle of the viewport, or null if it is not in `ids`.
 * Sections are looked up on each read, so it stays correct while pages stream in or change.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * LINE;
      const current = [...document.querySelectorAll("main > section")].find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= line && bottom > line;
      });
      setActive(current && ids.includes(current.id) ? current.id : null);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(read);
    };

    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, [ids]);

  return active;
}
