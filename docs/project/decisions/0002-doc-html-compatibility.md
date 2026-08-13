# ADR 0002 — Word-compatible HTML .doc

- Status: Accepted
- Date: 2026-08-12
- Owner: Export owner
- Backlog: CG-006

## Context

The product requires a `.doc` download. A native CFBF binary Word file is not available without unsafe or heavy dependencies.

## Decision drivers

Honesty, offline availability, XSS safety, and Word consumer compatibility.

## Options considered

Native binary `.doc`, RTF, Word-compatible HTML generated locally.

## Decision

Generate a Word-compatible HTML document locally, escaped as text nodes, labeled as compatibility HTML rather than native binary `.doc`.

## Consequences

The file opens in Word for plain text. UI and docs must not call it native binary Word.

## Security, privacy, accessibility, and performance impact

No scripts, URLs, or remote resources. Works offline.

## Verification and rollback

Assert escaped output and MIME `application/msword`. If consumers reject it, block the format rather than mislabel it.

## References

`docs/architecture/export-pipeline.md`, `docs/product/copy-and-claims.md`
