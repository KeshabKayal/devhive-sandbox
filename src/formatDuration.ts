/**
 * Formats a duration in milliseconds into a human-readable string.
 * 
 * @param ms - Duration in milliseconds
 * @returns A string like "1h 2m 3s", omitting zero units, or "0s" for 0.
 * @throws {RangeError} If input is negative.
 */
export function formatDuration(ms: number): string {
  if (typeof ms !== 'number' || isNaN(ms)) {
    throw new TypeError('Duration must be a number');
  }
  if (ms < 0) {
    throw new RangeError('Duration cannot be negative');
  }

  if (ms === 0) {
    return '0s';
  }

  const totalSeconds = Math.floor(ms / 1000);
  if (totalSeconds === 0) {
    return '0s';
  }

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];
  if (hours > 0) {
    parts.push(`${hours}h`);
  }
  if (minutes > 0) {
    parts.push(`${minutes}m`);
  }
  if (seconds > 0) {
    parts.push(`${seconds}s`);
  }

  return parts.length > 0 ? parts.join(' ') : '0s';
}
