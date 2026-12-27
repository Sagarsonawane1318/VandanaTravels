"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PerformanceMonitor, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { MathUtils } from "three";
import { CarModel, CAR_MODEL_URL, type CarPose } from "./CarModel";
import { StudioEnvironment } from "./Environment";
import { SceneLighting } from "./SceneLighting";

export interface CarSceneProps {
  /** 0 to 1 across the hero scroll. */
  progress: MotionValue<number>;
  /** Pauses rendering when the scene is off screen. */
  active?: boolean;
  /** Skips the reflective floor and particles and lowers resolution for phones. */
  lite?: boolean;
  from?: CarPose;
  to?: CarPose;
  onReady?: () => void;
  /** Called if the browser drops the WebGL context, so the page can return to the still image. */
  onLost?: () => void;
}

const WIDE = {
  from: { position: [1.62, 0, -0.3], yaw: -0.74, scale: 1 },
  to: { position: [0, 0, 0.4], yaw: -1.5, scale: 1.08 },
} satisfies Record<string, CarPose>;

const TALL = {
  from: { position: [0, 0, 0], yaw: -0.55, scale: 1 },
  to: { position: [0, 0, 0], yaw: -1.05, scale: 1 },
} satisfies Record<string, CarPose>;

/** Frames the car for the current aspect ratio and adds a small pointer parallax. */
function CameraRig({ interactive }: { interactive: boolean }) {
  useFrame(({ camera, pointer, size }, delta) => {
    const aspect = size.width / size.height;
    const tall = aspect < 1;
    const distance = tall ? MathUtils.clamp(10.4 / aspect, 10, 25) : MathUtils.clamp(15.5 / aspect, 8.6, 13);
    const step = Math.min(delta, 0.05);
    const targetX = interactive ? pointer.x * 0.35 : 0;
    const targetY = (tall ? 1.9 : 1.25) + (interactive ? pointer.y * 0.15 : 0);
    camera.position.x = MathUtils.damp(camera.position.x, targetX, 3, step);
    camera.position.y = MathUtils.damp(camera.position.y, targetY, 3, step);
    camera.position.z = distance;
    camera.lookAt(0, tall ? distance * 0.1 : 0.78, 0);
  });
  return null;
}

/**
 * Mounted inside Suspense, so it runs once the model has loaded. Shaders are compiled in parallel by the
 * driver before the first frame; otherwise that frame blocks the page for around a second.
 */
function Precompile({ onCompiled }: { onCompiled: () => void }) {
  const get = useThree((state) => state.get);
  useEffect(() => {
    let cancelled = false;
    const { gl, scene, camera } = get();
    const done = () => {
      if (!cancelled) onCompiled();
    };
    gl.compileAsync(scene, camera).then(done, done);
    return () => {
      cancelled = true;
    };
  }, [get, onCompiled]);
  return null;
}

/** Reports readiness after the second drawn frame. */
function ReadySignal({ onReady }: { onReady?: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 2) onReady?.();
  });
  return null;
}

function Car({ from, to, progress, interactive }: Pick<CarSceneProps, "from" | "to" | "progress"> & { interactive: boolean }) {
  const tall = useThree((state) => state.size.width < state.size.height);
  const poses = useMemo(() => (tall ? TALL : WIDE), [tall]);
  return <CarModel from={from ?? poses.from} to={to ?? poses.to} progress={progress} interactive={interactive} reflection={interactive} />;
}

export default function CarScene({ progress, active = true, lite = false, from, to, onReady, onLost }: CarSceneProps) {
  const [slow, setSlow] = useState(false);
  const [compiled, setCompiled] = useState(false);
  const onCompiled = useCallback(() => setCompiled(true), []);

  return (
    <Canvas
      frameloop={active && compiled ? "always" : "never"}
      dpr={slow ? 1 : lite ? [1, 1.5] : [1, 1.75]}
      camera={{ fov: 26, near: 0.5, far: 40, position: [0, 1.25, 9] }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      // Pointer position is tracked across the window because hero text overlays the canvas.
      eventSource={typeof document === "undefined" ? undefined : document.body}
      eventPrefix="client"
      style={{ pointerEvents: "none" }}
      onCreated={({ gl }) => {
        // Reading shader logs forces a synchronous wait, so it is limited to development.
        gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
        gl.domElement.addEventListener("webglcontextlost", () => onLost?.(), { once: true });
      }}
      aria-hidden
    >
      <Suspense fallback={null}>
        <PerformanceMonitor onDecline={() => setSlow(true)} />
        <SceneLighting />
        <StudioEnvironment lite={lite} />
        <Car from={from} to={to} progress={progress} interactive={!lite} />
        <CameraRig interactive={!lite} />
        <Precompile onCompiled={onCompiled} />
        <ReadySignal onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(CAR_MODEL_URL, false, true);
