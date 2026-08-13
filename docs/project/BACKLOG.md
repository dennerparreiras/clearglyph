# ClearGlyph Backlog

This file is the single source of truth for pending and completed work. Update it before implementation begins and whenever new work is discovered. Do not leave pending work only in chat, source TODOs, commits, or memory.

## Schema

Each item requires a stable `CG-NNN` ID, category, priority, status, discovered date, owner, dependencies, acceptance criteria, evidence, and notes.

Allowed statuses: `TODO`, `READY`, `IN_PROGRESS`, `BLOCKED`, `DONE`, and `WONT_DO`. `BLOCKED` requires a reason and unblocking condition. `WONT_DO` requires an architecture/product decision record.

## Active foundation backlog

### CG-001 — Establish project governance and documentation

- Category: Governance
- Priority: P0
- Status: DONE
- Discovered: 2026-08-12
- Owner: Project maintainers
- Dependencies: Dedicated ClearGlyph repository and execution mega prompt
- Acceptance criteria:
  - Canonical `docs/` hierarchy exists and is indexed.
  - Master development, file/folder, testing, and security policies exist.
  - Architecture, product, design, accessibility, security, performance, and quality baselines exist.
  - `AGENTS.md` and `.cursor/rules/**/*.mdc` link to canonical policies and do not conflict.
  - All internal links and required files pass validation.
- Evidence:
  - 42 canonical Markdown documents (2,051 lines) created under `docs/`.
  - 13 operational `.mdc` rules (228 lines) created under `.cursor/rules/`, plus root `AGENTS.md`.
  - Required-file/frontmatter/canonical-reference validation: 0 missing files, 0 malformed rules.
  - Internal documentation validation across 57 Markdown/MDC files: 0 broken links, 0 unbalanced fences, 0 trailing-whitespace lines, 0 UTF-8 read errors.
  - Backlog validation: 20 unique stable IDs, 0 duplicates.
  - All three supplied asset SHA-256 hashes match `docs/design-system/brand-assets.md`.
  - Completion details recorded in `PROGRESS_LOG.md` at 2026-08-12 21:22 BRT.
- Notes: Governance foundation is complete. CG-002 is the next executable item; no product code was created in this cycle.

### CG-002 — Scaffold the reproducible React and Python workspace

- Category: Architecture
- Priority: P0
- Status: DONE
- Discovered: 2026-08-12
- Owner: Implementation agent
- Dependencies: CG-001
- Acceptance criteria: Complete Phase 1 in the execution mega prompt, including locked installs, strict tooling, CI, Storybook, FastAPI health route, Vercel build proof, and passing foundation gates.
- Evidence: pnpm/Vite/Python 3.12 workspace, GitHub Actions CI, Storybook 8, FastAPI health/metadata routes, `pnpm build` (Vite PWA injectManifest) passed 2026-08-12. Linked `vercel build` against a Vercel project was not run (no linked project); tracked as CG-024.
- Notes: Delivered in the single-PR full-product implementation.

### CG-003 — Build design-system foundations and asset pipeline

- Category: Design system
- Priority: P0
- Status: DONE
- Discovered: 2026-08-12
- Owner: Implementation agent
- Dependencies: CG-002
- Acceptance criteria: Complete Phase 2; preserve master image hashes; generate optimized derivatives and PWA assets deterministically; component stories/tests/docs pass.
- Evidence: 24 `Cg*` packages with SCSS/BEM, stories, tests, TSDoc, `index.ts`, and component docs. The active v2 purple masters produce verified AVIF/WebP/social/PWA derivatives through Sharp and a checksummed manifest. `pnpm test:storybook`, `pnpm storybook:build`, and `pnpm generated:check` pass.
- Notes: Design system precedes product screen composition.

### CG-004 — Build the versioned Unicode inspection and cleaning engine

- Category: Core product
- Priority: P0
- Status: DONE
- Discovered: 2026-08-12
- Owner: Implementation agent
- Dependencies: CG-002
- Acceptance criteria: Official pinned Unicode data, shared manifest, full fixture corpus, context-safe rules, property/mutation tests, and performance budgets pass.
- Evidence: Pinned Unicode 17.0.0 policy, `pnpm unicode:verify` passed, Vitest unit/property tests and Python reserved-name mutation killer passed. Context rules preserve emoji ZWJ, Arabic ZWNJ, Thai ZWSP, variation/tag sequences, and matched bidi.
- Notes: Literal Unicode analysis remains separate from AI-authorship/statistical-watermark claims.

### CG-005 — Implement the accessible inspector experience

