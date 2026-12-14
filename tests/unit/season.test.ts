import { describe, expect, it } from 'vitest';
import { isSeasonActive } from '../../src/lib/season';
import { christmasSeason } from '../../src/config/season';

describe('seasonal cutoff (America/New_York)', () => {
  const cfg = { enabled: true, endsAt: '2026-12-26T00:00:00-05:00' };
  it('is active on Christmas Day, late evening in Hartford', () => {
    expect(isSeasonActive(new Date('2026-12-25T23:59:00-05:00'), cfg)).toBe(true);
  });
  it('ends at midnight Eastern on December 26', () => {
    expect(isSeasonActive(new Date('2026-12-26T00:00:00-05:00'), cfg)).toBe(false);
    // 04:59 UTC on the 26th is still the 25th in Hartford
    expect(isSeasonActive(new Date('2026-12-26T04:59:00Z'), cfg)).toBe(true);
    expect(isSeasonActive(new Date('2026-12-26T05:00:00Z'), cfg)).toBe(false);
  });
  it('can be switched off in configuration regardless of date', () => {
    expect(isSeasonActive(new Date('2026-12-01T12:00:00-05:00'), { ...cfg, enabled: false })).toBe(false);
  });
  it('treats an invalid date as ended rather than open forever', () => {
    expect(isSeasonActive(new Date('2026-12-01'), { enabled: true, endsAt: 'not a date' })).toBe(false);
  });
  it('ships configured for December 25, 2026', () => {
    expect(christmasSeason.endsAt).toBe('2026-12-26T00:00:00-05:00');
    expect(christmasSeason.timeZone).toBe('America/New_York');
  });
});
