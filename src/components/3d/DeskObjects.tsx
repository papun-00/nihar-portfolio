"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { HERO_CODE_LINES } from "@/data/profile";
import { useHoverCursor } from "@/hooks/useHoverCursor";
import type { LightingPhase, SceneTelemetry } from "./scene-state";
import type { InteractivePropCallbacks } from "./types";
import { ServerRackAndDockerWhale } from "./ServerRack";
import { BlochSphere3D } from "./BlochQubit";
import { LoFiRadio3D } from "./LoFiRadio";
import { BeyondCodeProps3D, KonarkWheelClock3D, PattachitraPainting3D } from "./WallAndBeyondProps";
import {
  createBookCoverTexture,
  createBookPagesTextures,
  createBusinessCardTextures,
  createResumeSheetTexture,
  createStickyNoteTexture,
  drawArcadePreviewCanvas,
  drawCodeScreenCanvas,
} from "./textures";

interface DeskProps extends InteractivePropCallbacks {
  telemetry: React.MutableRefObject<SceneTelemetry>;
  lightsOff: boolean;
  lightingPhase: LightingPhase;
  bookOpenedManually: boolean;
}

const TOTAL_CODE_CHARS = HERO_CODE_LINES.join("\n").length;

/**
 * Room walls, walnut desk slab, desk mat, and wall bookshelf with stacked volumes.
 */
