"use client";

import * as m from "motion/react-m";

interface RouteLineProps {
  d: string;
  viewBox: string;
  className?: string;
  /** Stops drawn along the route, in viewBox units. */
  stops?: [number, number][];
}

/** The site's recurring motif: a road drawn on as it scrolls into view, over a faint dashed track. */
export function RouteLine({ d, viewBox, className, stops = [] }: RouteLineProps) {
  return (
    <svg viewBox={viewBox} fill="none" aria-hidden className={className}>
      <path d={d} stroke="#0a56d0" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 8" strokeLinecap="round" />
      <m.path
        d={d}
        stroke="#1677ff"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 2.4, ease: [0.45, 0, 0.2, 1] }}
      />
      {stops.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="11" fill="#1677ff" fillOpacity="0.25" />
          <circle cx={x} cy={y} r="5" fill="#ffffff" stroke="#1677ff" strokeWidth="2.5" />
        </g>
      ))}
    </svg>
  );
}
