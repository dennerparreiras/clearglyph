/**
 * Vitest stand-in for `virtual:pwa-register`.
 */
export function registerSW(): (reloadPage?: boolean) => Promise<void> {
  return async () => undefined;
}