export function DeskEnvironment({
  lightsOff,
  lightingPhase,
}: {
  lightsOff: boolean;
  lightingPhase: LightingPhase;
}) {
  const roomLightRef = useRef<THREE.AmbientLight>(null);
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const wallMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const floorMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const wallDarkColor = useMemo(() => new THREE.Color("#070b17"), []);
  const wallEveningColor = useMemo(() => new THREE.Color("#14192e"), []);
  const wallLightColor = useMemo(() => new THREE.Color("#dfe6f2"), []);
  const floorDarkColor = useMemo(() => new THREE.Color("#05070f"), []);
  const floorEveningColor = useMemo(() => new THREE.Color("#0a0e1b"), []);
  const floorLightColor = useMemo(() => new THREE.Color("#e8eef8"), []);
  const dirNightColor = useMemo(() => new THREE.Color("#6ea0ff"), []);
  const dirEveningColor = useMemo(() => new THREE.Color("#ff9d42"), []);
  const dirDayColor = useMemo(() => new THREE.Color("#fff7ea"), []);

  useFrame((_, delta) => {
    const rate = Math.min(1, delta * 5.5);
    const isDayLight = !lightsOff && lightingPhase === "day";
    const isEvening = !lightsOff && lightingPhase === "evening";

    if (roomLightRef.current) {
      const target = isDayLight ? 1.15 : isEvening ? 0.42 : lightsOff ? 0.1 : 0.3;
      roomLightRef.current.intensity = THREE.MathUtils.lerp(
        roomLightRef.current.intensity,
        target,
        rate
      );
    }
    if (dirLightRef.current) {
      const target = isDayLight ? 1.65 : isEvening ? 0.72 : lightsOff ? 0.1 : 0.32;
      dirLightRef.current.intensity = THREE.MathUtils.lerp(
        dirLightRef.current.intensity,
        target,
        rate
      );
      dirLightRef.current.color.lerp(
        isDayLight ? dirDayColor : isEvening ? dirEveningColor : dirNightColor,
        rate
      );
    }
    if (wallMatRef.current) {
      wallMatRef.current.color.lerp(
        isDayLight ? wallLightColor : isEvening ? wallEveningColor : wallDarkColor,
        rate
      );
    }
    if (floorMatRef.current) {
      floorMatRef.current.color.lerp(
        isDayLight ? floorLightColor : isEvening ? floorEveningColor : floorDarkColor,
        rate
      );
    }
  });

  const shelfBooks = useMemo(
    () => [
      {
        pos: [-2.68, 1.56, -1.24] as [number, number, number],
        size: [0.12, 0.44, 0.28] as [number, number, number],
        color: "#5e1c28",
        rotZ: 0,
      },
      {
        pos: [-2.54, 1.54, -1.24] as [number, number, number],
        size: [0.11, 0.4, 0.27] as [number, number, number],
        color: "#1c3358",
        rotZ: 0,
      },
      {
        pos: [-2.41, 1.58, -1.24] as [number, number, number],
        size: [0.13, 0.48, 0.29] as [number, number, number],
        color: "#2d4a3e",
        rotZ: 0,
      },
      {
        pos: [-2.26, 1.53, -1.24] as [number, number, number],
        size: [0.1, 0.38, 0.27] as [number, number, number],
        color: "#8c5222",
        rotZ: 0.05,
      },
      {
        pos: [-2.08, 1.52, -1.24] as [number, number, number],
        size: [0.11, 0.36, 0.27] as [number, number, number],
        color: "#322b44",
        rotZ: 0.14,
      },
    ],
    []
  );

  return (
    <group>
      <ambientLight ref={roomLightRef} intensity={lightsOff ? 0.14 : 1.15} color="#dbe7ff" />
      <directionalLight
        ref={dirLightRef}
        position={[3.5, 4.2, 2.8]}
        intensity={lightsOff ? 0.12 : 1.65}
        color={lightsOff ? "#6ea0ff" : "#fff7ea"}
      />

      {/* Studio backdrop wall & floor */}
      <mesh position={[0, 1.2, -1.42]} receiveShadow>
        <planeGeometry args={[18, 8]} />
        <meshStandardMaterial
          ref={wallMatRef}
          color={lightsOff ? "#070b17" : "#dfe6f2"}
          roughness={0.92}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[0, -1.1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          ref={floorMatRef}
          color={lightsOff ? "#05070f" : "#e8eef8"}
          roughness={0.95}
        />
      </mesh>

      {/* Main Walnut / Dark-Oak Desk Top */}
      <RoundedBox
        args={[6.9, 0.12, 3.05]}
        radius={0.03}
        smoothness={4}
        position={[0, -0.06, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#181210" roughness={0.68} metalness={0.12} />
      </RoundedBox>

      {/* Desk Legs */}
      <mesh position={[-3.15, -0.62, -1.15]}>
        <boxGeometry args={[0.1, 1.1, 0.1]} />
        <meshStandardMaterial color="#0f131f" roughness={0.45} metalness={0.7} />
      </mesh>
      <mesh position={[3.15, -0.62, -1.15]}>
        <boxGeometry args={[0.1, 1.1, 0.1]} />
        <meshStandardMaterial color="#0f131f" roughness={0.45} metalness={0.7} />
      </mesh>
      <mesh position={[-3.15, -0.62, 1.15]}>
        <boxGeometry args={[0.1, 1.1, 0.1]} />
        <meshStandardMaterial color="#0f131f" roughness={0.45} metalness={0.7} />
      </mesh>
      <mesh position={[3.15, -0.62, 1.15]}>
        <boxGeometry args={[0.1, 1.1, 0.1]} />
        <meshStandardMaterial color="#0f131f" roughness={0.45} metalness={0.7} />
      </mesh>

      {/* Matte Slate Desk Mat */}
      <RoundedBox
        args={[2.95, 0.014, 1.26]}
        radius={0.006}
        smoothness={3}
        position={[0.18, 0.007, 0.22]}
        receiveShadow
      >
        <meshStandardMaterial color="#0c111e" roughness={0.9} metalness={0.05} />
      </RoundedBox>

      {/* Floating Wall Bookshelf on Rear Left */}
      <group>
        <RoundedBox
          args={[1.55, 0.06, 0.38]}
          radius={0.015}
          smoothness={3}
          position={[-2.35, 1.32, -1.24]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#1d1512" roughness={0.7} metalness={0.12} />
        </RoundedBox>
        {shelfBooks.map((book, idx) => (
          <mesh key={idx} position={book.pos} rotation={[0, 0, book.rotZ]} castShadow>
            <boxGeometry args={book.size} />
            <meshStandardMaterial color={book.color} roughness={0.72} metalness={0.08} />
          </mesh>
        ))}
        {/* Small bookend cube */}
        <mesh position={[-1.78, 1.44, -1.24]} castShadow>
          <boxGeometry args={[0.14, 0.18, 0.18]} />
          <meshStandardMaterial color="#c98532" roughness={0.35} metalness={0.7} />
        </mesh>
      </group>

      {/* Desk Corner Reference Stack */}
      <group position={[-2.95, 0, -0.45]}>
        <RoundedBox
          args={[0.56, 0.08, 0.72]}
          radius={0.012}
          smoothness={2}
          position={[0, 0.04, 0]}
          rotation={[0, 0.18, 0]}
          castShadow
        >
          <meshStandardMaterial color="#1f2d47" roughness={0.75} />
        </RoundedBox>
        <RoundedBox
          args={[0.5, 0.07, 0.66]}
          radius={0.012}
          smoothness={2}
          position={[0.02, 0.115, -0.01]}
          rotation={[0, -0.06, 0]}
          castShadow
        >
          <meshStandardMaterial color="#3c261c" roughness={0.72} />
        </RoundedBox>
      </group>
    </group>
  );
}

/**
 * Warm glowing desk lamp with subtle flicker, brass accents, and volumetric light cone.
 */
export function ArchitectLamp({
  lightsOff,
  reducedMotion,
}: {
  lightsOff: boolean;
  reducedMotion: boolean;
}) {
  const spotRef = useRef<THREE.SpotLight>(null);
  const pointRef = useRef<THREE.PointLight>(null);
  const bulbMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const coneMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const targetObj = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    targetObj.position.set(-0.55, 0, 0.1);
  }, [targetObj]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // Subtle cozy organic filament variation (never harsh strobing)
    const flicker = reducedMotion
      ? 1
      : 0.94 + Math.sin(t * 7.3) * 0.025 + Math.sin(t * 17.1) * 0.018 + Math.cos(t * 3.1) * 0.02;

    const targetFactor = lightsOff ? 0 : flicker;
    if (spotRef.current) {
      spotRef.current.intensity = THREE.MathUtils.lerp(
        spotRef.current.intensity,
        targetFactor * 26,
        0.12
      );
    }
    if (pointRef.current) {
      pointRef.current.intensity = THREE.MathUtils.lerp(
        pointRef.current.intensity,
        targetFactor * 3.8,
        0.12
      );
    }
    if (bulbMatRef.current) {
      bulbMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        bulbMatRef.current.emissiveIntensity,
        lightsOff ? 0.04 : targetFactor * 3.2,
        0.12
      );
    }
    if (coneMatRef.current) {
      coneMatRef.current.opacity = THREE.MathUtils.lerp(
        coneMatRef.current.opacity,
        lightsOff ? 0 : 0.075 * flicker,
        0.12
      );
    }
  });

  return (
    <group position={[-2.18, 0, -0.58]}>
      <primitive object={targetObj} />

      {/* Weighted Base */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.27, 0.06, 28]} />
        <meshStandardMaterial color="#181c28" roughness={0.4} metalness={0.65} />
      </mesh>
      <mesh position={[0, 0.065, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.025, 24]} />
        <meshStandardMaterial color="#d49442" roughness={0.3} metalness={0.85} />
      </mesh>

      {/* Articulated Lower & Upper Arm */}
      <mesh position={[-0.08, 0.42, -0.05]} rotation={[0.12, 0, 0.2]} castShadow>
        <cylinderGeometry args={[0.022, 0.024, 0.78, 12]} />
        <meshStandardMaterial color="#212636" roughness={0.42} metalness={0.75} />
      </mesh>
      <mesh position={[0.14, 0.98, 0.12]} rotation={[0.38, 0, -0.52]} castShadow>
        <cylinderGeometry args={[0.02, 0.022, 0.72, 12]} />
        <meshStandardMaterial color="#212636" roughness={0.42} metalness={0.75} />
      </mesh>

      {/* Brass Joint */}
      <mesh position={[-0.14, 0.76, -0.09]}>
        <sphereGeometry args={[0.042, 16, 16]} />
        <meshStandardMaterial color="#d49442" roughness={0.28} metalness={0.88} />
      </mesh>

      {/* Lamp Shade */}
      <group position={[0.42, 1.18, 0.34]} rotation={[0.32, 0, -0.45]}>
        <mesh castShadow>
          <coneGeometry args={[0.26, 0.34, 28, 1, true]} />
          <meshStandardMaterial
            color="#1e2433"
            roughness={0.35}
            metalness={0.72}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Warm Brass Rim */}
        <mesh position={[0, -0.17, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.26, 0.012, 12, 32]} />
          <meshStandardMaterial color="#e0a450" roughness={0.28} metalness={0.88} />
        </mesh>
        {/* Glowing Filament Bulb */}
        <mesh position={[0, -0.03, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial
            ref={bulbMatRef}
            color="#fff0cc"
            emissive="#f5a54a"
            emissiveIntensity={3.2}
          />
        </mesh>
        {/* Volumetric Warm Light Cone */}
        <mesh position={[0, -0.68, 0]}>
          <coneGeometry args={[0.82, 1.25, 28, 1, true]} />
          <meshBasicMaterial
            ref={coneMatRef}
            color="#f5a54a"
            transparent
            opacity={0.075}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Lamp Point + Spot Light */}
      <pointLight
        ref={pointRef}
        position={[0.42, 1.05, 0.34]}
        color="#f5a54a"
        intensity={3.8}
        distance={5.5}
        decay={1.8}
      />
      <spotLight
        ref={spotRef}
        position={[0.42, 1.15, 0.34]}
        target={targetObj}
        angle={0.72}
        penumbra={0.75}
        intensity={26}
        distance={9}
        decay={1.6}
        color="#ffb55a"
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />
    </group>
  );
}

