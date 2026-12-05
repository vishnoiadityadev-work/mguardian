import React, { useId, useRef, useState } from 'react';
import { Cable, ChartNoAxesColumnIncreasing, FilePen, MousePointer2, Sparkles, Workflow } from 'lucide-react';

const ISO_X = 0.866;
const ISO_Y = 0.5;
const CX = 500;
const CY = 500;
const RING_FLATTEN = 0.57;
const RING_RX = [400, 530];

const BASE = { half: 168, radius: 40, top: 475, depth: 34 };
const SEAM_GAP = 9;
const MID = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 };
const CAP = { half: 101, radius: 28, top: MID.top - 14, depth: 14 };

const STAGES = [
  {
    title: 'Connect Daily Information',
    items: ['Customers', 'Projects', 'Finances'],
    icon: Cable,
    side: 'right',
    travelY: 112,
    scale: 0.63,
    cardTop: '80%',
  },
  {
    title: 'Living Understanding',
    items: ['Knows How You Work', 'Clarity'],
    icon: FilePen,
    side: 'left',
    travelY: 46,
    scale: 0.62,
    cardTop: '65%',
  },
  {
    title: 'Nucleus Intelligence',
    items: ['Spots Priorities', 'ZEN Mode'],
    icon: Sparkles,
    side: 'right',
    main: true,
    travelY: -32,
    scale: 0.7,
    cardTop: '49%',
  },
  {
    title: 'Guided Action',
    items: ['Coordinated Tasks', 'Workflows'],
    icon: Workflow,
    side: 'left',
    travelY: -108,
    scale: 1.07,
    cardTop: '33%',
  },
  {
    title: 'Run on Autopilot',
    items: ['Less Manual Work', 'Growth'],
    icon: ChartNoAxesColumnIncreasing,
    side: 'right',
    travelY: -178,
    scale: 1.06,
    cardTop: '17%',
  },
];

const ORBIT_BEADS = [
  { ring: 0, angle: 20, size: 7 },
  { ring: 0, angle: 110, size: 5.5 },
  { ring: 0, angle: 200, size: 8 },
  { ring: 0, angle: 290, size: 6 },
  { ring: 1, angle: 60, size: 6 },
  { ring: 1, angle: 132, size: 8 },
  { ring: 1, angle: 204, size: 5.5 },
  { ring: 1, angle: 276, size: 7 },
  { ring: 1, angle: 348, size: 6.5 },
];

const DEPTH_NODES = [
  [118, 132],
  [318, 82],
  [690, 96],
  [884, 188],
  [936, 470],
  [70, 512],
  [150, 858],
  [850, 846],
];

const round = (n) => Math.round(n * 100) / 100;

const TECH_DOTS = Array.from({ length: 26 }, (_, i) => {
  const a = (i * 137.5 * Math.PI) / 180;
  const r = 160 + ((i * 53) % 340);
  return [
    round(CX + r * Math.cos(a) * 1.02),
    round(CY + r * Math.sin(a) * RING_FLATTEN * 1.6),
    0.8 + (i % 3) * 0.5,
  ];
});

const project = (x, y, cx = CX, cy = CY) => [cx + (x - y) * ISO_X, cy + (x + y) * ISO_Y];

const footprint = (half, radius, steps = 12) => {
  const r = Math.min(radius, half);
  const c = half - r;
  const corners = [
    [c, c, 0],
    [-c, c, 90],
    [-c, -c, 180],
    [c, -c, 270],
  ];
  const pts = [];
  for (const [ox, oy, start] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = ((start + (90 * i) / steps) * Math.PI) / 180;
      pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]);
    }
  }
  return pts;
};

const toPath = (pts) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;

const topPath = (slab, inset = 0, cx = CX, dy = 0) => {
  const half = slab.half - inset;
  const radius = Math.max(slab.radius - inset, 1);
  return toPath(footprint(half, radius).map(([x, y]) => project(x, y, cx, slab.top + dy)));
};

const hull = (points) => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const build = (list) => {
    const out = [];
    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...build(pts), ...build([...pts].reverse())];
};

