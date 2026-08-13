/**
 * Text metrics derived from decoded units. Complexity is O(n).
 */

import type { CodeUnit, TextMetrics } from '../types/inspection';

/**
 * Build input metrics without retaining the source text.
 *
 * @param text - Inspected string, used only for UTF-8 byte length.
 * @param units - Decoded units.
 * @param graphemes - Optional grapheme index table.
 * @returns Immutable metrics.
 */
export function buildTextMetrics(
  text: string,
  units: readonly CodeUnit[],
  graphemes: readonly (number | null)[] | null,
): TextMetrics {
  const lastGrapheme = graphemes?.[text.length] ?? null;
  const lastUnit = units[units.length - 1];
  return {
    utf16Length: text.length,
    scalarCount: units.length,
    graphemeCount: lastGrapheme,
    lineCount: lastUnit === undefined ? 1 : lastUnit.line,
    byteLengthUtf8: new TextEncoder().encode(text).length,
  };
}