/**
 * Primary monitor displaying live VS Code typewriter animation of "nihar.ts".
 */
export function PrimaryMonitor({
  reducedMotion,
  lightsOff,
  onOpenTerminal,
}: {
  reducedMotion: boolean;
  lightsOff: boolean;
  onOpenTerminal: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  useHoverCursor(hovered);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const texRef = useRef<THREE.CanvasTexture | null>(null);
  const lastStateRef = useRef({ chars: -1, cursor: true });

  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 576;
    canvasRef.current = c;

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    texRef.current = tex;

    const ctx = c.getContext("2d");
    if (ctx) {
      drawCodeScreenCanvas(ctx, 1024, 576, TOTAL_CODE_CHARS, true);
      tex.needsUpdate = true;
    }

    if (matRef.current) {
      matRef.current.map = tex;
      matRef.current.needsUpdate = true;
    }

    return () => {
      tex.dispose();
      texRef.current = null;
      canvasRef.current = null;
    };
  }, []);

  useFrame(({ clock }) => {
    const c = canvasRef.current;
    const tex = texRef.current;
    if (!c || !tex) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    let chars = TOTAL_CODE_CHARS;
    let cursor = true;

    if (!reducedMotion) {
      const t = clock.getElapsedTime();
      // Type over 5.5s, pause for 6.5s, repeat gently
      const cycle = t % 12;
      chars = Math.min(TOTAL_CODE_CHARS, Math.floor((cycle / 5.2) * TOTAL_CODE_CHARS) + 12);
      cursor = Math.floor(t * 2) % 2 === 0;
    }

    if (chars !== lastStateRef.current.chars || cursor !== lastStateRef.current.cursor) {
      lastStateRef.current = { chars, cursor };
      drawCodeScreenCanvas(ctx, 1024, 576, chars, cursor);
      tex.needsUpdate = true;
    }
  });

  return (
    <group
      position={[0.16, 0.88, -0.66]}
      rotation={[0, -0.04, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onOpenTerminal();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Stand Base & Neck */}
      <RoundedBox
        args={[0.56, 0.025, 0.34]}
        radius={0.01}
        smoothness={3}
        position={[0, -0.87, -0.02]}
        castShadow
      >
        <meshStandardMaterial color="#181f30" roughness={0.38} metalness={0.78} />
      </RoundedBox>
      <mesh position={[0, -0.45, -0.08]} rotation={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.12, 0.85, 0.07]} />
        <meshStandardMaterial color="#1d2438" roughness={0.35} metalness={0.8} />
      </mesh>

      {/* Bezel Housing */}
      <RoundedBox args={[2.08, 1.18, 0.08]} radius={0.025} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial
          color="#0d121f"
          roughness={0.42}
          metalness={0.62}
          emissive={hovered ? "#4c8bf5" : "#000000"}
          emissiveIntensity={hovered ? 0.28 : 0}
        />
      </RoundedBox>

      {/* Glowing Display Plane */}
      <mesh position={[0, 0, 0.043]}>
        <planeGeometry args={[1.98, 1.1]} />
        <meshBasicMaterial ref={matRef} toneMapped={false} />
      </mesh>

      {/* Monitor Cool Blue Bounce Light */}
      <pointLight
        position={[0, -0.05, 0.65]}
        color="#4c8bf5"
        intensity={lightsOff ? 3.2 : 1.75}
        distance={4.2}
        decay={1.8}
      />
    </group>
  );
}