- Category: Frontend
- Priority: P0
- Status: DONE
- Discovered: 2026-08-12
- Owner: Implementation agent
- Dependencies: CG-003, CG-004
- Acceptance criteria: Exact visible markers, semantic finding list, worker integration, safe/strict cleaning, undo/redo, clipboard, accessibility fallback, and browser tests pass.
- Evidence: Inspector workspace with semantic list/details, exact UTF-16 visible character map, safe/strict clean, undo/redo/restore, clipboard, local exports, native destructive confirmations, Playwright inspector E2E, and Vitest browser inspect test passed. The default editor remains the accessible textarea. CodeMirror editing decorations and off-thread worker UI wiring are CG-025. Worker request handling is unit-tested via `handleInspectRequest`.
- Notes: Manual AT matrix remains CG-023.

### CG-006 — Implement secure export formats

- Category: Export pipeline
- Priority: P0
- Status: DONE
- Discovered: 2026-08-12
- Owner: Implementation agent
- Dependencies: CG-002, CG-004, CG-005
- Acceptance criteria: Exact `.txt`, `.md`, `.mdc`; honestly labeled `.doc`; parsed-valid `.docx` and `.pdf`; privacy disclosure, headers, negative tests, and no active content.
- Evidence: Local downloads plus FastAPI DOCX/PDF with privacy checkbox, `no-store`, payload-free logs, 57 pytest cases at 99.84% coverage, ADRs 0001/0002/0005.
- Notes: Word `.doc` is an honestly labeled HTML container.

### CG-007 — Complete English, Brazilian Portuguese, and Spanish localization

- Category: Internationalization
- Priority: P0
- Status: DONE
- Discovered: 2026-08-12
- Owner: Implementation agent and human reviewers
- Dependencies: CG-003, CG-005, CG-006
- Acceptance criteria: English default; complete human-reviewed `pt-BR` and `es`; key/interpolation parity; pseudo-locale and E2E locale coverage.
- Evidence: `pnpm i18n:verify` passed with key parity across `en`, `pt-BR`, and `es`. Human native review remains CG-022 before production release.
- Notes: Developer prose stays English.

### CG-008 — Complete PWA, Vercel, security, and release hardening

- Category: Release
- Priority: P0
- Status: IN_PROGRESS
- Discovered: 2026-08-12
- Owner: Implementation agent and maintainers
- Dependencies: CG-002 through CG-007
- Acceptance criteria: Phases 7–10, all quality gates, WCAG 2.2 AA manual evidence, threat-model closure, privacy proof, production preview, and release checklist pass.
- Evidence: PWA injectManifest, security headers in `vercel.json`, Playwright PWA test, CI workflow, bandit clean, pip-audit clean, pnpm audit high clean. Live Vercel preview proof is CG-024. Manual AT is CG-023. Production deploy/tag remains unauthorized.
- Notes: Opening one implementation PR is authorized; production release is not.

## Product and engineering follow-ups

### CG-009 — ClearGlyph legal, domain, package, and social-name review

- Category: Legal/product
- Priority: P1
- Status: TODO
- Discovered: 2026-08-12
- Owner: Product/legal
- Dependencies: None
- Acceptance criteria: Trademark, domain, package registries, social handles, and naming risks are reviewed and a decision is recorded.
- Evidence: Not started.
- Notes: The working name is not a legal-clearance claim.

### CG-010 — Expert review of script-specific Unicode heuristics

- Category: Unicode correctness
- Priority: P1
- Status: TODO
- Discovered: 2026-08-12
- Owner: Product and Unicode/i18n reviewer
- Dependencies: CG-004
- Acceptance criteria: ZWJ/ZWNJ/ZWSP/bidi behavior for supported scripts is reviewed; fixtures and documentation reflect decisions.
- Evidence: Not started.
- Notes: Safe clean must remain conservative until review.

### CG-011 — Expanded PDF script, shaping, font, and emoji fidelity

- Category: Export pipeline
- Priority: P1
- Status: TODO
- Discovered: 2026-08-12
- Owner: Backend maintainers
- Dependencies: CG-006
- Acceptance criteria: Supported-script matrix expands with round-trip fixtures and no silent replacement.
- Evidence: Not started.
- Notes: MVP may report unsupported code points explicitly.

### CG-012 — Evaluate local/offline DOCX and PDF generation

- Category: Privacy/PWA
- Priority: P2
- Status: TODO
- Discovered: 2026-08-12
- Owner: Architecture owner
- Dependencies: CG-006, measured bundle/performance data
- Acceptance criteria: ADR compares privacy, bundle size, memory, compatibility, security, and mobile performance.
- Evidence: Not started.
- Notes: Do not compromise first-load performance for theoretical offline parity.

### CG-013 — Add secure file import

