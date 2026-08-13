# ClearGlyph Risk Register

Track active risks here and link implementation tasks in [`BACKLOG.md`](BACKLOG.md). A risk is closed only with evidence or an explicit, owner-approved acceptance decision and expiry.

| ID    | Risk                                                                                           |   Impact | Likelihood | Owner               | Mitigation / verification                                                                                     | Status |
| ----- | ---------------------------------------------------------------------------------------------- | -------: | ---------: | ------------------- | ------------------------------------------------------------------------------------------------------------- | ------ |
| R-001 | Product copy implies AI authorship or universal watermark removal.                             |     High |     Medium | Product             | Enforce [`../product/copy-and-claims.md`](../product/copy-and-claims.md); three-locale review; copy tests.    | Open   |
| R-002 | Safe cleaning removes legitimate joiners, variation selectors, tags, spaces, or bidi controls. |     High |     Medium | Unicode owner       | Context rules, expert review CG-010, fixture/property/mutation tests, conservative `review` default.          | Open   |
| R-003 | Pasted text leaks through logs, storage, service worker, analytics, or server exports.         | Critical |     Medium | Security owner      | Local-first architecture, no telemetry, canary privacy verification, `no-store`, redaction, cache exclusions. | Open   |
| R-004 | Rich editor is inaccessible with keyboard or assistive technology.                             |     High |     Medium | Accessibility owner | Semantic findings list, fallback editor, automated and manual matrix, independent audit CG-018.               | Open   |
| R-005 | PDF/DOC output silently corrupts Unicode or misrepresents file compatibility.                  |     High |     Medium | Export owner        | Capability proof, supported-script matrix, parsed round trips, explicit errors, honest `.doc` labeling.       | Open   |
| R-006 | Export endpoints enable resource/cost exhaustion.                                              |     High |     Medium | Backend/security    | 1 MiB limit, scalar cap, timeouts, concurrency/rate controls, Vercel monitoring without content.              | Open   |
| R-007 | Supply-chain compromise in npm, Python, Actions, fonts, or Unicode data.                       | Critical | Low/Medium | Security owner      | Locked installs, SHA-pinned Actions, checksums, SBOM, audits, minimal dependencies, review policy.            | Open   |
| R-008 | PWA caches private text or disrupts active editing during update.                              | Critical | Low/Medium | Frontend/PWA        | App-shell-only cache, API `NetworkOnly`, update prompt, storage inspection and PWA E2E.                       | Open   |
| R-009 | ClearGlyph name or assets create legal/licensing conflict.                                     |   Medium |    Unknown | Product/legal       | CG-009 and license records; do not claim clearance before review.                                             | Open   |
| R-010 | Current Vercel limits/runtime or tool versions differ at implementation time.                  |     High |     Medium | Architecture owner  | Verify official current docs; record versions/ADRs; production `vercel build` and preview proof.              | Open   |

## Review rule

Review this register at the start/end of every implementation phase, security-sensitive change, and release. New trust boundaries or dependencies require a same-change risk entry or documented reason why no new risk exists.