/**
 * Secondary right-angled monitor displaying the retro mini-game canvas preview.
 */
export function SecondaryMonitor({
  reducedMotion,
  lightsOff,
}: {
  reducedMotion: boolean;
  lightsOff: boolean;
}) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const texRef = useRef<THREE.CanvasTexture | null>(null);
  const accumRef = useRef(0);

  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = 640;
    c.height = 480;
    canvasRef.current = c;

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    texRef.current = tex;

    const ctx = c.getContext("2d");
    if (ctx) {
      drawArcadePreviewCanvas(ctx, 640, 480, 0);
      tex.needsUpdate = true;
    }

    if (matRef.current) {
      matRef.current.map = tex;
      matRef.current.needsUpdate = true;
    }

    return () => {
      tex.dispose();
      texRef.current = null;
      canvasRef.current = null;
    };
  }, []);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    accumRef.current += delta;
    if (accumRef.current < 0.065) return;
    accumRef.current = 0;

    const c = canvasRef.current;
    const tex = texRef.current;
    if (!c || !tex) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    drawArcadePreviewCanvas(ctx, 640, 480, clock.getElapsedTime());
    tex.needsUpdate = true;
  });

  return (
    <group position={[2.16, 0.82, -0.18]} rotation={[0, -0.5, 0]}>
      {/* Stand */}
      <RoundedBox
        args={[0.4, 0.022, 0.28]}
        radius={0.008}
        smoothness={2}
        position={[0, -0.81, -0.02]}
      >
        <meshStandardMaterial color="#181f30" roughness={0.4} metalness={0.76} />
      </RoundedBox>
      <mesh position={[0, -0.4, -0.06]}>
        <boxGeometry args={[0.09, 0.8, 0.06]} />
        <meshStandardMaterial color="#1e263b" roughness={0.35} metalness={0.8} />
      </mesh>

      {/* Bezel */}
      <RoundedBox args={[1.36, 1.04, 0.07]} radius={0.024} smoothness={4} castShadow>
        <meshStandardMaterial color="#0e1424" roughness={0.42} metalness={0.62} />
      </RoundedBox>

      {/* Arcade Screen */}
      <mesh position={[0, 0, 0.038]}>
        <planeGeometry args={[1.26, 0.94]} />
        <meshBasicMaterial ref={matRef} toneMapped={false} />
      </mesh>

      <pointLight
        position={[0, 0, 0.55]}
        color="#38e8ff"
        intensity={lightsOff ? 2.4 : 1.0}
        distance={3.2}
        decay={2}
      />
    </group>
  );
}

