export type SceneMode = "still" | "lite" | "full";

interface NavigatorHints extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

/** Chooses how much 3D this device should run. Anything doubtful gets the still image. */
export function detectSceneMode(): SceneMode {
  const { deviceMemory = 8, connection, hardwareConcurrency = 4 } = navigator as NavigatorHints;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData) return "still";

  const handheld = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
  if (deviceMemory < 4 || hardwareConcurrency < 4) return "still";

  // Refuses software rendering, which would run at a few frames per second.
  const context = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!context) return "still";
  context.getExtension("WEBGL_lose_context")?.loseContext();

  return handheld ? "lite" : "full";
}
