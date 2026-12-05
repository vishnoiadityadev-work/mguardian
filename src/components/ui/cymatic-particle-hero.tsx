"use client";

import { useEffect, useRef, useState } from "react";

export const CYMATIC_DEMO_KEY = "guardian-cymatic-core";

export interface SliderRevolutionHeroProps {
  embedKey?: string;
  ariaLabel?: string;
  className?: string;
  placeholderClassName?: string;
}

const join = (...c: Array<string | false | undefined>) => c.filter(Boolean).join(" ");

const COLS = 85;
const ROWS = 80;
const PARTICLE_COUNT = COLS * ROWS; // 6,800 ordered mesh particles
const SHAPE_COUNT = 10;
const CYCLE_MS = 2000;
const MORPH_DURATION_MS = 950;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Generates ordered 3D mesh coordinates [-1, 1] for 10 crisp cymatic & geometric forms. */
function computeShapePoints(shapeIndex: number, out: Float32Array): void {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const u = (col + 0.5) / COLS;
    const v = (row + 0.5) / ROWS;

    // Fibonacci sphere coordinates for isotropic coverage without pole pinching
    const fibY = 1 - (2 * (i + 0.5)) / PARTICLE_COUNT;
    const fibR = Math.sqrt(Math.max(0, 1 - fibY * fibY));
    const fibTheta = i * goldenAngle;
    const sx = fibR * Math.cos(fibTheta);
    const sy = fibY;
    const sz = fibR * Math.sin(fibTheta);
    const fibPhi = Math.acos(Math.max(-1, Math.min(1, sy)));

    const theta = u * Math.PI * 2;
    const tubeAngle = v * Math.PI * 2;
    const idx = i * 3;

    let x = 0;
    let y = 0;
    let z = 0;

    switch (shapeIndex % SHAPE_COUNT) {
      case 0: {
        // Bloom: crisp cymatic multi-lobed organic sculpture on Fibonacci sphere
        const r =
          0.78 *
          (1 +
            0.26 * Math.sin(5 * fibTheta) * Math.sin(3 * fibPhi) +
            0.12 * Math.cos(6 * fibPhi));
        x = sx * r;
        y = sy * r * 0.94;
        z = sz * r;
        break;
      }
      case 1: {
        // Halo: crisp braided torus ring
        const R = 0.76;
        const tube = 0.24 + 0.045 * Math.sin(4 * theta + 2 * tubeAngle);
        x = (R + tube * Math.cos(tubeAngle)) * Math.cos(theta);
        y = tube * Math.sin(tubeAngle) + 0.12 * Math.sin(3 * theta);
        z = (R + tube * Math.cos(tubeAngle)) * Math.sin(theta);
        break;
      }
      case 2: {
        // Shell: ribbed logarithmic nautilus spiral
        const t = u * Math.PI * 3.1;
        const spiralR = 0.08 + 0.088 * t;
        const tubeR = 0.06 + 0.052 * t * (1 + 0.14 * Math.cos(8 * tubeAngle));
        x = (spiralR + tubeR * Math.cos(tubeAngle)) * Math.cos(t) * 0.72;
        y = tubeR * Math.sin(tubeAngle) * 0.88 + (u - 0.5) * 0.28;
        z = (spiralR + tubeR * Math.cos(tubeAngle)) * Math.sin(t) * 0.72;
        break;
      }
      case 3: {
        // Fold: ordered 3D wave/saddle mesh
        const gx = (u - 0.5) * 1.72;
        const gz = (v - 0.5) * 1.72;
        x = gx;
        y = 0.4 * Math.sin(gx * 3.2) * Math.cos(gz * 3.2);
        z = gz;
        break;
      }
      case 4: {
        // Cube: 6 ordered flat faces with crisp edges
        const perFace = Math.floor(PARTICLE_COUNT / 6);
        const face = Math.min(5, Math.floor(i / perFace));
        const local = i - face * perFace;
        const side = Math.ceil(Math.sqrt(perFace));
        const fu = ((local % side) / Math.max(1, side - 1) - 0.5) * 1.32;
        const fv = (Math.floor(local / side) / Math.max(1, side - 1) - 0.5) * 1.32;
        const h = 0.66;
        if (face === 0) { x = h; y = fu; z = fv; }
        else if (face === 1) { x = -h; y = fu; z = fv; }
        else if (face === 2) { x = fu; y = h; z = fv; }
        else if (face === 3) { x = fu; y = -h; z = fv; }
        else if (face === 4) { x = fu; y = fv; z = h; }
        else { x = fu; y = fv; z = -h; }
        break;
      }
      case 5: {
        // Pillar: fluted helical architectural column
        const h = (v - 0.5) * 1.62;
        const twist = h * 1.35;
        const r = 0.48 + 0.095 * Math.cos(12 * (theta + twist));
        x = r * Math.cos(theta);
        y = h;
        z = r * Math.sin(theta);
        break;
      }
      case 6: {
        // Mobius: crisp twisted 3D ribbon
        const halfW = (v - 0.5) * 0.56;
        const R = 0.76;
        const cosHalf = Math.cos(theta / 2);
        const sinHalf = Math.sin(theta / 2);
        x = (R + halfW * cosHalf) * Math.cos(theta);
        y = halfW * sinHalf * 1.35;
        z = (R + halfW * cosHalf) * Math.sin(theta);
        break;
      }
      case 7: {
        // Orbits: 3 tilted gyroscopic rings + dense Fibonacci core sphere
        const band = i % 4;
        if (band === 0) {
          const coreR = 0.34;
          x = sx * coreR;
          y = sy * coreR;
          z = sz * coreR;
        } else {
          const ringTheta = (Math.floor(i / 4) / (PARTICLE_COUNT / 4)) * Math.PI * 2;
          const tubeA = ((i % 24) / 24) * Math.PI * 2;
          const R = 0.56 + band * 0.14;
          const rTube = 0.035;
          const rx = (R + rTube * Math.cos(tubeA)) * Math.cos(ringTheta);
          const rz = (R + rTube * Math.cos(tubeA)) * Math.sin(ringTheta);
          const ry = rTube * Math.sin(tubeA);
          const tilt = band * 0.65;
          x = rx;
          y = ry * Math.cos(tilt) - rz * Math.sin(tilt);
          z = ry * Math.sin(tilt) + rz * Math.cos(tilt);
        }
        break;
      }
      case 8: {
        // Crystal: razor-sharp 8-face octahedron
        const l1 = Math.abs(sx) + Math.abs(sy) + Math.abs(sz) || 1;
        x = (sx / l1) * 0.94;
        y = (sy / l1) * 1.08;
        z = (sz / l1) * 0.94;
        break;
      }
      default: {
        // Torus Knot (3, 5)
        const p = 3;
        const q = 5;
        const r = 0.62 + 0.24 * Math.cos(q * theta);
        const tube = 0.125;
        x = (r + tube * Math.cos(tubeAngle)) * Math.cos(p * theta);
        y = 0.36 * Math.sin(q * theta) + tube * Math.sin(tubeAngle);
        z = (r + tube * Math.cos(tubeAngle)) * Math.sin(p * theta);
        break;
      }
    }

    out[idx] = x;
    out[idx + 1] = y;
    out[idx + 2] = z;
  }
}

