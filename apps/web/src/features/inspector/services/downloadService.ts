/**
 * Local download adapter. Blob URLs are revoked after the click.
 */

export type DownloadInput = Readonly<{
  text: string;
  filename: string;
  mimeType: string;
}>;

/**
 * Trigger a local file download from a user gesture.
 *
 * @param input - Exact text payload, filename, and MIME type.
 * @returns Cleanup is synchronous after click; the URL is revoked.
 */
export function downloadTextFile(input: DownloadInput): void {
  const bytes = new TextEncoder().encode(input.text);
  const blob = new Blob([bytes], { type: input.mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = input.filename;
  anchor.rel = 'noopener';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

/**
 * Word-compatible HTML `.doc` container. This is not a native binary CFBF file.
 *
 * @param text - Current plain text.
 * @returns Escaped HTML document string.
 */
export function buildWordCompatibleHtml(text: string): string {
  const escaped = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
  const withBreaks = escaped.replaceAll('\n', '<br>');
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>ClearGlyph export</title></head><body><p>${withBreaks}</p></body></html>`;
}
