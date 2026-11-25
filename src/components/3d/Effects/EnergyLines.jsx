import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function EnergyLines({ opacity = 0 }) {
  const lineGroupRef = useRef();

  // Create crisp line geometries connecting top-center Fleur-de-lis to 3 centered nodes + radial grid
  const linesData = useMemo(() => {
    const shieldPos = new THREE.Vector3(0, 2.5, 0);
    const nodeTargets = [
      new THREE.Vector3(-3.0, 0.6, 0),
      new THREE.Vector3(0.0, 0.6, 0),
      new THREE.Vector3(3.0, 0.6, 0)
    ];

    const geometries = [];

    // Direct network energy lines from Fleur-de-lis center to Nodes
    nodeTargets.forEach((target) => {
      const points = [
        shieldPos,
        new THREE.Vector3((shieldPos.x + target.x) * 0.5, (shieldPos.y + target.y) * 0.5 + 0.2, 0.2),
        target
      ];
      const curve = new THREE.CatmullRomCurve3(points);
      const curvePoints = curve.getPoints(32);
      const geo = new THREE.BufferGeometry().setFromPoints(curvePoints);
      geometries.push({ geo, isPrimary: true });
    });

    // Radial burst network lines around Fleur-de-lis emblem
    const radialCount = 20;
    let seed = 101;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let i = 0; i < radialCount; i++) {
      const angle = (i / radialCount) * Math.PI * 2;
      const length = 2.2 + random() * 1.8;
      const endPoint = new THREE.Vector3(
        shieldPos.x + Math.cos(angle) * length,
        shieldPos.y + Math.sin(angle) * length,
        (random() - 0.5) * 1.0
      );
      const points = [shieldPos, endPoint];
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      geometries.push({ geo, isPrimary: false });
    }

    return geometries;
  }, []);

  useFrame(() => {
    if (lineGroupRef.current) {
      lineGroupRef.current.children.forEach((child, idx) => {
        if (child.material) {
          child.material.opacity = (idx < 3 ? 0.85 : 0.35) * opacity;
        }
      });
    }
  });

  return (
    <group ref={lineGroupRef} visible={opacity > 0.01}>
      {linesData.map((item, index) => (
        <line key={index} geometry={item.geo}>
          <lineBasicMaterial
            color={item.isPrimary ? '#38bdf8' : '#60a5fa'}
            transparent={true}
            opacity={0}
            linewidth={item.isPrimary ? 1.5 : 1}
          />
        </line>
      ))}
    </group>
  );
}
