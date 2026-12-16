"use client";

import { useEffect, useRef, useState } from "react";

export const CYMATIC_DEMO_KEY = "guardian-concept-to-reality";

export interface SliderRevolutionHeroProps {
  embedKey?: string;
  variant?: "services" | "butterfly";
  targetMode?: "sphere" | "butterfly";
  imageSrc?: string;
  transitionPulse?: number;
  ariaLabel?: string;
  className?: string;
  placeholderClassName?: string;
}

const join = (...c: Array<string | false | undefined>) => c.filter(Boolean).join(" ");

const COLS = 80;
const ROWS = 70;
const PARTICLE_COUNT = COLS * ROWS; // 5,600 ordered particles for crisp HD 60fps morphing
const SHAPE_COUNT = 5;
const SPRITE_COUNT = 10;
const SPRITE_SIZE = 24;

function createDotSprites(lightMode: boolean): HTMLCanvasElement[] {
  const sprites: HTMLCanvasElement[] = [];
  for (let b = 0; b < SPRITE_COUNT; b++) {
    const t = b / (SPRITE_COUNT - 1);
    const c = document.createElement("canvas");
    c.width = SPRITE_SIZE;
    c.height = SPRITE_SIZE;
    const sctx = c.getContext("2d");
    if (sctx) {
      // Light mode uses deep royal/cobalt blue (#1D4ED8 -> #2563EB) for crisp contrast on white
      const r = lightMode ? Math.round(29 + t * 8) : Math.round(56 + t * 156);
      const g = lightMode ? Math.round(78 + t * 21) : Math.round(132 + t * 112);
      const bl = lightMode ? Math.round(216 + t * 19) : Math.round(238 + t * 17);
      const grad = sctx.createRadialGradient(
        SPRITE_SIZE / 2,
        SPRITE_SIZE / 2,
        0,
        SPRITE_SIZE / 2,
        SPRITE_SIZE / 2,
        SPRITE_SIZE / 2,
      );
      grad.addColorStop(0, `rgba(${r}, ${g}, ${bl}, 1)`);
      grad.addColorStop(0.68, `rgba(${r}, ${g}, ${bl}, 0.98)`);
      grad.addColorStop(0.86, `rgba(${r}, ${g}, ${bl}, 0.52)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${bl}, 0)`);
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
    }
    sprites.push(c);
  }
  return sprites;
}

