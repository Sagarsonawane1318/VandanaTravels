"use client";

import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { useGlowTexture } from "./useGlowTexture";

/** Same value as --color-page, so the scene has no visible edge against the site. */
export const STUDIO_COLOR = "#f3f7fd";

/** A bright automotive studio, built from softboxes so no HDR file is downloaded. */
export function StudioEnvironment({ lite }: { lite: boolean }) {
  const glow = useGlowTexture();

  return (
    <>
      <color attach="background" args={[STUDIO_COLOR]} />

      {/* Soft blue wash behind the car. Drawn after the floor so no horizon line shows. */}
      <mesh position={[1.4, 2.3, -6.5]} scale={[19, 9, 1]} renderOrder={1}>
        <planeGeometry />
        <meshBasicMaterial alphaMap={glow} color="#8fbcff" transparent opacity={0.75} depthWrite={false} toneMapped={false} />
      </mesh>

      {/* White softboxes, with dark gaps between them that draw the body lines on glossy paint */}
      <Environment resolution={lite ? 128 : 256} frames={1}>
        <color attach="background" args={["#8ea3c2"]} />
        <Lightformer form="rect" intensity={3.4} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[3, 9, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[-4, 3.6, 1]} rotation-x={Math.PI / 2} scale={[1, 9, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[4, 3.6, 1]} rotation-x={Math.PI / 2} scale={[1, 9, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[-7, 1.8, 0]} rotation-y={Math.PI / 2} scale={[11, 1.6, 1]} color="#dbe9ff" />
        <Lightformer form="rect" intensity={2.2} position={[7, 1.8, 0]} rotation-y={-Math.PI / 2} scale={[11, 1.6, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.6} position={[0, 2.2, 8]} rotation-y={Math.PI} scale={[9, 1.4, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={0.12} position={[0, -3, 0]} rotation-x={-Math.PI / 2} scale={[20, 20, 1]} color="#5b6f90" />
      </Environment>

      {!lite && <Sparkles count={24} scale={[11, 3, 6]} position={[0, 1.8, -1]} size={2.2} speed={0.18} opacity={0.35} color="#1677ff" />}
    </>
  );
}
