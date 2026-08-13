/**
 * Privacy and cache decisions for local vs server processing.
 *
 * These rules are pure: they do not read storage or the network.
 */

export const LOCAL_EXPORT_FORMATS = ['txt', 'md', 'mdc', 'doc'] as const;
export const SERVER_EXPORT_FORMATS = ['docx', 'pdf'] as const;

export type LocalExportFormat = (typeof LOCAL_EXPORT_FORMATS)[number];
export type ServerExportFormat = (typeof SERVER_EXPORT_FORMATS)[number];
export type ExportFormat = LocalExportFormat | ServerExportFormat;

/**
 * Whether a format is generated entirely in the browser.
 *
 * @param format - Requested download format.
 * @returns `true` when no server round-trip is required.
 */
export function isLocalExportFormat(format: ExportFormat): format is LocalExportFormat {
  return (LOCAL_EXPORT_FORMATS as readonly string[]).includes(format);
}

/**
 * Whether a format requires an explicit privacy disclosure and POST.
 *
 * @param format - Requested download format.
 * @returns `true` for DOCX and PDF.
 */
export function isServerExportFormat(format: ExportFormat): format is ServerExportFormat {
  return (SERVER_EXPORT_FORMATS as readonly string[]).includes(format);
}

/**
 * Service-worker strategy for a request.
 *
 * @param method - HTTP method.
 * @param pathname - Request path.
 * @returns `NetworkOnly` for API/export traffic, otherwise `AppShell`.
 */
export function cacheStrategyForRequest(
  method: string,
  pathname: string,
): 'NetworkOnly' | 'AppShell' {
  if (method.toUpperCase() !== 'GET') {
    return 'NetworkOnly';
  }
  if (pathname.startsWith('/api/')) {
    return 'NetworkOnly';
  }
  return 'AppShell';
}

/**
 * Preference keys that may be persisted. Inspected text is never among them.
 */
export const PERSISTED_PREFERENCE_KEYS = ['cg.locale', 'cg.theme'] as const;

export type PersistedPreferenceKey = (typeof PERSISTED_PREFERENCE_KEYS)[number];

/**
 * Whether a storage key is allowed to persist.
 *
 * @param key - Candidate localStorage key.
 * @returns `true` only for locale and theme.
 */
export function isAllowedPreferenceKey(key: string): key is PersistedPreferenceKey {
  return (PERSISTED_PREFERENCE_KEYS as readonly string[]).includes(key);
}
