import { Table } from '@/hooks/useQueryForgeStore';
import { DateRange } from 'react-day-picker';
import { differenceInDays } from 'date-fns';
export function validateValue(value: string, regex?: string): boolean {
  if (!regex) return true; // No validation rule
  if (!value) return false; // Empty value is invalid if regex is present
  return new RegExp(regex).test(value);
}
const rangeToDays = (preset: string): number | null => {
  if (preset.endsWith('h')) return parseInt(preset, 10) / 24;
  if (preset.endsWith('d')) return parseInt(preset, 10);
  if (preset.endsWith('m')) return parseInt(preset, 10) * 30;
  return null;
};
export function validateTableAgainstRange(table: Table, globalRange?: DateRange): { ok: boolean; reason?: string; suggested?: string } {
  if (!table.supportsTimeRange) {
    return { ok: true }; // No time range support means it's always "compatible" in a way.
  }
  if (!globalRange?.from || !globalRange?.to) {
    return { ok: true }; // No global range set yet
  }
  if (table.allowedRanges.includes('all')) {
    return { ok: true };
  }
  const durationDays = differenceInDays(globalRange.to, globalRange.from) + 1;
  const isAllowed = table.allowedRanges.some(allowedPreset => {
    const allowedDays = rangeToDays(allowedPreset);
    if (allowedDays === null) return false;
    // Allow for some flexibility, e.g., a 7-day preset can satisfy a 6-day query
    return durationDays <= allowedDays;
  });
  if (isAllowed) {
    return { ok: true };
  }
  return {
    ok: false,
    reason: `Selected range of ${durationDays}d exceeds allowed limits.`,
    suggested: table.suggestedRange,
  };
}