/**
 * Filename sanitization mirrored from the Python export policy.
 *
 * Complexity is O(n). The function never uses the input as a filesystem path.
 */

const DEFAULT_BASE = 'clearglyph-cleaned';
const MAX_LENGTH = 80;
const RESERVED = new Set([
  'con',
  'prn',
  'aux',
  'nul',
  ...Array.from({ length: 9 }, (_, index) => `com${index + 1}`),
  ...Array.from({ length: 9 }, (_, index) => `lpt${index + 1}`),
]);

/**
 * Sanitize an untrusted download basename.
 *
 * @param raw - User-supplied filename base.
 * @returns Safe basename without an extension.
 */
export function sanitizeFilenameBase(raw: string): string {
  const withoutControls = raw.replace(/[\u0000-\u001f\u007f]/g, ''); // eslint-disable-line no-control-regex -- strip C0 controls from untrusted names
  const segments = withoutControls
    .split(/[\\/]+/u)
    .filter((segment) => segment !== '' && segment !== '.' && segment !== '..');
  const joined = segments.join('-');
  const withoutIllegal = joined.replace(/[<>:"|?*]/g, ' ');
  const collapsed = withoutIllegal.replace(/\s+/g, ' ').replace(/^[ .]+|[ .]+$/g, '');
  if (collapsed === '') {
    return DEFAULT_BASE;
  }
  const capped = collapsed.slice(0, MAX_LENGTH).replace(/[ .]+$/g, '');
  if (capped === '') {
    return DEFAULT_BASE;
  }
  const stem = capped.split('.')[0]?.toLowerCase() ?? '';
  if (RESERVED.has(stem) || RESERVED.has(capped.toLowerCase())) {
    return `file-${capped.toLowerCase()}`;
  }
  return capped;
}

/**
 * Build a default timestamped basename. The clock is injected by the caller.
 *
 * @param isoTimestamp - ISO-8601 timestamp from the adapter, not from this module.
 * @returns `clearglyph-cleaned-YYYYMMDD-HHmmss`
 */
export function defaultTimestampedBase(isoTimestamp: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/.exec(isoTimestamp);
  if (!match) {
    return DEFAULT_BASE;
  }
  const [, year, month, day, hour, minute, second] = match;
  return `clearglyph-cleaned-${year}${month}${day}-${hour}${minute}${second}`;
}
