# Implementation Plan

Execute phases in order. Every phase begins by updating [`BACKLOG.md`](BACKLOG.md) and appending [`PROGRESS_LOG.md`](PROGRESS_LOG.md), and ends with evidence from scoped gates. Plans, stubs, screenshots, or dev-server success do not satisfy an exit condition.

## Phase 0 — Governance baseline

Outcome: canonical docs/policies, AGENTS/Cursor rules, backlog/log/risk/ADR/release records, brand hashes, scope/claims, threat/privacy/accessibility/performance/test baselines.

Exit: CG-001 evidence is complete, links/structure pass, and no product code was prematurely added.

## Phase 1 — Reproducible workspace

Outcome: pnpm/Vite React strict TypeScript, uv/FastAPI strict Python, Storybook/Vitest/Playwright/pytest/Ruff/mypy/security tools, lockfiles, root scripts, SHA-pinned CI, health route, OpenAPI drift, Vercel build proof.

Exit: locked fresh installs and all empty-foundation static/test/build/Storybook/Vercel gates pass. Backlog: CG-002.

## Phase 2 — Design foundations

Outcome: semantic tokens, light/dark/forced-colors, Sass/BEM/Stylelint, self-hosted licensed fonts, deterministic brand derivative pipeline, app shell and foundational `Cg*` components/stories/tests/docs.

Exit: asset drift, Storybook build/a11y/visual baseline, design lint, component tests/docs pass. Backlog: CG-003.

## Phase 3 — Unicode domain

Outcome: pinned/checksummed official Unicode data, schema manifest, upgrade diff, fixture corpus, coordinate model, classifications/context dispositions, safe/strict plans, property/parity/mutation/performance tests.

Exit: critical 100% coverage, mutation target and performance budgets pass; scientific docs are accurate. Backlog: CG-004.

## Phase 4 — Accessible inspector

Outcome: CodeMirror decorations plus semantic list/fallback, revisioned worker, synchronized details, commands/history, safe clean, confirmed strict diff, normalization/space/bidi/selection/clear/restore/copy.

Exit: local journey passes browser/E2E/accessibility/IME/large-input/cleanup checks on mobile and desktop. Backlog: CG-005.

## Phase 5 — Export pipeline

Outcome: exact local text downloads, honest `.doc`, strict FastAPI schemas/filename/errors/headers, secure parsed-valid DOCX, proven-fidelity PDF or explicit unsupported-glyph behavior, privacy disclosure and offline states.

Exit: all six extensions meet documented contracts; active-content and privacy canary checks pass. Backlog: CG-006.

## Phase 6 — Internationalization

Outcome: English source/default, human-reviewed pt-BR/es, pseudo-locale, key/interpolation parity, metadata/accessibility/errors/exports translated, 35% expansion and locale E2E.

Exit: no missing/hard-coded user copy and claims remain scientifically equal. Backlog: CG-007.

## Phase 7 — PWA and Vercel hardening

Outcome: manifest/icons, app-shell-only Workbox, truthful offline/update/reconnect, strict headers/CSP, route/origin/limits/runtime/function-size verification, preview privacy proof.

Exit: production-built PWA and Vercel preview tests pass; canary text is absent from storage/cache/logs.

## Phase 8 — Security review

Outcome: implementation threat-model closure, malicious corpus, audits/Bandit/CodeQL/secret/SBOM/license/ZAP, export artifact inspection, abuse protection, residual-risk ownership.

Exit: no unaccepted critical/high issue; security release checklist complete.

## Phase 9 — Release verification

Outcome: clean full gates across required OS/runtime matrix, manual AT/keyboard/zoom/forced-color/mobile install/Word/PDF, measured budgets, accurate docs/backlog/log/ADRs, clean production preview.

Exit: project and quality release checklists complete.

## Phase 10 — Authorized release

Outcome: authorized version/tag/deployment, retained reports/SBOM/evidence, non-sensitive production smoke, final log/backlog/risk update, immediate production follow-ups.

Never deploy production, publish, tag, release, push, or open a PR unless explicitly authorized.
