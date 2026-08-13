/**
 * Decode a JavaScript string into scalar units while tracking UTF-16 offsets.
 *
 * Unpaired surrogates are one invalid unit and never crash the scanner.
 * Complexity is O(n) time and O(n) space in UTF-16 length.
 */

import type { CodeUnit } from '../types/inspection';

const HIGH_SURROGATE_START = 0xd800;
const HIGH_SURROGATE_END = 0xdbff;
const LOW_SURROGATE_START = 0xdc00;
const LOW_SURROGATE_END = 0xdfff;

/**
 * Decode `text` into scalar/unpaired units with line and column coordinates.
 *
 * @param text - JavaScript string. May contain unpaired surrogates.
 * @returns Immutable unit list. Column is 1-based per scalar on the line.
 *
 * @remarks CRLF (`U+000D` `U+000A`) increments the line only on the LF unit.
 */
export function decodeCodeUnits(text: string): readonly CodeUnit[] {
  const units: CodeUnit[] = [];
  let index = 0;
  let scalarIndex = 0;
  let line = 1;
  let column = 1;
  while (index < text.length) {
    const code = text.charCodeAt(index);
    if (code === undefined) {
      break;
    }
    if (code >= HIGH_SURROGATE_START && code <= HIGH_SURROGATE_END && index + 1 < text.length) {
      const low = text.charCodeAt(index + 1);
      if (low !== undefined && low >= LOW_SURROGATE_START && low <= LOW_SURROGATE_END) {
        const codePoint =
          0x10000 + ((code - HIGH_SURROGATE_START) << 10) + (low - LOW_SURROGATE_START);
        units.push({
          codePoint,
          utf16Start: index,
          utf16End: index + 2,
          unpaired: false,
          scalarIndex,
          line,
          column,
        });
        index += 2;
        scalarIndex += 1;
        column += 1;
        continue;
      }
    }
    const unpaired = code >= HIGH_SURROGATE_START && code <= LOW_SURROGATE_END;
    units.push({
      codePoint: code,
      utf16Start: index,
      utf16End: index + 1,
      unpaired,
      scalarIndex,
      line,
      column,
    });
    const next = text.charCodeAt(index + 1);
    const isCrlf = code === 0x000d && next === 0x000a;
    if (code === 0x000a || code === 0x2028 || code === 0x2029 || (code === 0x000d && !isCrlf)) {
      line += 1;
      column = 1;
    } else if (!isCrlf) {
      column += 1;
    }
    index += 1;
    scalarIndex += 1;
  }
  return units;
}

/**
 * Map UTF-16 offsets to grapheme-cluster indexes using `Intl.Segmenter`.
 *
 * @param text - Source string.
 * @returns Array parallel to UTF-16 indexes, or `null` when Segmenter is missing.
 */
export function graphemeIndexByUtf16(text: string): readonly (number | null)[] | null {
  const Segmenter = Intl.Segmenter;
  if (typeof Segmenter !== 'function') {
    return null;
  }
  const indexes: (number | null)[] = Array.from({ length: text.length + 1 }, () => null);
  let graphemeIndex = 0;
  const segmenter = new Segmenter('en', { granularity: 'grapheme' });
  for (const { index, segment } of segmenter.segment(text)) {
    const end = index + segment.length;
    for (let cursor = index; cursor < end; cursor += 1) {
      indexes[cursor] = graphemeIndex;
    }
    graphemeIndex += 1;
  }
  indexes[text.length] = graphemeIndex;
  return indexes;
}