- Category: Future product
- Priority: P2
- Status: TODO
- Discovered: 2026-08-12
- Owner: Product/security
- Dependencies: MVP release, separate import threat model
- Acceptance criteria: Approved format list, size/zip-bomb/macro/parser controls, content isolation, and tests.
- Evidence: Not started.
- Notes: MVP accepts pasted or typed plain text only.

### CG-014 — Add more export formats

- Category: Future product
- Priority: P2
- Status: TODO
- Discovered: 2026-08-12
- Owner: Product
- Dependencies: CG-006, user research
- Acceptance criteria: Format-specific fidelity/security contracts for approved formats such as ODT, RTF, JSON findings, or EPUB.
- Evidence: Not started.
- Notes: Do not expand before current formats are reliable.

### CG-015 — Research statistical watermark detection separately

- Category: Research
- Priority: P2
- Status: TODO
- Discovered: 2026-08-12
- Owner: Research/product
- Dependencies: Separate scientific scope and evaluation corpus
- Acceptance criteria: Independent proposal with accuracy, false-positive, provider/model, privacy, claims, and abuse analysis.
- Evidence: Not started.
- Notes: This is not a hidden-character feature and may never be merged into the cleaning claim.

### CG-016 — Expand confusable and mixed-script analysis

- Category: Future product
- Priority: P2
- Status: TODO
- Discovered: 2026-08-12
- Owner: Unicode/security owner
- Dependencies: CG-004, expert review
- Acceptance criteria: UTS #39-based non-destructive view with context, false-positive review, and accessibility tests.
- Evidence: Not started.
- Notes: No automatic homoglyph replacement.

### CG-017 — Add locales and validate RTL UI

- Category: Internationalization
- Priority: P2
- Status: TODO
- Discovered: 2026-08-12
- Owner: Product/i18n
- Dependencies: CG-007
- Acceptance criteria: Locale selection is research-backed; translation review and full RTL/layout/accessibility test plan are complete.
- Evidence: Not started.
- Notes: Use logical CSS properties from the beginning.

### CG-018 — Independent accessibility audit and penetration test

- Category: Assurance
- Priority: P1
- Status: TODO
- Discovered: 2026-08-12
- Owner: Project maintainers
- Dependencies: Release candidate
- Acceptance criteria: Qualified independent reports are triaged; blockers are resolved and residual risks accepted with owners/expiry.
- Evidence: Not started.
- Notes: Required before high-scale or high-trust launch.

### CG-019 — Product variants and public API evaluation

- Category: Future product
- Priority: P3
- Status: TODO
- Discovered: 2026-08-12
- Owner: Product/architecture
- Dependencies: Stable MVP and usage evidence
- Acceptance criteria: Separate ADRs for browser extension, CLI/desktop, and API/SDK including authentication, quotas, privacy, distribution, and maintenance.
- Evidence: Not started.
- Notes: No speculative platform code in the MVP.

### CG-020 — Incident response and vulnerability disclosure operations

- Category: Security operations
- Priority: P1
- Status: TODO
- Discovered: 2026-08-12
- Owner: Project maintainers
- Dependencies: Ownership/contact decisions
- Acceptance criteria: Security contact, coordinated disclosure, severity/SLA, incident roles, evidence retention, and exercise are operational.
- Evidence: Not started.
- Notes: The baseline process is documented now; real contacts are still required.

### CG-021 — Choose and legally review the open-source license

- Category: Legal/product
- Priority: P1
- Status: TODO
- Discovered: 2026-08-12
- Owner: Product/legal
- Dependencies: CG-009
- Acceptance criteria: SPDX license, third-party notices, font/image-generation terms, and CONTRIBUTING license grant are reviewed and recorded.
- Evidence: Not started.
- Notes: Implementation may ship a working MIT LICENSE for development; that is not legal clearance.

### CG-022 — Independent human review of pt-BR and Spanish product copy

- Category: Internationalization
- Priority: P1
- Status: TODO
- Discovered: 2026-08-12
- Owner: Human i18n reviewers
- Dependencies: CG-007
- Acceptance criteria: Native reviewers confirm scientific caution, privacy disclosure, destructive-action clarity, and claims parity with English.
- Evidence: Not started.
- Notes: Machine-assisted drafts must not be treated as launch-complete without this review.

### CG-023 — Record manual assistive-technology matrix on a release candidate

- Category: Accessibility
- Priority: P0
- Status: TODO
- Discovered: 2026-08-12
- Owner: Accessibility owner
- Dependencies: CG-005, CG-008
- Acceptance criteria: Keyboard, NVDA, VoiceOver macOS/iOS, TalkBack, 320 px/400% zoom, text spacing, forced colors, and reduced-motion rows are populated with date, build, and defects.
- Evidence: Not started.
- Notes: Automated axe results cannot close this item.

