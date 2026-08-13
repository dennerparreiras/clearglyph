# ADR 0004 — Self-hosted fonts

- Status: Accepted
- Date: 2026-08-12
- Owner: Design-system owner
- Backlog: CG-003

## Context

Runtime font CDNs are forbidden. UI type must remain readable and licensed.

## Decision drivers

License, self-hosting, fallbacks, PDF independence.

## Options considered

Google Fonts CDN, @fontsource packages, fully vendored WOFF2 files.

## Decision

Use system/local Atkinson Hyperlegible and JetBrains Mono stacks with CSS `@font-face` local sources in MVP, and bundle Noto Sans Regular for PDF. Vendored WOFF2 files remain a follow-up if local fonts are missing.

## Consequences

First paint does not block on a font CDN. Visuals may vary by OS until WOFF2 files are vendored.

## Security, privacy, accessibility, and performance impact

No third-party font requests. Contrast remains token-driven.

## Verification and rollback

CSP `font-src 'self'`. Add hashed WOFF2 files under `apps/web/src/assets/fonts/` when downloaded with license files.

## References

`docs/design-system/tokens.md`
