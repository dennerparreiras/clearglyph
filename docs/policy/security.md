# Security Policy

Security and privacy are release criteria. The detailed live model is in [`../security/threat-model.md`](../security/threat-model.md).

## Trust model

All pasted text, filenames, locale/options from clients, HTTP headers, generated Unicode source files, dependency packages, and CI inputs are untrusted until validated. The MVP has no account, database, cloud history, public API, file upload, third-party analytics, or arbitrary URL fetch.

## Local-first privacy

- Inspect, clean, diff, copy, and create `.txt`, `.md`, and `.mdc` locally.
- Do not put text in local/session storage, IndexedDB, Cache Storage, URLs, service-worker queues/logs, analytics, traces, or error reports.
- `.docx`/`.pdf` server export requires a clear localized disclosure and explicit action.
- Server routes generate in memory, return immediately with `Cache-Control: no-store, private`, and do not log/store payload or user filename.
- Metrics contain only content-free coarse counts/durations/result codes/build versions.

## Browser controls

- Render input as plain text. No `dangerouslySetInnerHTML`, HTML/Markdown rendering, `eval`, dynamic functions, external script/font/trackers, arbitrary iframe, or user-controlled URL fetch.
- Use strict CSP: default none; self scripts/styles/connect/fonts; constrained images/workers; no object/base/frame/form escape. No production `unsafe-eval`.
- Set HSTS after domain readiness, `nosniff`, `no-referrer`, minimum Permissions Policy, COOP, same-origin resource policy, frame denial, and `X-XSS-Protection: 0`.
- Clipboard writes require a direct gesture; never read automatically.
- Service worker caches versioned app-shell assets only; API and export POSTs are `NetworkOnly`.

## API controls

- Same-origin production calls; exact development origin allowlist; no wildcard CORS.
- Exact methods, JSON content type, strict Pydantic schemas with extras forbidden, enumerated formats/locales/options.
- Limit body bytes before expensive processing; enforce at most 1 MiB plus scalar/filename/page/resource limits.
- Timeouts, cancellation, duplicate prevention, concurrency/abuse controls, and deterministic buffer cleanup are mandatory.
- Use safe RFC problem responses with correlation ID; never expose stack, path, secret, raw request, or library internals.
- User input never becomes a path, shell command, template, raw HTML/XML, header name, log format, import, or outbound URL.

## Output controls

- Sanitize filename base against control/CRLF/path characters, traversal, reserved device names, trailing dots/spaces, and excessive length.
- Use safe ASCII fallback and RFC 5987 `filename*`; assert exact MIME and attachment disposition.
- Fixed escaped template for Word-compatible `.doc`; no scripts, URLs, remote resources, or untrusted attributes.
- DOCX uses library APIs, no raw untrusted OOXML, macros, external relationships, embedded objects, or active content.
- PDF uses text APIs, bundled verified fonts, no HTML, actions, launch behavior, attachments, forms, or remote resources.
- Parse and inspect all generated formats in security tests.

## Supply chain

- Pin direct dependencies, commit lockfiles, use frozen installs, review provenance/maintainers/license/install scripts/transitives/security/bundle.
- Pin GitHub Actions to full commit SHA and minimum permissions.
- Run npm/pnpm audit or approved equivalent, OSV, `pip-audit`, Bandit, CodeQL, secret scan, license scan, and SBOM generation.
- Verify Unicode data and fonts by official URL, version, checksum, and license.
- No critical/high runtime vulnerability ships without owner-approved exploitability analysis, compensating control, expiry, and backlog entry.

## Threat-model triggers

Update the threat model and data flow in the same change as any new input type, export, API route, cache, storage, worker, dependency, browser permission/capability, logging/monitoring system, authentication, database, external integration, deployment provider, or trust boundary.

## Incident rule

Stop publication/deployment when a credible privacy leak, active-content export, secret exposure, supply-chain compromise, authentication/authorization defect, or exploitable critical/high issue is found. Preserve evidence without sensitive payloads, revoke/rotate affected credentials, follow [`../security/incident-response.md`](../security/incident-response.md), and record the event/risk/backlog work.
