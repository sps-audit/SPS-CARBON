/*
 * The SPS-CARBON symbol (public/brand), as geometry. One outline serves the
 * whole site: the glass volume of the opening, the ring drawn on the sheet,
 * the rings of the three offers.
 */
export const SYMBOL_PATH =
  "M61.098,7.674 Q64,6 66.902,7.674 L113.098,34.326 Q116,36 116,39.35 L116,61.65 Q116,65 113.118,63.292 L91.882,50.708 Q89,49 86.077,47.363 L66.923,36.637 Q64,35 61.077,36.637 L41.923,47.363 Q39,49 39,52.35 L39,75.65 Q39,79 41.923,80.637 L61.077,91.363 Q64,93 66.902,91.326 L88.354,78.949 Q90,78 90,76.1 L90,69.9 Q90,68 91.646,68.949 L113.696,81.671 Q116,83 116,85.66 L116,94.34 Q116,97 113.603,98.153 L67.019,120.548 Q64,122 61.098,120.326 L14.902,93.674 Q12,92 12,88.65 L12,39.35 Q12,36 14.902,34.326 L61.098,7.674 Z";

/** The closed outline of the symbol, same softened corners, no opening. */
export const HEXAGON_PATH =
  "M61.1,7.7 Q64,6 66.9,7.7 L113.1,34.3 Q116,36 116,39.4 L116,88.6 Q116,92 113.1,93.7 L66.9,120.3 Q64,122 61.1,120.3 L14.9,93.7 Q12,92 12,88.6 L12,39.4 Q12,36 14.9,34.3 Z";

type Point = [number, number];

/** The outline as points, curves cut into short segments. Units of the drawing, y down. */
function outline(path: string, steps: number): Point[] {
  const points: Point[] = [];
  let at: Point = [0, 0];
  const push = (x: number, y: number) => {
    const last = points[points.length - 1];
    if (!last || Math.hypot(last[0] - x, last[1] - y) > 0.02) points.push([x, y]);
    at = [x, y];
  };
  for (const [, command, rest] of path.matchAll(/([MLQZ])([^MLQZ]*)/g)) {
    const n = rest.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    if (command === "M" || command === "L") push(n[0], n[1]);
    else if (command === "Q") {
      const [x0, y0] = at;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const u = 1 - t;
        push(u * u * x0 + 2 * u * t * n[0] + t * t * n[2], u * u * y0 + 2 * u * t * n[1] + t * t * n[3]);
      }
    }
  }
  const [first, last] = [points[0], points[points.length - 1]];
  if (Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.02) points.pop();
  return points;
}

const cross = (a: Point, b: Point, c: Point) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);

/** Ear clipping: a simple outline (no hole) into triangles, counter-clockwise input. */
function triangulate(points: Point[]): number[] {
  const left = points.map((_, i) => i);
  const out: number[] = [];
  let guard = left.length * left.length;
  while (left.length > 3 && guard-- > 0) {
    for (let i = 0; i < left.length; i++) {
      const [ia, ib, ic] = [left[(i + left.length - 1) % left.length], left[i], left[(i + 1) % left.length]];
      const [a, b, c] = [points[ia], points[ib], points[ic]];
      if (cross(a, b, c) <= 1e-9) continue;
      const blocked = left.some((k) => {
        if (k === ia || k === ib || k === ic) return false;
        const p = points[k];
        return cross(a, b, p) >= 0 && cross(b, c, p) >= 0 && cross(c, a, p) >= 0;
      });
      if (blocked) continue;
      out.push(ia, ib, ic);
      left.splice(i, 1);
      break;
    }
  }
  if (left.length === 3) out.push(left[0], left[1], left[2]);
  return out;
}

export type Mesh = { data: Float32Array; index: Uint16Array };

/**
 * The symbol as a solid: `height` metres tall, `depth` metres deep, edges
 * rounded over `bevel` metres. Each vertex is position then normal.
 */
export function symbolMesh(height: number, depth: number, bevel: number): Mesh {
  const unit = height / 116;
  // Centred on the hexagon, y up, counter-clockwise.
  let ring = outline(SYMBOL_PATH, 7).map(([x, y]): Point => [(x - 64) * unit, (64 - y) * unit]);
  const area = ring.reduce((sum, p, i) => {
    const q = ring[(i + 1) % ring.length];
    return sum + p[0] * q[1] - q[0] * p[1];
  }, 0);
  if (area < 0) ring = ring.reverse();
  const normals = ring.map((p, i): Point => {
    const a = ring[(i + ring.length - 1) % ring.length];
    const b = ring[(i + 1) % ring.length];
    const [ux, uy] = [p[0] - a[0], p[1] - a[1]];
    const [vx, vy] = [b[0] - p[0], b[1] - p[1]];
    const [lu, lv] = [Math.hypot(ux, uy) || 1, Math.hypot(vx, vy) || 1];
    const [nx, ny] = [uy / lu + vy / lv, -ux / lu - vx / lv];
    const l = Math.hypot(nx, ny) || 1;
    return [nx / l, ny / l];
  });

  const data: number[] = [];
  const index: number[] = [];
  const n = ring.length;
  const put = (x: number, y: number, z: number, nx: number, ny: number, nz: number) => data.push(x, y, z, nx, ny, nz);

  // The profile from the back cap to the front cap: a quarter turn at each edge.
  const turn = 5;
  const profile: { inset: number; z: number; out: number; face: number }[] = [];
  for (let i = 0; i <= turn; i++) {
    const a = (i / turn) * (Math.PI / 2);
    profile.push({ inset: bevel * (1 - Math.sin(a)), z: -depth / 2 + bevel * (1 - Math.cos(a)), out: Math.sin(a), face: -Math.cos(a) });
  }
  for (let i = turn; i >= 0; i--) {
    const { inset, z, out, face } = profile[i];
    profile.push({ inset, z: -z, out, face: -face });
  }
  for (const { inset, z, out, face } of profile) {
    ring.forEach(([x, y], i) => {
      const [nx, ny] = normals[i];
      put(x - nx * inset, y - ny * inset, z, nx * out, ny * out, face);
    });
  }
  for (let k = 0; k < profile.length - 1; k++) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const [a, b, c, d] = [k * n + i, k * n + j, (k + 1) * n + j, (k + 1) * n + i];
      index.push(a, b, c, a, c, d);
    }
  }

  const cap = ring.map(([x, y], i): Point => [x - normals[i][0] * bevel, y - normals[i][1] * bevel]);
  // Cut on the full outline: the inset one folds over itself at the tightest corners.
  const faces = triangulate(ring);
  for (const side of [1, -1]) {
    const start = data.length / 6;
    for (const [x, y] of cap) put(x, y, (side * depth) / 2, 0, 0, side);
    for (let i = 0; i < faces.length; i += 3) {
      const [a, b, c] = [faces[i], faces[i + 1], faces[i + 2]];
      if (side > 0) index.push(start + a, start + b, start + c);
      else index.push(start + a, start + c, start + b);
    }
  }
  return { data: new Float32Array(data), index: new Uint16Array(index) };
}