export function SliderRevolutionHero({
  embedKey = CYMATIC_DEMO_KEY,
  ariaLabel = "Animated cymatic particle hero",
  className,
  placeholderClassName = "h-svh min-h-[700px]",
}: SliderRevolutionHeroProps) {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const shapes: Float32Array[] = [];
    for (let s = 0; s < SHAPE_COUNT; s++) {
      const arr = new Float32Array(PARTICLE_COUNT * 3);
      computeShapePoints(s, arr);
      shapes.push(arr);
    }

    const projX = new Float32Array(PARTICLE_COUNT);
    const projY = new Float32Array(PARTICLE_COUNT);
    const projZ = new Float32Array(PARTICLE_COUNT);
    const projLight = new Float32Array(PARTICLE_COUNT);
    const projScale = new Float32Array(PARTICLE_COUNT);
    const projHover = new Float32Array(PARTICLE_COUNT);
    const order = new Int32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) order[i] = i;

    let width = 1;
    let height = 1;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Track pointer across the whole hero section (expanded mouse area) for high-sensitivity hover
    const heroScope = canvas.closest(".site-hero") || canvas.parentElement || window;
    const pointer = {
      active: false,
      clientX: 0,
      clientY: 0,
      normX: 0,
      normY: 0,
      smoothNormX: 0,
      smoothNormY: 0,
      strength: 0,
    };

    const onPointerMove = (ev: Event) => {
      const e = ev as PointerEvent;
      const scopeRect =
        heroScope instanceof Element
          ? heroScope.getBoundingClientRect()
          : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
      pointer.active = true;
      pointer.clientX = e.clientX;
      pointer.clientY = e.clientY;
      pointer.normX = ((e.clientX - scopeRect.left) / Math.max(1, scopeRect.width) - 0.5) * 2;
      pointer.normY = ((e.clientY - scopeRect.top) / Math.max(1, scopeRect.height) - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    heroScope.addEventListener("pointermove", onPointerMove, { passive: true });
    heroScope.addEventListener("pointerleave", onPointerLeave);

    let isLight = document.documentElement.classList.contains("light");
    const themeObserver = new MutationObserver(() => {
      isLight = document.documentElement.classList.contains("light");
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let raf = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      if (Math.abs(rect.width - width) > 1 || Math.abs(rect.height - height) > 1) {
        resize();
      }
      const elapsed = Math.max(0, now - startTime);
      const totalCycle = prefersReduced ? 0 : elapsed / CYCLE_MS;
      const shapeIdx = Math.floor(totalCycle) % SHAPE_COUNT;
      const nextIdx = (shapeIdx + 1) % SHAPE_COUNT;
      const cycleFrac = totalCycle - Math.floor(totalCycle);
      const morphT = easeInOutCubic(Math.min(1, cycleFrac / (MORPH_DURATION_MS / CYCLE_MS)));

      const fromShape = shapes[shapeIdx];
      const toShape = shapes[nextIdx];

      // Smooth high-sensitivity mouse interpolation
      const targetNormX = pointer.active ? pointer.normX : 0;
      const targetNormY = pointer.active ? pointer.normY : 0;
      pointer.smoothNormX += (targetNormX - pointer.smoothNormX) * 0.16;
      pointer.smoothNormY += (targetNormY - pointer.smoothNormY) * 0.16;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.14;

      const localMouseX = pointer.clientX - rect.left;
      const localMouseY = pointer.clientY - rect.top;

      // Position sculpture cleanly on the right side on desktop, centered on narrow mobile
      const isWide = width >= 620;
      const cx = isWide ? width * 0.64 : width * 0.5;
      const cy = height * 0.5;
      const baseRadius = Math.min(width * (isWide ? 0.3 : 0.38), height * 0.36);

      const autoYaw = prefersReduced ? 0.48 : elapsed * 0.00046;
      const autoPitch = prefersReduced ? 0.28 : 0.28 + Math.sin(elapsed * 0.00033) * 0.12;
      const yaw = autoYaw + pointer.smoothNormX * 0.85;
      const pitch = autoPitch - pointer.smoothNormY * 0.62;

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const fov = 3.4;
      const hoverRadius = Math.max(160, baseRadius * 0.95);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3;
        const bx = fromShape[idx] + (toShape[idx] - fromShape[idx]) * morphT;
        const by = fromShape[idx + 1] + (toShape[idx + 1] - fromShape[idx + 1]) * morphT;
        const bz = fromShape[idx + 2] + (toShape[idx + 2] - fromShape[idx + 2]) * morphT;

        // Rotate Y then X
        const rx = bx * cosY - bz * sinY;
        const rz1 = bx * sinY + bz * cosY;
        const ry = by * cosP - rz1 * sinP;
        const rz = by * sinP + rz1 * cosP;

        const persp = fov / (fov - rz * 0.82);
        let sx = cx + rx * baseRadius * persp;
        let sy = cy + ry * baseRadius * persp;

        // 3D directional lighting for crisp sculptural depth
        const normLen = Math.hypot(rx, ry, rz) || 1;
        const ndl = (rx * 0.45 - ry * 0.65 + rz * 0.6) / normLen;

        // High-sensitivity interactive mouse repulsion & swirl
        let hoverEnergy = 0;
        if (pointer.strength > 0.01) {
          const dx = sx - localMouseX;
          const dy = sy - localMouseY;
          const dist = Math.hypot(dx, dy);
          if (dist < hoverRadius && dist > 0.001) {
            const falloff = 1 - dist / hoverRadius;
            const push = falloff * falloff * 58 * pointer.strength;
            const swirl = falloff * 20 * pointer.strength;
            sx += (dx / dist) * push - (dy / dist) * swirl;
            sy += (dy / dist) * push + (dx / dist) * swirl;
            hoverEnergy = falloff;
          }
        }

        projX[i] = sx;
        projY[i] = sy;
        projZ[i] = rz;
        projLight[i] = Math.max(0, Math.min(1, 0.45 + 0.55 * ndl));
        projScale[i] = persp;
        projHover[i] = hoverEnergy;
      }

      // Painter's algorithm depth sort (back to front)
      order.sort((a, b) => projZ[a] - projZ[b]);

      ctx.clearRect(0, 0, width, height);

      for (let k = 0; k < PARTICLE_COUNT; k++) {
        const i = order[k];
        const depthNorm = Math.max(0, Math.min(1, (projZ[i] + 1.15) / 2.3));
        const light = projLight[i];
        const hover = projHover[i];
        const size = (1.1 + depthNorm * 1.15 + hover * 1.35) * projScale[i];
        const alpha = (isLight ? 0.34 + depthNorm * 0.58 : 0.36 + depthNorm * 0.6) + hover * 0.2;

        if (isLight) {
          // Website royal blue -> cobalt -> bright cyan highlights
          const r = Math.round(24 + light * 36 + hover * 70);
          const g = Math.round(68 + light * 98 + hover * 95);
          const b = Math.round(196 + light * 55 + hover * 4);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(1, alpha)})`;
        } else {
          // Website electric blue -> sky cyan -> crisp ice highlight
          const r = Math.round(37 + light * 75 + hover * 110);
          const g = Math.round(99 + light * 105 + hover * 45);
          const b = Math.round(235 + light * 20);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(1, alpha)})`;
        }

        const half = size * 0.55;
        ctx.fillRect(projX[i] - half, projY[i] - half, size * 1.1, size * 1.1);
      }

      if (!prefersReduced) {
        raf = requestAnimationFrame(render);
      }
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObserver.disconnect();
      heroScope.removeEventListener("pointermove", onPointerMove);
      heroScope.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [mounted, embedKey]);

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      aria-busy={!mounted}
      className={join(!className?.includes("absolute") && "relative", "w-full", className)}
    >
      {!mounted ? (
        <div
          aria-hidden="true"
          className={join("w-full rounded-md bg-transparent", placeholderClassName)}
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block h-full w-full"
          style={{ background: "var(--hero-surface, transparent)" }}
        />
      )}
    </div>
  );
}

export default SliderRevolutionHero;
