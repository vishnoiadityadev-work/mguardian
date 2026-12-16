"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

/* ------------------------------------------------------------------ */
/* Maths                                                               */
/* ------------------------------------------------------------------ */

type RGB = [number, number, number];
type Box = { x: number; y: number; w: number; h: number };
type Field = { cx: number; cy: number; rx: number; ry: number };
type Mode = "smoke" | "vortex" | "sand" | "burst" | "sweep" | "absorb";
type Blob = { rgb: RGB; a: number; fx: number; fy: number; fw: number; fh: number };
type Palette = { ink: RGB; page: RGB; blobs: Blob[] };

const MODES: Mode[] = ["smoke", "vortex", "sand", "burst", "sweep", "absorb"];
const TIMING = { hold: 5200, field: 320, travel: 1150 };

const LIGHT: Palette = {
  ink: [15, 23, 42],
  page: [248, 250, 252],
  blobs: [
    { rgb: [59, 130, 246], a: 0.25, fx: 0.04, fy: 0.08, fw: 0.62, fh: 0.78 },
    { rgb: [56, 189, 248], a: 0.22, fx: 0.44, fy: 0.22, fw: 0.54, fh: 0.7 },
    { rgb: [37, 99, 235], a: 0.18, fx: 0.2, fy: 0.44, fw: 0.44, fh: 0.56 },
  ],
};
const DARK: Palette = {
  ink: [248, 250, 252],
  page: [10, 10, 12],
  blobs: [
    { rgb: [59, 130, 246], a: 0.38, fx: 0.04, fy: 0.08, fw: 0.62, fh: 0.78 },
    { rgb: [56, 189, 248], a: 0.3, fx: 0.44, fy: 0.22, fw: 0.54, fh: 0.7 },
    { rgb: [29, 78, 216], a: 0.32, fx: 0.3, fy: 0.44, fw: 0.44, fh: 0.56 },
  ],
};

