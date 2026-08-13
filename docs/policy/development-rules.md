# Development Rules

This is the authoritative engineering policy for ClearGlyph (`docs/policy/development-rules.md`). It applies to humans and automated agents. If a focused policy conflicts with this file, fix the conflict in the same change and follow this file until resolved.

## 1. Non-negotiable product principles

1. **Scientific honesty.** The app detects literal Unicode artifacts and may flag confusables. It does not prove AI authorship or remove statistical token watermarks.
2. **Privacy first.** Inspection, cleaning, clipboard, and simple text exports run locally. User text is not persisted, logged, cached, tracked, or placed in URLs. Server document exports are explicit and `no-store`.
3. **Design system first.** Reusable UI is a documented `Cg*` component with SCSS/BEM, stories, tests, and accessibility contracts before feature consumption.
4. **Pure rules first.** Classification, contextual safety, edit planning, filename decisions, and export policies live outside React/routes and have colocated tests.
5. **Accessibility by construction.** WCAG 2.2 AA, keyboard parity, screen-reader path, focus, contrast, reflow, reduced motion, and 44 px primary targets are release requirements.
6. **Internationalization by construction.** English is default; English, Brazilian Portuguese, and Spanish are complete. No user-facing copy is hard-coded.
7. **Deterministic dependencies and data.** Lockfiles, pinned direct dependencies, versioned Unicode data, checksums, and generated-file drift checks are mandatory.
8. **Zero-error quality.** No type, lint, format, test, documentation, build, accessibility, security, dependency, or deployment error is accepted as complete.
9. **Documentation is implementation.** Behavior, policies, architecture, threat model, Storybook, backlog, and progress records change together.
10. **Performance is a contract.** Scanner complexity, worker lifecycle, list rendering, document generation, bundle weight, and memory are measured and documented.

## 2. Mandatory work-cycle protocol

Before work:

1. Read root `AGENTS.md`, the relevant `.cursor/rules/*.mdc`, this policy, and relevant focused docs.
2. Inspect Git status and preserve unrelated changes.
3. Find or create a stable item in [`../project/BACKLOG.md`](../project/BACKLOG.md); update acceptance criteria and mark bounded work `IN_PROGRESS`.
4. Append a start entry to [`../project/PROGRESS_LOG.md`](../project/PROGRESS_LOG.md).
5. Identify trust boundaries, i18n, accessibility, design-system, tests, documentation, and performance impact before editing.

During work:

1. Make cohesive, reviewable changes; preserve existing public contracts unless the backlog/ADR explicitly changes them.
2. Add/update tests with the rule, not later.
3. Add/update user translations, stories, component docs, architecture, threat model, and generated contracts in the same change.
4. Append meaningful decisions, validation results, blockers, and newly discovered work to the progress log; add all pending work to the backlog immediately.
5. Fix contained errors immediately. Stop on unsafe cross-cutting errors and record a correction plan.

Before completion:

1. Review the complete diff and verify no unrelated file, secret, private fixture, debug artifact, or suppression is present.
2. Run scoped checks while editing, then every applicable gate in [`../quality/quality-gates.md`](../quality/quality-gates.md).
3. Verify performance, accessibility, privacy/security, i18n, and docs—not only unit tests.
4. Record exact commands and results in the progress log.
5. Mark the backlog item `DONE` only after acceptance evidence is linked. Otherwise leave it active/blocked.

## 3. Error triage and prohibited bypasses

Zero tolerance means an error is resolved or explicitly blocks completion. It does not mean hiding diagnostics.

Never use these to bypass a defect:

- TypeScript `any`, `as any`, unexplained assertions, unproven non-null assertions, `@ts-ignore`, or untracked `@ts-expect-error`;
- broad Python `Any`, unexplained `# type: ignore`, swallowed exceptions, or unbounded `except Exception` handling;
- broad ESLint/Stylelint/Ruff disables;
- skipped/focused tests, fake assertions, snapshot replacement of meaningful behavior, or lowered coverage/mutation thresholds;
- excluding hard production files from quality tools;
- weakened compiler options, CSP, CORS, size limits, validation, or security headers merely to pass;
- casting unvalidated external data into trusted types;
- marking a task done while a required gate is red.

For a cross-cutting error, record: symptom, root cause/evidence, why a one-line patch is unsafe, affected modules/owners, correction scope, risk, required decision, and whether unrelated work can safely continue.

## 4. TypeScript, React, and documentation

