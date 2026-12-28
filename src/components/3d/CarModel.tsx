"use client";

import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { MathUtils, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, type Group, type Object3D } from "three";
import { STUDIO_COLOR } from "./Environment";
import { useGlowTexture } from "./useGlowTexture";

export const CAR_MODEL_URL = "/models/hyundai-aura.glb";

const WHEEL_RADIUS = 0.302;
/** Metres the car appears to roll across the hero scroll. */
const ROLL_DISTANCE = 2.4;

export interface CarPose {
  position: [number, number, number];
  yaw: number;
  scale: number;
}

interface CarModelProps {
  from: CarPose;
  to: CarPose;
  progress: MotionValue<number>;
  /** Idle sway and pointer response. */
  interactive: boolean;
  /** Draws a mirrored copy under a translucent floor. Doubles the triangles, so phones skip it. */
  reflection: boolean;
}

const MATERIAL_PREFIX = "2021_Hyundai_Aura_";

interface Finish {
  color?: string;
  metalness: number;
  roughness: number;
  clearcoat?: number;
  opacity?: number;
}

const CHROME: Finish = { color: "#d5dae2", metalness: 1, roughness: 0.14 };
const GLOSS_BLACK: Finish = { color: "#07090d", metalness: 0.2, roughness: 0.22, clearcoat: 1 };

/** The source model is uniformly matte, so exterior parts get a real finish here. Anything not listed keeps its own look. */
const FINISHES: Record<string, Finish> = {
  CarPaint_MainBody_Mix: { metalness: 0.6, roughness: 0.32, clearcoat: 1 },
  Ex_BlackPaint_Mix: GLOSS_BLACK,
  Black_Shiny: GLOSS_BLACK,
  "P-Chrome_Mix": CHROME,
  "P-Chrome": CHROME,
  "P-Mirror": { ...CHROME, roughness: 0.03 },
  LightsChrome: { ...CHROME, roughness: 0.2 },
  HeadLight_Reflector: { ...CHROME, roughness: 0.1 },
  Rim: { color: "#c3cad4", metalness: 0.9, roughness: 0.26 },
  rim_second: { color: "#12151b", metalness: 0.6, roughness: 0.4 },
  brakedisk: { color: "#8b929c", metalness: 1, roughness: 0.35 },
  Tyre: { color: "#121316", metalness: 0, roughness: 0.88 },
  GlassWindsA: { color: "#0a1220", metalness: 0.3, roughness: 0.03, opacity: 0.62 },
  "P-GlassLights": { color: "#dfe9f7", metalness: 0, roughness: 0.03, opacity: 0.16 },
  RedGlass: { color: "#a80812", metalness: 0.1, roughness: 0.08, opacity: 0.85 },
};

function restyle(material: MeshStandardMaterial): MeshStandardMaterial {
  const finish = FINISHES[material.name.replace(MATERIAL_PREFIX, "")];
  if (!finish) return material.clone();

  const { color, metalness, roughness, clearcoat = 0, opacity } = finish;
  const next = new MeshPhysicalMaterial({ name: material.name, side: material.side, metalness, roughness, clearcoat, clearcoatRoughness: 0.04 });
  next.color.copy(material.color);
  if (color) next.color.set(color);
  if (opacity !== undefined) {
    next.transparent = true;
    next.opacity = opacity;
    next.depthWrite = false;
  }
  return next;
}

function prepare(source: Object3D) {
  const root = source.clone(true);
  const cache = new Map<string, MeshStandardMaterial>();

  root.traverse((node) => {
    if (node instanceof Mesh && node.material instanceof MeshStandardMaterial) {
      const { uuid } = node.material;
      if (!cache.has(uuid)) cache.set(uuid, restyle(node.material));
      node.material = cache.get(uuid)!;
    }
  });
  return root;
}

/** The reflection draws before the translucent floor, so its glass and lamps are veiled like the rest. */
function mirror(car: Object3D) {
  const copy = car.clone(true);
  copy.traverse((node) => {
    node.renderOrder = -1;
  });
  return copy;
}

interface RollingPart {
  node: Object3D;
  restAngle: number;
}

/** Rims, tyres and discs turn together. */
function findRollingParts(root: Object3D): RollingPart[] {
  const parts: RollingPart[] = [];
  root.traverse(({ name, children }) => {
    if (!/^Wheel(Front|Rear)[LR]$/.test(name)) return;
    for (const node of children) parts.push({ node, restAngle: node.rotation.x });
  });
  return parts;
}

export function CarModel({ from, to, progress, interactive, reflection }: CarModelProps) {
  const { scene } = useGLTF(CAR_MODEL_URL, false, true);
  const car = useMemo(() => prepare(scene), [scene]);
  const mirrored = useMemo(() => (reflection ? mirror(car) : null), [car, reflection]);
  const shadow = useGlowTexture();
  const group = useRef<Group>(null);
  const rolling = useRef<RollingPart[]>([]);

  useEffect(() => {
    rolling.current = findRollingParts(car);
  }, [car]);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return;
    const p = MathUtils.smoothstep(progress.get(), 0, 1);
    const { position, rotation, scale } = group.current;

    const sway = interactive ? Math.sin(clock.elapsedTime * 0.35) * 0.07 + pointer.x * 0.12 : 0;
    const step = Math.min(delta, 0.05);
    rotation.y = MathUtils.damp(rotation.y, MathUtils.lerp(from.yaw, to.yaw, p) + sway, 4, step);
    position.set(
      MathUtils.lerp(from.position[0], to.position[0], p),
      MathUtils.lerp(from.position[1], to.position[1], p),
      MathUtils.lerp(from.position[2], to.position[2], p),
    );
    scale.setScalar(MathUtils.lerp(from.scale, to.scale, p));

    const roll = (p * ROLL_DISTANCE) / WHEEL_RADIUS;
    for (const { node, restAngle } of rolling.current) {
      node.rotation.set(restAngle + roll, node.rotation.y, node.rotation.z);
    }
  });

  return (
    <group ref={group} rotation-y={from.yaw} position={from.position} scale={from.scale}>
      <primitive object={car} />
      {mirrored && (
        <>
          <primitive object={mirrored} scale-y={-1} />
          <mesh rotation-x={-Math.PI / 2} position-y={-0.001}>
            <planeGeometry args={[60, 60]} />
            <meshBasicMaterial color={STUDIO_COLOR} transparent opacity={0.9} depthWrite={false} toneMapped={false} />
          </mesh>
        </>
      )}
      {/* Wide soft shadow, then a denser core under the body */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0]} scale={[4.4, 6.6, 1]} renderOrder={2}>
        <planeGeometry />
        <meshBasicMaterial alphaMap={shadow} color="#12305f" transparent opacity={0.5} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.006, 0]} scale={[2.9, 5.6, 1]} renderOrder={3}>
        <planeGeometry />
        <meshBasicMaterial alphaMap={shadow} color="#0a1730" transparent opacity={0.8} depthWrite={false} />
      </mesh>
    </group>
  );
}
