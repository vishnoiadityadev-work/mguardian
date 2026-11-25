import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import BRAND_LOGO_SVG from '../../../assets/guardian-emblem.svg?raw';
import { createEmblemGeometry } from './emblemGeometry';

export function FleurDeLisMesh({ position = [2.2, 0.2, 0], scale = 0.8, visible = true, currentState = 0 }) {
  const groupRef = useRef();
  const pivotGroupRef = useRef();

  const extrudeGeom = useMemo(() => createEmblemGeometry(BRAND_LOGO_SVG), []);

  useEffect(() => {
    return () => {
      extrudeGeom.dispose();
    };
  }, [extrudeGeom]);

  // Continuous 360° PURE HORIZONTAL Y-Axis Rotation ONLY IN HOME PAGE (currentState === 0)
  useFrame((state, delta) => {
    if (pivotGroupRef.current) {
      if (currentState === 0) {
        // Home Page: Continuous 360° Y-Axis spin from left to right with horizontal mouse interaction
        const mouseX = state.pointer ? state.pointer.x : 0;
        const baseSpeed = 0.45;
        const mouseSpeedBoost = mouseX * 0.35;
        pivotGroupRef.current.rotation.y += delta * (baseSpeed + mouseSpeedBoost);
      } else {
        // Other Pages (About, Services, Products, Careers): Angle logo facing inward towards the left / content
        pivotGroupRef.current.rotation.y = THREE.MathUtils.damp(
          pivotGroupRef.current.rotation.y,
          0.25,
          8,
          delta
        );
      }

      // Lock X and Z axes to ZERO across ALL states (No vertical tilt or roll)
      pivotGroupRef.current.rotation.x = THREE.MathUtils.damp(pivotGroupRef.current.rotation.x, 0, 8, delta);
      pivotGroupRef.current.rotation.z = THREE.MathUtils.damp(pivotGroupRef.current.rotation.z, 0, 8, delta);

      // Lock Y position to ZERO across ALL states (No vertical bobbing or floating movement)
      pivotGroupRef.current.position.y = 0;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale} visible={visible && (currentState === 0 || scale > 0.01)}>
      <group ref={pivotGroupRef}>
        {/* Outer Translucent Glass Refracting Mesh with per-vertex gradient colors */}
        <mesh geometry={extrudeGeom} castShadow receiveShadow>
          <meshPhysicalMaterial
            vertexColors={true}
            emissive="#312e81"
            emissiveIntensity={0.2}
            transmission={0.82}
            opacity={0.96}
            transparent={true}
            roughness={0.24}
            metalness={0.22}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            ior={1.52}
            thickness={1.4}
            reflectivity={0.9}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Inner Bevel Wireframe Highlight (Home page only to keep other slides clean behind tiles) */}
        <mesh geometry={extrudeGeom} scale={[1.015, 1.015, 0.95]} visible={currentState === 0}>
          <meshStandardMaterial
            color="#0ea5e9"
            emissive="#6b3ba7"
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.1}
            wireframe={true}
            transparent={true}
            opacity={0.25}
          />
        </mesh>
      </group>
    </group>
  );
}

export default FleurDeLisMesh;
