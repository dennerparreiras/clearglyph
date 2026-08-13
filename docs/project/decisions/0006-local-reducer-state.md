# ADR 0006 — No global state library

- Status: Accepted
- Date: 2026-08-12
- Owner: Frontend owner
- Backlog: CG-005

## Context

The MVP is a single inspector surface.

## Decision drivers

Complexity, privacy (no store serializing text), React 19.

## Options considered

Redux, Zustand, React context for everything, local reducer.

## Decision

Use a feature-local `useReducer` for the inspector session. Persist only locale and theme.

## Consequences

No cross-route store. Adding routes later requires a new ADR.

## Security, privacy, accessibility, and performance impact

Text stays in component state/memory.

## Verification and rollback

Reducer unit tests. Do not add persistence for text.

## References

`docs/architecture/frontend.md`
