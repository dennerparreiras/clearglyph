# ADR 0005 — Export abuse controls

- Status: Accepted
- Date: 2026-08-12
- Owner: Security owner
- Backlog: CG-008

## Context

Unauthenticated document generation can exhaust cost and CPU.

## Decision drivers

No account database, Vercel compatibility, 1 MiB product limit.

## Options considered

Redis rate limiter, Vercel WAF/rate limits, application size/timeout only.

## Decision

MVP enforces 1 MiB + scalar limits, 25s timeout, same-origin checks, and no-store responses. Platform rate limiting is documented as residual risk R-006 until a Vercel project is linked.

## Consequences

Cost risk remains until edge rate limits are configured in the Vercel project.

## Security, privacy, accessibility, and performance impact

Rejects oversized bodies before generation. No payload logs.

## Verification and rollback

API tests for 413/422/415/405. Live preview proof is CG-024.

## References

`docs/security/threat-model.md`, `docs/architecture/vercel-deployment.md`
