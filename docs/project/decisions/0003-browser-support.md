# ADR 0003 — Browser support

- Status: Accepted
- Date: 2026-08-12
- Owner: Frontend owner
- Backlog: CG-008

## Context

The PWA must work on current mobile and desktop browsers without user-agent branching.

## Decision drivers

Clipboard, PWA, CSS, `Intl.Segmenter`, and Vite baseline.

## Options considered

IE11, last two versions of Chromium/Firefox/Safari, or evergreen only.

## Decision

Support current Chromium, Firefox, and WebKit desktop plus current Chrome/Safari iOS/Android. `Intl.Segmenter` is used when present; grapheme indexes are `null` otherwise.

## Consequences

No polyfill bundle for Segmenter. Fallback editor remains available.

## Security, privacy, accessibility, and performance impact

Reduces bundle size. Manual AT matrix still required.

## Verification and rollback

Playwright Chromium and mobile projects. Expand WebKit in CI when the runner image allows.

## References

`docs/architecture/frontend.md`
