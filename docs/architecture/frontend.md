# Frontend Architecture

## Baseline

Use current stable mutually compatible versions of React, TypeScript, Vite, CodeMirror 6, i18next/react-i18next, Sass Embedded, Storybook React/Vite, `vite-plugin-pwa`/Workbox, Vitest, Testing Library, axe integration, `fast-check`, and Playwright. Pin direct dependencies and record exact selections in [`technology-decisions.md`](technology-decisions.md).

## Layers

1. `app/`: app shell, providers, error boundary, optional real routes.
2. `components/cg*/`: reusable accessible design-system components only.
3. `features/inspector/components/`: feature-private compositions.
4. `features/inspector/hooks/`: React lifecycle coordination.
5. `features/inspector/state/`: session reducer/commands/history.
6. `features/inspector/rules/`: pure inspection/cleaning/diff/metrics rules.
7. `features/inspector/services/`: clipboard, download, and typed API adapters.
8. `features/inspector/workers/`: typed worker protocol/client/entry.
9. `i18n/`, `styles/`, and narrow `lib/` infrastructure.

Dependencies point downward; pure rules do not import React/browser infrastructure.

## Editor model

Use CodeMirror for exact UTF-16 range decorations. Store immutable original/current text and a document revision. Findings are derived from current text/policy version. Each finding records UTF-16 range plus scalar, grapheme, line, and column coordinates.

Visual markers never replace the semantic findings list. Selecting either synchronizes the other. Input/context/diff is rendered only as text. Provide a tested plain-text fallback for assistive-technology combinations where the rich editor is not usable.

## Commands and state

Commands: analyze, safe clean, strict clean preview/confirm, selected removal, unusual-space replacement, bidi removal, LF normalization, NFC/NFKC explicit normalization, trailing-whitespace trim, restore, clear, undo/redo, copy, and export.

Keep editor session, derived inspection, ephemeral UI, persisted preferences, and export-network state separate. Persist locale/theme only. Bound history memory. Effects are external synchronization only and clean up reliably.

## Transport

One typed `apiClient` owns same-origin requests, AbortController timeout/cancel, content-type checking, problem normalization, correlation IDs, and OpenAPI-generated types. Components never call `fetch`.

## Error behavior

A global boundary handles unexpected UI failure without exposing text/stacks. Domain/API errors are stable codes mapped to locale strings. Preserve editor content in memory on recoverable errors. Never log the text.

## Browser support

Define and document a current support matrix during Phase 1. The production build must be tested in Chromium, Firefox, and WebKit families plus representative mobile Safari/Chrome. Compatibility changes require evidence, not user-agent branching by default.
