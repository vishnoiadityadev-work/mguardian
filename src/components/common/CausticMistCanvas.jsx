import React, { useEffect, useRef } from 'react';

const VERT_SRC = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  uniform vec2 u_res;
  uniform float u_time;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_res, vec2(1.0));
    vec2 p = vec2((uv.x - 0.5) * (u_res.x / max(u_res.y, 1.0)), uv.y - 0.5);

    float t = u_time * 0.16;
    vec2 q = vec2(fbm(p * 1.45 + vec2(0.0, t)), fbm(p * 1.45 + vec2(3.1, -t * 0.8)));
    vec2 r = vec2(fbm(p * 1.7 + 2.2 * q + vec2(t * 0.6, 1.2)), fbm(p * 1.7 + 2.0 * q - vec2(1.8, t * 0.5)));

    float f = fbm(p * 1.35 + r);
    float ridge = pow(clamp(1.0 - abs(sin((f * 3.14159 * 1.8) + r.x * 2.4)), 0.0, 1.0), 3.6);
    float veil = smoothstep(0.28, 0.92, f) * 0.16;

    // Gentle bias toward right side & upper wisps so left typography keeps high contrast
    float focusMask = smoothstep(-0.35, 0.85, uv.x) * (0.45 + 0.55 * smoothstep(-0.1, 1.0, uv.y));
    float intensity = (ridge * 0.42 + veil) * (0.28 + 0.72 * focusMask);

    vec3 base = vec3(0.043, 0.045, 0.055);
    vec3 wisp = vec3(0.76, 0.80, 0.88);
    vec3 col = mix(base, wisp, clamp(intensity, 0.0, 0.46));

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Ambient flowing WebGL silk-caustic backdrop for the Meta-Morphosys closing CTA card.
 * Pauses automatically off-screen and renders a single calm frame for reduced motion.
 */
export default function CausticMistCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return undefined;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return undefined;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    const resLoc = gl.getUniformLocation(program, 'u_res');
    const timeLoc = gl.getUniformLocation(program, 'u_time');

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let inView = true;
    const start = performance.now();

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (nextW !== width || nextH !== height) {
        width = nextW;
        height = nextH;
        canvas.width = width;
        canvas.height = height;
      }
    };

    const draw = (seconds) => {
      syncSize();
      gl.viewport(0, 0, width, height);
      gl.useProgram(program);
      gl.enableVertexAttribArray(posLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(resLoc, width, height);
      gl.uniform1f(timeLoc, seconds);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    draw(2.4);
    if (reducedMotion) {
      return () => {
        gl.deleteBuffer(buf);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    }

    const tick = (now) => {
      if (inView) {
        draw(2.4 + (now - start) * 0.001);
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !rafId) rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.02 },
    );
    observer.observe(canvas);

    const resizeObs = new ResizeObserver(() => {
      if (!rafId) draw(2.4 + (performance.now() - start) * 0.001);
    });
    resizeObs.observe(canvas);

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObs.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} className="meta-cta-canvas" aria-hidden="true" />;
}