// 70% fine dust particles, 30% slightly larger accent nodes
const PARTICLE_SCALES = new Float32Array(PARTICLE_COUNT);
const PARTICLE_STAGGER = new Float32Array(PARTICLE_COUNT);
const DISPERSION_OFFSETS = new Float32Array(PARTICLE_COUNT * 3);
for (let i = 0; i < PARTICLE_COUNT; i++) {
  const h = Math.sin(i * 91.345 + 0.7) * 43758.5453;
  const frac = h - Math.floor(h);
  PARTICLE_SCALES[i] = frac < 0.7 ? 0.72 + (frac / 0.7) * 0.24 : 1.24 + ((frac - 0.7) / 0.3) * 0.34;
  PARTICLE_STAGGER[i] = frac;

  // Subtle, controlled organic dust scatter for smooth mid-morph breathing & contact backdrop
  const u1 = Math.sin(i * 12.9898 + 1.1) * 43758.5453;
  const u2 = Math.sin(i * 78.233 + 2.3) * 29431.1923;
  const u3 = Math.sin(i * 39.425 + 3.7) * 18427.6191;
  const r1 = u1 - Math.floor(u1);
  const r2 = u2 - Math.floor(u2);
  const r3 = u3 - Math.floor(u3);
  const angle = r1 * Math.PI * 2;
  const radial = Math.pow(r2, 0.78) * 1.15;
  DISPERSION_OFFSETS[i * 3] = Math.cos(angle) * radial * 1.2;
  DISPERSION_OFFSETS[i * 3 + 1] = (r3 - 0.5) * 1.35 + Math.sin(angle) * radial * 0.35;
  DISPERSION_OFFSETS[i * 3 + 2] = Math.sin(angle) * radial * 0.7;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Generates ordered 3D mesh coordinates [-1, 1] representing The Guardian Corp's
 * "Concept to Reality" progression across Core Services:
 *   0: Concept Spark (Sphere)
 *   1: Business Consultation (3D Strategy Matrix / Prism)
 *   2: Project Management (Architectural High-Rise Building)
 *   3: IT Services (3D Software Browser & Code Interface)
 *   4: Project Finance (Stacked Currency Banknotes + Coin Emblem)
 */
function computeShapePoints(shapeIndex: number, out: Float32Array): void {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const fibY = 1 - (2 * (i + 0.5)) / PARTICLE_COUNT;
    const fibTheta = i * goldenAngle;

    const idx = i * 3;
    let x = 0;
    let y = 0;
    let z = 0;

    switch (shapeIndex % SHAPE_COUNT) {
      case 0: {
        // 01 Concept Spark: FoundersForge-style organic stippled 3D sphere
        const seedA = Math.sin(i * 12.9898) * 43758.5453;
        const seedB = Math.sin(i * 78.233 + 1.7) * 29431.1923;
        const j1 = seedA - Math.floor(seedA) - 0.5;
        const j2 = seedB - Math.floor(seedB) - 0.5;
        const theta = fibTheta + j1 * 0.48;
        const yRaw = Math.max(-1, Math.min(1, fibY + j2 * 0.045));
        const rShell = Math.sqrt(Math.max(0, 1 - yRaw * yRaw));
        const r = 0.86 + j1 * 0.045;
        x = rShell * Math.cos(theta) * r;
        y = yRaw * r;
        z = rShell * Math.sin(theta) * r;
        break;
      }

      case 1: {
        // 01 Our Core Services: Crisp Isometric 3x3 Modular Cube (edge & grid lines + subtle face stipple)
        const h = 0.62;
        const frac = i / PARTICLE_COUNT;
        let cx = 0;
        let cy = 0;
        let cz = 0;

        if (frac < 0.88) {
          // 12 outer edges + 24 internal 3x3 modular grid lines = 36 crisp lines across 6 faces
          const nTotal = Math.floor(PARTICLE_COUNT * 0.88);
          const lineIdx = i % 36;
          const t = (Math.floor(i / 36) / Math.max(1, Math.floor(nTotal / 36))) * 2 - 1;
          const pos = t * h;
          const third = h / 3;

          if (lineIdx < 12) {
            // 12 outer cube edges
            const axis = Math.floor(lineIdx / 4);
            const s1 = (lineIdx % 2 === 0 ? -1 : 1) * h;
            const s2 = ((lineIdx >> 1) % 2 === 0 ? -1 : 1) * h;
            if (axis === 0) { cx = pos; cy = s1; cz = s2; }
            else if (axis === 1) { cx = s1; cy = pos; cz = s2; }
            else { cx = s1; cy = s2; cz = pos; }
          } else {
            // 24 internal modular grid dividers on the 6 faces (4 lines per face)
            const gIdx = lineIdx - 12;
            const face = Math.floor(gIdx / 4);
            const sub = gIdx % 4;
            const offset = sub < 2 ? (sub === 0 ? -third : third) : (sub === 2 ? -third : third);
            const isVert = sub < 2;
            if (face === 0 || face === 1) {
              cx = face === 0 ? h : -h;
              cy = isVert ? pos : offset;
              cz = isVert ? offset : pos;
            } else if (face === 2 || face === 3) {
              cy = face === 2 ? h : -h;
              cx = isVert ? pos : offset;
              cz = isVert ? offset : pos;
            } else {
              cz = face === 4 ? h : -h;
              cx = isVert ? pos : offset;
              cy = isVert ? offset : pos;
            }
          }
        } else {
          // Light stipple across the 6 cube faces for 3D volume
          const start = Math.floor(PARTICLE_COUNT * 0.88);
          const local = i - start;
          const nTotal = PARTICLE_COUNT - start;
          const face = local % 6;
          const perFace = Math.max(1, Math.floor(nTotal / 6));
          const step = Math.floor(local / 6);
          const side = Math.max(2, Math.ceil(Math.sqrt(perFace)));
          const fu = ((step % side) / Math.max(1, side - 1) - 0.5) * (h * 1.9);
          const fv = (Math.floor(step / side) / Math.max(1, side - 1) - 0.5) * (h * 1.9);
          if (face === 0) { cx = h; cy = fu; cz = fv; }
          else if (face === 1) { cx = -h; cy = fu; cz = fv; }
          else if (face === 2) { cx = fu; cy = h; cz = fv; }
          else if (face === 3) { cx = fu; cy = -h; cz = fv; }
          else if (face === 4) { cx = fu; cy = fv; cz = h; }
          else { cx = fu; cy = fv; cz = -h; }
        }

        // Fixed isometric tilt (24 deg X, 14 deg Z) so 3 faces always read clearly
        const tiltX = 0.42;
        const tiltZ = 0.24;
        const y1 = cy * Math.cos(tiltX) - cz * Math.sin(tiltX);
        const z1 = cy * Math.sin(tiltX) + cz * Math.cos(tiltX);
        x = cx * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
        y = cx * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);
        z = z1;
        break;
      }

      case 2: {
        // 02 Company Profile & Strategic Goals: Stepped Architectural Tower + Ascending Growth Wave
        const frac = i / PARTICLE_COUNT;
        if (frac < 0.72) {
          // 3 stepped towers rendered with crisp architectural edges + horizontal floor tiers
          const nTotal = Math.floor(PARTICLE_COUNT * 0.72);
          const towerSpecs: [number, number, number, number, number, number, number][] = [
            // [cx, baseY, cz, w, h, d, floors]
            [0.0, 0.72, 0.0, 0.46, 1.44, 0.46, 11],     // Central spire tower
            [-0.46, 0.72, 0.06, 0.36, 0.86, 0.38, 6],   // Left mid-rise wing
            [0.44, 0.72, -0.04, 0.36, 1.06, 0.38, 8],   // Right executive wing
          ];
          const tIdx = i < nTotal * 0.52 ? 0 : i < nTotal * 0.76 ? 1 : 2;
          const [tcx, baseY, tcz, tw, th, td, floors] = towerSpecs[tIdx];
          const local = tIdx === 0 ? i : tIdx === 1 ? i - Math.floor(nTotal * 0.52) : i - Math.floor(nTotal * 0.76);
          const tTotal = tIdx === 0
            ? Math.floor(nTotal * 0.52)
            : tIdx === 1
              ? Math.floor(nTotal * 0.24)
              : nTotal - Math.floor(nTotal * 0.76);
          const topY = baseY - th;

          if (local < tTotal * 0.34) {
            // 4 crisp vertical corner pillars
            const corner = local % 4;
            const u = (local / Math.max(1, tTotal * 0.34));
            const sx = (corner % 2 === 0 ? -0.5 : 0.5) * tw;
            const sz = (corner < 2 ? -0.5 : 0.5) * td;
            x = tcx + sx;
            y = baseY - u * th;
            z = tcz + sz;
          } else {
            // Horizontal floor tier rings around the tower perimeter
            const fLocal = local - Math.floor(tTotal * 0.34);
            const fTotal = Math.max(1, tTotal - Math.floor(tTotal * 0.34));
            const floorIdx = fLocal % (floors + 1);
            const fy = baseY - (floorIdx / floors) * th;
            const p = (Math.floor(fLocal / (floors + 1)) / Math.max(1, Math.floor(fTotal / (floors + 1)))) * 4;
            const seg = Math.floor(p) % 4;
            const segT = p - Math.floor(p) - 0.5;
            if (seg === 0) { x = tcx + segT * tw; z = tcz + td * 0.5; }
            else if (seg === 1) { x = tcx + tw * 0.5; z = tcz + segT * td; }
            else if (seg === 2) { x = tcx + segT * tw; z = tcz - td * 0.5; }
            else { x = tcx - tw * 0.5; z = tcz + segT * td; }
            y = Math.max(topY, Math.min(baseY, fy));
          }
        } else {
          // Bold Ascending Growth Wave sweeping across the skyline
          const start = Math.floor(PARTICLE_COUNT * 0.72);
          const local = i - start;
          const total = PARTICLE_COUNT - start;
          const t = local / Math.max(1, total - 1);
          const band = ((local % 7) - 3) * 0.014;
          x = (t - 0.5) * 2.15;
          y = 0.68 - Math.pow(t, 1.75) * 1.38 + Math.sin(t * 7.5) * 0.03 + band;
          z = 0.42 + 0.14 * Math.sin(t * 4.5) + band;
        }
        break;
      }

      case 3: {
        // 03 Shape The Future / Who We Are: Clean FoundersForge-style Horizontal DNA Double Helix
        const frac = i / PARTICLE_COUNT;
        const lengthX = 2.95;
        const turns = 4.25 * Math.PI;
        const radius = 0.42;

        if (frac < 0.74) {
          // Two crisp, thick helical ribbons running horizontally across the viewport
          const total = Math.floor(PARTICLE_COUNT * 0.74);
          const strand = i % 2 === 0 ? 0 : Math.PI;
          const t = i / Math.max(1, total - 1);
          const angle = t * turns + strand;
          const hA = Math.sin(i * 19.31 + 0.4) * 43758.5453;
          const hB = Math.sin(i * 53.17 + 1.9) * 29431.1923;
          const rOffA = (hA - Math.floor(hA) - 0.5) * 0.068;
          const rOffB = (hB - Math.floor(hB) - 0.5) * 0.068;
          x = (t - 0.5) * lengthX + rOffA * 0.45;
          y = radius * Math.cos(angle) + rOffA;
          z = radius * Math.sin(angle) + rOffB;
        } else {
          // 18 clean vertical/radial rungs connecting the two helical strands
          const start = Math.floor(PARTICLE_COUNT * 0.74);
          const local = i - start;
          const total = PARTICLE_COUNT - start;
          const rungCount = 18;
          const rungIdx = local % rungCount;
          const rungT = (rungIdx + 0.5) / rungCount;
          const angle = rungT * turns;
          const bridgePos = (Math.floor(local / rungCount) / Math.max(1, Math.floor(total / rungCount))) * 2 - 1;
          const hR = Math.sin(i * 41.7 + 2.3) * 19384.23;
          const spread = (hR - Math.floor(hR) - 0.5) * 0.028;
          x = (rungT - 0.5) * lengthX + spread;
          y = radius * Math.cos(angle) * bridgePos + spread * 0.5;
          z = radius * Math.sin(angle) * bridgePos + spread * 0.5;
        }
        break;
      }

      default: {
        // 04 Group Companies & Cross-Border Programs: Crisp 3D Wireframe Globe + 5-Node Constellation
        const frac = i / PARTICLE_COUNT;
        if (frac < 0.54) {
          // Clean tilted 3D Globe (5 latitude parallels + 6 longitude meridians)
          const total = Math.floor(PARTICLE_COUNT * 0.54);
          const rGlobe = 0.68;
          let gx = 0;
          let gy = 0;
          let gz = 0;
          if (i % 2 === 0) {
            const latIdx = Math.floor(i / 2) % 5;
            const lat = ((latIdx + 1) / 6 - 0.5) * Math.PI * 0.85;
            const lon = (i / total) * Math.PI * 2 * 5;
            const rRing = rGlobe * Math.cos(lat);
            gx = rRing * Math.cos(lon);
            gy = rGlobe * Math.sin(lat);
            gz = rRing * Math.sin(lon);
          } else {
            const lonIdx = Math.floor(i / 2) % 6;
            const lon = (lonIdx / 6) * Math.PI;
            const lat = (i / total) * Math.PI * 2 * 6;
            gx = rGlobe * Math.cos(lat) * Math.cos(lon);
            gy = rGlobe * Math.sin(lat);
            gz = rGlobe * Math.cos(lat) * Math.sin(lon);
          }
          // Tilt globe 18 deg so poles and parallels read cleanly
          const tilt = 0.31;
          x = gx * Math.cos(tilt) - gy * Math.sin(tilt);
          y = gx * Math.sin(tilt) + gy * Math.cos(tilt);
          z = gz;
        } else {
          // 5 crisp Constellation Nodes orbiting the globe + connecting constellation beams
          const start = Math.floor(PARTICLE_COUNT * 0.54);
          const local = i - start;
          const total = PARTICLE_COUNT - start;
          const nodes: [number, number, number][] = [
            [0.98, -0.36, 0.24],
            [0.44, -0.86, -0.28],
            [-0.86, -0.48, 0.32],
            [-0.92, 0.5, -0.24],
            [0.68, 0.72, 0.28],
          ];
          if (local < total * 0.52) {
            const nodeIdx = local % 5;
            const [nx, ny, nz] = nodes[nodeIdx];
            const step = Math.floor(local / 5);
            const perNode = Math.max(1, Math.floor((total * 0.52) / 5));
            const fy = 1 - (2 * (step + 0.5)) / perNode;
            const theta = step * goldenAngle;
            const rShell = Math.sqrt(Math.max(0, 1 - fy * fy));
            const nr = 0.095;
            x = nx + nr * rShell * Math.cos(theta);
            y = ny + nr * fy;
            z = nz + nr * rShell * Math.sin(theta);
          } else {
            const edgeIdx = local % 5;
            const [x1, y1, z1] = nodes[edgeIdx];
            const [x2, y2, z2] = nodes[(edgeIdx + 1) % 5];
            const t = (local - total * 0.52) / Math.max(1, total * 0.48);
            x = x1 + (x2 - x1) * t;
            y = y1 + (y2 - y1) * t;
            z = z1 + (z2 - z1) * t;
          }
        }
        break;
      }
    }

    // Ultra-tight micro-jitter (±0.008) avoids grid aliasing while keeping shapes 100% crisp & identifiable
    if (shapeIndex >= 1) {
      const h1 = Math.sin(i * 12.9898 + shapeIndex) * 43758.5453;
      const h2 = Math.sin(i * 78.233 + shapeIndex * 2.1) * 29431.1923;
      const h3 = Math.sin(i * 39.425 + shapeIndex * 3.7) * 18427.6191;
      x += ((h1 - Math.floor(h1)) - 0.5) * 0.016;
      y += ((h2 - Math.floor(h2)) - 0.5) * 0.016;
      z += ((h3 - Math.floor(h3)) - 0.5) * 0.016;
    }

    out[idx] = x;
    out[idx + 1] = y;
    out[idx + 2] = z;
  }
}

