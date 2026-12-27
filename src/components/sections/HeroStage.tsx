"use client";

import { useInView, useMotionValue, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { detectSceneMode, type SceneMode } from "@/components/3d/capability";
import { SceneBoundary } from "@/components/3d/SceneBoundary";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const CarScene = dynamic(() => import("@/components/3d/CarScene"), { ssr: false });

interface HeroStageProps {
  still: ReactNode;
  children: ReactNode;
  /** Shown once the scroll has turned the car side-on. */
  outro: ReactNode;
}

/** Pins the car while the page scrolls past, and swaps the still for the live scene once it is ready. */
export function HeroStage({ still, children, outro }: HeroStageProps) {
  const section = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<SceneMode>("still");
  const [ready, setReady] = useState(false);
  const inView = useInView(section);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  // Matches the `short` variant in globals.css: the hero is not pinned there, so the car keeps its opening pose.
  const short = useMediaQuery("(max-height: 640px)");
  const openingPose = useMotionValue(0);

  const copyOpacity = useTransform(scrollYProgress, [0.08, 0.42], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.42], [0, -70]);
  const copyVisibility = useTransform(scrollYProgress, (value) => (value > 0.42 ? "hidden" : "visible"));
  const outroOpacity = useTransform(scrollYProgress, [0.5, 0.78], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.5, 0.9], [40, 0]);

  // The scene waits for the page to load and go idle, so it never competes with first paint.
  useEffect(() => {
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setMode(detectSceneMode()), 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  const onReady = useCallback(() => setReady(true), []);
  const onLost = useCallback(() => {
    setReady(false);
    setMode("still");
  }, []);

  return (
    <section ref={section} id="home" aria-label="Introduction" className="relative h-[135svh] motion-reduce:h-svh md:h-[185svh] short:h-auto">
      <div className="sticky top-0 h-svh overflow-hidden short:relative short:h-auto short:portrait:min-h-[740px] short:landscape:min-h-[580px]" data-scene={ready ? "live" : "still"}>
        <div className="absolute inset-0">
          {still}
          {mode !== "still" && (
            <SceneBoundary>
              <div className={cn("absolute inset-0 transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}>
                <CarScene progress={short ? openingPose : scrollYProgress} active={inView} lite={mode === "lite"} onReady={onReady} onLost={onLost} />
              </div>
            </SceneBoundary>
          )}
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-page to-transparent" />

        <m.div style={{ opacity: copyOpacity, y: copyY, visibility: copyVisibility }} className="relative flex h-full flex-col short:visible! short:min-h-[inherit] short:transform-none! short:opacity-100!">
          {children}
        </m.div>
        <m.div
          style={{ opacity: outroOpacity, y: outroY }}
          className="pointer-events-none absolute inset-x-0 top-[17svh] px-5 text-center motion-reduce:hidden short:hidden"
        >
          {outro}
        </m.div>
      </div>
    </section>
  );
}