### CG-024 — Production Vercel preview privacy and header proof

- Category: Security/release
- Priority: P0
- Status: TODO
- Discovered: 2026-08-12
- Owner: Security owner
- Dependencies: Linked Vercel project and authorized preview
- Acceptance criteria: Production-built preview proves CSP/headers, `no-store` exports, canary-text absence from logs/cache/storage, and SPA/`/api` routing.
- Evidence: Not started.
- Notes: Local `vercel build` does not replace a live preview proof.

### CG-025 — CodeMirror decorations and off-thread inspect worker UI

- Category: Frontend
- Priority: P1
- Status: TODO
- Discovered: 2026-08-12
- Owner: Implementation agent
- Dependencies: CG-005, CG-023
- Acceptance criteria: CodeMirror 6 decorations match the semantic findings list, keyboard/AT parity is proven, and inspection above the measured threshold runs in a worker with revision cancellation and main-thread fallback.
- Evidence: Not started. The MVP ships the accessible textarea editor; `handleInspectRequest` is tested independently.
- Notes: A synchronized, read-only visible character map now exposes exact suspicious ranges without replacing the textarea or semantic findings list. Full CodeMirror editing decorations and worker threshold wiring remain pending. Do not replace the semantic findings list with decorations.

### CG-026 — Deterministic sharp PWA icon and brand derivative generation

- Category: Design system
- Priority: P1
- Status: DONE
- Discovered: 2026-08-12
- Owner: Implementation agent
- Dependencies: CG-003, CG-021
- Acceptance criteria: `scripts/generate-brand-assets.mjs` resizes the master PNG to 192/512/maskable sizes and AVIF/WebP/OG derivatives with checksums; masters remain unmodified.
- Evidence: `scripts/generate-brand-assets.mjs` uses Sharp 0.35.3 to create 64/192/512/maskable PNG icons, 960 px AVIF/WebP hero, 480 px AVIF/WebP empty art, and a 1200 × 630 social card. `generated-manifest.json` records dimensions, bytes, and SHA-256; `scripts/verify-generated.mjs` rejects source or output drift; `pnpm generated:check` passes.
- Notes: Active v2 source hashes are pinned in both the canonical asset document and verification script. Original masters remain preserved.

### CG-027 — Purple visual-system and product-experience overhaul

- Category: Design system / Product quality
- Priority: P0
- Status: DONE
- Discovered: 2026-08-12
- Owner: Codex design and implementation review
- Dependencies: CG-003, CG-005, completed MVP implementation
- Acceptance criteria:
  - The rendered product is audited at mobile and desktop sizes before and after the change.
  - A refined, accessible purple-based semantic palette, typography hierarchy, spacing, radius, elevation, decorative-art, and motion contract is documented in the canonical design-system docs and Cursor rule.
  - Generated raster artwork adds depth and brand character without containing text, replacing semantic content, weakening privacy, or harming LCP/accessibility.
  - The application shell, header, hero/introduction, editor workspace, findings, commands, export surface, disclosures, footer, empty states, light/dark themes, and responsive states use the updated system consistently.
  - Product UX, accessibility, or quality defects discovered during the audit are fixed or recorded as stable backlog items with evidence.
  - Modified components keep SCSS/BEM ownership, i18n, TSDoc, Storybook, and behavioral tests current.
  - All applicable frontend, documentation, generated-asset, build, Storybook, browser, and E2E gates pass; Python gates remain green if affected.
- Evidence:
  - Canonical purple palette/type/radius/elevation/art rules are synchronized across `docs/design-system/**`, ADR 0004, runtime Sass tokens, and `.cursor/rules/design-system/sass-bem.mdc`.
  - Three versioned v2 image-generation masters and nine optimized derivatives are documented and hash/dimension verified.
  - `CgHero`, the two-column workbench, responsive mobile composition, marked character map, finding/export/privacy surfaces, native dialogs, stable light/dark chrome, and default-English locale behavior are implemented.
  - Restore-original baseline, reversible export consent, empty-toast rendering, duplicate heading IDs, offline export feedback, destructive clear confirmation, and OpenAPI generated drift were corrected with tests.
  - Final Playwright visual audit passed at 1440 × 1000 and 390 × 844 in light/dark plus populated findings state. Production JS is 114.06 KiB gzip against the 250 KiB budget; the eager hero WebP is 22,140 bytes.
  - Complete validation evidence is recorded in `PROGRESS_LOG.md` at 2026-08-13 00:00 BRT.
- Notes: Purple is the brand foundation; semantic success/warning/danger colors remain distinct and contrast-safe. CG-008 and CG-021 through CG-025 retain their independent release/manual-review scope.