const bodyPath = (slab) => {
  const outline = footprint(slab.half, slab.radius);
  const upper = outline.map(([x, y]) => project(x, y, CX, slab.top));
  const lower = outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth));
  return toPath(hull([...upper, ...lower]));
};

const facePoint = (slab, side, u, v) => {
  const { half, top, depth } = slab;
  if (side === 'left') {
    const [x, y] = project(-half + 2 * half * u, half, CX, top);
    return [x, y + depth * v];
  }
  const [x, y] = project(half, half - 2 * half * u, CX, top);
  return [x, y + depth * v];
};

const FACE_MATRIX = {
  left: `${ISO_X} ${ISO_Y} 0 1`,
  right: `${ISO_X} ${-ISO_Y} 0 1`,
  top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`,
};

const ringPath = (rx) => {
  const ry = rx * RING_FLATTEN;
  return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`;
};

const PLATE_SLABS = [
  { ...BASE, top: BASE.top + 17, depth: 17 },
  { ...BASE, top: BASE.top, depth: 17 },
  MID,
  { ...CAP, top: CAP.top + 7, depth: 7 },
  { ...CAP, top: CAP.top, depth: 7 },
];

const LEAF = 'M11 0H19A3 3 0 0 1 22 3V11A11 11 0 0 1 11 22H3A3 3 0 0 1 0 19V11A11 11 0 0 1 11 0Z';
const LOGO_SIDE = ['#1e3a8a', '#1d4ed8', '#2563eb', '#3b82f6', '#60a5fa'];

function SyntraLeaves({ fill, stroke }) {
  return (
    <>
      {[0, 90, 180, 270].map((turn) => (
        <path
          key={turn}
          d={LEAF}
          transform={`rotate(${turn}) translate(-25 -25)`}
          fill={fill}
          stroke={stroke}
          strokeWidth={stroke ? 0.6 : undefined}
        />
      ))}
    </>
  );
}

function CoreMark({ x, y, uid }) {
  const plane = (lift) => `translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(1.42)`;
  return (
    <g>
      <g transform={`${plane(0)} translate(2.4 2.4)`} opacity="0.22" filter={`url(#${uid}-blur-sm)`}>
        <SyntraLeaves fill="#475569" />
      </g>
      {LOGO_SIDE.map((fill, k) => (
        <g key={fill} transform={plane(k)}>
          <SyntraLeaves fill={fill} />
        </g>
      ))}
      <g transform={plane(LOGO_SIDE.length)}>
        <rect x="-27" y="-27" width="54" height="54" fill={`url(#${uid}-logo-top)`} clipPath={`url(#${uid}-mark-clip)`} />
        <SyntraLeaves fill="none" stroke="#dbeafe" />
      </g>
    </g>
  );
}

function FaceMark({ slab, side, u, v, w, h, fill, glow, uid }) {
  const [x, y] = facePoint(slab, side, u, v);
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}>
      {glow && (
        <rect
          x={-w / 2 - 2}
          y={-h / 2 - 3}
          width={w + 4}
          height={h + 6}
          rx={h}
          fill={fill}
          filter={`url(#${uid}-blur-sm)`}
          opacity="0.8"
        />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
    </g>
  );
}

function PanelLine({ slab, side, v, from = 0.14, to = 0.86 }) {
  const [x1, y1] = facePoint(slab, side, from, v);
  const [x2, y2] = facePoint(slab, side, to, v);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="0.9" opacity="0.55" />;
}

function Fastener({ slab, x, y, uid }) {
  const [px, py] = project(x, y, CX, slab.top);
  return (
    <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <circle r="6.5" fill={`url(#${uid}-hole)`} stroke="#cbd5e1" strokeWidth="1" />
    </g>
  );
}

function SlabBody({ slab, uid, lit }) {
  return (
    <g>
      <path d={bodyPath(slab)} fill={`url(#${uid}-side)`} />
      <path d={bodyPath(slab)} fill={`url(#${uid}-side-shade)`} />
      <path d={bodyPath(slab)} fill="none" stroke={lit ? '#2563eb' : '#cbd5e1'} strokeWidth={lit ? '1.6' : '1'} opacity="0.9" />
    </g>
  );
}

