import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { PMREMGenerator } from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import ShieldMesh from './Shield/ShieldMesh';
import Pedestal from './Shield/Pedestal';
import ParticleDust from './Effects/ParticleDust';

function StudioLighting() {
  const get = useThree((state) => state.get);

  useLayoutEffect(() => {
    const { gl, scene } = get();
    const previousEnvironment = scene.environment;
    const previousIntensity = scene.environmentIntensity;
    const room = new RoomEnvironment();
    const generator = new PMREMGenerator(gl);
    let reflections;

    try {
      // Generate a small reflection map once, without a network request.
      reflections = generator.fromScene(room, 0.04, 0.1, 100, { size: 128 });
    } finally {
      room.dispose();
      generator.dispose();
    }

    scene.environment = reflections.texture;
    scene.environmentIntensity = 0.7;
    return () => {
      scene.environment = previousEnvironment;
      scene.environmentIntensity = previousIntensity;
      reflections.dispose();
    };
  }, [get]);

  return null;
}

function FirstFrame({ onReady, onFailure }) {
  const surface = useThree((state) => state.gl.domElement);
  const pending = useRef(0);
  const notified = useRef(false);

  useFrame(() => {
    if (notified.current || pending.current) return;
    pending.current = requestAnimationFrame(() => {
      notified.current = true;
      pending.current = 0;
      onReady();
    });
  });

  useEffect(() => () => {
    cancelAnimationFrame(pending.current);
    pending.current = 0;
  }, []);

  useEffect(() => {
    surface.addEventListener('webglcontextlost', onFailure);
    return () => surface.removeEventListener('webglcontextlost', onFailure);
  }, [surface, onFailure]);

  return null;
}

function FrameHeroScene() {
  const camera = useThree((state) => state.camera);
  const { width, height } = useThree((state) => state.size);

  useLayoutEffect(() => {
    // The original model and pedestal were offset to the right of a full-screen canvas.
    // Recenter the camera inside the art panel, with room for the base at narrow aspect ratios.
    camera.position.set(2.2, 0.15, Math.max(7.1, 6.2 * height / Math.max(1, width)));
    camera.lookAt(2.2, -0.36, 0);
    camera.updateMatrixWorld();
  }, [camera, width, height]);

  return null;
}

function configureRenderer({ gl }) {
  // Refraction is an off-screen pass; it does not need full canvas density.
  gl.transmissionResolutionScale = 0.5;
}

function DriveHeroScene({ running }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (!running) return;
    // Leave time for input and scroll between the glass scene's multipass draws.
    invalidate();
    const timer = window.setInterval(() => invalidate(), 33);
    return () => window.clearInterval(timer);
  }, [invalidate, running]);
  return null;
}

export default function MainCanvas({ renderScene, onReady, onFailure }) {
  return (
    <Canvas
      camera={{ fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
      dpr={[1, 1.25]}
      onCreated={configureRenderer}
      frameloop={renderScene ? 'demand' : 'never'}
    >
      <FrameHeroScene />
      <DriveHeroScene running={renderScene} />
      <StudioLighting />
      <ambientLight intensity={1.4} />
      <directionalLight position={[10, 15, 10]} intensity={2.0} />
      <pointLight position={[0, 3, 4]} color="#6b3ba7" intensity={4.5} />
      <pointLight position={[0, 0.6, 3]} color="#0ea5e9" intensity={3.5} />
      <pointLight position={[-5, -5, -5]} color="#3b82f6" intensity={2.0} />
      <ParticleDust />
      <Pedestal />
      <ShieldMesh />
      <FirstFrame onReady={onReady} onFailure={onFailure} />
    </Canvas>
  );
}