function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};
const ease = (t: number) => {
  const c = clamp(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};

function createModeBag(seed: number): () => Mode {
  const r = createRng(seed);
  let bag: Mode[] = [];
  let last: Mode | null = null;
  return () => {
    if (!bag.length) {
      bag = MODES.slice();
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      if (bag[bag.length - 1] === last) [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
    }
    last = bag.pop() as Mode;
    return last;
  };
}

function blobStrength(b: Blob, A: Box, x: number, y: number) {
  const bw = b.fw * A.w, bh = b.fh * A.h;
  const cx = A.x + b.fx * A.w + bw / 2, cy = A.y + b.fy * A.h + bh / 2;
  return Math.max(0, 1 - Math.hypot((x - cx) / (bw / 2), (y - cy) / (bh / 2))) * b.a;
}

function rimMask(A: Box, x: number, y: number) {
  const r = Math.hypot((x - (A.x + A.w / 2)) / (A.w / 2), (y - (A.y + A.h / 2)) / (A.h / 2));
  return r < 0.55 ? 1 : r >= 1 ? 0 : 1 - (r - 0.55) / 0.45;
}

function glowAt(pal: Palette, A: Box, x: number, y: number): { c: RGB; s: number } {
  let [r, g, b] = pal.page;
  let vis = 0;
  const m = rimMask(A, x, y);
  for (const bl of pal.blobs) {
    const s = blobStrength(bl, A, x, y) * m;
    r = mix(r, bl.rgb[0], s);
    g = mix(g, bl.rgb[1], s);
    b = mix(b, bl.rgb[2], s);
    vis = Math.max(vis, s);
  }
  return { c: [r, g, b], s: vis };
}

function sampleFieldPoint(pal: Palette, rand: () => number, f: Field, A: Box) {
  let best: { x: number; y: number; c: RGB; s: number } | null = null;
  for (let k = 0; k < 4; k++) {
    const a = rand() * 6.2832;
    const q = Math.pow(rand(), 0.6);
    const x = f.cx + Math.cos(a) * f.rx * q;
    const y = f.cy + Math.sin(a) * f.ry * q;
    const g = glowAt(pal, A, x, y);
    if (!best || g.s > best.s) best = { x, y, c: g.c, s: g.s };
  }
  return best as { x: number; y: number; c: RGB; s: number };
}

/* ------------------------------------------------------------------ */
/* Canvas engine                                                       */
/* ------------------------------------------------------------------ */

type Cell = {
  rx: number; ry: number; rw: number; rh: number; hx: number; hy: number; nx: number; ny: number;
  r1: number; r2: number; r3: number; size: number; fx: number; fy: number; fc: RGB; ic: RGB;
  lt: number; bend: number; pa: number;
};
type Phase = "text" | "dissolving" | "field" | "gathering";

export type ParticleBlock = {
  text: string;
  variant?: "eyebrow" | "heading" | "body";
};

function plan(mode: Mode, p: Cell, W: number) {
  switch (mode) {
    case "smoke": return { delay: (1 - clamp(p.ny)) * 0.35 + p.r3 * 0.25, bend: (p.r1 - 0.5) * 150 };
    case "vortex":
      return {
        delay: (Math.hypot(p.hx - W / 2, p.hy - 60) / Math.max(1, W)) * 0.9 + p.r3 * 0.15,
        bend: (p.r2 > 0.5 ? 1 : -1) * (90 + p.r1 * 140),
      };
    case "sand": return { delay: p.nx * 0.6 + p.r3 * 0.18, bend: (p.r1 - 0.5) * 60 };
    case "burst": return { delay: p.r3 * 0.1, bend: (p.r2 - 0.5) * 26 };
    case "sweep": return { delay: (1 - p.nx) * 0.6 + p.r3 * 0.18, bend: -(60 + p.r1 * 90) };
    default: return { delay: p.r1 * 0.55, bend: (p.r2 - 0.5) * 100 };
  }
}

function bowAt(a: [number, number], b: [number, number], bend: number, t: number) {
  const e = ease(t), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
  const bow = Math.sin(e * Math.PI) * bend;
  return [mix(a[0], b[0], e) + (-dy / L) * bow, mix(a[1], b[1], e) + (dx / L) * bow, e] as const;
}

const rgbStr = (a: RGB, b: RGB, t: number) => {
  const c = (i: number) => Math.max(0, Math.min(255, Math.round(mix(a[i], b[i], t))));
  return `rgb(${c(0)},${c(1)},${c(2)})`;
};

type Engine = {
  setActive: (on: boolean) => void;
  setBlocks: (blocks: ParticleBlock[], animateForm?: boolean) => void;
  triggerBreak: () => void;
  triggerForm: () => void;
  resize: () => void;
  destroy: () => void;
};

const INTRO_LEAD = 0.08;
const DEFAULT_FONT = 'Castoro, Georgia, "Times New Roman", serif';
const BODY_FONT = '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif';

function wrapText(o: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (!words.length) return [""];
  const out: string[] = [];
  let cur = words[0];
  for (let i = 1; i < words.length; i++) {
    const test = `${cur} ${words[i]}`;
    if (o.measureText(test).width <= maxW) cur = test;
    else {
      out.push(cur);
      cur = words[i];
    }
  }
  out.push(cur);
  return out;
}

function createEngine(
  cv: HTMLCanvasElement,
  initialBlocks: ParticleBlock[],
  pal: Palette,
  align: "left" | "center",
  fontFamily: string,
  autoCycle: boolean,
): Engine | null {
  const ctx = cv.getContext("2d");
  if (!ctx) return null;
  const textCv = document.createElement("canvas");
  const nextMode = createModeBag((Date.now() & 0xffff) ^ 0x5a5a);
  let blocks = initialBlocks;
  let W = 0, H = 0, dpr = 1;
  let field: Field = { cx: 0, cy: 0, rx: 0, ry: 0 };
  let box: Box = { x: 0, y: 0, w: 0, h: 0 };
  let parts: Cell[] = [];
  let phase: Phase = "gathering", mode: Mode = nextMode(), phaseStart = 0, raf = 0, timer = 0;
  let intro = true, active = true, destroyed = false;

  function reroll() {
    const r = createRng((Math.random() * 1e9) | 0);
    for (const p of parts) { const q = sampleFieldPoint(pal, r, field, box); p.fx = q.x; p.fy = q.y; p.fc = q.c; }
  }

  function build() {
    W = cv.clientWidth; H = cv.clientHeight;
    if (W <= 0 || H <= 0) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr));
    textCv.width = cv.width; textCv.height = cv.height;
    ctx!.setTransform(1, 0, 0, 1, 0, 0);

    const o = textCv.getContext("2d") as CanvasRenderingContext2D;
    o.setTransform(dpr, 0, 0, dpr, 0, 0);
    o.clearRect(0, 0, W, H);
    o.textAlign = align;
    o.textBaseline = "middle";

    const maxW = Math.max(160, W - 8);
    const headMaxW = W < 500 ? Math.max(195, Math.round(W * 0.62)) : maxW;
    let headFs = W >= 500 ? 52 : Math.max(32, Math.round(W * 0.095));
    const bodyFs = W >= 480 ? 17 : 15;
    const eyeFs = 14;

    type DrawnLine = { text: string; font: string; fill: string; lineH: number; gapAfter: number };
    let layout: DrawnLine[] = [];
    let totalH = 0;

    // Fit heading size dynamically so the full block fits inside canvas bounds cleanly
    for (; headFs >= 22; headFs -= 2) {
      layout = [];
      totalH = 0;
      blocks.forEach((blk, idx) => {
        const variant = blk.variant ?? "heading";
        const isLast = idx === blocks.length - 1;
        if (variant === "eyebrow") {
          const font = `600 ${eyeFs}px ${BODY_FONT}`;
          o.font = font;
          const wrapped = wrapText(o, blk.text, maxW);
          const lineH = 20;
          wrapped.forEach((line, li) => {
            const gapAfter = li === wrapped.length - 1 && !isLast ? 8 : 0;
            layout.push({ text: line, font, fill: "rgb(59,130,246)", lineH, gapAfter });
            totalH += lineH + gapAfter;
          });
        } else if (variant === "body") {
          const font = `400 ${bodyFs}px ${BODY_FONT}`;
          o.font = font;
          const wrapped = wrapText(o, blk.text, Math.min(maxW, 520));
          const lineH = Math.round(bodyFs * 1.52);
          wrapped.forEach((line, li) => {
            const gapAfter = li === wrapped.length - 1 && !isLast ? 14 : 0;
            layout.push({ text: line, font, fill: `rgba(${pal.ink.join(",")},0.78)`, lineH, gapAfter });
            totalH += lineH + gapAfter;
          });
        } else {
          const font = `400 ${headFs}px ${fontFamily}`;
          o.font = font;
          const wrapped = wrapText(o, blk.text, headMaxW);
          const lineH = Math.round(headFs * 1.08);
          wrapped.forEach((line, li) => {
            const gapAfter = li === wrapped.length - 1 && !isLast ? 14 : 0;
            layout.push({ text: line, font, fill: `rgba(${pal.ink.join(",")},0.97)`, lineH, gapAfter });
            totalH += lineH + gapAfter;
          });
        }
      });
      if (totalH <= H - 8) break;
    }

    const startY = Math.max(4, (H - totalH) / 2);
    let cursorY = startY;
    const lx = align === "left" ? 2 : W / 2;
    for (const item of layout) {
      o.font = item.font;
      o.fillStyle = item.fill;
      o.fillText(item.text, lx, cursorY + item.lineH / 2);
      cursorY += item.lineH + item.gapAfter;
    }

    box = { x: 0, y: 0, w: W, h: H };
    field = { cx: W * 0.48, cy: H / 2, rx: Math.min(500, W * 0.5), ry: Math.min(260, H * 0.48) };

    const d = o.getImageData(0, 0, cv.width, cv.height).data;
    let cs = Math.max(2, Math.round(2.8 * dpr));
    let pts: number[][];
    for (; ;) {
      pts = [];
      for (let y = 0; y < cv.height; y += cs) for (let x = 0; x < cv.width; x += cs) {
        const w = Math.min(cs, cv.width - x), h = Math.min(cs, cv.height - y);
        let hit = false;
        let sr = pal.ink[0], sg = pal.ink[1], sb = pal.ink[2];
        for (let yy = y; yy < y + h && !hit; yy++) {
          for (let xx = x; xx < x + w; xx++) {
            const off = (yy * cv.width + xx) * 4;
            if (d[off + 3] > 28) {
              hit = true;
              sr = d[off];
              sg = d[off + 1];
              sb = d[off + 2];
              break;
            }
          }
        }
        if (hit) pts.push([x, y, w, h, 0, 0, sr, sg, sb]);
      }
      if (pts.length <= 3200) break;
      cs++;
    }
    let minX = 1e9, maxX = -1e9;
    for (const p of pts) {
      p[4] = (p[0] + p[2] / 2) / dpr; p[5] = (p[1] + p[3] / 2) / dpr;
      if (p[4] < minX) minX = p[4];
      if (p[4] > maxX) maxX = p[4];
    }
    const r = createRng(7);
    parts = pts.map((p) => {
      const u = r(), size = u < 0.62 ? 1.0 + r() * 0.75 : u < 0.9 ? 1.7 + r() * 1.2 : 2.8 + r() * 2.2;
      return {
        rx: p[0], ry: p[1], rw: p[2], rh: p[3], hx: p[4], hy: p[5],
        nx: (p[4] - minX) / Math.max(1, maxX - minX),
        ny: clamp((p[5] - startY) / Math.max(1, totalH)),
        r1: r(), r2: r(), r3: r(), size,
        fx: 0, fy: 0, fc: [0, 0, 0] as RGB,
        ic: [p[6], p[7], p[8]] as RGB,
        lt: 0, bend: 0, pa: 0,
      };
    });
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    reroll();
  }

  function drawRealText() {
    const c = ctx as CanvasRenderingContext2D;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
    c.globalAlpha = 1; c.drawImage(textCv, 0, 0); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame(now: number) {
    raf = 0;
    const c = ctx as CanvasRenderingContext2D;
    const lead = intro && phase === "gathering" ? INTRO_LEAD : 0;
    const travelMs = autoCycle ? TIMING.travel : phase === "dissolving" ? 360 : 680;
    const prog = clamp((now - phaseStart) / travelMs + lead), out = phase === "dissolving";
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
    for (const p of parts) {
      const pl = plan(mode, p, W), lt = clamp((prog - pl.delay * 0.55) / 0.45);
      p.lt = lt; p.bend = pl.bend;
      p.pa = out ? 1 - smooth(lt / 0.18) : smooth((lt - 0.82) / 0.18);
      if (p.pa <= 0.002) continue;
      c.globalAlpha = p.pa; c.drawImage(textCv, p.rx, p.ry, p.rw, p.rh, p.rx, p.ry, p.rw, p.rh);
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const p of parts) {
      const lt = p.lt;
      if (lt <= 0 || lt >= 1) continue;
      const a: [number, number] = out ? [p.hx, p.hy] : [p.fx, p.fy];
      const b: [number, number] = out ? [p.fx, p.fy] : [p.hx, p.hy];
      const q = bowAt(a, b, out ? p.bend : -p.bend, lt), e = out ? q[2] : 1 - q[2];
      let alpha = 0.1 + 0.9 * (1 - smooth((e - 0.45) / 0.55));
      alpha *= out ? 1 - smooth((lt - 0.85) / 0.15) : smooth(lt / 0.15) * (1 - p.pa);
      if (alpha <= 0.004) continue;
      c.globalAlpha = Math.min(1, alpha); c.fillStyle = rgbStr(p.ic, p.fc, smooth(e / 0.6));
      c.beginPath(); c.arc(q[0], q[1], (p.size * mix(1, 1.7, smooth(e))) / 2, 0, 6.2832); c.fill();
    }
    c.globalAlpha = 1;
    if (prog < 1) raf = requestAnimationFrame(frame); else advance();
  }

  function stopWork() { clearTimeout(timer); cancelAnimationFrame(raf); raf = 0; }

  function enter(next: Phase) {
    phase = next; phaseStart = performance.now(); stopWork();
    if (!active || destroyed) return;
    if (next === "text") {
      intro = false;
      drawRealText();
      if (autoCycle) timer = window.setTimeout(advance, TIMING.hold);
    } else if (next === "field") {
      ctx!.setTransform(1, 0, 0, 1, 0, 0); ctx!.clearRect(0, 0, cv.width, cv.height); ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (autoCycle) timer = window.setTimeout(advance, TIMING.field);
    } else {
      if (next === "dissolving") { mode = nextMode(); reroll(); }
      frame(performance.now());
    }
  }
  function advance() {
    if (!autoCycle && phase === "gathering") {
      enter("text");
      return;
    }
    if (!autoCycle && phase === "dissolving") {
      enter("field");
      return;
    }
    enter(phase === "text" ? "dissolving" : phase === "dissolving" ? "field" : phase === "field" ? "gathering" : "text");
  }

  build();
  enter("gathering");
  return {
    setActive(on) {
      if (on === active || destroyed) return;
      active = on;
      if (on) enter(phase); else stopWork();
    },
    setBlocks(nextBlocks, animateForm = true) {
      if (destroyed) return;
      blocks = nextBlocks;
      stopWork();
      build();
      if (animateForm) {
        intro = true;
        mode = nextMode();
        reroll();
        enter("gathering");
      } else {
        enter("text");
      }
    },
    triggerBreak() {
      if (destroyed) return;
      intro = false;
      enter("dissolving");
    },
    triggerForm() {
      if (destroyed) return;
      intro = true;
      mode = nextMode();
      reroll();
      enter("gathering");
    },
    resize() {
      if (destroyed) return;
      stopWork(); build();
      if (active) enter(phase); else if (phase === "text") drawRealText();
    },
    destroy() { destroyed = true; active = false; stopWork(); },
  };
}

/* ------------------------------------------------------------------ */
/* React component                                                     */
/* ------------------------------------------------------------------ */

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduce(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduce;
}

function useIsDark() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const root = document.documentElement;
    const read = () => {
      setDark(!root.classList.contains("light") && root.dataset.theme !== "light");
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => { mo.disconnect(); };
  }, []);
  return dark;
}