function SlabTop({ slab, groove, uid, lit }) {
  return (
    <g>
      <path d={topPath(slab)} fill={`url(#${uid}-bevel)`} stroke={lit ? '#2563eb' : '#cbd5e1'} strokeWidth={lit ? '1.4' : '1'} />
      <path d={topPath(slab, 4.5)} fill={`url(#${uid}-top)`} stroke="#ffffff" strokeWidth="1" />
      {groove !== undefined && <path d={topPath(slab, groove)} fill="none" stroke="#cbd5e1" strokeWidth="1.2" opacity="0.85" />}
    </g>
  );
}

function PlateNumber({ slab, n, main = false }) {
  const k = slab.half * 0.56;
  const [x, y] = project(k, k, CX, slab.top);
  const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`;
  const label = String(n).padStart(2, '0');
  const text = {
    textAnchor: 'middle',
    dominantBaseline: 'central',
    fontSize: 25,
    fontWeight: 600,
    letterSpacing: 2.5,
  };
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden="true">
      <text {...text} transform={`translate(0 0.9) ${plane}`} fill="#ffffff" opacity="0.95">
        {label}
      </text>
      <text {...text} transform={plane} fill={main ? '#2563eb' : '#94a3b8'}>
        {label}
      </text>
    </g>
  );
}

function CrystalBead({ size, uid }) {
  return (
    <g filter={`url(#${uid}-crystal-shadow)`}>
      <circle r={size * 1.6} fill={`url(#${uid}-crystal-halo)`} />
      <circle r={size} fill={`url(#${uid}-crystal-body)`} />
      <circle r={size} fill={`url(#${uid}-crystal-refract)`} />
      <circle r={size - 0.5} fill="none" stroke={`url(#${uid}-crystal-rim)`} strokeWidth="1" />
      <ellipse
        cx={-size * 0.32}
        cy={-size * 0.4}
        rx={size * 0.36}
        ry={size * 0.2}
        transform={`rotate(-30 ${-size * 0.32} ${-size * 0.4})`}
        fill="#ffffff"
        opacity="0.95"
      />
      <circle cx={size * 0.34} cy={-size * 0.5} r={Math.max(0.7, size * 0.07)} fill="#ffffff" opacity="0.85" />
    </g>
  );
}

