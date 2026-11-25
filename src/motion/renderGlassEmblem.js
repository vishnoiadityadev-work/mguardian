import {
  ACESFilmicToneMapping, AmbientLight, DirectionalLight, DoubleSide, Group, Mesh, MeshPhysicalMaterial,
  MeshStandardMaterial, PerspectiveCamera, PMREMGenerator, PointLight, Scene, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import silhouette from '../assets/guardian-emblem.svg?raw';
import { createEmblemGeometry } from '../components/3d/Shield/emblemGeometry.js';
import { makeStudioDissolve } from './vendor/vengeanceStudioDissolve.js';

export function makeGlassEmblem(canvas, compact) {
  const gl = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
  gl.setSize(compact ? 300 : 480, compact ? 300 : 480, false);
  gl.toneMapping = ACESFilmicToneMapping;
  gl.outputColorSpace = SRGBColorSpace;
  gl.transmissionResolutionScale = .65;
  gl.debug.onShaderError = () => { throw new Error('The glass scene shader failed to link'); };

  const scene = new Scene();
  const background = makeStudioDissolve(canvas.width, canvas.height, compact);
  scene.add(background.mesh);
  const room = new RoomEnvironment();
  const generator = new PMREMGenerator(gl);
  const reflections = generator.fromScene(room, .04, .1, 100, { size: 128 });
  room.dispose();
  generator.dispose();
  scene.environment = reflections.texture;
  scene.environmentIntensity = .7;
  scene.add(new AmbientLight(0xffffff, 1.4));
  const key = new DirectionalLight(0xffffff, 2);
  key.position.set(10, 15, 10);
  scene.add(key);
  for (const [color, intensity, position] of [
    ['#6b3ba7', 4.5, [0, 3, 4]], ['#0ea5e9', 3.5, [0, .6, 3]], ['#3b82f6', 2, [-5, -5, -5]],
  ]) {
    const light = new PointLight(color, intensity);
    light.position.set(...position);
    scene.add(light);
  }

  // Original extruded mark and both of the earlier floating model's surfaces.
  const geometry = createEmblemGeometry(silhouette);
  const glass = new MeshPhysicalMaterial({
    vertexColors: true, emissive: '#312e81', emissiveIntensity: .2,
    transmission: .82, opacity: .96, transparent: true, roughness: .24, metalness: .22,
    clearcoat: 1, clearcoatRoughness: .05, ior: 1.52, thickness: 1.4, reflectivity: .9, side: DoubleSide,
  });
  const bevel = new MeshStandardMaterial({
    color: '#0ea5e9', emissive: '#6b3ba7', emissiveIntensity: .3,
    metalness: .8, roughness: .1, wireframe: true, transparent: true, opacity: .25,
  });
  const object = new Group();
  const wire = new Mesh(geometry, bevel);
  wire.scale.set(1.015, 1.015, .95);
  object.add(new Mesh(geometry, glass), wire);
  object.scale.setScalar(.8);
  object.position.set(2.2, .2, 0);
  scene.add(object);
  geometry.computeBoundingBox();
  const size = geometry.boundingBox.getSize(new Vector3());
  const camera = new PerspectiveCamera(45, 1, .1, 100);
  const distance = Math.max(size.x, size.y) * .8 / (2 * Math.tan(Math.PI / 8) * .81) + .55;

  return {
    draw(yaw, rise, light) {
      object.rotation.y = yaw;
      camera.position.set(2.2, .2 + rise, distance);
      camera.lookAt(2.2, .2, 0);
      background.update(light);
      gl.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      glass.dispose();
      bevel.dispose();
      background.dispose();
      reflections.dispose();
      gl.dispose();
    },
  };
}