- TypeScript uses maximum practical strictness: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitReturns`, `noImplicitOverride`, `useUnknownInCatchVariables`, `verbatimModuleSyntax`, and exhaustive unions.
- Untrusted input begins as `unknown` and is validated/narrowed. Coordinate systems and sanitized names use distinct types where confusion is dangerous.
- Exported symbols have explicit return types and useful TSDoc. Public components, hooks, functions, commands, types, domain constants, adapters, worker messages, and test helpers are documented.
- Non-trivial internal functions/effects/callbacks document intent, invariants, side effects, cleanup, and complexity.
- React `*.tsx` owns semantic composition and narrow orchestration. No business rules, transport, CSS objects, giant effects, or inline domain transformations live in JSX.
- Effects only synchronize with external systems, have complete dependencies and cleanup, and are safe under Strict Mode replay.
- Prefer local state/reducers; add a global state dependency only through an ADR supported by real cross-route complexity.
- Components never call `fetch`; use the typed API boundary.
- User text is always rendered as text data. `dangerouslySetInnerHTML`, runtime Markdown/HTML rendering, `eval`, and dynamic code generation are forbidden.

## 5. Python standards

- Use a Vercel-supported stable Python version, `uv`, committed `uv.lock`, Ruff, mypy strict, pytest, Hypothesis, Bandit, and `pip-audit`.
- Public modules/classes/functions/routes/validators/exporters have English docstrings with parameters, return, exceptions, privacy, and complexity/resource behavior.
- Pydantic v2 strict schemas validate transport and forbid extras. Domain modules receive typed validated input.
- Generate documents in memory; never use user input as a path, template, command, import, header name, or log format.
- Exceptions are mapped once into safe problem responses. Production never exposes stacks, paths, environment values, or library details.
- Avoid native/heavy binaries until an ADR and Vercel deployment proof cover bundle, cold start, license, security, and maintenance.

## 6. Pure business rules and tests

Put deterministic decisions in domain-named modules such as `*Rules.ts`, `*Adapter.ts`, `*Builder.ts`, or focused Python domain modules. Pure code does not import React, DOM APIs, translation runtime, network, browser storage, clocks, random generators, FastAPI routes, or UI.

At minimum, these are pure and tested:

- Unicode classification/context/disposition;
- coordinate mapping, metrics, edit-plan construction/application;
- filename sanitization and export option rules;
- view-model derivation and command preconditions;
- locale-independent error/category mappings;
- cache/privacy decisions.

Colocate tests with TypeScript rules; mirror Python domain tests in a predictable `tests/` structure. Use the shared fixture corpus for cross-language contracts.

## 7. Design, styling, and Storybook

- Sass Embedded/SCSS and strict `.cg-block__element--modifier` BEM are mandatory.
- Use `@use`/`@forward`, logical properties, semantic tokens, nesting depth no greater than three, and no CSS-in-JS, utility-class soup, `@import`, one-off values, or unexplained `!important`.
- Reusable UI lives in `components/cg*/` with component, SCSS, tests, stories, optional pure rules/tests, types, index, and a component document.
- Build the missing primitive before the screen that needs it.
- Storybook covers variants, empty/loading/busy/disabled/error, narrow/desktop, long localized content, light/dark, reduced motion, forced colors, and keyboard focus where applicable.
- Interactive surfaces declare native semantics, name, state, keyboard behavior, focus behavior, touch target, duplicate-activation handling, and status/error behavior.

## 8. Accessibility

- Follow [`../accessibility/accessibility-standard.md`](../accessibility/accessibility-standard.md) and WCAG 2.2 AA.
- Prefer semantic HTML; ARIA supplements rather than replaces native behavior.
- Every function is keyboard-accessible with visible focus and no trap.
- Rich editor decorations have a complete semantic findings-list alternative and a tested plain-text fallback when needed.
- Never use color alone; meet contrast, reflow, zoom, text spacing, motion, forced-color, touch-target, error, and live-region requirements.
- Automated axe/Lighthouse results do not replace the manual assistive-technology matrix.

## 9. Internationalization

- User-facing copy, accessibility labels, errors, metadata, PWA copy, export labels, and document messages use namespaced i18n keys.
- Default/fallback is English; launch locales are `en`, `pt-BR`, and `es`.
- Use full sentences, plural/select rules, named escaped interpolation, `Intl` formatting, key/placeholder parity, and human translation review.
- Developer prose is English only. Locale resources are the exception.
- Persist locale/theme only; never persist inspected text.

## 10. Security and privacy

Follow [`security.md`](security.md), [`../security/threat-model.md`](../security/threat-model.md), and [`../security/privacy-model.md`](../security/privacy-model.md).

- Inspection, cleaning, copy, and text downloads remain local.
- No analytics, session replay, trackers, accounts, database, cloud history, or text storage in MVP.
- Server exports require explicit disclosure/action, strict limits, exact content type/origin/method validation, `no-store`, redacted logs, in-memory generation, and no active/remote content.
- Update the threat model for every new input, output, dependency, browser capability, API route, cache, or trust boundary.
- Dependencies are minimal, reviewed, locked, audited, licensed, and recorded. Actions are SHA-pinned with minimum permissions.

## 11. Performance and lifecycle

- Scanner target is `O(n + k)` with at most justified `O(k log k)` ordering. No catastrophic regex or repeated slicing/state updates.
- Use a typed, versioned, abortable/supersedable worker over the measured threshold; stale revisions never update UI.
- Respect limits/budgets in [`../performance/budgets.md`](../performance/budgets.md).
- Document time/space complexity for non-trivial symbols and measure representative/adversarial corpora.
- Clean workers, listeners, timers, requests, buffers, object URLs, and subscriptions deterministically.

## 12. Version control and language

- Preserve unrelated changes; never use destructive reset/checkout against user work.
- Use small cohesive English commits. Do not amend, rebase, force-push, publish, deploy production, release, or open a PR without authorization.
- Never commit secrets, personal text, environment credentials, caches, coverage, or temporary exports.
- All human-written developer content is English, including comments, docs, reviews, commit/PR text, ADRs, and agent rules.

## 13. Definition of completion

A task is complete only when behavior, pure rules, tests, types, TSDoc/docstrings, i18n, accessibility, design-system artifacts, security/privacy, performance, documentation, backlog evidence, progress log, generated files, and all applicable gates agree. CI success alone is not proof; a plan/stub/screenshot/manual happy path is not completion.