const css = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

export interface ParticleTitleProps {
  text?: string;
  lines?: string[];
  blocks?: ParticleBlock[];
  align?: "left" | "center";
  theme?: "auto" | "light" | "dark";
  fontFamily?: string;
  as?: "h1" | "h2";
  id?: string;
  phase?: "idle" | "breaking" | "forming";
  autoCycle?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function ParticleTitle({
  text = "What will you create today?",
  lines,
  blocks,
  align = "center",
  theme = "auto",
  fontFamily = DEFAULT_FONT,
  as: Heading = "h2",
  id,
  phase = "idle",
  autoCycle = true,
  className = "",
  style,
}: ParticleTitleProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const reduce = usePrefersReducedMotion();
  const osDark = useIsDark();
  const dark = theme === "dark" ? true : theme === "light" ? false : osDark;
  const pal = dark ? DARK : LIGHT;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Engine | null>(null);

  const resolvedBlocks: ParticleBlock[] =
    blocks && blocks.length
      ? blocks
      : (lines && lines.length ? lines : [text]).map((l) => ({ text: l, variant: "heading" }));
  const blockKey = resolvedBlocks.map((b) => `${b.variant ?? "heading"}:${b.text}`).join("||");
  const latestBlocksRef = useRef(resolvedBlocks);
  latestBlocksRef.current = resolvedBlocks;
  const mountedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!mounted || reduce || !cv) return;
    mountedKeyRef.current = blockKey;
    const engine = createEngine(cv, latestBlocksRef.current, dark ? DARK : LIGHT, align, fontFamily, autoCycle);
    if (!engine) return;
    engineRef.current = engine;
    let visible = true;
    let size = `${cv.clientWidth}x${cv.clientHeight}`;
    const sync = () => engine.setActive(visible && !document.hidden);
    const io = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      sync();
    });
    io.observe(cv);
    let rz = 0;
    const ro = new ResizeObserver(() => {
      const next = `${cv.clientWidth}x${cv.clientHeight}`;
      if (next === size) return;
      size = next;
      clearTimeout(rz);
      rz = window.setTimeout(() => engine.resize(), 200);
    });
    ro.observe(cv);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      document.removeEventListener("visibilitychange", sync);
      clearTimeout(rz);
      io.disconnect();
      ro.disconnect();
      engine.destroy();
      engineRef.current = null;
    };
  }, [mounted, reduce, dark, align, fontFamily, autoCycle]);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (mountedKeyRef.current !== blockKey) {
      mountedKeyRef.current = blockKey;
      engine.setBlocks(latestBlocksRef.current, true);
      return;
    }
    if (phase === "breaking") engine.triggerBreak();
    else if (phase === "forming") engine.triggerForm();
  }, [blockKey, phase]);

  const showCanvas = mounted && !reduce;
  const headingBlock = resolvedBlocks.find((b) => (b.variant ?? "heading") === "heading");
  const eyebrowBlock = resolvedBlocks.find((b) => b.variant === "eyebrow");
  const bodyBlocks = resolvedBlocks.filter((b) => b.variant === "body");

  return (
    <div className={`relative isolate w-full overflow-visible ${className}`} style={style}>
      {showCanvas && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none block h-full w-full"
        />
      )}

      <div className={showCanvas ? "sr-only" : "relative z-10"}>
        {eyebrowBlock && (
          <p className="text-sm font-semibold text-accent mb-2">{eyebrowBlock.text}</p>
        )}
        <Heading
          id={id}
          className={showCanvas ? undefined : "m-0 font-normal text-ink leading-[1.08]"}
          style={!showCanvas ? { color: css(pal.ink, 0.96), fontFamily } : undefined}
        >
          {headingBlock ? headingBlock.text : resolvedBlocks.map((b) => b.text).join(" ")}
        </Heading>
        {bodyBlocks.map((b, i) => (
          <p key={i} className={showCanvas ? undefined : "home-lede mt-3"}>
            {b.text}
          </p>
        ))}
      </div>
    </div>
  );
}

export default ParticleTitle;
