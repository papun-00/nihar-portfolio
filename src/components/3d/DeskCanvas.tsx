"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { NightDeskWorld } from "./DeskObjects";
import type { InteractivePropCallbacks } from "./types";
import type { LightingPhase, SceneTelemetry } from "./scene-state";

interface DeskCanvasProps extends InteractivePropCallbacks {
  telemetry: React.MutableRefObject<SceneTelemetry>;
  lightsOff: boolean;
  lightingPhase: LightingPhase;
  bookOpenedManually: boolean;
  paused?: boolean;
  onSceneReady: () => void;
}

/**
 * Smoothly moves the R3F camera toward the GSAP-scrubbed telemetry target
 * with subtle Hero mouse parallax and mobile portrait FOV compensation.
 */
function CameraRig({
  telemetry,
  reducedMotion,
}: {
  telemetry: React.MutableRefObject<SceneTelemetry>;
  reducedMotion: boolean;
}) {
  const targetVec = useRef(new THREE.Vector3(0.08, 0.64, -0.35));

  useFrame((state, delta) => {
    const cam = state.camera;
    const size = state.size;
    const tel = telemetry.current;
    const isHero = tel.scrollProgress < 0.16;
    const parallaxStrength = isHero && !reducedMotion ? 1 - tel.scrollProgress / 0.16 : 0;

    const px = tel.mouseX * 0.28 * parallaxStrength;
    const py = tel.mouseY * 0.16 * parallaxStrength;

    const desiredX = tel.cameraPos.x + px;
    const desiredY = tel.cameraPos.y + py;
    const desiredZ = tel.cameraPos.z;

    const lerpRate = Math.min(1, delta * 8.5);
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, desiredX, lerpRate);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, desiredY, lerpRate);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, desiredZ, lerpRate);

    targetVec.current.x = THREE.MathUtils.lerp(
      targetVec.current.x,
      tel.cameraTarget.x + px * 0.25,
      lerpRate
    );
    targetVec.current.y = THREE.MathUtils.lerp(
      targetVec.current.y,
      tel.cameraTarget.y + py * 0.2,
      lerpRate
    );
    targetVec.current.z = THREE.MathUtils.lerp(targetVec.current.z, tel.cameraTarget.z, lerpRate);

    cam.lookAt(targetVec.current);

    // Widen FOV slightly on narrow mobile screens so desk props stay cleanly visible
    if (cam instanceof THREE.PerspectiveCamera) {
      const targetFov = size.width < 640 ? 54 : size.width < 1024 ? 47 : 42;
      if (Math.abs(cam.fov - targetFov) > 0.1) {
        cam.fov = THREE.MathUtils.lerp(cam.fov, targetFov, 0.1);
        cam.updateProjectionMatrix();
      }
    }
  });

  return null;
}

function SceneAtmosphere({
  lightsOff,
  lightingPhase,
}: {
  lightsOff: boolean;
  lightingPhase: LightingPhase;
}) {
  const nightColor = useRef(new THREE.Color("#05070f"));
  const eveningColor = useRef(new THREE.Color("#0d1122"));
  const dayColor = useRef(new THREE.Color("#e8eef8"));

  useFrame((state, delta) => {
    const target =
      !lightsOff && lightingPhase === "day"
        ? dayColor.current
        : !lightsOff && lightingPhase === "evening"
          ? eveningColor.current
          : nightColor.current;
    if (state.scene.background instanceof THREE.Color) {
      state.scene.background.lerp(target, Math.min(1, delta * 5.5));
    }
    if (state.scene.fog instanceof THREE.Fog) {
      state.scene.fog.color.lerp(target, Math.min(1, delta * 5.5));
    }
  });

  return null;
}

export default function DeskCanvas({
  telemetry,
  lightsOff,
  lightingPhase,
  reducedMotion,
  bookOpenedManually,
  paused = false,
  onSceneReady,
  onOpenCloud,
  onOpenQuantum,
  onOpenTerminal,
  onOpenOdisha,
  onToggleRadio,
  onOpenBeyond,
  radioPlaying,
}: DeskCanvasProps) {
  const readyCalledRef = useRef(false);

  useEffect(() => {
    // Signal ready promptly on mount in case onCreated ran synchronously
    if (!readyCalledRef.current) {
      const id = requestAnimationFrame(() => {
        if (!readyCalledRef.current) {
          readyCalledRef.current = true;
          onSceneReady();
        }
      });
      return () => cancelAnimationFrame(id);
    }
  }, [onSceneReady]);

  const initialBg =
    !lightsOff && lightingPhase === "day"
      ? "#e8eef8"
      : !lightsOff && lightingPhase === "evening"
        ? "#0d1122"
        : "#05070f";

  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        frameloop={paused ? "demand" : "always"}
        shadows
        dpr={[1, 1.25]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
        camera={{ fov: 42, near: 0.1, far: 40, position: [0.36, 1.32, 3.65] }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(initialBg, 1);
          scene.background = new THREE.Color(initialBg);
          if (!readyCalledRef.current) {
            readyCalledRef.current = true;
            onSceneReady();
          }
        }}
      >
        <fog attach="fog" args={[initialBg, 5.8, 13.5]} />
        <SceneAtmosphere lightsOff={lightsOff} lightingPhase={lightingPhase} />
        <CameraRig telemetry={telemetry} reducedMotion={reducedMotion} />
        <NightDeskWorld
          telemetry={telemetry}
          lightsOff={lightsOff}
          lightingPhase={lightingPhase}
          reducedMotion={reducedMotion}
          bookOpenedManually={bookOpenedManually}
          onOpenCloud={onOpenCloud}
          onOpenQuantum={onOpenQuantum}
          onOpenTerminal={onOpenTerminal}
          onOpenOdisha={onOpenOdisha}
          onToggleRadio={onToggleRadio}
          onOpenBeyond={onOpenBeyond}
          radioPlaying={radioPlaying}
        />
      </Canvas>
    </div>
  );
}
