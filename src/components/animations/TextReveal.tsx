"use client";

import * as m from "motion/react-m";

interface TextRevealProps {
  text: string;
  as?: "h2" | "p";
  className?: string;
}

/** Words slide up from behind a mask in sequence. Read as one string by assistive technology. */
export function TextReveal({ text, as: Tag = "h2", className }: TextRevealProps) {
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <m.span
        aria-hidden
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ staggerChildren: 0.055 }}
      >
        {text.split(" ").map((word, index) => (
          <span key={`${word}-${index}`}>
            <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
              <m.span
                data-reveal
                className="inline-block"
                variants={{ hidden: { y: "115%" }, visible: { y: 0 } }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </m.span>
            </span>{" "}
          </span>
        ))}
      </m.span>
    </Tag>
  );
}
