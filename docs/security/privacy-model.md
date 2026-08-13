# Privacy Model

## Promise

ClearGlyph is local-first and collects no inspected text. The server sees the current text only when the user explicitly requests a server-generated format after a clear disclosure.

## Data classification

- Restricted content: pasted/current/original text, snippets, findings context, clipboard payload, generated document bytes, user-supplied filename.
- Operational metadata: app/build/Unicode version, route template, result code, coarse duration/size bucket, correlation ID.
- Preference data: locale and theme only.

Restricted content may exist only in active browser memory/worker messages and transient API memory for an explicit export. It is never retained. Operational metadata cannot be combined to reconstruct content.

## Storage and logging prohibitions

No restricted content in localStorage, sessionStorage, IndexedDB, Cache Storage, service-worker queue/log, URL/hash/query, browser history, analytics, session replay, error tracker, console, network log owned by the app, server log/trace/metric, database, object store, temp filename, or CI artifact.

## Server export consent

Before the first DOCX/PDF server export in a session, explain that the current text is sent securely to ClearGlyph's same-origin server only to generate the file, is not stored/logged, and the response is not cached. Require the user's affirmative action. Repeat after material privacy behavior/version changes.

## Retention

Application retention is zero after response completion. In-memory buffers are released deterministically. Provider/CDN/log retention settings are verified and documented before production; if infrastructure cannot honor the promise, change the product statement or architecture before release.

## Telemetry

No third-party telemetry in MVP. Content-free operational monitoring may be added only after a privacy review, data schema, retention/access controls, threat-model update, opt-out/consent analysis, tests, and backlog/ADR.

## Verification

Use unique non-sensitive canary text in automated/manual tests, then inspect browser storage/cache, URLs, console, requests, Vercel logs/traces/cache, generated headers, and error paths. Record evidence without copying the canary into permanent logs.
