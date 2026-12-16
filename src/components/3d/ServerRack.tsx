"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useHoverCursor } from "@/hooks/useHoverCursor";

const SERVER_LED_DUMMY = new THREE.Object3D();

/**
 * 3D mini desk server rack with blinking LEDs and Docker whale toy on top.
 * Clicking opens the "Cloud & DevOps" panel.
 */
export function ServerRackAndDockerWhale({
  onOpenCloud,
  reducedMotion,
}: {
  onOpenCloud: () => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  useHoverCursor(hovered);
  const ledsRef = useRef<THREE.InstancedMesh>(null);
  const ledAccumRef = useRef(0);
  const ledCount = 12;

  const ledMeta = useMemo(() => {
    const arr: Array<{ x: number; y: number; color: string; speed: number; phase: number }> = [];
    const palette = ["#22c55e", "#38e8ff", "#f5a54a", "#22c55e"];
    for (let bay = 0; bay < 4; bay++) {
      for (let col = 0; col < 3; col++) {
        arr.push({
          x: -0.14 + col * 0.055,
          y: 0.22 - bay * 0.145,
          color: palette[(bay + col) % palette.length],
          speed: 2.2 + ((bay * 3 + col) % 5) * 1.1,
          phase: bay * 1.4 + col * 0.9,
        });
      }
    }
    return arr;
  }, []);

  useEffect(() => {
    const mesh = ledsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const c = new THREE.Color();
    ledMeta.forEach((led, idx) => {
      dummy.position.set(led.x, led.y, 0.205);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      c.set(led.color);
      mesh.setColorAt(idx, c);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [ledMeta]);

  useFrame(({ clock }, delta) => {
    const mesh = ledsRef.current;
    if (!mesh || reducedMotion) return;
    ledAccumRef.current += delta;
    if (ledAccumRef.current < 0.1) return;
    ledAccumRef.current = 0;

    const t = clock.getElapsedTime();
    ledMeta.forEach((led, idx) => {
      const pulse = Math.sin(t * led.speed + led.phase) > -0.25 ? 1 : 0.25;
      SERVER_LED_DUMMY.position.set(led.x, led.y, 0.205);
      SERVER_LED_DUMMY.scale.setScalar(pulse);
      SERVER_LED_DUMMY.updateMatrix();
      mesh.setMatrixAt(idx, SERVER_LED_DUMMY.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onOpenCloud();
  };

  return (
    <group
      position={[2.92, 0.36, 0.42]}
      rotation={[0, -0.38, 0]}
      onClick={handleClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Server Rack Chassis */}
      <RoundedBox args={[0.46, 0.72, 0.4]} radius={0.02} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial
          color="#101524"
          roughness={0.42}
          metalness={0.72}
          emissive={hovered ? "#38bdf8" : "#000000"}
          emissiveIntensity={hovered ? 0.22 : 0}
        />
      </RoundedBox>

      {/* 4 Server Bay Front Plates */}
      {[0.22, 0.075, -0.07, -0.215].map((yPos, idx) => (
        <mesh key={idx} position={[0, yPos, 0.195]}>
          <boxGeometry args={[0.4, 0.11, 0.015]} />
          <meshStandardMaterial color="#192136" roughness={0.5} metalness={0.6} />
        </mesh>
      ))}

      {/* Blinking Status LEDs */}
      <instancedMesh ref={ledsRef} args={[undefined, undefined, ledCount]}>
        <sphereGeometry args={[0.013, 8, 8]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      {/* Cute 3D Docker Whale Toy perched atop the rack */}
      <group position={[0, 0.44, 0.02]} rotation={[0, 0.18, 0]}>
        <RoundedBox args={[0.28, 0.14, 0.17]} radius={0.055} smoothness={4} castShadow>
          <meshStandardMaterial
            color="#2496ed"
            roughness={0.35}
            metalness={0.18}
            emissive={hovered ? "#38bdf8" : "#0b3f73"}
            emissiveIntensity={hovered ? 0.55 : 0.15}
          />
        </RoundedBox>
        <mesh position={[-0.17, 0.03, 0]} rotation={[0, 0, 0.5]}>
          <boxGeometry args={[0.09, 0.035, 0.12]} />
          <meshStandardMaterial color="#2496ed" roughness={0.35} />
        </mesh>
        <mesh position={[-0.04, 0.095, 0]}>
          <boxGeometry args={[0.055, 0.045, 0.075]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.35} />
        </mesh>
        <mesh position={[0.025, 0.095, 0]}>
          <boxGeometry args={[0.055, 0.045, 0.075]} />
          <meshStandardMaterial color="#f5a54a" roughness={0.35} />
        </mesh>
        <mesh position={[-0.008, 0.14, 0]}>
          <boxGeometry args={[0.055, 0.045, 0.075]} />
          <meshStandardMaterial color="#22d3ee" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}