/**
 * Mechanical 65% keyboard (instanced keycaps) and wireless mouse.
 */
export function KeyboardAndMouse({ lightsOff }: { lightsOff: boolean }) {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const cols = 14;
  const rows = 5;
  const count = cols * rows;

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * 0.062;
        const z = (r - (rows - 1) / 2) * 0.062;
        dummy.position.set(x, 0.025, z);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);

        // Amber accent ESC & Enter keys, subtle slate keys otherwise
        if ((r === 0 && c === 0) || (r === 2 && c === cols - 1)) {
          color.set("#f5a54a");
        } else {
          color.set("#23293a");
        }
        mesh.setColorAt(idx, color);
        idx++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count]);

  return (
    <group>
      {/* Keyboard Case */}
      <group position={[0.14, 0.022, 0.28]} rotation={[0.04, 0, 0]}>
        <RoundedBox
          args={[0.96, 0.036, 0.36]}
          radius={0.01}
          smoothness={3}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#141824" roughness={0.45} metalness={0.55} />
        </RoundedBox>
        {/* Warm/Blue Underglow */}
        <mesh position={[0, -0.012, 0]}>
          <boxGeometry args={[0.93, 0.008, 0.33]} />
          <meshBasicMaterial color={lightsOff ? "#4c8bf5" : "#f5a54a"} />
        </mesh>
        <instancedMesh ref={instancedRef} args={[undefined, undefined, count]}>
          <boxGeometry args={[0.052, 0.024, 0.052]} />
          <meshStandardMaterial roughness={0.55} metalness={0.2} />
        </instancedMesh>
      </group>

      {/* Mouse */}
      <group position={[0.98, 0.028, 0.32]} rotation={[0, -0.08, 0]}>
        <RoundedBox args={[0.14, 0.05, 0.24]} radius={0.024} smoothness={4} castShadow>
          <meshStandardMaterial color="#161b29" roughness={0.38} metalness={0.45} />
        </RoundedBox>
        <mesh position={[0, 0.024, -0.045]}>
          <boxGeometry args={[0.018, 0.01, 0.04]} />
          <meshBasicMaterial color="#f5a54a" />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Ceramic coffee mug with rising steam particles, potted plant, and sticky notes.
 */
export function CozyAccessories({ reducedMotion }: { reducedMotion: boolean }) {
  const steamGroupRef = useRef<THREE.Group>(null);
  const plantGroupRef = useRef<THREE.Group>(null);

  const stickyNotes = useMemo(() => {
    const t1 = createStickyNoteTexture("#f6d258", "VAULT PIN:", "• 0 + CGPA", "• (no dot!)");
    const t2 = createStickyNoteTexture("#f5a54a", "STACK:", "• Next + R3F", "• GSAP + Lenis");
    const t3 = createStickyNoteTexture("#eb6760", "NEXT:", "• Security lab", "• Quantum notes");
    return [t1, t2, t3];
  }, []);

  useEffect(() => {
    return () => {
      stickyNotes.forEach((t) => t.dispose());
    };
  }, [stickyNotes]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (steamGroupRef.current) {
      steamGroupRef.current.children.forEach((child, idx) => {
        const phase = (t * 0.45 + idx * 0.33) % 1;
        child.position.y = 0.28 + phase * 0.36;
        child.position.x = Math.sin(t * 1.4 + idx) * 0.025;
        child.scale.setScalar(0.6 + phase * 0.9);
        const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
        mat.opacity = Math.sin(phase * Math.PI) * 0.18;
      });
    }
    if (plantGroupRef.current) {
      plantGroupRef.current.rotation.z = Math.sin(t * 0.9) * 0.015;
    }
  });

  const leafAngles = [0, 1.05, 2.1, 3.15, 4.2, 5.25];

  return (
    <group>
      {/* Coffee Mug */}
      <group position={[-1.12, 0, 0.28]}>
        <mesh position={[0, 0.11, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.092, 0.22, 24]} />
          <meshStandardMaterial color="#1f2534" roughness={0.45} metalness={0.2} />
        </mesh>
        {/* Handle */}
        <mesh position={[0.105, 0.11, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <torusGeometry args={[0.058, 0.015, 10, 24, Math.PI]} />
          <meshStandardMaterial color="#1f2534" roughness={0.45} />
        </mesh>
        {/* Coffee Liquid */}
        <mesh position={[0, 0.212, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.088, 24]} />
          <meshStandardMaterial color="#2a160c" roughness={0.18} />
        </mesh>
        {/* Rising Steam */}
        <group ref={steamGroupRef}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, 0.28, 0]}>
              <sphereGeometry args={[0.036, 10, 10]} />
              <meshBasicMaterial color="#eef0f5" transparent opacity={0.12} depthWrite={false} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Potted Plant */}
      <group position={[-2.58, 0, 0.42]}>
        <mesh position={[0, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.12, 0.28, 20]} />
          <meshStandardMaterial color="#6e3a28" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.145, 20]} />
          <meshStandardMaterial color="#1e1510" roughness={0.95} />
        </mesh>
        <group ref={plantGroupRef} position={[0, 0.26, 0]}>
          {leafAngles.map((ang, idx) => (
            <group key={idx} rotation={[0, ang, 0]}>
              <mesh
                position={[0.12, 0.14 + (idx % 2) * 0.05, 0]}
                rotation={[0, 0, -0.55 - (idx % 3) * 0.1]}
                castShadow
              >
                <sphereGeometry args={[0.09, 12, 10]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? "#245c43" : "#2f7455"}
                  roughness={0.62}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* Yellow, Orange, and Red Sticky Notes pinned along monitor & desk backdrop */}
      <group position={[-1.08, 0.96, -0.66]} rotation={[0.04, 0.12, -0.06]}>
        <mesh castShadow>
          <planeGeometry args={[0.25, 0.25]} />
          <meshStandardMaterial map={stickyNotes[0]} roughness={0.85} />
        </mesh>
      </group>
      <group position={[-1.36, 0.68, -0.68]} rotation={[0.02, 0.14, 0.08]}>
        <mesh castShadow>
          <planeGeometry args={[0.24, 0.24]} />
          <meshStandardMaterial map={stickyNotes[1]} roughness={0.85} />
        </mesh>
      </group>
      <group position={[1.34, 0.92, -0.61]} rotation={[0.02, -0.1, 0.05]}>
        <mesh castShadow>
          <planeGeometry args={[0.24, 0.24]} />
          <meshStandardMaterial map={stickyNotes[2]} roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Maroon hardcover book with gold border ("CHAPTER · Nihar · Skills · The toolbox")
 * that slides forward and opens with a 3D page-flip driven by scroll telemetry.
 */
export function SkillsBook3D({
  telemetry,
  bookOpenedManually,
}: {
  telemetry: React.MutableRefObject<SceneTelemetry>;
  bookOpenedManually: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const frontCoverPivotRef = useRef<THREE.Group>(null);
  const flippingPagePivotRef = useRef<THREE.Group>(null);

  const coverTex = useMemo(() => createBookCoverTexture(), []);
  const pageTex = useMemo(() => createBookPagesTextures(), []);

  useEffect(() => {
    return () => {
      coverTex.dispose();
      pageTex.left.dispose();
      pageTex.right.dispose();
    };
  }, [coverTex, pageTex]);

  useFrame((_, delta) => {
    const slide = telemetry.current.bookSlideProgress;
    const openTarget = bookOpenedManually
      ? Math.max(telemetry.current.bookOpenProgress, 0.92)
      : telemetry.current.bookOpenProgress;

    if (rootRef.current) {
      const tx = THREE.MathUtils.lerp(-1.05, -0.82, slide);
      const ty = THREE.MathUtils.lerp(0.04, 0.26, slide);
      const tz = THREE.MathUtils.lerp(0.62, 0.78, slide);
      const rotX = THREE.MathUtils.lerp(0, 0.36, slide);
      const rotY = THREE.MathUtils.lerp(0.28, 0.04, slide);

      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        tx,
        Math.min(1, delta * 7)
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        ty,
        Math.min(1, delta * 7)
      );
      rootRef.current.position.z = THREE.MathUtils.lerp(
        rootRef.current.position.z,
        tz,
        Math.min(1, delta * 7)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        rotX,
        Math.min(1, delta * 7)
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        rotY,
        Math.min(1, delta * 7)
      );
    }

    if (frontCoverPivotRef.current) {
      const targetAngle = -Math.min(1, openTarget * 1.15) * Math.PI * 0.92;
      frontCoverPivotRef.current.rotation.z = THREE.MathUtils.lerp(
        frontCoverPivotRef.current.rotation.z,
        targetAngle,
        Math.min(1, delta * 6.5)
      );
    }

    if (flippingPagePivotRef.current) {
      const flipProgress = THREE.MathUtils.clamp((openTarget - 0.15) / 0.7, 0, 1);
      const flipAngle = -flipProgress * Math.PI * 0.96;
      flippingPagePivotRef.current.rotation.z = THREE.MathUtils.lerp(
        flippingPagePivotRef.current.rotation.z,
        flipAngle,
        Math.min(1, delta * 6.5)
      );
      flippingPagePivotRef.current.visible = flipProgress > 0.02 && flipProgress < 0.98;
    }
  });

  return (
    <group ref={rootRef} position={[-1.05, 0.04, 0.62]} rotation={[0, 0.28, 0]}>
      {/* Back Cover */}
      <mesh position={[0.28, -0.015, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.58, 0.024, 0.78]} />
        <meshStandardMaterial color="#4a0d1b" roughness={0.65} metalness={0.18} />
      </mesh>

      {/* Spine */}
      <mesh position={[-0.01, 0.025, 0]} castShadow>
        <boxGeometry args={[0.03, 0.08, 0.78]} />
        <meshStandardMaterial color="#581121" roughness={0.6} metalness={0.25} />
      </mesh>

      {/* Right Page Block */}
      <mesh position={[0.275, 0.02, 0]} receiveShadow>
        <boxGeometry args={[0.54, 0.045, 0.74]} />
        <meshStandardMaterial color="#ece2ce" roughness={0.88} />
      </mesh>
      <mesh position={[0.275, 0.044, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.53, 0.73]} />
        <meshStandardMaterial map={pageTex.right} roughness={0.85} />
      </mesh>

      {/* Animated Flipping Mid-Page */}
      <group ref={flippingPagePivotRef} position={[0, 0.046, 0]}>
        <mesh position={[0.26, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.52, 0.72]} />
          <meshStandardMaterial color="#f4ecdc" roughness={0.86} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Hinged Front Maroon & Gold Hardcover */}
      <group ref={frontCoverPivotRef} position={[0, 0.056, 0]}>
        <mesh position={[0.28, 0, 0]} castShadow>
          <boxGeometry args={[0.58, 0.022, 0.78]} />
          <meshStandardMaterial color="#4a0d1b" roughness={0.6} metalness={0.2} />
        </mesh>
        {/* Outer Gold Cover Face */}
        <mesh position={[0.28, 0.013, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.575, 0.775]} />
          <meshStandardMaterial map={coverTex} roughness={0.55} metalness={0.28} />
        </mesh>
        {/* Inner Left Spread Page attached inside front cover */}
        <mesh position={[0.28, -0.013, 0]} rotation={[Math.PI / 2, 0, Math.PI]}>
          <planeGeometry args={[0.53, 0.73]} />
          <meshStandardMaterial map={pageTex.left} roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Glowing Résumé paper sheet appearing beside the desk during the Résumé scroll stop.
 */
export function ResumeSheet3D({
  telemetry,
}: {
  telemetry: React.MutableRefObject<SceneTelemetry>;
}) {
  const sheetRef = useRef<THREE.Group>(null);
  const sheetTex = useMemo(() => createResumeSheetTexture(), []);

  useEffect(() => {
    return () => {
      sheetTex.dispose();
    };
  }, [sheetTex]);

  useFrame((_, delta) => {
    if (!sheetRef.current) return;
    const focus = telemetry.current.resumeFocus;
    const targetY = THREE.MathUtils.lerp(0.025, 0.56, focus);
    const targetRotX = THREE.MathUtils.lerp(-Math.PI / 2 + 0.01, -0.18, focus);
    const targetRotY = THREE.MathUtils.lerp(-0.14, -0.22, focus);

    sheetRef.current.position.y = THREE.MathUtils.lerp(
      sheetRef.current.position.y,
      targetY,
      Math.min(1, delta * 6)
    );
    sheetRef.current.rotation.x = THREE.MathUtils.lerp(
      sheetRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 6)
    );
    sheetRef.current.rotation.y = THREE.MathUtils.lerp(
      sheetRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 6)
    );
  });

  return (
    <group ref={sheetRef} position={[1.38, 0.025, 0.72]} rotation={[-Math.PI / 2 + 0.01, -0.14, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.96, 0.008]} />
        <meshStandardMaterial
          map={sheetTex}
          emissive="#f5a54a"
          emissiveIntensity={0.08}
          roughness={0.75}
        />
      </mesh>
    </group>
  );
}

/**
 * Rotating 3D blue business card object for the Contact section.
 */
export function BusinessCard3D({
  telemetry,
  reducedMotion,
}: {
  telemetry: React.MutableRefObject<SceneTelemetry>;
  reducedMotion: boolean;
}) {
  const cardRef = useRef<THREE.Group>(null);
  const cardTextures = useMemo(() => createBusinessCardTextures(), []);

  useEffect(() => {
    return () => {
      cardTextures.front.dispose();
      cardTextures.back.dispose();
    };
  }, [cardTextures]);

  useFrame(({ clock }, delta) => {
    if (!cardRef.current) return;
    const focus = telemetry.current.contactFocus;
    const t = clock.getElapsedTime();
    const bob = reducedMotion ? 0 : Math.sin(t * 1.8) * 0.022 * focus;

    const targetX = THREE.MathUtils.lerp(-0.22, -0.78, focus);
    const targetY = THREE.MathUtils.lerp(0.03, 0.78 + bob, focus);
    const targetZ = THREE.MathUtils.lerp(1.08, 1.02, focus);
    const targetScale = THREE.MathUtils.lerp(0.48, 0.74, focus);

    cardRef.current.position.x = THREE.MathUtils.lerp(
      cardRef.current.position.x,
      targetX,
      Math.min(1, delta * 6)
    );
    cardRef.current.position.y = THREE.MathUtils.lerp(
      cardRef.current.position.y,
      targetY,
      Math.min(1, delta * 6)
    );
    cardRef.current.position.z = THREE.MathUtils.lerp(
      cardRef.current.position.z,
      targetZ,
      Math.min(1, delta * 6)
    );
    cardRef.current.scale.setScalar(
      THREE.MathUtils.lerp(cardRef.current.scale.x, targetScale, Math.min(1, delta * 6))
    );

    if (!reducedMotion) {
      cardRef.current.rotation.y += delta * (0.28 + focus * 0.45);
      cardRef.current.rotation.x = THREE.MathUtils.lerp(
        cardRef.current.rotation.x,
        Math.sin(t * 0.9) * 0.08 * focus,
        0.08
      );
    } else {
      cardRef.current.rotation.y = 0.25;
      cardRef.current.rotation.x = -0.08;
    }
  });

  return (
    <group ref={cardRef} position={[-0.22, 0.03, 1.08]} scale={0.55}>
      <pointLight position={[0.1, 0.25, 0.9]} color="#78adff" intensity={2.2} distance={2.6} />
      <RoundedBox args={[0.88, 0.52, 0.024]} radius={0.014} smoothness={3} castShadow>
        <meshStandardMaterial
          color="#12387d"
          emissive="#0e2f6e"
          emissiveIntensity={0.35}
          roughness={0.28}
          metalness={0.68}
        />
      </RoundedBox>
      <mesh position={[0, 0, 0.013]}>
        <planeGeometry args={[0.86, 0.5]} />
        <meshStandardMaterial
          map={cardTextures.front}
          emissive="#ffffff"
          emissiveMap={cardTextures.front}
          emissiveIntensity={0.42}
          roughness={0.3}
          metalness={0.3}
        />
      </mesh>
      <mesh position={[0, 0, -0.013]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.86, 0.5]} />
        <meshStandardMaterial
          map={cardTextures.back}
          emissive="#ffffff"
          emissiveMap={cardTextures.back}
          emissiveIntensity={0.42}
          roughness={0.3}
          metalness={0.3}
        />
      </mesh>
    </group>
  );
}

