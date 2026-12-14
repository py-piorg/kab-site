import { describe, expect, it } from 'vitest';
import { PARTS, POSITIONS, ASSEMBLE_SHIFT, IRIS, partBounds, apertureBlades, easeInOut } from '../../src/lib/lens';

const front = (n: keyof typeof PARTS, assembled: boolean) => POSITIONS[n] + (assembled ? ASSEMBLE_SHIFT[n] : 0);
const back = (n: keyof typeof PARTS, assembled: boolean) => front(n, assembled) + PARTS[n].depth;

describe('Fig. 01 geometry', () => {
  it('seats the parts flush when assembled', () => {
    expect(back('barrel', true)).toBe(front('aperture', true));
    expect(back('aperture', true)).toBe(front('glass', true));
  });
  it('keeps a visible gap between parts when exploded', () => {
    const barrel = partBounds('barrel');
    const aperture = partBounds('aperture');
    const glass = partBounds('glass');
    // Along the rising axis, each part sits further right than the previous one ends.
    expect(aperture.minX).toBeGreaterThan(barrel.minX);
    expect(glass.minX).toBeGreaterThan(aperture.minX);
    expect(front('aperture', false)).toBeGreaterThan(back('barrel', false));
    expect(front('glass', false)).toBeGreaterThan(back('aperture', false));
  });
  it('assembles around the same center it explodes from', () => {
    const mid = (a: boolean) => (front('barrel', a) + back('glass', a)) / 2;
    expect(Math.abs(mid(true) - mid(false))).toBeLessThanOrEqual(1);
  });
  it('stops the iris down when assembled', () => {
    expect(IRIS.assembled).toBeLessThan(IRIS.exploded);
    const { blades, opening } = apertureBlades(IRIS.assembled, 117);
    expect(blades).toHaveLength(6);
    expect(opening.startsWith('M')).toBe(true);
  });
  it('eases from 0 to 1', () => {
    expect(easeInOut(0)).toBe(0);
    expect(easeInOut(1)).toBe(1);
    expect(easeInOut(0.5)).toBeCloseTo(0.5);
  });
});
