# Testing Policy

Tests prove contracts and protect behavior. Coverage is a floor, not a substitute for meaningful assertions.

## Principles

- Test the smallest stable behavior at the lowest useful layer.
- Keep business rules pure and test them without React, browser, FastAPI, or network.
- Use Arrange–Act–Assert, descriptive behavior names, deterministic fixtures, and public behavior.
- Add positive, negative, boundary, adjacent, repeated, malformed, large, and no-op cases.
- Never use production user text, secrets, network services, or non-deterministic external Unicode data in tests.
- A skipped/focused/quarantined test is a release blocker unless a time-bounded approved exception is in the backlog.
- Do not replace behavioral assertions with snapshots. Visual snapshots are limited to intentional Storybook regression coverage.

## Layers

1. Pure TypeScript/Python unit tests for Unicode rules, edit plans, coordinates, filename policy, export policy, view derivation, and reducers.
2. Property-based tests using `fast-check` and Hypothesis for arbitrary Unicode strings and invariants.
3. Browser component tests for CodeMirror, clipboard, focus, dialogs/menus, i18n, and DOM behavior.
4. Frontend integration tests for worker revisions, commands, API adapter, offline/error state, and complete local flow.
5. FastAPI tests through HTTPX ASGI transport for schemas, routes, headers, limits, errors, cleanup, and exports.
6. Contract/parity tests for shared JSON/schema, limits/error codes, OpenAPI-generated types, and document outputs.
7. Playwright E2E against a production build for mobile/desktop, locales, PWA/offline/update, exports, accessibility smoke, and security headers.
8. Storybook interaction, axe, and visual regression tests.
9. Manual accessibility, real Word/PDF consumer, Vercel preview, and privacy-storage/log checks.

## Critical invariants

Tests must prove:

- inspection never mutates input;
- safe and strict cleaning are idempotent under one policy version;
- safe cleaning preserves every `preserve`/`review` finding;
- edit ranges are valid, non-overlapping, source-matched, and only declared ranges change;
- UTF-16, scalar, grapheme, line, and column coordinates match fixtures;
- worker/direct results match and stale workers never win;
- normalization occurs only by explicit command;
- no rule infers authorship/provider;
- exact textual exports round-trip;
- DOCX/PDF parse and contain no forbidden active/remote content;
- privacy/cache/header decisions are deterministic and tested.

## Unicode corpus

The committed corpus covers all categories in [`../product/unicode-taxonomy.md`](../product/unicode-taxonomy.md), ordinary multilingual text, composed/decomposed forms, emoji ZWJ/variation/tag sequences, Arabic/Persian/Hebrew/Indic/Thai/Lao/Khmer/Myanmar/CJK/Greek/Cyrillic, bidi valid/malformed cases, controls/spaces, invalid UTF-16, noncharacters/private use, confusables, huge lines, dense findings, and adversarial input.

Each fixture records exact expected UTF-16 ranges, code points, positions, disposition, safe/strict output, and rationale. Context-sensitive fixtures cite the applicable Unicode behavior.

## Component/accessibility inventory

Every interactive component tests accessible name/role/state, keyboard operation, focus behavior, disabled/busy duplicate prevention, status/error announcements, long copy, all locales, and state variants. Page tests cover 320 CSS px reflow, 400% zoom, text spacing, forced colors, reduced motion, and color-independent communication.

The rich editor additionally tests paste/type, selection, IME/composition, marker/list synchronization, undo/redo, large text, worker cancellation, fallback mode, and cleanup.

## API and export inventory

Test every format, locale, allowed option, limit boundary, malformed/extra field, content type, method, origin, timeout, filename attack, and controlled library failure. Assert problem responses plus CSP/security/cache/content-disposition headers.

Parse outputs, not only byte length:

- text equals exact input;
- `.doc` matches its documented escaped compatibility container;
- DOCX reopens, preserves text/paragraphs, has expected ZIP parts, and no macro/external relationship;
- PDF parses/extracts supported text and has no action, attachment, form, or remote reference;
- unsupported glyphs fail explicitly rather than disappearing.

## Coverage and mutation

- Critical Unicode classification/cleaning, edit application, filename sanitization, export security, and privacy/cache decision modules: 100% statements, branches, functions, and lines.
- First-party app code globally: at least 95% statements/lines and 90% branches/functions.
- No new uncovered changed production line.
- Mutation testing is mandatory for critical TypeScript and Python policy/rule modules; surviving mutants are triaged, not hidden.
- Generated/config glue exclusions are narrow, documented, owned, and reviewed.

## Test doubles

Mock only external boundaries such as network, time, clipboard, download activation, worker transport, and document-library failure. Do not mock the pure rule under test. Storybook uses deterministic adapters and never production APIs.

## Failure policy

Fix failures in the same work cycle. Never update snapshots/fixtures blindly, loosen assertions, increase timeouts without evidence, serialize suites to hide races, or exclude a platform to achieve green status.
