"use client";

import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { MathUtils, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, type Group, type Object3D } from "three";
import { STUDIO_COLOR } from "./Environment";
import { useGlowTexture } from "./useGlowTexture";

export const CAR_MODEL_URL = "/models/car-model.glb";

const WHEEL_RADIUS = 0.384;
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

/** Repaints the model to the brand palette. Matched by material name, so an unknown GLB keeps its own look. */
function restyle(material: MeshStandardMaterial) {
  const next = material.clone();
  const physical = next instanceof MeshPhysicalMaterial ? next : null;

  if (next.name.startsWith("Paint 1")) {
    next.color.set("#0c47a8");
    next.metalness = 0.55;
    next.roughness = 0.28;
    if (physical) {
      physical.clearcoat = 1;
      physical.clearcoatRoughness = 0.04;
    }
  } else if (next.name.startsWith("Paint 2")) {
    next.color.set("#0a0f1a");
    next.metalness = 0.7;
    next.roughness = 0.3;
  } else if (next.name.startsWith("Interior 3")) {
    next.color.set("#1a2334");
  } else if (next.name.startsWith("Rim")) {
    next.color.set("#aab4c4");
    next.metalness = 1;
    next.roughness = 0.28;
  } else if (next.name === "Brake") {
    next.color.set("#1677ff");
  } else if (next.name === "Glass" && physical) {
    // Real transmission needs an extra render pass per frame; tinted alpha reads the same here.
    physical.transmission = 0;
    physical.transparent = true;
    physical.opacity = 0.42;
    physical.color.set("#0a1424");
    physical.roughness = 0.02;
    physical.metalness = 0.4;
    physical.depthWrite = false;
  } else if (next.name === "Headlight") {
    next.emissive.set("#cfe6ff");
    next.emissiveIntensity = 5;
  } else if (next.name === "Brakelight") {
    next.emissiveIntensity = 3;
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

interface RollingPart {
  node: Object3D;
  restAngle: number;
}

/** Rims, tyres and discs turn; brake pads stay still. */
function findRollingParts(root: Object3D): RollingPart[] {
  const parts: RollingPart[] = [];
  root.traverse(({ name, children }) => {
    if (!/^Wheel(Front|Rear)[LR]$/.test(name)) return;
    for (const node of children) if (!node.name.includes("BrakePad")) parts.push({ node, restAngle: node.rotation.x });
  });
  return parts;
}

export function CarModel({ from, to, progress, interactive, reflection }: CarModelProps) {
  const { scene } = useGLTF(CAR_MODEL_URL, false, true);
  const car = useMemo(() => prepare(scene), [scene]);
  const mirrored = useMemo(() => (reflection ? car.clone(true) : null), [car, reflection]);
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
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0.24]} scale={[5, 7.4, 1]} renderOrder={2}>
        <planeGeometry />
        <meshBasicMaterial alphaMap={shadow} color="#12305f" transparent opacity={0.5} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.006, 0.24]} scale={[3.4, 6, 1]} renderOrder={3}>
        <planeGeometry />
        <meshBasicMaterial alphaMap={shadow} color="#0a1730" transparent opacity={0.8} depthWrite={false} />
      </mesh>
    </group>
  );
}
