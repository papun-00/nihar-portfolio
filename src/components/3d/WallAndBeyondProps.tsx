"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useHoverCursor } from "@/hooks/useHoverCursor";
import { createMountainPosterTexture, createPattachitraTexture } from "./textures";

/**
 * Konark Sun Temple Wheel Wall Clock displaying live real IST (Asia/Kolkata) time.
 */
export function KonarkWheelClock3D({
  onOpenOdisha,
}: {
  onOpenOdisha: (kind: "konark" | "pattachitra") => void;
}) {
  const [hovered, setHovered] = useState(false);
  useHoverCursor(hovered);
  const hourRef = useRef<THREE.Group>(null);
  const minRef = useRef<THREE.Group>(null);
  const secRef = useRef<THREE.Group>(null);
  const lastSecRef = useRef(-1);

  useFrame(() => {
    const wholeSec = Math.floor(Date.now() / 1000);
    if (wholeSec === lastSecRef.current) return;
    lastSecRef.current = wholeSec;

    const istOffsetMs = (5 * 60 + 30) * 60 * 1000;
    const istDate = new Date(wholeSec * 1000 + istOffsetMs);
    const hours = istDate.getUTCHours() % 12;
    const minutes = istDate.getUTCMinutes();
    const seconds = istDate.getUTCSeconds();

    if (secRef.current) {
      secRef.current.rotation.z = -(seconds / 60) * Math.PI * 2;
    }
    if (minRef.current) {
      minRef.current.rotation.z = -((minutes + seconds / 60) / 60) * Math.PI * 2;
    }
    if (hourRef.current) {
      hourRef.current.rotation.z = -((hours + minutes / 60) / 12) * Math.PI * 2;
    }
  });

  const spokes = [0, 1, 2, 3, 4, 5, 6, 7];

  return (
    <group
      position={[-0.96, 1.88, -1.36]}
      onClick={(e) => {
        e.stopPropagation();
        onOpenOdisha("konark");
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh>
        <torusGeometry args={[0.32, 0.032, 14, 48]} />
        <meshStandardMaterial
          color="#b98341"
          roughness={0.48}
          metalness={0.55}
          emissive={hovered ? "#f5a54a" : "#40220a"}
          emissiveIntensity={hovered ? 0.55 : 0.14}
        />
      </mesh>
      <mesh>
        <torusGeometry args={[0.24, 0.014, 10, 40]} />
        <meshStandardMaterial color="#8f5c28" roughness={0.55} metalness={0.45} />
      </mesh>
      <mesh position={[0, 0, -0.015]}>
        <circleGeometry args={[0.31, 36]} />
        <meshStandardMaterial color="#120e12" roughness={0.8} />
      </mesh>

      {spokes.map((idx) => (
        <mesh key={idx} rotation={[0, 0, (idx / 8) * Math.PI * 2]} position={[0, 0, 0.002]}>
          <boxGeometry args={[0.022, 0.6, 0.012]} />
          <meshStandardMaterial color="#c48e47" roughness={0.5} metalness={0.5} />
        </mesh>
      ))}

      <mesh position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.065, 0.025, 20]} />
        <meshStandardMaterial color="#d49c4e" roughness={0.35} metalness={0.7} />
      </mesh>

      <group ref={hourRef} position={[0, 0, 0.028]}>
        <mesh position={[0, 0.075, 0]}>
          <boxGeometry args={[0.02, 0.15, 0.008]} />
          <meshBasicMaterial color="#eef0f5" />
        </mesh>
      </group>
      <group ref={minRef} position={[0, 0, 0.034]}>
        <mesh position={[0, 0.105, 0]}>
          <boxGeometry args={[0.013, 0.21, 0.008]} />
          <meshBasicMaterial color="#f5a54a" />
        </mesh>
      </group>
      <group ref={secRef} position={[0, 0, 0.04]}>
        <mesh position={[0, 0.115, 0]}>
          <boxGeometry args={[0.006, 0.23, 0.006]} />
          <meshBasicMaterial color="#38e8ff" />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Framed Pattachitra-style Odisha wall painting.
 */
export function PattachitraPainting3D({
  onOpenOdisha,
}: {
  onOpenOdisha: (kind: "konark" | "pattachitra") => void;
}) {
  const [hovered, setHovered] = useState(false);
  useHoverCursor(hovered);
  const tex = useMemo(() => createPattachitraTexture(), []);

  useEffect(() => {
    return () => {
      tex.dispose();
    };
  }, [tex]);

  return (
    <group
      position={[2.02, 1.78, -1.36]}
      onClick={(e) => {
        e.stopPropagation();
        onOpenOdisha("pattachitra");
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <RoundedBox args={[0.72, 0.88, 0.045]} radius={0.012} smoothness={2}>
        <meshStandardMaterial
          color="#381d13"
          roughness={0.62}
          emissive={hovered ? "#f5a54a" : "#000000"}
          emissiveIntensity={hovered ? 0.28 : 0}
        />
      </RoundedBox>
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[0.62, 0.78]} />
        <meshStandardMaterial map={tex} roughness={0.78} />
      </mesh>
    </group>
  );
}

/**
 * "Beyond code" 3D props: Mountain poster on wall, brass compass on desk, and backpack beside desk.
 */
export function BeyondCodeProps3D({
  onOpenBeyond,
  reducedMotion,
}: {
  onOpenBeyond: () => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  useHoverCursor(hovered);
  const needleRef = useRef<THREE.Mesh>(null);
  const posterTex = useMemo(() => createMountainPosterTexture(), []);

  useEffect(() => {
    return () => {
      posterTex.dispose();
    };
  }, [posterTex]);

  useFrame(({ clock }) => {
    if (needleRef.current && !reducedMotion) {
      needleRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 1.1) * 0.28 + 0.4;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onOpenBeyond();
  };

  return (
    <group
      onClick={handleClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <group position={[0.42, 1.94, -1.36]}>
        <RoundedBox args={[0.64, 0.8, 0.04]} radius={0.01} smoothness={2}>
          <meshStandardMaterial
            color="#151b2b"
            roughness={0.5}
            emissive={hovered ? "#f5a54a" : "#000000"}
            emissiveIntensity={hovered ? 0.25 : 0}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.022]}>
          <planeGeometry args={[0.56, 0.72]} />
          <meshStandardMaterial map={posterTex} roughness={0.75} />
        </mesh>
      </group>

      <group position={[-1.46, 0.025, 0.76]}>
        <mesh>
          <cylinderGeometry args={[0.095, 0.095, 0.032, 24]} />
          <meshStandardMaterial
            color="#d49c4e"
            roughness={0.3}
            metalness={0.85}
            emissive={hovered ? "#f5a54a" : "#000000"}
            emissiveIntensity={hovered ? 0.35 : 0}
          />
        </mesh>
        <mesh position={[0, 0.017, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.078, 24]} />
          <meshStandardMaterial color="#f4ecdc" roughness={0.7} />
        </mesh>
        <mesh ref={needleRef} position={[0, 0.021, 0]}>
          <boxGeometry args={[0.012, 0.004, 0.11]} />
          <meshBasicMaterial color="#dc2626" />
        </mesh>
      </group>

      <group position={[-3.22, -0.58, 0.55]} rotation={[0, 0.42, 0.06]}>
        <RoundedBox args={[0.42, 0.58, 0.28]} radius={0.07} smoothness={2}>
          <meshStandardMaterial color="#2f4a3d" roughness={0.82} />
        </RoundedBox>
        <RoundedBox
          args={[0.34, 0.24, 0.08]}
          radius={0.04}
          smoothness={2}
          position={[0, -0.1, 0.15]}
        >
          <meshStandardMaterial color="#243a2f" roughness={0.85} />
        </RoundedBox>
      </group>
    </group>
  );
}
