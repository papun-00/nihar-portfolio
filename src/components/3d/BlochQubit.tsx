"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useHoverCursor } from "@/hooks/useHoverCursor";

/**
 * Floating draggable 3D qubit / Bloch sphere above the desk.
 * Dragging rotates the state sphere; clicking opens the Quantum Computing card.
 */
export function BlochSphere3D({
  onOpenQuantum,
  reducedMotion,
}: {
  onOpenQuantum: () => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  useHoverCursor(hovered);
  const floatRef = useRef<THREE.Group>(null);
  const dragRef = useRef<THREE.Group>(null);
  const pointerStateRef = useRef({
    dragging: false,
    startX: 0,
    startY: 0,
    moved: 0,
  });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!pointerStateRef.current.dragging || !dragRef.current) return;
      const dx = e.clientX - pointerStateRef.current.startX;
      const dy = e.clientY - pointerStateRef.current.startY;
      pointerStateRef.current.startX = e.clientX;
      pointerStateRef.current.startY = e.clientY;
      pointerStateRef.current.moved += Math.abs(dx) + Math.abs(dy);

      dragRef.current.rotation.y += dx * 0.012;
      dragRef.current.rotation.x += dy * 0.012;
    };

    const onUp = () => {
      if (!pointerStateRef.current.dragging) return;
      const moved = pointerStateRef.current.moved;
      pointerStateRef.current.dragging = false;
      if (moved < 7) {
        onOpenQuantum();
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [onOpenQuantum]);

  useFrame(({ clock }, delta) => {
    if (!floatRef.current || !dragRef.current) return;
    if (!reducedMotion) {
      const t = clock.getElapsedTime();
      floatRef.current.position.y = 1.44 + Math.sin(t * 1.6) * 0.05;
      if (!pointerStateRef.current.dragging) {
        dragRef.current.rotation.y += delta * 0.42;
      }
    }
  });

  return (
    <group
      ref={floatRef}
      position={[1.38, 1.44, -0.05]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onPointerDown={(e) => {
        e.stopPropagation();
        pointerStateRef.current = {
          dragging: true,
          startX: e.clientX,
          startY: e.clientY,
          moved: 0,
        };
      }}
    >
      <group ref={dragRef}>
        <mesh>
          <sphereGeometry args={[0.23, 24, 24]} />
          <meshStandardMaterial
            color="#38e8ff"
            transparent
            opacity={hovered ? 0.24 : 0.14}
            roughness={0.2}
            emissive="#38e8ff"
            emissiveIntensity={hovered ? 0.55 : 0.22}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.235, 0.006, 10, 40]} />
          <meshBasicMaterial color={hovered ? "#f5a54a" : "#38e8ff"} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.235, 0.005, 10, 40]} />
          <meshBasicMaterial color="#4c8bf5" transparent opacity={0.75} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.235, 0.005, 10, 40]} />
          <meshBasicMaterial color="#4c8bf5" transparent opacity={0.75} />
        </mesh>

        <mesh position={[0, 0.235, 0]}>
          <sphereGeometry args={[0.024, 12, 12]} />
          <meshBasicMaterial color="#4ade80" />
        </mesh>
        <mesh position={[0, -0.235, 0]}>
          <sphereGeometry args={[0.024, 12, 12]} />
          <meshBasicMaterial color="#f5a54a" />
        </mesh>

        <group rotation={[0.48, 0.2, -0.55]}>
          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.009, 0.009, 0.18, 10]} />
            <meshBasicMaterial color="#f5a54a" />
          </mesh>
          <mesh position={[0, 0.19, 0]}>
            <coneGeometry args={[0.025, 0.055, 12]} />
            <meshBasicMaterial color="#ffd28a" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
