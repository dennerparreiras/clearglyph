# AGENTS.md

This file guides coding agents working in ClearGlyph. Canonical policy lives under [`docs/`](docs/README.md); this file is an operational summary and must not contradict it.

## Authority

1. Developer's latest explicit instruction.
2. [`docs/policy/development-rules.md`](docs/policy/development-rules.md).
3. Focused policies: [`file-and-folder-standards.md`](docs/policy/file-and-folder-standards.md), [`testing.md`](docs/policy/testing.md), and [`security.md`](docs/policy/security.md).
4. Other canonical `docs/` architecture/product/design/security/accessibility/performance/quality documents.
5. This file and [`.cursor/rules/`](.cursor/rules/).
6. [`clearglyph-mega-prompt.md`](clearglyph-mega-prompt.md), the original execution brief.

If drift exists, follow the higher authority and fix the lower source in the same change.

## Mandatory work protocol

Before every work cycle:

1. Read relevant canonical docs and rules.
2. Inspect Git status; preserve unrelated/user changes.
3. Find/create a stable `CG-NNN` item in [`docs/project/BACKLOG.md`](docs/project/BACKLOG.md), update acceptance criteria, and mark bounded work `IN_PROGRESS`.
4. Append a start entry to [`docs/project/PROGRESS_LOG.md`](docs/project/PROGRESS_LOG.md).

During work, append meaningful progress/decisions/validation/blockers and add every discovered pending item to the backlog immediately. After work, record exact evidence and mark `DONE` only when all acceptance criteria and gates pass. Backlog/log updates are always mandatory; commits/chat/TODOs do not replace them.

## Product truth

ClearGlyph detects literal hidden/unusual Unicode characters and may flag visible confusables. It does not prove AI authorship, identify a model/provider, or remove statistical token watermarks such as SynthID. Use the claims policy in [`docs/product/copy-and-claims.md`](docs/product/copy-and-claims.md).

## Architecture

- React + maximum-strict TypeScript + Vite frontend; Python/FastAPI on Vercel for server document exports.
- Local-first: inspect, clean, copy, and `.txt`/`.md`/`.mdc` remain in browser memory. No text persistence/logging/analytics/cache/URL.
- Server `.docx`/`.pdf` requires explicit privacy disclosure and uses strict validation, in-memory generation, `no-store`, and payload-free logs.
- Unicode classification comes from pinned/checksummed official data; runtime does not fetch it.
- Contextual safe cleaning preserves legitimate joiners, emoji sequences, variation/tag sequences, bidi use, relevant ZWSP, and spaces. Ambiguity is `review`.

## Engineering rules

1. Design system first: reusable UI is `Cg*` with TSX, SCSS/BEM, tests, stories, TSDoc, public `index.ts`, and component docs.
2. Pure rules first: classification, cleaning, coordinates, filename/export policy, state derivation, and cache/privacy decisions live outside React/routes with colocated tests.
3. TSX owns semantic composition only; SCSS owns styling. No CSS-in-JS/inline styles/utility soup.
4. Sass uses `.cg-block__element--modifier`, `@use`/`@forward`, logical properties, semantic tokens, and nesting ≤ 3.
5. Components do not call `fetch`; use one typed API client. Routes stay thin.
6. No generic `utils`, `helpers`, `common`, or `misc` dumping grounds; follow [`docs/policy/file-and-folder-standards.md`](docs/policy/file-and-folder-standards.md).
7. All user copy uses i18n. English default; `en`, `pt-BR`, `es` complete/human-reviewed. Developer prose is English only.
8. WCAG 2.2 AA is mandatory, including keyboard, focus, semantic findings alternative/fallback, contrast, 320 px reflow, 400% zoom, forced colors, reduced motion, and manual AT testing.
9. TSDoc/JSDoc is mandatory for exported/public domain symbols, components, hooks, commands, types, adapters, worker messages, and significant internal lifecycle/complexity. Python public APIs require equivalent docstrings.
10. Document complexity for scanners/cleaners/diffs/lists/exporters and cleanup for workers, listeners, timers, requests, buffers, and Blob URLs.

## Prohibited shortcuts

Do not use `any`, `as any`, unexplained assertions/non-null assertions, `@ts-ignore`, untracked `@ts-expect-error`, broad Python `Any`/`# type: ignore`, swallowed exceptions, broad lint disables, fake/skipped/focused tests, lowered thresholds, `dangerouslySetInnerHTML`, dynamic evaluation, raw user HTML/XML, wildcard production CORS, text logging/persistence, or silent glyph loss.

Fix contained errors immediately. For cross-cutting failures, stop the unsafe edit and record root cause, affected scope, risk, correction plan, owner/decision, and backlog item. Never mark red work complete.

## Required tests and gates

Follow [`docs/policy/testing.md`](docs/policy/testing.md) and [`docs/quality/quality-gates.md`](docs/quality/quality-gates.md). Critical Unicode/clean/edit/filename/export-security/privacy decisions require 100% coverage plus property and mutation tests. Global minimum is 95% statements/lines and 90% branches/functions.

Before completion run every applicable locked install, format, lint, Stylelint, type, documentation, i18n, Unicode, generated drift, unit/property/browser/API/contract/E2E/Storybook/PWA, build, Vercel build, security/dependency, and accessibility gate. Record results in the progress log. A timeout/OOM/warning/failure is not a pass.

## Security and version control

Update the threat model for new input/output/dependency/API/cache/storage/permission/trust boundaries. Render user text only as text; generate safe documents without active/remote content. Never commit secrets, personal text, temporary exports, caches, coverage, or environment credentials.

Use small cohesive English commits. Do not destructively reset user work or amend/rebase/force-push/publish/deploy/release/open a PR without authorization.