/** Samples an opaque PNG/WebP silhouette on an ordered lattice into 3D butterfly points. */
function sampleButterflyGrid(img: HTMLImageElement): {
  points: Float32Array;
  shade: Float32Array;
  spineDist: Float32Array;
  count: number;
} {
  const gw = 132;
  const gh = 114;
  const off = document.createElement("canvas");
  off.width = gw;
  off.height = gh;
  const octx = off.getContext("2d");
  if (!octx) return { points: new Float32Array(0), shade: new Float32Array(0), spineDist: new Float32Array(0), count: 0 };

  octx.drawImage(img, 0, 0, gw, gh);
  const data = octx.getImageData(0, 0, gw, gh).data;

  const rawCoords: number[] = [];
  const rawShades: number[] = [];
  const rawSpines: number[] = [];

  for (let row = 0; row < gh; row++) {
    for (let col = 0; col < gw; col++) {
      const idx = (row * gw + col) * 4;
      const a = data[idx + 3];
      if (a > 95) {
        const nx = (col / (gw - 1) - 0.5) * 1.92;
        const ny = (row / (gh - 1) - 0.5) * 1.66;
        const lum = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;
        const dist = Math.abs(nx);
        const nz = lum * 0.16 - dist * 0.18;
        rawCoords.push(nx, ny, nz);
        rawShades.push(lum);
        rawSpines.push(dist);
      }
    }
  }

  const rawCount = rawShades.length;
  if (rawCount === 0) {
    return { points: new Float32Array(0), shade: new Float32Array(0), spineDist: new Float32Array(0), count: 0 };
  }

  // Pair cleanly without coordinate jitter so the butterfly silhouette stays razor-sharp HD
  const points = new Float32Array(PARTICLE_COUNT * 3);
  const shade = new Float32Array(PARTICLE_COUNT);
  const spineDist = new Float32Array(PARTICLE_COUNT);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const srcIdx = Math.floor(((i * 0.61803398875) % 1) * rawCount);
    const s3 = srcIdx * 3;
    const d3 = i * 3;
    points[d3] = rawCoords[s3];
    points[d3 + 1] = rawCoords[s3 + 1];
    points[d3 + 2] = rawCoords[s3 + 2];
    shade[i] = rawShades[srcIdx];
    spineDist[i] = rawSpines[srcIdx];
  }

  return {
    points,
    shade,
    spineDist,
    count: PARTICLE_COUNT,
  };
}

