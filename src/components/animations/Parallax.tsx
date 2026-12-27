"use client";

import { useScroll, useTransform, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Moves an oversized child slightly against the scroll. The parent must clip overflow. */
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-7%", "7%"]);

  return (
    <div ref={ref} className={cn("absolute inset-0", className)}>
      <m.div style={{ y }} className="absolute inset-x-0 -inset-y-[9%]">
        {children}
      </m.div>
    </div>
  );
}
