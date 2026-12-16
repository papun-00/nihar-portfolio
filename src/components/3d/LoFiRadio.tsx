"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useHoverCursor } from "@/hooks/useHoverCursor";

/**
 * Tabletop retro Lo-Fi Radio prop with play/pause state glow.
 */
export function LoFiRadio3D({
  radioPlaying,
  onToggleRadio,
  reducedMotion,
}: {
  radioPlaying: boolean;
  onToggleRadio: () => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  useHoverCursor(hovered);
  const dialMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    if (!dialMatRef.current) return;
    if (radioPlaying && !reducedMotion) {
      dialMatRef.current.emissiveIntensity = 1.4 + Math.sin(clock.getElapsedTime() * 6) * 0.35;
    } else {
      dialMatRef.current.emissiveIntensity = hovered ? 0.9 : radioPlaying ? 1.3 : 0.22;
    }
  });

  return (
    <group
      position={[-1.78, 0.14, 0.22]}
      rotation={[0, 0.36, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onToggleRadio();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <RoundedBox args={[0.46, 0.26, 0.22]} radius={0.025} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial
          color="#3b2316"
          roughness={0.58}
          emissive={hovered ? "#f5a54a" : "#000000"}
          emissiveIntensity={hovered ? 0.2 : 0}
        />
      </RoundedBox>

      <mesh position={[-0.1, 0, 0.112]}>
        <planeGeometry args={[0.2, 0.18]} />
        <meshStandardMaterial color="#171412" roughness={0.9} />
      </mesh>

      <mesh position={[0.11, 0.04, 0.112]}>
        <planeGeometry args={[0.14, 0.06]} />
        <meshStandardMaterial
          ref={dialMatRef}
          color="#ffe3b3"
          emissive="#f5a54a"
          emissiveIntensity={0.22}
        />
      </mesh>

      <mesh position={[0.075, -0.055, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.022, 0.022, 0.02, 16]} />
        <meshStandardMaterial color="#d49c4e" roughness={0.3} metalness={0.85} />
      </mesh>
      <mesh position={[0.145, -0.055, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.022, 0.022, 0.02, 16]} />
        <meshStandardMaterial color="#d49c4e" roughness={0.3} metalness={0.85} />
      </mesh>

      <mesh position={[-0.17, 0.27, -0.06]} rotation={[0, 0, 0.22]}>
        <cylinderGeometry args={[0.005, 0.007, 0.34, 8]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.25} metalness={0.9} />
      </mesh>
    </group>
  );
}
