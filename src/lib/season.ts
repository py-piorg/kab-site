import { christmasSeason } from '../config/season';

export interface SeasonConfig {
  enabled: boolean;
  endsAt: string;
}

/** True while the seasonal offer should be shown. */
export function isSeasonActive(now: Date = new Date(), config: SeasonConfig = christmasSeason): boolean {
  if (!config.enabled) return false;
  const end = Date.parse(config.endsAt);
  if (Number.isNaN(end)) return false;
  return now.getTime() < end;
}

/** Milliseconds timestamp of the cutoff, for the in-browser check. */
export function seasonEndMs(config: SeasonConfig = christmasSeason): number {
  return config.enabled ? Date.parse(config.endsAt) : 0;
}
