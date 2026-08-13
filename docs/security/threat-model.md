# Threat Model

## Scope and assets

MVP scope: browser inspector/PWA, worker, local downloads, same-origin FastAPI document export, build/CI, generated Unicode/brand/font assets, and Vercel deployment.

Protected assets: user text and intent, export confidentiality/integrity, browser/session privacy, source/dependency integrity, Unicode-policy correctness, availability/cost, brand/release integrity, and user trust in claims.

## Actors and boundaries

- Ordinary/malicious user controls text, filename base, locale/options, browser requests, timing, and repetition.
- Dependency/build-source attacker may compromise packages, Actions, Unicode/font downloads, lockfiles, or build output.
- Network is untrusted outside HTTPS/Vercel termination.
- Browser main thread ↔ worker is a trust/lifecycle boundary, not a confidentiality boundary.
- Browser ↔ API transmits user text only for explicit server export.
- API ↔ document libraries handles adversarial strings in complex formats.
- Deployment/log/cache systems must never retain content.

## Threats and controls

| ID   | Threat                                                         | Primary controls                                                                                                      | Verification                                    |
| ---- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| T-01 | Bidi controls reorder visible source/UI (Trojan Source class). | Plain-text rendering, visible exact markers, semantic details, no HTML interpretation, bidi fixtures.                 | Unit/browser/E2E malicious corpus.              |
| T-02 | Confusable/mixed scripts mislead users.                        | UTS #39 warning, no auto-replacement, context/claim policy.                                                           | Corpus and copy review.                         |
| T-03 | XSS through pasted HTML/SVG/Markdown/localization/filename.    | React text escaping, no `dangerouslySetInnerHTML`/renderer, fixed templates, CSP.                                     | Injection corpus, CSP/ZAP.                      |
| T-04 | Office/PDF active content or document injection.               | Library text APIs, fixed templates, no raw OOXML/HTML attributes, no links/macros/actions/remote content.             | Package/catalog parser inspection.              |
| T-05 | Header/path injection through filename.                        | Pure strict sanitizer, server-owned paths, safe fallback + RFC 5987, reject CR/LF/control/reserved/traversal.         | Property and route tests.                       |
| T-06 | CPU/memory/cost exhaustion.                                    | 1 MiB/scalar limits, bounded findings/history, linear rules, worker, timeouts, concurrency/rate controls.             | Boundary/adversarial benchmarks and load tests. |
| T-07 | ReDoS.                                                         | Table/range lookups, constrained reviewed regex, static analysis/adversarial benchmarks.                              | Timeout/property tests.                         |
| T-08 | Text leaks via storage/logs/cache/trace/referrer/URL.          | Memory only, no analytics, redaction, no-store, no-referrer, SW `NetworkOnly`.                                        | Canary manual/automated privacy inspection.     |
| T-09 | Cross-origin/CSRF-like export abuse.                           | Same-origin calls, exact Origin/Sec-Fetch validation defense, no wildcard CORS, methods/content type, abuse controls. | Origin/method tests.                            |
| T-10 | Supply-chain/build compromise.                                 | Locked/pinned dependencies, SHA Actions, checksummed data/fonts, audits/CodeQL/SBOM/minimal permissions.              | CI security gates/review.                       |
| T-11 | Service-worker cache poisoning/update disruption.              | Versioned same-origin assets, strict routes/CSP, user update prompt, cache ownership/cleanup.                         | Production PWA E2E.                             |
| T-12 | Clickjacking/MIME sniffing/embedding.                          | CSP frame-ancestors/object/base, `nosniff`, exact MIME, COOP/CORP.                                                    | Header tests.                                   |
| T-13 | SSRF/outbound exfiltration.                                    | No user URL option, no outbound fetch, bundled fonts/assets, dependency review.                                       | Static/code review and tests.                   |
| T-14 | Encoding corruption/malformed UTF-16.                          | Explicit coordinate/encoding rules, invalid-unit findings, strict JSON, export failure on unsupported glyphs.         | Property/export round trips.                    |
| T-15 | Sensitive diagnostic exposure.                                 | Safe problem details, content-free correlation logs, production docs/stacks disabled.                                 | API/error/log tests.                            |

## Required review triggers

File imports, accounts/auth, persistence, analytics/error tracking, public API, external integration, new export/input, arbitrary URL, new document library, new cache/worker/permission, or deployment change requires a new threat-model revision before implementation.

## Residual risks

- Unicode contextual correctness across all writing systems needs expert review (CG-010).
- PDF shaping/font/emoji support is bounded and must fail explicitly (CG-011).
- Platform-level Vercel logs/abuse controls require deployment verification.
- No client tool can prevent a user from intentionally copying sensitive text to the server export; disclosure/choice reduces surprise.

Track these in [`../project/RISK_REGISTER.md`](../project/RISK_REGISTER.md). Critical/high unaccepted risk blocks release.
