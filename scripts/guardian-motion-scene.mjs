// Self-contained so the offline renderer can run it in a browser's Canvas2D context.
// Both aspect variants use the same world, camera projection and scene timing.
export function guardianScene(canvas, width, height, compact) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { alpha: false });
  const scale = Math.min(width / 1000, height / 740) * (compact ? .99 : .98);
  const origin = [width * (compact ? .5 : .59), height * (compact ? .58 : .59)];
  const violet = '#5b38d1';
  const cyan = '#007f9a';
  const ink = '#28345c';
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const ease = (t, a, b) => {
    const x = clamp((t - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
  const mix = (a, b, t) => a + (b - a) * t;

  let yaw;
  let zoom;
  const p = ([x, y, z = 0]) => {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const X = x * c - y * s, Y = x * s + y * c;
    return [origin[0] + (X - Y) * .855 * scale * zoom, origin[1] + ((X + Y) * .446 - z) * scale * zoom];
  };
  function shape(points, { fill, stroke, width: lineWidth = 1, alpha = 1, dash, closed = false, screen = false } = {}) {
    if (alpha <= .001 || !points.length) return;
    ctx.save();
    ctx.globalAlpha = clamp(alpha);
    ctx.beginPath();
    const map = screen ? (xy) => xy : p;
    ctx.moveTo(...map(points[0]));
    for (let i = 1; i < points.length; i++) ctx.lineTo(...map(points[i]));
    if (closed) ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth * scale;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      if (dash) ctx.setLineDash(dash.map((d) => d * scale));
      ctx.stroke();
    }
    ctx.restore();
  }
  function gradient(x0, y0, x1, y1, start, end) {
    const result = ctx.createLinearGradient(x0, y0, x1, y1);
    result.addColorStop(0, start);
    result.addColorStop(1, end);
    return result;
  }
  function dot(point, radius, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = clamp(alpha);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(...p(point), radius * scale * zoom, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();
  }
  function trace(points, progress, style) {
    const lengths = points.slice(1).map((pt, i) => Math.hypot(...pt.map((axis, j) => axis - points[i][j])));
    let remaining = lengths.reduce((sum, length) => sum + length, 0) * clamp(progress);
    const path = [points[0]];
    for (let i = 0; i < lengths.length && remaining > 0; i++) {
      const a = points[i], b = points[i + 1];
      const fraction = Math.min(1, remaining / lengths[i]);
      path.push(a.map((axis, j) => mix(axis, b[j], fraction)));
      remaining -= lengths[i];
    }
    if (path.length > 1) {
      shape(path, style);
      return path.at(-1);
    }
    return points[0];
  }
  const chamfer = (w, d, z, corner = 24, dx = 0, dy = 0) => [
    [-w + corner, -d, z], [w - corner, -d, z], [w, -d + corner, z], [w, d - corner, z],
    [w - corner, d, z], [-w + corner, d, z], [-w, d - corner, z], [-w, -d + corner, z],
  ].map(([x, y, h]) => [x + dx, y + dy, h]);

  function plate({ w, d, z, depth, alpha, color, dx = 0, dy = 0, level = 0 }) {
    if (alpha < .01) return;
    const outline = chamfer(w, d, z, 25, dx, dy);
    const lower = outline.map(([x, y, h]) => [x, y, h - depth]);
    shape(lower, { fill: '#afb9e6', stroke: '#a5b1da', closed: true, alpha: alpha * .62 });
    for (const i of [2, 3, 4, 5, 6]) {
      const j = (i + 1) % outline.length;
      const a = p(outline[i]), b = p(lower[j]);
      const side = gradient(a[0], a[1], b[0] + .001, b[1], i < 4 ? '#bccff5' : '#e9ebff', i < 4 ? '#6774b1' : '#8d85ca');
      shape([outline[i], outline[j], lower[j], lower[i]], { fill: side, stroke: color, width: .8, closed: true, alpha: alpha * .83 });
    }
    const top = p([-w, -d, z]), bottom = p([w, d, z]);
    const surface = gradient(top[0], top[1], bottom[0] + .001, bottom[1], '#ffffff', ['#dfebff', '#e7e4ff', '#d9f1f5', '#e4e1ff'][level]);
    shape(outline, { fill: surface, stroke: color, width: 1.45, closed: true, alpha: alpha * .96 });
    shape(chamfer(w - 11, d - 11, z, 19, dx, dy), { stroke: color, width: .85, alpha: alpha * .32, closed: true });
    const q = (x, y, h = .3) => [x + dx, y + dy, z + h];
    for (const [x, y] of [[-w + 19, -d + 20], [w - 19, -d + 20], [w - 19, d - 20], [-w + 19, d - 20]]) {
      dot(q(x, y), 3.7, color, alpha * .82);
      dot(q(x, y), 1.5, '#fff', alpha);
    }
    if (level === 0) return;
    const box = (x, y, bw, bh, style) => shape([q(x, y), q(x + bw, y), q(x + bw, y + bh), q(x, y + bh)], { ...style, closed: true });
    const symbolAlpha = alpha * .84;
    if (level === 1) {
      for (let y = -55; y <= 65; y += 28) shape([q(-107, y), q(111, y)], { stroke: color, alpha: alpha * .2 });
      for (let i = 0; i < 5; i++) {
        const x = -99 + i * 39, y = -57 + i * 24;
        box(x, y, [54, 34, 51, 31, 40][i], 11, { fill: i % 2 ? '#a1d7e8' : '#ada0ed', stroke: color, width: .9, alpha: symbolAlpha });
      }
    } else if (level === 2) {
      for (let i = 0; i < 5; i++) {
        const h = [31, 54, 43, 73, 88][i];
        box(-100 + 38 * i, 55 - h, 24, h, { fill: i % 2 ? '#a9bced' : '#9cdae1', stroke: color, width: .85, alpha: symbolAlpha });
      }
      shape([q(-113, 63), q(105, 63), q(105, -61)], { stroke: color, alpha: alpha * .56 });
    } else {
      const pins = [[-99, -47], [-94, 46], [100, -38], [99, 46]];
      for (const [i, [x, y]] of pins.entries()) {
        shape([q(x, y), q(i < 2 ? -61 : 61, y), q(i < 2 ? -42 : 42, y * .38), q(0, y * .38)], { stroke: color, width: 1.8, alpha: symbolAlpha });
        dot(q(x, y), 4, color, symbolAlpha);
      }
      box(-42, -31, 84, 62, { fill: '#b4a7ee', stroke: color, width: 1.4, alpha: symbolAlpha });
      box(-27, -19, 54, 38, { fill: '#f9f7ff', stroke: color, width: .9, alpha: symbolAlpha });
    }
  }

  return (time) => {
    yaw = mix(-.105, .095, ease(time, 1.4, 9.6));
    zoom = mix(.96, 1.04, ease(time, 1.5, 9.6));
    ctx.fillStyle = gradient(0, 0, width, height, '#f8f9fc', '#e4eaf7');
    ctx.fillRect(0, 0, width, height);
    const haze = ctx.createRadialGradient(origin[0] + width * .06, height * .35, width * .02, origin[0], height * .44, width * .62);
    haze.addColorStop(0, '#fff');
    haze.addColorStop(.55, '#f5f5ff');
    haze.addColorStop(1, '#f5f5ff00');
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, width, height);
    const cell = 27 * scale;
    for (let x = origin[0] % cell; x < width; x += cell) {
      const step = (x - origin[0]) / cell;
      shape([[x, 0], [x, height]], { stroke: '#8297ba', width: .62, alpha: Math.round(step) % 5 === 0 ? .18 : .095, screen: true });
    }
    for (let y = origin[1] % cell; y < height; y += cell) {
      const step = (y - origin[1]) / cell;
      shape([[0, y], [width, y]], { stroke: '#8297ba', width: .62, alpha: Math.round(step) % 5 === 0 ? .18 : .095, screen: true });
    }

    const draw = ease(time, .02, 1.55);
    const raise = ease(time, 2.18, 3.95);
    const spread = ease(time, 3.55, 4.82);
    const merge = ease(time, 6.42, 8.58);
    const lights = ease(time, 6.92, 9.48);
    const baseZ = -77;
    const shadow = ctx.createRadialGradient(origin[0], origin[1] + 68 * scale, 12 * scale, origin[0], origin[1] + 68 * scale, 370 * scale);
    shadow.addColorStop(0, 'rgba(66,52,154,.22)');
    shadow.addColorStop(1, 'rgba(66,52,154,0)');
    ctx.save();
    ctx.globalAlpha = .55 * raise;
    ctx.fillStyle = shadow;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    for (let i = -6; i <= 6; i++) {
      const step = i * 42;
      const alpha = (1 - Math.abs(i) / 7) * (.20 + .24 * draw) * (1 - .33 * merge);
      shape([[step, -268, baseZ], [step, 268, baseZ]], { stroke: '#7b8ebd', alpha, width: .73 });
      shape([[-268, step, baseZ], [268, step, baseZ]], { stroke: '#7b8ebd', alpha, width: .73 });
    }
    const footprint = chamfer(253, 207, baseZ, 35);
    shape(footprint, { stroke: '#7a89bb', width: 1, alpha: .65, dash: [5, 7], closed: true });
    const plan = chamfer(226, 174, baseZ, 29);
    const tip = trace([...plan, plan[0]], draw, { stroke: violet, alpha: .9 - .55 * raise, width: 2.15 });
    if (time < 1.59) dot(tip, 4.5, violet, draw);
    for (const [i, side] of [[0, -1], [1, 1]]) {
      const row = [[-225, side * 102, baseZ], [-158, side * 102, baseZ], [-112, side * 57, baseZ],
        [-43, side * 57, baseZ], [-18, 0, baseZ], [38, 0, baseZ], [93, side * 83, baseZ], [225, side * 83, baseZ]];
      trace(row, ease(time, .3 + i * .18, 1.5), { stroke: side < 0 ? cyan : violet, width: 1.8, alpha: .82 - .54 * raise });
      for (const [j, pt] of row.entries()) if (draw > j / row.length) dot(pt, j === 0 || j === 7 ? 4.2 : 2.7, side < 0 ? cyan : violet, draw * (.8 - .38 * raise));
    }
    for (const side of [-1, 1]) {
      const axis = [[-264, side * 214, baseZ], [264, side * 214, baseZ]];
      shape(axis, { stroke: ink, alpha: draw * .34, dash: [2, 6] });
      for (const x of [-264, 264]) {
        shape([[x - 9, side * 214, baseZ], [x + 9, side * 214, baseZ]], { stroke: ink, alpha: draw * .62 });
        shape([[x, side * 214 - 9, baseZ], [x, side * 214 + 9, baseZ]], { stroke: ink, alpha: draw * .62 });
      }
    }

    const base = mix(baseZ, -38, raise);
    const specs = [
      { w: 214, d: 171, z: base, depth: 16, alpha: raise * .98, color: '#6967a3' },
      { w: 181, d: 141, z: base + mix(76, 26, merge) * raise, depth: 15, alpha: ease(time, 2.58, 3.65), color: violet, dx: -23 * spread * (1 - merge), level: 1 },
      { w: 167, d: 127, z: base + mix(148, 48, merge) * raise, depth: 15, alpha: ease(time, 2.87, 4.05), color: cyan, dy: -12 * spread * (1 - merge), level: 2 },
      { w: 151, d: 114, z: base + mix(225, 72, merge) * raise, depth: 18, alpha: ease(time, 3.18, 4.58), color: violet, dx: 33 * spread * (1 - merge), dy: -23 * (1 - merge), level: 3 },
    ];
    for (const [x, y] of [[-138, -88], [134, -88], [-138, 88], [134, 88]]) {
      shape([[x, y, baseZ - 2], [x, y, specs[3].z]], { stroke: '#666aab', width: 1.1, alpha: spread * (1 - merge) * .63, dash: [3, 5] });
    }
    for (const spec of specs) plate(spec);

    if (lights > .001) {
      const top = specs[3];
      for (const [i, [x, y, a, b]] of [[-106, -61, -201, -138], [108, -57, 201, -137], [-103, 62, -203, 151], [109, 61, 208, 154]].entries()) {
        const path = [[x, y, top.z + .6], [a * .65, y, top.z + .6], [a * .87, b * .82, base + 22], [a, b, base + 4], [a, b, baseZ]];
        const progress = ease(lights, i * .07, .77 + i * .07);
        const color = i % 2 ? violet : cyan;
        const end = trace(path, progress, { stroke: color, width: 6, alpha: .16 * lights });
        trace(path, progress, { stroke: color, width: 1.6, alpha: .87 * lights });
        dot(end, 4.9, color, lights * .88);
        dot(end, 2, '#fff', lights);
      }
    }
  };
}
