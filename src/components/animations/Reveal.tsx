"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "mask" uncovers the element from the bottom edge, for imagery. */
  variant?: "rise" | "mask";
}

const hidden = {
  rise: { opacity: 0, y: 28 },
  mask: { opacity: 0, clipPath: "inset(18% 6% 0% 6% round 32px)" },
};
const visible = {
  rise: { opacity: 1, y: 0 },
  mask: { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 32px)" },
};

export function Reveal({ children, className, delay = 0, variant = "rise" }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={hidden[variant]}
      whileInView={visible[variant]}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: variant === "mask" ? 1.2 : 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
