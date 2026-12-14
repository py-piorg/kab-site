/**
 * Geometry for Fig. 01, "A change of focus".
 * Shared by the server render (initial state) and the browser (animation),
 * so both always draw the same thing.
 */
export interface Pt {
  x: number;
  y: number;
}

/** Optical axis, lower left to upper right, in viewBox units (600 × 530). */
export const P0: Pt = { x: 40, y: 486 };
export const D: Pt = { x: 530, y: -388 };
const len = Math.hypot(D.x, D.y);
/** Unit vector along the axis. */
export const A: Pt = { x: D.x / len, y: D.y / len };
/** Major-axis direction of every plane (perpendicular to the axis). */
export const U: Pt = { x: -A.y, y: A.x };
/** Rotation, in degrees, that turns local x into U. */
export const ANGLE = (Math.atan2(U.y, U.x) * 180) / Math.PI;
/** Foreshortening of each circular plane. */
export const SQUASH = 0.56;

export const RADIUS = { ring: 108, aperture: 104, image: 106 } as const;

/** Positions along the axis (0 → 1) for each state. */
export const STATES = {
  exploded: { ring: 0.25, aperture: 0.5, image: 0.76 },
  assembled: { ring: 0.38, aperture: 0.5, image: 0.62 },
} as const;
/** Where the rays converge. The image plane is in focus here. */
export const FOCUS_T = 0.62;

export const at = (t: number): Pt => ({ x: P0.x + D.x * t, y: P0.y + D.y * t });
export const add = (p: Pt, v: Pt, k = 1): Pt => ({ x: p.x + v.x * k, y: p.y + v.y * k });
export const r2 = (n: number) => Math.round(n * 100) / 100;
export const fmt = (p: Pt) => `${r2(p.x)} ${r2(p.y)}`;

export interface Frame {
  ring: Pt;
  image: Pt;
  aperture: Pt;
  /** Two dashed rays: from ring rim, through the focus, to the image plane's depth. */
  rays: [string, string];
  dimension: { line: string; ext1: string; ext2: string; label: Pt; tick1: string; tick2: string };
  /** 0 = in focus, 1 = fully out of focus. */
  blur: number;
}

const N: Pt = { x: -U.x, y: -U.y }; // toward the upper left

export function frame(tRing: number, tImage: number): Frame {
  const ring = at(tRing);
  const image = at(tImage);
  const aperture = at(STATES.exploded.aperture);
  const F = at(FOCUS_T);
  const rays = [1, -1].map((s) => {
    const start = add(ring, U, s * RADIUS.ring);
    // continue the ray past the focus until it reaches the image plane's depth
    const k = (tImage - tRing) / (FOCUS_T - tRing);
    const end = { x: start.x + (F.x - start.x) * k, y: start.y + (F.y - start.y) * k };
    return `M${fmt(start)} L${fmt(end)}`;
  }) as [string, string];

  const off = 150;
  const d1 = add(ring, N, off);
  const d2 = add(image, N, off);
  const e1a = add(ring, N, RADIUS.ring + 10);
  const e2a = add(image, N, RADIUS.image + 10);
  const e1b = add(ring, N, off + 10);
  const e2b = add(image, N, off + 10);
  const tick = (p: Pt) => {
    const a = add(add(p, A, -4), N, -4);
    const b = add(add(p, A, 4), N, 4);
    return `M${fmt(a)} L${fmt(b)}`;
  };
  const mid = { x: (d1.x + d2.x) / 2, y: (d1.y + d2.y) / 2 };
  const blur = Math.min(1, Math.abs(tImage - FOCUS_T) / Math.abs(STATES.exploded.image - FOCUS_T));
  return {
    ring,
    image,
    aperture,
    rays,
    dimension: {
      line: `M${fmt(d1)} L${fmt(d2)}`,
      ext1: `M${fmt(e1a)} L${fmt(e1b)}`,
      ext2: `M${fmt(e2a)} L${fmt(e2b)}`,
      label: add(mid, N, 14),
      tick1: tick(d1),
      tick2: tick(d2),
    },
    blur,
  };
}

/** Aperture blade outlines, drawn in the plane's own (unsquashed) circle space. */
export function apertureBlades(open = 30, outer = 95, n = 6) {
  const V = Array.from({ length: n }, (_, i) => {
    const a = ((i * 360) / n + 12) * (Math.PI / 180);
    return { x: open * Math.cos(a), y: open * Math.sin(a), a };
  });
  const curves = V.map((v, i) => {
    const w = V[(i + 1) % n]!;
    const dir = { x: w.x - v.x, y: w.y - v.y };
    const dl = Math.hypot(dir.x, dir.y);
    const c = { x: w.x + (dir.x / dl) * 52, y: w.y + (dir.y / dl) * 52 };
    const ea = w.a + (62 * Math.PI) / 180;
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

export function easeInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
