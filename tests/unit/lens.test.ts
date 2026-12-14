import { describe, expect, it } from 'vitest';
import { frame, STATES, FOCUS_T, at } from '../../src/lib/lens';

describe('Fig. 01 geometry', () => {
  it('is in focus when assembled and out of focus when exploded', () => {
    expect(frame(STATES.assembled.ring, STATES.assembled.image).blur).toBe(0);
    expect(frame(STATES.exploded.ring, STATES.exploded.image).blur).toBe(1);
  });
  it('places the assembled image plane at the focus', () => {
    expect(STATES.assembled.image).toBe(FOCUS_T);
  });
  it('keeps every plane center inside the 600 × 530 viewBox', () => {
    for (const s of Object.values(STATES)) for (const t of Object.values(s)) {
      const p = at(t);
      expect(p.x).toBeGreaterThan(0); expect(p.x).toBeLessThan(600);
      expect(p.y).toBeGreaterThan(0); expect(p.y).toBeLessThan(530);
    }
  });
});
