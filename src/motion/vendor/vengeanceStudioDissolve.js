import { Color, Mesh, PlaneGeometry, ShaderMaterial, Vector2 } from 'three';

// Radial dissolve adapted from VengeanceUI's Scroll Dissolve Reveal:
// https://github.com/Ashutoshx7/VengeanceUI/tree/ca561b522e990c29521c243b77dc6649e8666e8d
// Copyright (c) 2025-2026 Ashutoshx7. MIT. See public/LICENSE-vengeanceui.txt.
// Mguardian supplies existing scroll progress and two studio tones, rather than
// importing the example images, sticky scroll container, or a second canvas.
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, .98, 1.0);
  }
`;

const fragmentShader = `
  uniform vec2 uResolution;
  uniform float uDissolve;
  uniform vec3 uFront;
  uniform vec3 uBack;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < OCTAVES; i++) {
      value += amplitude * noise(p * frequency);
      amplitude *= 0.5;
      frequency *= 2.0;
    }
    return value;
  }

  float coverMask() {
    if (uDissolve <= 0.0) return 1.0;
    if (uDissolve >= 1.0) return 0.0;
    vec2 centeredUv = vUv - 0.5;
    float aspect = uResolution.x / uResolution.y;
    centeredUv.x *= aspect;
    float dist = length(centeredUv);
    float angle = atan(centeredUv.y, centeredUv.x + 0.00001);
    float noiseScale = 6.0;
    vec2 pixelatedUv = floor(vUv * uResolution / noiseScale) * noiseScale / uResolution;
    float blockNoise = fbm(pixelatedUv * 100.0) * 0.15;
    float angularNoise = fbm(vec2(angle * 5.0, 0.0)) * 0.15;
    float normalizedDist = (dist + blockNoise + angularNoise) / length(vec2(aspect * 0.5, 0.5));
    float dissolveThreshold = uDissolve * 1.5;
    return smoothstep(dissolveThreshold - 0.03, dissolveThreshold, normalizedDist);
  }

  void main() {
    vec3 light = mix(uBack, uFront, coverMask());
    vec2 offset = (vUv - vec2(.51, .53)) * vec2(1.0, .96);
    float alpha = (1.0 - smoothstep(.09, .49, length(offset))) * .42;
    gl_FragColor = vec4(light, alpha);
    #include <colorspace_fragment>
    gl_FragColor.rgb *= alpha;
  }
`;

export function makeStudioDissolve(width, height, compact) {
  const tones = ['#a88cdb', '#70bdd7', '#8b95e2'].map(tone => new Color(tone));
  const geometry = new PlaneGeometry(2, 2);
  const uniforms = {
    uResolution: { value: new Vector2(width, height) },
    uDissolve: { value: 0 },
    uFront: { value: tones[0] },
    uBack: { value: tones[1] },
  };
  const material = new ShaderMaterial({
    vertexShader, fragmentShader, uniforms,
    defines: { OCTAVES: compact ? 3 : 4 },
    depthWrite: false, depthTest: false, toneMapped: false,
  });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;

  return {
    mesh,
    update(progress) {
      const between = Math.max(0, Math.min(progress, 2));
      const left = between < 1 ? 0 : 1;
      uniforms.uFront.value = tones[left];
      uniforms.uBack.value = tones[left + 1];
      uniforms.uDissolve.value = between - left;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
