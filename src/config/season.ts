/**
 * Seasonal settings. Edit here to switch the Christmas offer on or off.
 *
 * - `enabled: false` hides the homepage line and the seasonal photo prices,
 *   and turns /christmas into a sample archive, whatever the date.
 * - `endsAt` is the first moment the offer is over, in America/New_York.
 *   2026-12-26T00:00:00-05:00 means the offer runs through December 25, 2026.
 *
 * The date is checked at build time and again in the visitor's browser,
 * so an old build still hides the price after the cutoff.
 */
export const christmasSeason = {
  enabled: true,
  timeZone: 'America/New_York',
  endsAt: '2026-12-26T00:00:00-05:00',
  lastDayLabel: 'December 25, 2026',
  packagePrice: 150,
} as const;
