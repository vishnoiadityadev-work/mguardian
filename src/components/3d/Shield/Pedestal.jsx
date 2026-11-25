import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Pedestal({ position = [2.2, -2.1, 0], opacity = 1 }) {
  const ringRef1 = useRef();
  const ringRef2 = useRef();
  const ringRef3 = useRef();

  useFrame((state, delta) => {
    if (ringRef1.current) ringRef1.current.rotation.z += delta * 0.4;
    if (ringRef2.current) ringRef2.current.rotation.z -= delta * 0.6;
    if (ringRef3.current) ringRef3.current.rotation.z += delta * 0.2;
  });

  return (
    <group position={position} visible={opacity > 0.01}>
      {/* Tier 1: Main Base Disc */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <cylinderGeometry args={[2.0, 2.2, 0.25, 64]} />
        <meshStandardMaterial
          color="#dbeafe"
          metalness={0.7}
          roughness={0.2}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Tier 2: Mid Disc */}
      <mesh position={[0, 0.2, 0]} receiveShadow>
        <cylinderGeometry args={[1.6, 1.8, 0.2, 64]} />
        <meshStandardMaterial
          color="#eff6ff"
          metalness={0.8}
          roughness={0.15}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Tier 3: Inner High-Glow Core */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[1.2, 1.3, 0.15, 64]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#2563eb"
          emissiveIntensity={0.6 * opacity}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Concentric Rotating Holographic Light Rings */}
      <mesh ref={ringRef1} position={[0, 0.45, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.4, 1.45, 64]} />
        <meshBasicMaterial
          color="#38bdf8"
          side={THREE.DoubleSide}
          transparent
          opacity={0.8 * opacity}
        />
      </mesh>

      <mesh ref={ringRef2} position={[0, 0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.7, 1.73, 64]} />
        <meshBasicMaterial
          color="#60a5fa"
          side={THREE.DoubleSide}
          transparent
          opacity={0.6 * opacity}
        />
      </mesh>

      <mesh ref={ringRef3} position={[0, 0.65, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.0, 2.02, 64]} />
        <meshBasicMaterial
          color="#93c5fd"
          side={THREE.DoubleSide}
          transparent
          opacity={0.4 * opacity}
        />
      </mesh>
    </group>
  );
}
