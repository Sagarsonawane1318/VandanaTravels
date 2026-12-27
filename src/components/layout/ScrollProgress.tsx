"use client";

import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <m.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-60 h-0.5 origin-left bg-linear-to-r from-electric to-cyan" />;
}
