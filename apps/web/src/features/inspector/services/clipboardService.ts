/**
 * Clipboard writes from a user gesture. The payload is never logged.
 */

export type ClipboardResult = 'copied' | 'failed';

/**
 * Copy text using the Async Clipboard API.
 *
 * @param text - Explicitly chosen current text.
 * @returns `copied` or `failed`. Failures must offer a manual fallback.
 */
export async function copyText(text: string): Promise<ClipboardResult> {
  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'failed';
  }
}
