/**
 * Explicit text transformations that are never applied on ingest.
 */

/**
 * Normalize line endings to LF without touching other characters.
 *
 * @param text - Current text.
 * @returns Text with CRLF and CR converted to LF.
 */
export function normalizeLineEndingsToLf(text: string): string {
  return text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
}

/**
 * Apply Unicode NFC. This can change canonical representation.
 *
 * @param text - Current text.
 * @returns NFC-normalized string.
 */
export function normalizeToNfc(text: string): string {
  return text.normalize('NFC');
}

/**
 * Apply Unicode NFKC. Compatibility mapping can change meaning or presentation.
 *
 * @param text - Current text.
 * @returns NFKC-normalized string.
 */
export function normalizeToNfkc(text: string): string {
  return text.normalize('NFKC');
}

/**
 * Trim trailing whitespace on each line and at the end of the document.
 *
 * @param text - Current text.
 * @returns Text without trailing spaces/tabs on lines.
 */
export function trimTrailingWhitespace(text: string): string {
  return text
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/u, ''))
    .join('\n')
    .replace(/[ \t]+$/u, '');
}
