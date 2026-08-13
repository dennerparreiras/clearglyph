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

Use the pinned `@fontsource-variable/manrope` and `@fontsource-variable/jetbrains-mono` packages as build-time WOFF2 sources for the web interface. Declare local `@font-face` rules for Latin/Latin Extended Manrope and Latin JetBrains Mono, retain system fallbacks, and make no runtime font-CDN request. PDF continues to use its independently bundled Noto Sans Regular font.

## Consequences

First paint does not block on a font CDN, typography is stable across supported browsers, and only required subsets are emitted. The web bundle gains font bytes and two audited direct dependencies; system fallback remains available while fonts load.

## Security, privacy, accessibility, and performance impact

No third-party runtime request or user-text disclosure occurs. Manrope remains readable at body sizes, JetBrains Mono clearly distinguishes literal inspection data, and contrast remains token-driven. Font packages stay lockfile-pinned and license review remains part of CG-021.

## Verification and rollback

CSP `font-src 'self'`. Verify production output contains same-origin hashed WOFF2 assets and no Google Fonts or other font host. Roll back by removing the two package sources and returning the semantic stacks to system fonts; PDF behavior is unaffected.

## References

`docs/design-system/tokens.md`
