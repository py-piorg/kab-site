import { describe, expect, it } from 'vitest';
import { webServices, seasonalExtras, churchServices, formatPrice } from '../../src/config/pricing';

describe('quote display', () => {
  it('formats starting prices and quotes', () => {
    expect(formatPrice(75)).toBe('$75');
    expect(formatPrice(null)).toBe('Quote');
    expect(formatPrice(12, 'each')).toBe('$12 each');
  });
  it('keeps the published small-job prices', () => {
    const p = Object.fromEntries(webServices.map((s) => [s.id, s.from]));
    expect(p).toEqual({ edit: 75, page: 95, form: 115, tool: 175, build: null });
  });
  it('keeps the seasonal prices', () => {
    expect(churchServices[0]?.from).toBe(150);
    expect(Object.fromEntries(seasonalExtras.map((x) => [x.id, x.price]))).toEqual({ mini: 60, 'family-video': 50, slideshow: 75, ornament: 12 });
  });
});
