# Security Release Checklist

- [ ] Threat model, privacy model, data flow, risk register, and dependency review match the release.
- [ ] No unaccepted critical/high vulnerability or privacy/accessibility/security risk.
- [ ] CSP, HSTS readiness, `nosniff`, no-referrer, Permissions Policy, COOP/CORP, frame/object/base/form restrictions pass on production output.
- [ ] Origin/CORS, methods, content type, strict schemas, byte/scalar/filename/option limits, timeouts, cancellation, and abuse controls pass.
- [ ] No `dangerouslySetInnerHTML`, dynamic evaluation, arbitrary outbound fetch, user-controlled path/template/header/log format, or client secret.
- [ ] Service worker caches app shell only and never API/POST/export/text.
- [ ] Canary text is absent from browser storage/cache/URL/console and provider logs/traces/cache/retention.
- [ ] `.doc`/DOCX/PDF parser inspection proves no forbidden active/remote content or silent glyph loss.
- [ ] Locked installs, audit/OSV, `pip-audit`, Bandit, CodeQL, secret scan, action pinning, Unicode/font checksum/license, SBOM/license, and ZAP checks pass.
- [ ] Production problem responses/logs expose no stack, path, dependency internals, secret, body, snippet, or user filename.
- [ ] Incident/security contacts and deployment rollback/feature containment are ready.
- [ ] Every exception has owner, exploitability/residual-risk analysis, compensating controls, backlog ID, and expiry.
