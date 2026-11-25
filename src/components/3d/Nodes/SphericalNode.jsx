import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { Users, Calendar, Code } from 'lucide-react';

export default function SphericalNode({ type = 'people', position = [0, 0, 0], scale = 1, opacity = 1 }) {
  const outerSphereRef = useRef();
  const innerCoreRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (outerSphereRef.current) outerSphereRef.current.rotation.y += delta * 0.35;
    if (ringRef.current) ringRef.current.rotation.z -= delta * 0.45;
  });

  const getIcon = () => {
    switch (type) {
      case 'people':
        return <Users className="w-7 h-7 text-blue-600 stroke-[2.2]" />;
      case 'calendar':
        return <Calendar className="w-7 h-7 text-blue-600 stroke-[2.2]" />;
      case 'code':
        return <Code className="w-7 h-7 text-blue-600 stroke-[2.2]" />;
      default:
        return <Users className="w-7 h-7 text-blue-600 stroke-[2.2]" />;
    }
  };

  return (
    <group position={position} scale={scale} visible={opacity > 0.01}>
      {/* Outer Translucent Glass Sphere Shell */}
      <mesh ref={outerSphereRef}>
        <sphereGeometry args={[0.75, 32, 32]} />
        <meshPhysicalMaterial
          color="#93c5fd"
          transmission={0.8}
          transparent={true}
          opacity={0.85 * opacity}
          roughness={0.1}
          metalness={0.2}
          clearcoat={1}
          ior={1.4}
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh ref={innerCoreRef} scale={0.55}>
        <sphereGeometry args={[0.75, 32, 32]} />
        <meshStandardMaterial
          color="#2563eb"
          emissive="#38bdf8"
          emissiveIntensity={0.6 * opacity}
          transparent={true}
          opacity={0.85 * opacity}
        />
      </mesh>

      {/* Thin Glowing Cyan Orbit Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.0, 0.016, 16, 64]} />
        <meshBasicMaterial color="#38bdf8" transparent={true} opacity={0.75 * opacity} />
      </mesh>

      {/* Outline Icon Badge Centered Inside Node */}
      <Html center position={[0, 0, 0]} distanceFactor={8} transform>
        <div 
          className="w-13 h-13 rounded-full glass-node-badge flex items-center justify-center pointer-events-none transition-transform shadow-md"
          style={{ opacity }}
        >
          {getIcon()}
        </div>
      </Html>
    </group>
  );
}