function OrbitParticles({ half, paused, uid }) {
  const clipId = `${uid}-clip-${half}`;
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      <defs>
        <clipPath id={clipId}>
          {half === 'back' ? (
            <rect x="-200" y="-200" width="1400" height={CY + 200} />
          ) : (
            <rect x="-200" y={CY} width="1400" height="700" />
          )}
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {ORBIT_BEADS.map((bead, i) => {
          const rx = RING_RX[bead.ring];
          const dur = bead.ring === 0 ? 64 : 88;
          const reverse = bead.ring === 1;
          const start = bead.angle / 360;
          const begin = -dur * (reverse ? 1 - start : start);
          return (
            <g key={i}>
              <CrystalBead size={bead.size} uid={uid} />
              {!paused && (
                <animateMotion
                  dur={`${dur}s`}
                  begin={`${begin}s`}
                  repeatCount="indefinite"
                  path={ringPath(rx)}
                  {...(reverse ? { keyPoints: '1;0', keyTimes: '0;1', calcMode: 'linear' } : {})}
                />
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/**
 * Interactive isometric exploding 5-stage core visual for the Meta-Morphosys hero.
 * Hover or tap/focus the core to separate the 5 plates and reveal the 5 transformation stages.
 */
export default function MetaCoreVisual() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const pointerType = useRef('mouse');
  const uid = useId().replace(/[^\w-]/g, '');

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - box.left) / box.width - 0.5) * 2;
    const ny = ((e.clientY - box.top) / box.height - 0.5) * 2;
    setTilt({ rx: round(ny * -3.5), ry: round(nx * 3.5) });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setOpen(false);
    setHovered(null);
  };

  const handleCorePointerDown = (e) => {
    pointerType.current = e.pointerType;
  };

  const handleCorePointerEnter = (e) => {
    if (e.pointerType === 'mouse') setOpen(true);
  };

  const handleCoreClick = (e) => {
    if (e.detail === 0 || pointerType.current !== 'mouse') setOpen((v) => !v);
  };

  const seam = { half: MID.half - 2, radius: MID.radius - 2, top: MID.top + MID.depth - 1, depth: SEAM_GAP + 1 };

  return (
    <div className="w-full">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative mx-auto -my-[5%] aspect-square w-full max-w-[858px] select-none lg:w-[119%] lg:max-w-none"
      >
        {/* Subtle Isometric Floor Grid & Depth Backdrop */}
        <svg viewBox="0 0 1000 1000" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
          <defs>
            <pattern id={`${uid}-floor`} width="84" height="48" patternUnits="userSpaceOnUse">
              <path d="M0 24L42 0L84 24M0 24L42 48L84 24" fill="none" stroke="currentColor" strokeWidth="0.7" />
            </pattern>
            <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id={`${uid}-axis-v`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#94a3b8" stopOpacity="0" />
              <stop offset="0.5" stopColor="#94a3b8" stopOpacity="0.35" />
              <stop offset="1" stopColor="#94a3b8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${uid}-axis-h`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#94a3b8" stopOpacity="0" />
              <stop offset="0.5" stopColor="#94a3b8" stopOpacity="0.45" />
              <stop offset="1" stopColor="#94a3b8" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={`${uid}-floor-fade`} cx="0.5" cy="0.55" r="0.5">
              <stop offset="0.2" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <mask id={`${uid}-floor-mask`}>
              <rect width="1000" height="1000" fill={`url(#${uid}-floor-fade)`} />
            </mask>

            {/* Shared Core Gradients & Crystal Bead Filters */}
            <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#f1f5f9" />
              <stop offset="0.46" stopColor="#e2e8f0" />
              <stop offset="0.5" stopColor="#cbd5e1" />
              <stop offset="1" stopColor="#dde4ee" />
            </linearGradient>
            <linearGradient id={`${uid}-side-shade`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.45" stopColor="#475569" stopOpacity="0" />
              <stop offset="1" stopColor="#475569" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id={`${uid}-bevel`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id={`${uid}-top`} x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#f1f5f9" />
            </linearGradient>
            <linearGradient id={`${uid}-inlay`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e2e8f0" />
              <stop offset="1" stopColor="#ffffff" />
            </linearGradient>
            <linearGradient id={`${uid}-seam`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#93c5fd" />
              <stop offset="0.5" stopColor="#2563eb" />
              <stop offset="1" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id={`${uid}-slot`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#475569" />
              <stop offset="1" stopColor="#64748b" />
            </linearGradient>
            <linearGradient id={`${uid}-logo-top`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#93c5fd" />
              <stop offset="0.55" stopColor="#3b82f6" />
              <stop offset="1" stopColor="#2563eb" />
            </linearGradient>
            <clipPath id={`${uid}-mark-clip`}>
              <SyntraLeaves fill="#000" />
            </clipPath>
            <radialGradient id={`${uid}-hole`} cx="0.5" cy="0.4" r="0.7">
              <stop offset="0" stopColor="#cbd5e1" />
              <stop offset="1" stopColor="#f8fafc" />
            </radialGradient>
            <linearGradient id={`${uid}-crystal-body`} x1="0.15" y1="0.1" x2="0.85" y2="0.95">
              <stop offset="0" stopColor="#dbeafe" stopOpacity="0.92" />
              <stop offset="0.5" stopColor="#60a5fa" stopOpacity="0.88" />
              <stop offset="1" stopColor="#2563eb" stopOpacity="0.95" />
            </linearGradient>
            <radialGradient id={`${uid}-crystal-refract`} cx="0.6" cy="0.78" r="0.45">
              <stop offset="0" stopColor="#e0f2fe" stopOpacity="0.88" />
              <stop offset="1" stopColor="#e0f2fe" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-crystal-rim`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="1" stopColor="#1d4ed8" stopOpacity="0.55" />
            </linearGradient>
            <radialGradient id={`${uid}-crystal-halo`} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0.5" stopColor="#38bdf8" stopOpacity="0.18" />
              <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
            <filter id={`${uid}-crystal-shadow`} x="-80%" y="-80%" width="260%" height="260%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#1e3a8a" floodOpacity="0.28" />
            </filter>
            <filter id={`${uid}-blur-sm`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
            <filter id={`${uid}-blur-glow`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <filter id={`${uid}-blur-spill`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>

          {/* Isometric Floor Grid */}
          <rect
            width="1000"
            height="1000"
            fill={`url(#${uid}-floor)`}
            mask={`url(#${uid}-floor-mask)`}
            className="text-border opacity-35 dark:opacity-20"
          />

          {/* Glass Depth Panes + Technical Crosshairs & Axes */}
          <g fill={`url(#${uid}-glass)`} stroke="currentColor" className="text-border" strokeWidth="1" opacity="0.35">
            <rect width="290" height="250" rx="22" transform="matrix(0.866 -0.5 0 1 232 300)" />
            <rect width="290" height="250" rx="22" transform="matrix(0.866 0.5 0 1 520 150)" />
          </g>
          <rect x={CX - 0.5} y="110" width="1" height="780" fill={`url(#${uid}-axis-v)`} />
          <rect x="70" y={CY - 0.5} width="860" height="1" fill={`url(#${uid}-axis-h)`} />

          <g fill="currentColor" className="text-muted-foreground">
            {TECH_DOTS.map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} opacity={0.28 + (i % 4) * 0.1} />
            ))}
          </g>
          <g fill="none" stroke="currentColor" className="text-border" strokeWidth="1">
            {DEPTH_NODES.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 3} opacity="0.75" />
            ))}
            {[
              [212, 292],
              [790, 690],
              [860, 430],
              [150, 560],
            ].map(([x, y]) => (
              <path key={`${x}-${y}`} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} opacity="0.55" />
            ))}
          </g>
        </svg>

        {/* Orbit Rings + Back Half Crystal Beads */}
        <div className="pointer-events-none absolute inset-0 transition-opacity duration-500" style={{ opacity: open ? 0.16 : 1 }}>
          <svg viewBox="0 0 1000 1000" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
            <g fill="none" stroke="currentColor" className="text-border" strokeWidth="1">
              <ellipse cx={CX} cy={CY} rx={RING_RX[0]} ry={RING_RX[0] * RING_FLATTEN} opacity="0.85" />
              <ellipse cx={CX} cy={CY} rx={RING_RX[1]} ry={RING_RX[1] * RING_FLATTEN} opacity="0.65" />
            </g>
          </svg>
          <OrbitParticles half="back" paused={open} uid={uid} />
        </div>

        {/* Isometric 5-Plate Core (with resting detail + exploded view) */}
        <div
          className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: `perspective(1400px) rotateX(${tilt.rx + (open ? 4 : 0)}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          <svg viewBox="0 0 1000 1000" role="img" aria-label="Meta-Morphosys 5-layer operating core" className="size-full overflow-visible">
            {/* Floor Contact Shadow */}
            <g opacity={open ? 0.55 : 1} className="transition-opacity duration-500">
              <path d={topPath({ ...BASE, top: BASE.top + BASE.depth + 30 }, -14)} fill="#64748b" opacity="0.2" filter={`url(#${uid}-blur-spill)`} />
              <path d={topPath({ ...BASE, top: BASE.top + BASE.depth + 30 }, 6)} fill="#334155" opacity="0.22" filter={`url(#${uid}-blur-glow)`} />
            </g>

            {PLATE_SLABS.map((slab, idx) => {
              const stage = STAGES[idx];
              const isAi = idx === 2;
              const ty = open ? stage.travelY : 0;
              const sc = open ? stage.scale : 1;
              const isLit = hovered === idx;
              const delay = Math.abs(idx - 2) * 40;

              return (
                <g
                  key={stage.title}
                  style={{
                    transform: `translateY(${ty}px) scale(${sc})`,
                    transformOrigin: `${CX}px ${slab.top}px`,
                    transition: `transform 620ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
                  }}
                >
                  {isAi && (
                    <>
                      <path d={topPath(MID, 4, CX, BASE.top - MID.top)} fill="#38bdf8" opacity={open ? 0.35 : 0.22} filter={`url(#${uid}-blur-spill)`} />
                      <path d={bodyPath(seam)} fill="#2563eb" opacity={open ? 0.85 : 0.6} filter={`url(#${uid}-blur-glow)`} />
                      <path d={bodyPath(seam)} fill={`url(#${uid}-seam)`} />
                    </>
                  )}

                  <SlabBody slab={slab} uid={uid} lit={isLit} />
                  <SlabTop slab={slab} groove={idx <= 2 ? (isAi ? 11 : 10) : undefined} uid={uid} lit={isLit} />

                  {/* Detailed Hardware Ports & Panel Lines */}
                  {idx === 0 && (
                    <>
                      <FaceMark slab={BASE} side="right" u={0.5} v={0.62} w={4.5} h={4.5} fill={`url(#${uid}-slot)`} uid={uid} />
                      <FaceMark slab={BASE} side="right" u={0.58} v={0.62} w={4.5} h={4.5} fill={`url(#${uid}-slot)`} uid={uid} />
                      <FaceMark slab={BASE} side="right" u={0.66} v={0.62} w={4.5} h={4.5} fill={`url(#${uid}-slot)`} uid={uid} />
                      <FaceMark slab={BASE} side="left" u={0.32} v={0.62} w={4.5} h={4.5} fill={`url(#${uid}-slot)`} uid={uid} />
                      <FaceMark slab={BASE} side="left" u={0.4} v={0.62} w={4.5} h={4.5} fill={`url(#${uid}-slot)`} uid={uid} />
                    </>
                  )}

                  {idx === 1 && (
                    <>
                      <PanelLine slab={BASE} side="left" v={0.3} />
                      <PanelLine slab={BASE} side="right" v={0.3} />
                    </>
                  )}

                  {isAi && (
                    <>
                      <PanelLine slab={MID} side="left" v={0.78} />
                      <PanelLine slab={MID} side="right" v={0.78} />
                      <FaceMark slab={MID} side="left" u={0.62} v={0.42} w={34} h={7.5} fill={`url(#${uid}-slot)`} uid={uid} />
                      <FaceMark slab={MID} side="left" u={0.34} v={0.42} w={5} h={5} fill={`url(#${uid}-slot)`} uid={uid} />
                      <FaceMark slab={MID} side="left" u={0.42} v={0.42} w={5} h={5} fill={`url(#${uid}-slot)`} uid={uid} />
                      <FaceMark slab={MID} side="right" u={0.44} v={0.42} w={5} h={5} fill={`url(#${uid}-slot)`} uid={uid} />
                      <FaceMark slab={MID} side="right" u={0.52} v={0.42} w={5} h={5} fill={`url(#${uid}-slot)`} uid={uid} />
                      <FaceMark slab={MID} side="right" u={0.68} v={0.42} w={22} h={4.5} fill={`url(#${uid}-slot)`} uid={uid} />
                      <FaceMark slab={MID} side="left" u={0.2} v={0.42} w={7} h={2.6} fill="#38bdf8" glow uid={uid} />
                      <Fastener slab={MID} x={0} y={-MID.half + 28} uid={uid} />
                      <Fastener slab={MID} x={-MID.half + 28} y={0} uid={uid} />
                      <Fastener slab={MID} x={MID.half - 28} y={0} uid={uid} />
                      <Fastener slab={MID} x={0} y={MID.half - 28} uid={uid} />
                      {open && (
                        <g transform={`translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)`}>
                          <circle r="84" fill="#38bdf8" opacity="0.22" filter={`url(#${uid}-blur-spill)`} />
                          <circle r="56" fill="none" stroke="#2563eb" strokeWidth="1.4" opacity="0.9" />
                          <circle r="38" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 6" opacity="0.65" />
                          <circle r="9" fill="#2563eb" opacity="0.95" />
                        </g>
                      )}
                    </>
                  )}

                  {idx >= 3 && (
                    <>
                      <path d={topPath(slab, 19)} fill={`url(#${uid}-inlay)`} stroke="#cbd5e1" strokeWidth="1.2" />
                      <path d={topPath(slab, 20.5)} fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.9" />
                    </>
                  )}

                  {open && idx < 4 && <PlateNumber slab={slab} n={idx + 1} main={isAi} />}
                  {idx === 4 && <CoreMark x={CX} y={CAP.top} uid={uid} />}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Front Half Crystal Beads */}
        <div className="pointer-events-none absolute inset-0 transition-opacity duration-500" style={{ opacity: open ? 0.16 : 1 }}>
          <OrbitParticles half="front" paused={open} uid={uid} />
        </div>

        {/* Floating Stage Cards on Hover / Tap */}
        <ul
          aria-label="Meta-Morphosys capabilities"
          aria-hidden={!open}
          className="pointer-events-none absolute inset-0 m-0 hidden list-none p-0 md:block"
        >
          {STAGES.map((stage, i) => {
            const Icon = stage.icon;
            const isLeft = stage.side === 'left';
            return (
              <li
                key={stage.title}
                style={{
                  top: stage.cardTop,
                  left: isLeft ? '-1%' : undefined,
                  right: isLeft ? undefined : '-1%',
                  opacity: open ? 1 : 0,
                  transform: `translateY(-50%) translateX(${open ? 0 : isLeft ? 12 : -12}px)`,
                  transition: `opacity 380ms ease ${open ? 140 + i * 40 : 0}ms, transform 480ms cubic-bezier(0.22, 1, 0.36, 1) ${open ? 140 + i * 40 : 0}ms`,
                }}
                className="absolute w-[33%]"
              >
                <div
                  onPointerEnter={() => setHovered(i)}
                  onPointerLeave={() => setHovered(null)}
                  className={`rounded-2xl border bg-surface/90 px-3.5 py-2.5 shadow-card backdrop-blur-md transition-colors ${
                    open ? 'pointer-events-auto' : ''
                  } ${hovered === i || stage.main ? 'border-accent/55' : 'border-rule'}`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="num text-[11px] font-bold text-accent">{String(i + 1).padStart(2, '0')}</span>
                    <Icon className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-ink leading-tight">{stage.title}</p>
                  <p className="mt-0.5 text-[11px] text-muted leading-snug">{stage.items.join(' · ')}</p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Quiet Hover/Tap Hint */}
        <p
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[10%] left-1/2 m-0 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap text-xs text-muted transition-opacity duration-300"
          style={{ opacity: open ? 0 : 1 }}
        >
          <MousePointer2 className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} />
          <span className="[@media(hover:none)]:hidden">Hover to see how it works</span>
          <span className="hidden [@media(hover:none)]:inline">Tap to see how it works</span>
        </p>

        {/* Accessible Core Trigger */}
        <button
          type="button"
          aria-expanded={open}
          aria-label="Explore Meta-Morphosys 5-layer core"
          onPointerDown={handleCorePointerDown}
          onPointerEnter={handleCorePointerEnter}
          onClick={handleCoreClick}
          onBlur={() => setOpen(false)}
          className="absolute top-[28%] left-[20%] h-[44%] w-[60%] cursor-pointer rounded-3xl bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        />
      </div>

      {/* Responsive Mobile Stage List */}
      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 md:hidden" aria-label="Meta-Morphosys capabilities">
        {STAGES.map((stage, i) => {
          const Icon = stage.icon;
          return (
            <li key={stage.title} className="rounded-xl border border-rule bg-surface p-3 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <span className="num text-xs font-bold text-accent">{String(i + 1).padStart(2, '0')}</span>
                <Icon className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <p className="mt-1 text-sm font-semibold text-ink">{stage.title}</p>
              <p className="mt-0.5 text-xs text-muted">{stage.items.join(' · ')}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