export function SliderRevolutionHero({
  embedKey = CYMATIC_DEMO_KEY,
  variant = "services",
  targetMode,
  imageSrc,
  transitionPulse = 0,
  ariaLabel = "Concept to Reality 3D progression",
  className,
  placeholderClassName = "h-svh min-h-[520px]",
}: SliderRevolutionHeroProps) {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const resolvedMode: "sphere" | "butterfly" =
    targetMode ?? (variant === "butterfly" ? "butterfly" : "sphere");
  const modeRef = useRef<"sphere" | "butterfly">(resolvedMode);
  modeRef.current = resolvedMode;
  const burstRef = useRef(0);

  useEffect(() => {
    if (transitionPulse > 0) burstRef.current = Math.max(burstRef.current, 0.35);
  }, [transitionPulse]);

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

    let butterflyData: ReturnType<typeof sampleButterflyGrid> | null = null;
    let activeImg = true;
    if (imageSrc) {
      const img = new Image();
      img.onload = () => {
        if (activeImg) butterflyData = sampleButterflyGrid(img);
      };
      img.src = imageSrc;
    }

    const maxPoints = PARTICLE_COUNT * 2;
    const projX = new Float32Array(maxPoints);
    const projY = new Float32Array(maxPoints);
    const projZ = new Float32Array(maxPoints);
    const projLight = new Float32Array(maxPoints);
    const projScale = new Float32Array(maxPoints);
    const projHover = new Float32Array(maxPoints);
    const order = new Int32Array(maxPoints);
    for (let i = 0; i < maxPoints; i++) order[i] = i;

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
    let sprites = createDotSprites(isLight);
    const themeObserver = new MutationObserver(() => {
      const nextLight = document.documentElement.classList.contains("light");
      if (nextLight !== isLight) {
        isLight = nextLight;
        sprites = createDotSprites(isLight);
      }
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let raf = 0;
    const startTime = performance.now();
    let prevTime = startTime;
    let morphMix = modeRef.current === "butterfly" ? 1 : 0;
    let smoothScrollEase = 0;
    let activeStage = 0;
    let fromStage = 0;
    let morphT = 1;
    let prevScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    let scrollVel = 0;
    let pendingStage = 0;
    let pendingSince = startTime;
    let lastFastAt = startTime - 1000;
    let lastVeryFastAt = startTime - 1000;

    const render = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      if (Math.abs(rect.width - width) > 1 || Math.abs(rect.height - height) > 1) {
        resize();
      }
      const dt = Math.min(48, Math.max(0, now - prevTime));
      prevTime = now;
      const elapsed = Math.max(0, now - startTime);
      burstRef.current *= 0.9;
      const burst = burstRef.current > 0.005 ? burstRef.current : 0;

      const wantsButterfly = modeRef.current === "butterfly" && butterflyData !== null;
      const targetMix = wantsButterfly ? 1 : 0;
      if (prefersReduced) {
        morphMix = targetMix;
      } else if (morphMix !== targetMix) {
        const step = dt / 820;
        morphMix = targetMix > morphMix ? Math.min(1, morphMix + step) : Math.max(0, morphMix - step);
      }
      const bMix = easeInOutCubic(morphMix);

      const targetNormX = pointer.active ? pointer.normX : 0;
      const targetNormY = pointer.active ? pointer.normY : 0;
      pointer.smoothNormX += (targetNormX - pointer.smoothNormX) * 0.16;
      pointer.smoothNormY += (targetNormY - pointer.smoothNormY) * 0.16;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.14;

      const localMouseX = pointer.clientX - rect.left;
      const localMouseY = pointer.clientY - rect.top;

      const isWide = width >= 620;
      const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
      const scrollPageProgress = prefersReduced
        ? 0
        : Math.max(0, Math.min(1, scrollY / Math.max(360, height * 0.65)));
      const targetScrollEase = easeInOutCubic(scrollPageProgress);
      const scrollDamp = prefersReduced ? 1 : 1 - Math.exp(-dt * 0.0065);
      smoothScrollEase += (targetScrollEase - smoothScrollEase) * scrollDamp;
      const scrollEase = smoothScrollEase;
      const effectiveBMix = bMix * (1 - scrollEase);

      // Shift smoothly from right side (0.68w) in Hero to exact center (0.50w) when scrolled
      const cx = width * (0.68 - 0.18 * scrollEase);
      const cy = height * (0.5 - 0.04 * effectiveBMix);
      const baseRadius =
        Math.min(
          width * (isWide ? 0.25 - 0.015 * effectiveBMix : 0.31),
          height * (isWide ? 0.34 : 0.28),
        ) *
        (1 + 0.18 * scrollEase);

      // Rotate strictly left-to-right and right-to-left (yaw only, zero vertical pitch tilt)
      const sphereYaw = prefersReduced ? 0 : Math.sin(elapsed * 0.00075) * 0.45;
      const butterflyYaw = prefersReduced ? 0 : Math.sin(elapsed * 0.001) * 0.34;
      const autoYaw = sphereYaw * (1 - effectiveBMix) + butterflyYaw * effectiveBMix;

      const yaw = autoYaw + pointer.smoothNormX * 0.58;
      const pitch = 0;

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const fov = 3.4;
      const hoverRadius = Math.max(150, baseRadius * 0.9);

      // Determine nearest section stage in DOM order (0:Sphere, 1:Cube, 2:Tower, 3:Globe, 4:Helix)
      const STAGE_ORDER = [0, 1, 2, 4, 3] as const;
      const dtSec = Math.max(0.004, dt / 1000);
      const instVel = Math.abs(scrollY - prevScrollY) / dtSec;
      prevScrollY = scrollY;
      if (instVel > scrollVel) {
        scrollVel += (instVel - scrollVel) * 0.48;
      } else {
        scrollVel *= Math.exp(-dt * 0.009);
      }

      if (scrollVel >= 1200) lastFastAt = now;
      if (scrollVel >= 2400) lastVeryFastAt = now;

      let targetStage = 0;
      if (effectiveBMix < 0.99 && typeof document !== "undefined" && scrollY > 60) {
        const svEl = document.getElementById("services");
        const abEl = document.getElementById("about");
        const grpEl = document.querySelector(".vertex-testimonials-section") || abEl?.querySelector(".mt-14");
        const carEl = document.getElementById("careers") || document.getElementById("guardian-story");

        const anchor = height * 0.42;
        const heroTop = 0 - scrollY;
        const svTop = svEl?.getBoundingClientRect().top ?? 99999;
        const abTop = abEl?.getBoundingClientRect().top ?? 99999;
        const grpTop = grpEl?.getBoundingClientRect().top ?? 99999;
        const carTop = carEl?.getBoundingClientRect().top ?? 99999;

        const pts = [heroTop, svTop, abTop, grpTop, carTop];
        for (let s = 0; s < pts.length; s++) {
          if (anchor >= pts[s] - height * 0.15) {
            targetStage = s;
          }
        }
      }

      if (targetStage !== pendingStage) {
        pendingStage = targetStage;
        pendingSince = now;
      }

      // Differentiate scroll speeds:
      // - Normal (<1200px/s): changes cleanly ~140ms after entering a section (does not stall while reading)
      // - Fast (1200–2399px/s): waits ~220ms after fast swipe before locking into destination
      // - Very fast (>=2400px/s): waits 400ms (0.4s) after fling so all skipped intermediate sections are bypassed
      const speedReady =
        now - lastVeryFastAt >= 400 &&
        now - lastFastAt >= 220 &&
        now - pendingSince >= 140;

      if (prefersReduced) {
        fromStage = targetStage;
        activeStage = targetStage;
        morphT = 1;
      } else {
        if (morphT < 1) {
          morphT = Math.min(1, morphT + dt / 820);
        } else if (targetStage !== activeStage && speedReady) {
          fromStage = activeStage;
          activeStage = targetStage;
          morphT = 0;
        }
      }

      const fromShape = shapes[STAGE_ORDER[fromStage]];
      const toShape = shapes[STAGE_ORDER[activeStage]];
      const shapeIdx = STAGE_ORDER[activeStage];

      // Dispersion is strictly animation-only during active morphing (0 -> 1); 0 when settled/stopped
      const disperse = prefersReduced ? 0 : Math.sin(morphT * Math.PI) * 0.42;

      const wavePhase = prefersReduced ? 0 : elapsed * 0.0018;
      const driftTime = prefersReduced ? 0 : elapsed * 0.0011;
      const flap = 0;
      const arc = Math.sin(effectiveBMix * Math.PI);

      const bPts = butterflyData?.points;
      const bShades = butterflyData?.shade;
      const bSpines = butterflyData?.spineDist;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3;
        const localT = prefersReduced || morphT >= 1
          ? 1
          : easeInOutCubic(Math.max(0, Math.min(1, morphT * 1.18 - PARTICLE_STAGGER[i] * 0.18)));
        const mx = fromShape[idx] + (toShape[idx] - fromShape[idx]) * localT;
        const my = fromShape[idx + 1] + (toShape[idx + 1] - fromShape[idx + 1]) * localT;
        const mz = fromShape[idx + 2] + (toShape[idx + 2] - fromShape[idx + 2]) * localT;
        const ripple = shapeIdx === 0 && morphT >= 1
          ? 1 + 0.024 * Math.sin(wavePhase + mx * 3.1 + my * 2.4)
          : 1;
        const driftAmp = scrollEase * 0.004 + disperse * 0.028;
        const shapeWeight = 1 - disperse * 0.18;
        const sx0 = mx * ripple * shapeWeight + DISPERSION_OFFSETS[idx] * disperse + Math.sin(driftTime + i * 0.13) * driftAmp;
        const sy0 = my * ripple * shapeWeight + DISPERSION_OFFSETS[idx + 1] * disperse + Math.cos(driftTime * 0.85 + i * 0.17) * driftAmp;
        const sz0 = mz * ripple * shapeWeight + DISPERSION_OFFSETS[idx + 2] * disperse + Math.sin(driftTime * 0.7 + i * 0.19) * driftAmp;

        let bx = sx0;
        let by = sy0;
        let bz = sz0;
        let lightVal = 0.5;

        if (effectiveBMix > 0 && bPts && bShades && bSpines) {
          const dist = bSpines[i];
          const tx = bPts[idx];
          const ty = bPts[idx + 1];
          const tz = bPts[idx + 2] + flap * dist * dist;
          // Smooth outward spiral curl mid-morph so the butterfly unfolds organically from the sphere
          const swirlAngle = (i % 7 - 3) * 0.35 * arc;
          const swirlAmp = arc * 0.2;
          bx = sx0 + (tx - sx0) * effectiveBMix + Math.cos(swirlAngle + i * 0.02) * swirlAmp;
          by = sy0 + (ty - sy0) * effectiveBMix + Math.sin(swirlAngle + i * 0.02) * swirlAmp;
          bz = sz0 + (tz - sz0) * effectiveBMix + ((i % 2 === 0 ? 1 : -1) * arc * 0.18);
          lightVal = bShades[i] * 0.9 + (1 - dist) * 0.15;
        }

        if (burst > 0) {
          bx *= 1 + burst * 0.25;
          by *= 1 + burst * 0.25;
          bz += (i % 2 === 0 ? burst : -burst) * 0.2;
        }

        const rx = bx * cosY - bz * sinY;
        const rz1 = bx * sinY + bz * cosY;
        const ry = by * cosP - rz1 * sinP;
        const rz = by * sinP + rz1 * cosP;

        const persp = fov / (fov - rz * 0.82);
        let sx = cx + rx * baseRadius * persp;
        let sy = cy + ry * baseRadius * persp;

        if (effectiveBMix < 0.99) {
          const normLen = Math.hypot(rx, ry, rz) || 1;
          const ndl = (rx * 0.45 - ry * 0.65 + rz * 0.6) / normLen;
          const sphereLight = 0.45 + 0.55 * ndl;
          lightVal = sphereLight * (1 - effectiveBMix) + lightVal * effectiveBMix;
        }

        let hoverEnergy = 0;
        if (pointer.strength > 0.01) {
          const dx = sx - localMouseX;
          const dy = sy - localMouseY;
          const distM = Math.hypot(dx, dy);
          if (distM < hoverRadius && distM > 0.001) {
            const falloff = 1 - distM / hoverRadius;
            const push = falloff * falloff * 52 * pointer.strength;
            const swirl = falloff * 18 * pointer.strength;
            sx += (dx / distM) * push - (dy / distM) * swirl;
            sy += (dy / distM) * push + (dx / distM) * swirl;
            hoverEnergy = falloff;
          }
        }

        projX[i] = sx;
        projY[i] = sy;
        projZ[i] = rz;
        projLight[i] = Math.max(0.12, Math.min(1, lightVal));
        projScale[i] = persp;
        projHover[i] = hoverEnergy;
      }

      const activeOrder = order.subarray(0, PARTICLE_COUNT);
      activeOrder.sort((a, b) => projZ[a] - projZ[b]);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";

      // Scale particle density and size subtly by screen width ONLY for the Hero oval sphere and butterfly
      const toIsHero = activeStage === 0 || effectiveBMix > 0.05 ? 1 : 0;
      const fromIsHero = fromStage === 0 ? 1 : 0;
      const heroWeight = morphT >= 1 ? toIsHero : fromIsHero + (toIsHero - fromIsHero) * morphT;
      const screenFactor = Math.max(0, Math.min(1, (width - 320) / 640));
      const densityRatio = 1 - heroWeight * (1 - screenFactor) * 0.58;
      const dotSizeScale = 1 - heroWeight * (1 - screenFactor) * 0.22;

      const sizeBoost = (1 + 0.12 * effectiveBMix) * dotSizeScale;
      for (let k = 0; k < PARTICLE_COUNT; k++) {
        const i = activeOrder[k];
        if (densityRatio < 0.999 && PARTICLE_STAGGER[i] > densityRatio) continue;
        const depthNorm = Math.max(0, Math.min(1, (projZ[i] + 1.15) / 2.3));
        const hover = projHover[i];
        const size = (2.55 + depthNorm * 1.95 + hover * 1.8) * projScale[i] * PARTICLE_SCALES[i] * sizeBoost;
        // Full-shape clarity: Z-depth opacity (0.45 back -> 0.95 front) without hollowing out the center of the shape
        const zDepthAlpha = 0.45 + Math.pow(depthNorm, 1.15) * 0.50;
        const alpha = Math.min(0.95, zDepthAlpha + hover * 0.15) * (1 - disperse * 0.28);
        const bucket = Math.min(
          SPRITE_COUNT - 1,
          Math.max(0, Math.floor((projLight[i] * 0.75 + hover * 0.35) * (SPRITE_COUNT - 1))),
        );
        const half = size * 0.5;
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprites[bucket], projX[i] - half, projY[i] - half, size, size);
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        raf = requestAnimationFrame(render);
      }
    };

    raf = requestAnimationFrame(render);

    return () => {
      activeImg = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObserver.disconnect();
      heroScope.removeEventListener("pointermove", onPointerMove);
      heroScope.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [mounted, embedKey, imageSrc]);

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
          style={{ background: "transparent" }}
        />
      )}
    </div>
  );
}

export default SliderRevolutionHero;
