"use client";

import { useMotionValue, useSpring } from "motion/react";
import * as m from "motion/react-m";
import type { PointerEvent, ReactNode } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const spring = { stiffness: 220, damping: 18, mass: 0.4 };

/** Pulls its child gently toward a mouse pointer. Inactive for touch and reduced motion. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  const onPointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (!enabled) return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.18);
    y.set((event.clientY - box.top - box.height / 2) * 0.28);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.span className={cn("inline-flex", className)} style={{ x, y }} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      {children}
    </m.span>
  );
}