/**
 * Full night desk composition assembled in world coordinates.
 */
export function NightDeskWorld({
  telemetry,
  lightsOff,
  lightingPhase,
  reducedMotion,
  bookOpenedManually,
  onOpenCloud,
  onOpenQuantum,
  onOpenTerminal,
  onOpenOdisha,
  onToggleRadio,
  onOpenBeyond,
  radioPlaying,
}: DeskProps) {
  return (
    <group>
      <DeskEnvironment lightsOff={lightsOff} lightingPhase={lightingPhase} />
      <ArchitectLamp lightsOff={lightsOff} reducedMotion={reducedMotion} />
      <PrimaryMonitor
        reducedMotion={reducedMotion}
        lightsOff={lightsOff}
        onOpenTerminal={onOpenTerminal}
      />
      <SecondaryMonitor reducedMotion={reducedMotion} lightsOff={lightsOff} />
      <KeyboardAndMouse lightsOff={lightsOff} />
      <CozyAccessories reducedMotion={reducedMotion} />
      <SkillsBook3D telemetry={telemetry} bookOpenedManually={bookOpenedManually} />
      <ResumeSheet3D telemetry={telemetry} />
      <BusinessCard3D telemetry={telemetry} reducedMotion={reducedMotion} />
      <ServerRackAndDockerWhale onOpenCloud={onOpenCloud} reducedMotion={reducedMotion} />
      <BlochSphere3D onOpenQuantum={onOpenQuantum} reducedMotion={reducedMotion} />
      <KonarkWheelClock3D onOpenOdisha={onOpenOdisha} />
      <PattachitraPainting3D onOpenOdisha={onOpenOdisha} />
      <LoFiRadio3D
        radioPlaying={radioPlaying}
        onToggleRadio={onToggleRadio}
        reducedMotion={reducedMotion}
      />
      <BeyondCodeProps3D onOpenBeyond={onOpenBeyond} reducedMotion={reducedMotion} />
    </group>
  );
}
