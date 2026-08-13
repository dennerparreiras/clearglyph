# Architecture Decision Records

Use ADRs for decisions that materially affect architecture, dependencies, security, privacy, accessibility, performance, data contracts, deployment, or product truth.

## Naming

Use `NNNN-short-kebab-title.md`, beginning with `0001`. IDs are never reused. Superseded records remain and link to the replacement.

## Required template

```markdown
# ADR NNNN — Title

- Status: Proposed | Accepted | Superseded | Rejected
- Date: YYYY-MM-DD
- Owner: role/name
- Backlog: CG-NNN

## Context

## Decision drivers

## Options considered

## Decision

## Consequences

## Security, privacy, accessibility, and performance impact

## Verification and rollback

## References
```

An ADR records a real decision; it does not replace implementation documentation, backlog status, or progress logging.
