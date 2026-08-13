# System Architecture

ClearGlyph is a local-first React PWA with a minimal Python document-export API deployed on Vercel.

## Context

```text
User
  │ paste/type, inspect, clean, copy, local downloads
  ▼
React PWA ─── Web Worker ─── Versioned Unicode manifest
  │
  │ explicit disclosed POST for DOCX/PDF only
  ▼
FastAPI Vercel Function ─── in-memory document builder ─── attachment response
```

No account, database, text history, third-party analytics, arbitrary outbound request, or file upload exists in the MVP.

## Runtime boundaries

### Browser

Owns the original/current text, Unicode inspection, contextual safe/strict edit plans, diff, undo/redo, copy, and local `.txt`/`.md`/`.mdc` downloads. The text exists only in live memory and worker messages for the active document revision.

### Worker

Owns CPU-intensive deterministic inspection above a measured threshold. The protocol is typed, versioned, revisioned, and supersedable. A stale response cannot update the UI. It does not persist or transmit content.

### Python API

Owns strict validation, safe filename/content-disposition policy, `.docx`/`.pdf` generation, optional `.doc` compatibility generation, security headers, problem responses, and content-free health/metadata. It does not inspect text or retain it.

### Build system

Owns pinned Unicode-data acquisition/checksums/manifest generation, asset derivatives, OpenAPI TypeScript generation, PWA generation, documentation/link checks, and drift verification.

## Dependency rules

- UI composition depends on `Cg*` public components, commands/hooks, and pure rules.
- Pure rules depend on immutable contracts and generated Unicode data only.
- Components do not call transport; routes do not contain document-layout rules.
- Shared JSON/schema/fixtures define cross-runtime contracts; no source language is falsely shared.
- Runtime Unicode data is bundled and versioned; no runtime fetch.

## Quality attributes

- Privacy: local-first, no persistence, explicit server disclosure.
- Correctness: official Unicode data, conservative contextual cleaning, property/mutation tests.
- Accessibility: semantic alternative to visual markers and WCAG 2.2 AA.
- Security: plain-text rendering, strict API/output validation, no active documents, hardened PWA/headers.
- Performance: linear scanner, worker offload, bounded history/findings/input, measured budgets.
- Deployability: static Vite output plus disposable Vercel Python Functions.

Architecture changes require an ADR, backlog/progress updates, threat-model review, and same-change tests/docs.
