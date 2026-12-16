export type LightingPhase = "day" | "evening" | "night";

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface SceneTelemetry {
  scrollProgress: number;
  cameraPos: Vec3;
  cameraTarget: Vec3;
  bookSlideProgress: number;
  bookOpenProgress: number;
  resumeFocus: number;
  contactFocus: number;
  arcadeFocus: number;
  mouseX: number;
  mouseY: number;
}

export const HERO_CAMERA_POSE: { pos: Vec3; target: Vec3 } = {
  pos: { x: 0.36, y: 1.32, z: 3.65 },
  target: { x: 0.08, y: 0.64, z: -0.35 },
};

export function createInitialTelemetry(): SceneTelemetry {
  return {
    scrollProgress: 0,
    cameraPos: { ...HERO_CAMERA_POSE.pos },
    cameraTarget: { ...HERO_CAMERA_POSE.target },
    bookSlideProgress: 0,
    bookOpenProgress: 0,
    resumeFocus: 0,
    contactFocus: 0,
    arcadeFocus: 0,
    mouseX: 0,
    mouseY: 0,
  };
}
