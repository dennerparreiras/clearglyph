# PWA and Offline Architecture

ClearGlyph is installable and useful offline without persisting inspected text.

## Cache policy

- Precache only versioned app-shell assets needed for startup.
- Cache-first/stale-while-revalidate only for immutable same-origin hashed assets.
- Network-first navigation with a static offline fallback.
- `NetworkOnly` for all non-GET requests, `/api/*`, DOCX/PDF export, and any payload containing text.
- No Background Sync for exports and no user text in Cache Storage, IndexedDB, local/session storage, or worker logs.

## Offline capabilities

After app-shell installation, inspect, safe/strict preview, transformations, copy, and `.txt`/`.md`/`.mdc` downloads work offline. `.docx`/`.pdf` are disabled with an explanation. `.doc` is offline only if implemented locally.

## Updates

Show a user-controlled update prompt. Never silently reload while text exists. On acceptance, either use a proven memory-only handoff or instruct the user to copy/download; do not add persistence. Activate and clean only ClearGlyph-owned obsolete caches.

## Manifest and assets

Generate manifest metadata, 192/512/maskable icons, favicons, theme colors, start URL, scope, and display settings from deterministic assets/config. Decorative artwork is not semantic content.

## Tests

Test fresh install, production offline reload, all offline local actions, unavailable server exports, reconnect/retry, update waiting/accept/decline, cache version cleanup, unregister/recovery, and canary-text absence from storage/cache. Dev-mode service-worker behavior is not evidence.
