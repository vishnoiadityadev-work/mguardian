import React, { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ShatteredShards({ shardsRef, progressObj = { value: 0 } }) {
  const count = 50;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Compute shard target vectors for all 3 phases
  const shardTransforms = useMemo(() => {
    const data = [];
    let seed = 777;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    // Safe anchor targets centered around the 3D emblem and right ambient area (keeping left text area x < -1.2 completely clear)
    const emblemTargets = [
      new THREE.Vector3(0.0, 2.4, -0.8),   // Top crown of emblem
      new THREE.Vector3(-0.6, 0.5, -1.0),  // Central left behind emblem
      new THREE.Vector3(0.8, 0.5, -0.8),   // Central right behind emblem
      new THREE.Vector3(0.0, -1.4, -0.8),  // Base of emblem
      new THREE.Vector3(1.6, 1.0, -1.2)    // Right ambient aura
    ];

    // Corporate gradient palette: #662d91 (purple) -> #4e79bc (blue) -> #41a0d2 (cyan)
    const colors = ['#662d91', '#5a53ab', '#4e79bc', '#468cc7', '#41a0d2', '#8b5cf6'];

    for (let i = 0; i < count; i++) {
      // 1. Initial position (Center of Fleur-de-lis logo at State 1)
      const homePos = new THREE.Vector3(
        2.2 + (random() - 0.5) * 1.4,
        0.2 + (random() - 0.5) * 2.0,
        (random() - 0.5) * 0.5
      );

      // 2. Chaos position (Exploded outward in Z, X, Y space)
      const angle = (i / count) * Math.PI * 2 + random();
      const radius = 3.5 + random() * 4.0;
      const chaosPos = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * 0.8,
        (random() - 0.5) * 5 + 2.0
      );

      // 3. Emblem Cluster Target position (Orbiting cleanly behind and around the emblem)
      const targetCenter = emblemTargets[i % emblemTargets.length];
      const orbitRadius = 0.6 + random() * 0.8;
      const orbitAngle = random() * Math.PI * 2;
      const nodePos = new THREE.Vector3(
        targetCenter.x + Math.cos(orbitAngle) * orbitRadius,
        targetCenter.y + Math.sin(orbitAngle) * orbitRadius * 0.7,
        targetCenter.z + (random() - 0.5) * 0.8
      );

      const color = new THREE.Color(colors[i % colors.length]);

      data.push({
        homePos,
        chaosPos,
        nodePos,
        color,
        rotSpeed: new THREE.Vector3(
          (random() - 0.5) * 3,
          (random() - 0.5) * 3,
          (random() - 0.5) * 3
        ),
        scale: 0.08 + random() * 0.14,
        rotCurrent: new THREE.Vector3(random() * Math.PI, random() * Math.PI, 0),
        orbitSpeed: 0.5 + random() * 0.9,
        orbitPhase: random() * Math.PI * 2
      });
    }
    return data;
  }, [count]);

  const shardGeometry = useMemo(() => {
    return new THREE.TetrahedronGeometry(0.35, 0);
  }, []);

  useFrame((state, delta) => {
    if (!shardsRef.current) return;

    const prog = progressObj.value; // 0 = Home, 1 = Chaos, 2 = Resolved Emblem Orbit
    const elapsedTime = state.clock.elapsedTime;

    shardTransforms.forEach((st, i) => {
      const curPos = new THREE.Vector3();
      if (prog <= 1) {
        curPos.lerpVectors(st.homePos, st.chaosPos, prog);
      } else {
        const factor = Math.min(1, prog - 1);
        curPos.lerpVectors(st.chaosPos, st.nodePos, factor);

        if (factor > 0.8) {
          curPos.x += Math.sin(elapsedTime * st.orbitSpeed + st.orbitPhase) * 0.06;
          curPos.y += Math.cos(elapsedTime * st.orbitSpeed * 0.8 + st.orbitPhase) * 0.06;
        }
      }

      if (prog > 0.05) {
        st.rotCurrent.x += st.rotSpeed.x * delta * Math.max(0.3, prog);
        st.rotCurrent.y += st.rotSpeed.y * delta * Math.max(0.3, prog);
      }

      dummy.position.copy(curPos);
      dummy.rotation.set(st.rotCurrent.x, st.rotCurrent.y, st.rotCurrent.z);

      const scaleMultiplier = prog < 0.02 ? 0.001 : prog <= 1 ? prog : 1;
      dummy.scale.setScalar(st.scale * scaleMultiplier);
      dummy.updateMatrix();

      shardsRef.current.setMatrixAt(i, dummy.matrix);
      shardsRef.current.setColorAt(i, st.color);
    });

    shardsRef.current.instanceMatrix.needsUpdate = true;
    if (shardsRef.current.instanceColor) {
      shardsRef.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <instancedMesh
      ref={shardsRef}
      args={[shardGeometry, null, count]}
      castShadow
      receiveShadow
    >
      <meshPhysicalMaterial
        color="#4e79bc"
        metalness={0.7}
        roughness={0.15}
        transmission={0.4}
        transparent={true}
        opacity={0.85}
        emissive="#662d91"
        emissiveIntensity={0.4}
        ior={1.4}
      />
    </instancedMesh>
  );
}
