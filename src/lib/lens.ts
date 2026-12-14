/**
 * Geometry for Fig. 01, "A change of focus".
 *
 * Everything is drawn in a local frame whose x axis is the optical axis.
 * The whole drawing is then rotated by AXIS_DEG and placed at ORIGIN.
 * Each part is a disc of radius R seen with foreshortening f: an ellipse
 * with semi-axes (R·f, R). Visible faces point toward −x (the viewer, lower left);
 * thickness extends toward +x.
 */
export const VIEW = { w: 860, h: 560 } as const;
export const AXIS_DEG = -15;
export const ORIGIN = { x: 492, y: 286 } as const;

export const PARTS = {
  barrel: { R: 148, f: 0.5, depth: 168 },
  aperture: { R: 138, f: 0.6, depth: 16 },
  glass: { R: 132, f: 0.64, depth: 26 },
} as const;
export type PartName = keyof typeof PARTS;

/** x position of each part's front face, exploded. */
export const POSITIONS: Record<PartName, number> = { barrel: -372, aperture: -40, glass: 170 };
/**
 * How far each part travels along the axis to assemble. Assembled, the barrel's back
 * meets the aperture's front and the aperture's back meets the glass, centered where
 * the exploded drawing was centered.
 */
export const ASSEMBLE_SHIFT: Record<PartName, number> = { barrel: 179, aperture: 15, glass: -179 };
/** Radius of the iris opening, in the aperture's own circle space. */
export const IRIS = { exploded: 40, assembled: 20 } as const;

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const r2 = (n: number) => Math.round(n * 100) / 100;

/** Point on a part's ellipse at angle deg (0 = right, 90 = bottom), face at x = cx. */
export function ep(cx: number, R: number, f: number, deg: number, k = 1): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [r2(cx + R * k * f * Math.cos(a)), r2(R * k * Math.sin(a))];
}

/** Right half of an ellipse (the visible far edge of a band), top to bottom. */
export function rightArc(x: number, R: number, f: number): string {
  return `M${x} ${-R} A${r2(R * f)} ${R} 0 0 1 ${x} ${R}`;
}

/** Outer side surface of a cylinder of depth d. */
export function sidePath(R: number, f: number, d: number): string {
  const rx = r2(R * f);
  return `M0 ${-R} L${d} ${-R} A${rx} ${R} 0 0 1 ${d} ${R} L0 ${R} A${rx} ${R} 0 0 0 0 ${-R} Z`;
}

/** Converts a local point to view coordinates. */
export function toView([x, y]: [number, number]): [number, number] {
  const a = (AXIS_DEG * Math.PI) / 180;
  return [ORIGIN.x + x * Math.cos(a) - y * Math.sin(a), ORIGIN.y + x * Math.sin(a) + y * Math.cos(a)];
}

/** View-space bounding box of a part (both faces), at a given axis offset. */
export function partBounds(name: PartName, shift = 0) {
  const { R, f, depth } = PARTS[name];
  const x0 = POSITIONS[name] + shift;
  const pts: [number, number][] = [];
  for (let deg = 0; deg < 360; deg += 5) {
    pts.push(toView(ep(x0, R, f, deg)), toView(ep(x0 + depth, R, f, deg)));
  }
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}

/** Aperture blade outlines in the plane's own (unsquashed) circle space. */
export function apertureBlades(open = 36, outer = 110, n = 6) {
  const fmt = (p: { x: number; y: number }) => `${r2(p.x)} ${r2(p.y)}`;
  const V = Array.from({ length: n }, (_, i) => {
    const a = ((i * 360) / n + 12) * (Math.PI / 180);
    return { x: open * Math.cos(a), y: open * Math.sin(a), a };
  });
  const curves = V.map((v, i) => {
    const w = V[(i + 1) % n]!;
    const dir = { x: w.x - v.x, y: w.y - v.y };
    const dl = Math.hypot(dir.x, dir.y);
    const c = { x: w.x + (dir.x / dl) * 58, y: w.y + (dir.y / dl) * 58 };
    const ea = w.a + (64 * Math.PI) / 180;
    const e = { x: outer * Math.cos(ea), y: outer * Math.sin(ea) };
    return { v, w, c, e };
  });
  const blades = curves.map((cur, i) => {
    const prev = curves[(i - 1 + n) % n]!;
    return [
      `M${fmt(cur.v)}`,
      `L${fmt(cur.w)}`,
      `Q${fmt(cur.c)} ${fmt(cur.e)}`,
      `A${outer} ${outer} 0 0 0 ${fmt(prev.e)}`,
      `Q${fmt(prev.c)} ${fmt(cur.v)}`,
      'Z',
    ].join(' ');
  });
  const opening = V.map((v, i) => `${i ? 'L' : 'M'}${fmt(v)}`).join(' ') + ' Z';
  return { blades, opening };
}
