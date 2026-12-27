"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture } from "three";

/** A soft radial falloff used as an alphaMap for light pools, the backdrop halo and the car shadow. */
export function useGlowTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const context = canvas.getContext("2d")!;
    const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (let i = 0; i <= 10; i++) {
      const level = Math.round(255 * (1 - i / 10) ** 2);
      gradient.addColorStop(i / 10, `rgb(${level},${level},${level})`);
    }
    context.fillStyle = gradient;
    context.fillRect(0, 0, 256, 256);
    return new CanvasTexture(canvas);
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}
