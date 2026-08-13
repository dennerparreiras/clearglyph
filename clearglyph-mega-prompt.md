# ClearGlyph — Execution Mega Prompt

> Use this document as the authoritative execution prompt for a new, dedicated project. Do not treat it as a loose product brief. Implement it phase by phase, preserve its constraints, and prove every completion claim with tests, generated artifacts, and updated documentation.

## 0. Mission, role, and non-negotiable outcome

You are the principal engineer, application-security engineer, accessibility specialist, design-system owner, test architect, technical writer, and release engineer responsible for building **ClearGlyph**.

ClearGlyph is a privacy-first, mobile-first, installable web application that reveals literal hidden or unusual Unicode characters in pasted text, explains them, lets the user clean or transform the text safely, copies the current result to the clipboard, and exports it as `.txt`, `.md`, `.mdc`, `.doc`, `.docx`, or `.pdf`.

The working brand is:

- **Name:** ClearGlyph
- **Tagline:** **See every character. Keep only what you mean.**
- **Product promise:** Make invisible text structure inspectable and removable without pretending to prove who or what authored the text.
- **Personality:** calm, precise, transparent, privacy-respecting, technically honest, and reassuring rather than alarmist.

The result must be:

- built with **React + TypeScript** on the frontend and **Python** on the backend;
- deployable on **Vercel** without an architecture rewrite;
- a real **PWA** with an intentional offline contract;
- mobile-first and excellent on desktop web;
- compliant with **WCAG 2.2 AA**, with selected AAA practices where practical;
- internationalized in **English (default), Brazilian Portuguese, and Spanish**;
- styled with **Sass/SCSS using strict BEM naming**;
- documented with rigorous **TSDoc/JSDoc**, plus Python docstrings;
- governed by a zero-tolerance quality policy;
- built around deterministic pure rules with colocated tests;
- secure by design, local-first for text inspection, and honest about the privacy boundary of server-generated exports.

Do not merely generate a plan or scaffold. Build a production-ready MVP, validate it, document it, and leave a traceable backlog for explicitly deferred work.

## 1. Execution-location safety precondition

This prompt and the provided image files may initially be staged in the root of an unrelated repository. Before changing application code:

1. Confirm that the current working directory is the new, dedicated ClearGlyph repository.
2. If the directory contains another established product, such as the Member app from which these quality rules were derived, **do not overwrite, delete, rename, reset, or repurpose it**.
3. If the target repository or destination path is unclear, stop and ask for the exact target path.
4. Never use destructive Git commands such as `git reset --hard`, never erase an existing workspace, and never discard changes you did not create.
5. Preserve this prompt until its requirements have been transferred into the ClearGlyph policy documentation and implementation backlog.

## 2. Authority, precedence, and working protocol

Create and enforce the following precedence inside the new repository:

1. The developer's latest explicit instruction.
2. `docs/policy/development-rules.md` as the authoritative engineering policy.
3. `docs/policy/security.md`, `docs/policy/testing.md`, and `docs/policy/file-and-folder-standards.md`.
4. Architecture and design-system documents under `docs/`.
5. `AGENTS.md` and `.cursor/rules/**/*.mdc`, which are concise operational summaries and must never silently contradict the authoritative docs.

When two rules conflict, the higher-precedence source wins and the lower-precedence document must be corrected in the same change.

### 2.1 The two files that must always be maintained

Create these files during Phase 0, before feature implementation:

- `docs/project/BACKLOG.md`
- `docs/project/PROGRESS_LOG.md`

Their maintenance is a **non-negotiable rule**, not an optional project-management convenience.

For **every development session and every implementation phase**:

1. Add or update the relevant backlog item before starting.
2. Mark exactly one current item or a clearly bounded set of parallel items as `IN_PROGRESS`.
3. Append a timestamped progress-log entry after each meaningful step, decision, validation run, discovered risk, or blocker.
4. Record any newly discovered pending work in the backlog immediately; do not leave it only in chat, a TODO, a commit message, or memory.
5. When a task is complete, record its acceptance evidence and validation commands before changing its status to `DONE`.
6. If work is deferred, record why, the risk, the owner or decision maker, dependencies, exit criteria, and target milestone.
7. Never mark a task done while its tests, documentation, security review, accessibility checks, or quality gates are incomplete.

The backlog must use stable IDs such as `CG-001` and include at least: title, category, priority, status, discovered date, owner, dependencies, acceptance criteria, evidence, and notes. Allowed status values are `TODO`, `READY`, `IN_PROGRESS`, `BLOCKED`, `DONE`, and `WONT_DO`. `BLOCKED` requires an explicit reason and unblocking condition. `WONT_DO` requires a decision record.

The progress log is append-only. Corrections are new entries; historical entries are not silently rewritten. Each entry must include date/time with timezone, backlog IDs, work performed, files affected, decisions, commands run and results, discovered follow-ups, and next action.

### 2.2 Error triage and zero tolerance

There is zero tolerance for TypeScript errors, Python type errors, lint errors, failing tests, skipped tests introduced to bypass failures, broken documentation links, known accessibility regressions, critical/high dependency vulnerabilities, or red production builds.

When an error appears mid-edit:

- Fix trivial and contained errors immediately in the same edit cycle.
- For a complex or cross-cutting error, stop the unsafe edit, add a backlog item, and document a correction plan: what is wrong, why a one-line patch is unsafe, proposed scope, affected files/owners, risk, and whether current work can proceed.
- Never bypass the problem with `any`, `as any`, non-null assertions on un-narrowed values, `@ts-ignore`, untracked `@ts-expect-error`, broad `# type: ignore`, unexplained lint disables, swallowed exceptions, fake test assertions, or lowered quality thresholds.
- A CI-only failure is still a product failure. Reproduce it locally or record a genuine environment blocker with evidence.

### 2.3 Change and version-control protocol

- Inspect the working tree before each work cycle and preserve unrelated or user-owned changes.
- Use short-lived branches and small, intentional commits whose messages are English and describe one cohesive outcome. Follow Conventional Commits only if the repository adopts and documents it consistently.
- Never commit secrets, environment files with credentials, private sample text, generated local caches, coverage output, or personal data.
- Do not amend, rebase, force-push, publish, deploy production, create a release, or open a pull request unless authorized by the developer/workflow.
- A commit is not a progress record. The backlog and append-only progress log remain mandatory even when Git history is clean.
- Before committing, review the complete diff, generated artifacts, dependency/lock changes, documentation impact, and relevant gates. Before release, run the entire gate set from a clean checkout.
- Use English for commit messages, pull-request titles/descriptions, review notes, code comments, TSDoc/JSDoc, Python docstrings, and all developer-facing repository content.

## 3. Scientific and product truth boundary

ClearGlyph must distinguish these concepts precisely:

1. **Literal Unicode artifacts:** actual code points in the text, including zero-width characters, format controls, bidirectional controls, tags, variation selectors, unusual spaces, control characters, and other default-ignorable code points. ClearGlyph can inspect these deterministically.
2. **Visual confusables:** visible characters from different scripts that can look alike. These can be flagged with Unicode security data, but they are not necessarily hidden and are not automatically malicious.
3. **Statistical LLM watermarks:** signals embedded by changing token-selection probabilities during generation, such as SynthID-Text. These are not literal invisible Unicode characters and cannot be reliably removed by deleting zero-width code points.
4. **AI authorship detection:** a probabilistic and error-prone inference that is outside the MVP.

The UI, marketing copy, metadata, documentation, and tests must never claim that:

- finding a hidden character proves that an LLM wrote the text;
- absence of hidden characters proves that a human wrote the text;
- cleaning literal Unicode artifacts removes every possible LLM watermark;
- the application identifies a specific provider or model;
- every invisible character is malicious or safe to delete.

Use wording such as “hidden or unusual characters found,” “potentially suspicious,” “context-dependent,” and “no literal artifacts detected.” Avoid “AI detected,” “watermark removed,” or provider attribution unless a future, independently validated feature explicitly supports that claim.

Include an always-available “What this app can and cannot detect” explanation in all three locales.

## 4. Brand identity and provided image assets

The following original raster assets are supplied next to this prompt at repository root:

| Root filename | Source dimensions | Required role |
|---|---:|---|
| `clearglyph-pwa-icon-source.png` | 1254×1254 | Master raster source for PWA icons, favicon derivatives, and app-store-style install artwork. |
| `clearglyph-hero-illustration.png` | 1536×1024 | Landing/inspector hero artwork. It must remain decorative; real headings and actions stay as semantic HTML. |
| `clearglyph-empty-state.png` | 1254×1254 | Empty editor/findings-state illustration. |

Before moving them, verify that all three exist and record their dimensions and SHA-256 hashes in `docs/design-system/brand-assets.md` and the progress log. Do not regenerate or overwrite them unless explicitly asked.

After the web scaffold exists:

1. Move the masters to `apps/web/src/assets/brand/source/` using the same filenames.
2. Generate optimized responsive AVIF and WebP derivatives for the hero and empty state, plus a lossless fallback where justified.
3. Generate `192x192`, `512x512`, and maskable PWA icons from `clearglyph-pwa-icon-source.png`; keep the central symbol inside the mask-safe zone.
4. Generate favicon derivatives and an exact-text Open Graph card through a deterministic build script. The Open Graph card may compose the hero art with real rendered brand text; do not depend on image-generation text rendering.
5. Set explicit width/height or `aspect-ratio` to prevent layout shift.
6. Lazy-load non-critical artwork. Do not lazy-load the immediately visible critical hero if doing so worsens LCP; measure the result.
7. Give decorative images `alt=""` and remove them from the accessibility tree. Do not repeat adjacent text as image alt text.
8. Define source/derivative ownership, compression commands, licenses, and usage locations in the brand-asset document.

The image-generation prompts used for these assets must be preserved in `docs/design-system/brand-assets.md` as provenance notes:

- PWA icon: a magnifying lens intersecting abstract text bars, revealing mint dots and an amber hidden marker on midnight navy.
- Hero: abstract text lines inspected under a magnifying lens, with hidden markers before and clean lines after; no in-image text.
- Empty state: a calm blank document, small magnifier, and subtle hidden markers; no in-image text.

Treat **ClearGlyph** as a working product name until legal/domain review is completed. Add trademark, package-name, social-handle, and domain checks to the backlog; do not claim clearance based only on a search-engine query.

## 5. MVP product scope

### 5.1 Primary user journey

The main route must let a user:

1. Open the app and immediately understand the privacy boundary.
2. Paste or type plain text into the inspector.
3. See hidden or unusual characters represented visibly inside the editor at their exact positions.
4. See a live summary grouped by category and severity.
5. Select a visible marker or finding-list item and synchronize focus between the two.
6. Read the code point, Unicode name, category, position, risk explanation, context, and recommended action.
7. Press the visually dominant **Clean safely** action.
8. Preview exactly what will change when any contextual/ambiguous removal is involved.
9. Undo, redo, or restore the original input.
10. Copy the current or cleaned result to the clipboard.
11. Download the current result as `.txt`, `.md`, `.mdc`, `.doc`, `.docx`, or `.pdf`.
12. Continue using inspect, safe clean, copy, and simple text downloads while offline after the PWA app shell has been installed/cached.

### 5.2 Required text actions

Implement these as separately testable commands with undo history:

- Analyze automatically without mutating input.
- Clean safely — primary action.
- Clean all flagged invisible artifacts — advanced destructive action with diff preview and confirmation.
- Replace selected unusual spaces with ASCII spaces.
- Remove selected bidirectional controls.
- Remove selected finding(s).
- Normalize line endings to LF, as an explicit command only.
- Normalize to NFC, as an explicit command with preview.
- Normalize to NFKC only under an advanced warning because compatibility normalization can change meaning or presentation.
- Trim trailing whitespace.
- Copy current text.
- Copy cleaned preview/result.
- Restore original input.
- Clear the editor, with confirmation when meaningful content exists.

Do not silently normalize, trim, collapse whitespace, render Markdown, or mutate pasted text on ingest.

### 5.3 Export contract

Support these formats in the initial production release:

| Format | Processing location | Contract |
|---|---|---|
| `.txt` | Browser/local | UTF-8 plain text, no surprise BOM, exact current text. |
| `.md` | Browser/local | UTF-8 plain Markdown source; do not render or reinterpret it. |
| `.mdc` | Browser/local | Same textual payload contract as Markdown with `.mdc` extension. |
| `.doc` | Browser or Python, documented compatibility export | Word-compatible legacy document using a sanitized, fixed template. Clearly document if the implementation is Word-compatible HTML/RTF rather than proprietary binary CFBF `.doc`; never misrepresent the container. |
| `.docx` | Python/Vercel Function | Valid Office Open XML generated in memory with `python-docx`; no macros, remote relationships, or active content. |
| `.pdf` | Python/Vercel Function | Valid PDF generated in memory with embedded/subset Unicode-capable fonts for the supported text repertoire; never silently drop unsupported glyphs. |

For every download:

- Use a sanitized filename with a safe default such as `clearglyph-cleaned-YYYYMMDD-HHmmss.ext`.
- Block path traversal, control characters, CR/LF header injection, reserved Windows device names, trailing dots/spaces, and unreasonable filename length.
- Send the exact MIME type, `X-Content-Type-Options: nosniff`, and `Content-Disposition: attachment` with safe ASCII fallback plus RFC 5987 `filename*` where applicable.
- Set `Cache-Control: no-store, private` on server-generated document responses.
- Revoke browser Blob URLs after use.
- Verify generated files by parsing them in tests rather than asserting only that bytes exist.

If a PDF font cannot represent a character, return a localized, actionable error that recommends `.txt` or `.docx`; do not replace it silently with `?` or an empty glyph. Add broader font coverage to the backlog with a fixture proving the gap.

### 5.4 Explicit MVP exclusions

Do not add these without separate approval:

- user accounts, authentication, cloud text history, or a database;
- storing pasted text in analytics, logs, local storage, IndexedDB, error trackers, or service-worker caches;
- file upload/import; MVP input is pasted or typed plain text;
- statistical LLM-watermark detection or AI-authorship scoring;
- automatic homoglyph replacement;
- collaborative editing or shareable server links;
- arbitrary HTML or Markdown preview;
- ads or third-party trackers;
- external runtime font/CDN dependencies.

## 6. Technology baseline and decision discipline

Use current stable, mutually compatible versions at implementation time. Pin direct dependencies, commit lockfiles, and record exact versions and rationale in `docs/architecture/technology-decisions.md`. Do not blindly choose a newer major if Vercel, Storybook, CodeMirror, Workbox, or another critical tool is not compatible.

### 6.1 Frontend

Use:

- React 19 or the latest stable React release supported by the chosen toolchain.
- TypeScript in maximum practical strictness.
- Vite with the official React plugin.
- `pnpm` workspaces and a committed `pnpm-lock.yaml`.
- React Router only if multiple real routes exist; do not add routing abstraction for a single screen without need.
- CodeMirror 6 as the text-inspector/editor foundation because per-range decorations and exact offsets cannot be represented safely in a plain `<textarea>`.
- `i18next` + `react-i18next` for runtime localization.
- Zod at frontend external-data boundaries.
- Sass Embedded and SCSS authored with BEM.
- Storybook using the React/Vite integration.
- `vite-plugin-pwa` backed by Workbox.
- Vitest, Testing Library, `@testing-library/user-event`, `jest-axe` or equivalent axe integration, `fast-check`, and Playwright.
- Native `fetch` only behind one typed `apiClient` boundary with timeout, abort, content-type validation, and normalized errors. Components never call transport directly.
- `Intl.Segmenter` where supported, with a tested standards-based fallback when needed by the browser support matrix.

Avoid unnecessary runtime dependencies. Every added package must have a clear owner, security history review, bundle-cost note, license check, and documented reason.

### 6.2 Backend

Use:

- a Vercel-supported stable Python version declared in both `.python-version` and `pyproject.toml`;
- `uv` for dependency resolution and a committed `uv.lock`;
- FastAPI with Pydantic v2;
- an ASGI entry point at `api/index.py` compatible with the current Vercel Python runtime;
- `python-docx` for `.docx`;
- a pure-Python or Vercel-compatible PDF library chosen only after proving Unicode output, bundle size, cold-start cost, and license compatibility;
- Ruff for formatting, linting, import ordering, and docstring rules;
- mypy in strict mode;
- pytest, Hypothesis, HTTPX ASGI tests, and `pytest-timeout`;
- Bandit and `pip-audit` for security checks;
- the Python standard logging system with a mandatory redaction filter; do not add a logging framework unless it materially improves safety.

Do not introduce native binaries such as LibreOffice, Pandoc, or a heavy HTML-to-PDF engine unless a Vercel deployment proof demonstrates reliable packaging, cold start, size, and maintenance. Prefer a smaller deterministic document pipeline.

### 6.3 Cross-language contracts

Use shared, versioned, machine-readable contracts rather than duplicating magic lists:

- `shared/unicode/character-policy.v17.json`
- `shared/unicode/character-policy.schema.json`
- `shared/unicode/unicode-version.json`
- `shared/fixtures/unicode-corpus.json`
- generated frontend API types from FastAPI OpenAPI using a pinned generator;
- CI checks that regenerated artifacts have no uncommitted diff.

The Unicode data manifest is the source of truth for browser character classification. The TypeScript engine consumes it directly. Python consumes the shared Unicode version/contract only where export validation or metadata requires it; do not duplicate the complete scanner on the server without a documented use case. Shared JSON schemas, fixtures, API types, filename rules, limits, locale enums, and error codes require cross-language contract/parity tests.

## 7. Target repository structure

Use this as the baseline. Adjust only through a documented architecture decision.

```text
.
├── AGENTS.md
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── pyproject.toml
├── uv.lock
├── .python-version
├── vercel.json
├── api/
│   ├── index.py
│   └── app/
│       ├── __init__.py
│       ├── main.py
│       ├── core/
│       │   ├── config.py
│       │   ├── errors.py
│       │   ├── logging.py
│       │   └── security.py
│       ├── domain/
│       │   └── exports/
│       │       ├── filename_rules.py
│       │       ├── doc_exporter.py
│       │       ├── docx_exporter.py
│       │       ├── pdf_exporter.py
│       │       └── export_service.py
│       ├── routes/
│       │   ├── health.py
│       │   ├── metadata.py
│       │   └── exports.py
│       └── schemas/
│           ├── errors.py
│           └── exports.py
├── apps/
│   └── web/
│       ├── public/
│       │   ├── icons/
│       │   └── manifest.webmanifest
│       ├── src/
│       │   ├── app/
│       │   ├── assets/brand/source/
│       │   ├── components/
│       │   │   └── cg*/
│       │   ├── features/inspector/
│       │   │   ├── components/
│       │   │   ├── hooks/
│       │   │   ├── rules/
│       │   │   ├── services/
│       │   │   ├── state/
│       │   │   ├── workers/
│       │   │   └── types/
│       │   ├── i18n/
│       │   │   └── locales/{en,pt-BR,es}/
│       │   ├── lib/
│       │   ├── styles/
│       │   │   ├── abstracts/
│       │   │   ├── base/
│       │   │   └── themes/
│       │   ├── test/
│       │   └── main.tsx
│       └── vite.config.ts
├── shared/
│   ├── fixtures/
│   ├── contracts/
│   └── unicode/
├── scripts/
│   ├── generate-brand-assets.mjs
│   ├── sync-unicode-data.py
│   ├── verify-i18n.mjs
│   ├── verify-doc-links.mjs
│   ├── verify-generated.mjs
│   └── verify-security-headers.mjs
├── docs/
│   ├── README.md
│   ├── policy/
│   │   ├── Index.md
│   │   ├── development-rules.md
│   │   ├── file-and-folder-standards.md
│   │   ├── security.md
│   │   └── testing.md
│   ├── architecture/
│   │   ├── Index.md
│   │   ├── system-architecture.md
│   │   ├── frontend.md
│   │   ├── python-api.md
│   │   ├── technology-decisions.md
│   │   ├── unicode-engine.md
│   │   ├── export-pipeline.md
│   │   ├── pwa-and-offline.md
│   │   └── vercel-deployment.md
│   ├── design-system/
│   │   ├── Index.md
│   │   ├── DesignSystem.md
│   │   ├── brand-assets.md
│   │   ├── tokens.md
│   │   └── components/
│   ├── features/
│   │   ├── Index.md
│   │   └── text-inspector.md
│   ├── product/
│   │   ├── scope-and-non-goals.md
│   │   ├── unicode-taxonomy.md
│   │   └── copy-and-claims.md
│   ├── research/
│   │   └── unicode-and-watermarks.md
│   ├── security/
│   │   ├── Index.md
│   │   ├── threat-model.md
│   │   ├── privacy-model.md
│   │   ├── data-flow.md
│   │   ├── dependency-policy.md
│   │   ├── secure-export-review.md
│   │   └── incident-response.md
│   ├── accessibility/
│   │   ├── accessibility-standard.md
│   │   └── manual-test-matrix.md
│   ├── performance/
│   │   ├── budgets.md
│   │   └── benchmarks.md
│   ├── quality/
│   │   ├── Index.md
│   │   ├── browser-test-matrix.md
│   │   ├── quality-gates.md
│   │   ├── test-matrix.md
│   │   └── release-checklist.md
│   └── project/
│       ├── Index.md
│       ├── BACKLOG.md
│       ├── PROGRESS_LOG.md
│       ├── decisions/
│       ├── RISK_REGISTER.md
│       └── RELEASE_CHECKLIST.md
├── .cursor/rules/
│   ├── 00-policy-sync.mdc
│   ├── Project-Rules.mdc
│   ├── development/
│   ├── design-system/
│   ├── security/
│   └── testing/
└── .github/
    ├── dependabot.yml
    ├── CODEOWNERS
    └── workflows/
```

### 7.1 File ownership rules

- React `*.tsx` files own semantic JSX and narrow orchestration only.
- Component styling lives in a colocated `*.scss` file or an intentional shared token/base stylesheet. No component style objects or CSS-in-JS.
- Pure decisions live in domain-named `*Rules.ts`, `*Adapter.ts`, `*Builder.ts`, or Python domain modules with colocated tests.
- Transport lives behind `apiClient`/route-service boundaries.
- `types.ts` and Pydantic schema modules contain contracts, not hidden runtime side effects.
- `index.ts` files expose explicit public APIs only; do not use broad `export *` barrels.
- Reusable UI lives in `components/cg*` packages. Screen/feature-private composition remains below its owner.
- Do not create generic dumping grounds named `utils`, `helpers`, `common`, or `misc`. Use a bounded domain name.
- A file has one reason to change. Review decomposition around 250 lines for TSX and 400 lines for cohesive logic, but responsibility matters more than line count.
- Dependencies flow from app composition to components/features, then domain rules/contracts, then infrastructure/design tokens. Pure rules do not import React, DOM APIs, network, storage, or UI.

### 7.2 Canonical reusable component package

```text
components/cgButton/
├── CgButton.tsx
├── CgButton.scss
├── CgButton.test.tsx
├── CgButton.stories.tsx
├── CgButtonRules.ts          # only when pure decisions exist
├── CgButtonRules.test.ts
├── types.ts                  # only when shared locally
└── index.ts
```

Every reusable component requires a Storybook story and design-system documentation. Presentational-only components still need behavioral/accessibility tests when they own interaction semantics.

## 8. Unicode inspection architecture

### 8.1 Data source and versioning

Build character classification from pinned, official Unicode Character Database data. Do not maintain a casual hand-written regular expression as the authority.

1. Pin the Unicode version in `shared/unicode/unicode-version.json`; start with Unicode 17.0.0 unless implementation-time browser/library compatibility requires a documented alternative.
2. Create a build-time script that downloads only official Unicode data from `unicode.org`, verifies hard-coded HTTPS URLs and SHA-256 checksums, and converts the required properties into the compact manifest.
3. Never fetch Unicode data at application runtime.
4. Preserve upstream file names, versions, URLs, checksums, generation date, generator version, and license/terms notes in the manifest metadata.
5. Fail generation if a checksum, schema, range ordering, overlap rule, or expected sentinel code point is wrong.
6. Commit the generated manifest so local development, CI, offline use, and production are deterministic.
7. Provide a documented upgrade procedure and a manifest diff report that identifies newly classified, removed, or changed ranges before adopting a new Unicode release.
8. Add a generated-artifact check that fails CI when source data or the generator changes without regenerating the manifest and fixtures.

At minimum, derive and/or record the normative properties necessary for:

- General Category, especially `Cf`, `Cc`, `Cs`, `Zs`, `Zl`, and `Zp`;
- `Default_Ignorable_Code_Point` from `DerivedCoreProperties.txt`;
- bidirectional class and explicitly named bidirectional formatting/isolate controls;
- variation selectors and standardized variation sequences;
- joining behavior needed to protect legitimate ZWJ/ZWNJ use;
- script and `Script_Extensions` for contextual writing-system safeguards;
- Unicode names or stable app-owned labels for all reported code points;
- confusable skeleton data from UTS #39 for the advanced, non-destructive confusable view;
- grapheme segmentation expectations from UAX #29 fixtures.

### 8.2 Initial finding taxonomy

Every finding has a stable machine ID, category, severity, disposition, localized explanation key, exact range, code points, and contextual evidence. Start with these groups:

| Category | Examples | Default handling |
|---|---|---|
| Zero-width formatting | ZWSP `U+200B`, word joiner `U+2060`, zero-width no-break/BOM `U+FEFF` | Flag; remove only when the contextual rule says it is not structurally required. |
| Join controls | ZWNJ `U+200C`, ZWJ `U+200D` | Flag visibly; preserve recognized shaping, orthographic, or emoji contexts by default. |
| Bidirectional controls | LRE/RLE/PDF/LRO/RLO and LRI/RLI/FSI/PDI | High visibility; preserve valid RTL/isolate use in safe mode, allow selected/strict removal. |
| Variation selectors | VS1–VS16 and supplementary variation selectors | Preserve valid standardized/emoji variation sequences; flag orphaned or unexpected use. |
| Tags | `U+E0000`–`U+E007F`, including emoji tag sequences | Preserve recognized valid sequences; flag orphaned, malformed, or suspicious sequences. |
| Soft hyphen and deprecated formatting | Soft hyphen and relevant deprecated format controls | Flag and explain; disposition depends on context. |
| C0/C1 controls | Control characters except permitted tab and line breaks | Flag; safe removal for disallowed controls. Preserve configured `TAB`, `LF`, and optionally `CRLF` semantics. |
| Separators and unusual spaces | NBSP, narrow NBSP, figure space, hair space, line/paragraph separator, ideographic space | Make visible; do not blanket-delete. Offer explicit ASCII-space replacement where semantically reasonable. |
| Default ignorables | Other code points with the normative property | Flag by data-driven rule and use a conservative default disposition. |
| Invalid UTF-16 structure | Unpaired high/low surrogates received from JavaScript strings | Flag as invalid input units; never crash, corrupt adjacent text, or send them silently to document generators. |
| Confusables/mixed scripts | Latin/Cyrillic/Greek lookalikes and suspicious identifier-like mixtures | Advanced warning only; never auto-replace in MVP. |

Severity is not a synonym for removability. Model these dimensions separately:

- `severity`: `info | low | medium | high`;
- `safeDisposition`: `preserve | remove | replace | review`;
- `confidence`: confidence in the contextual classification, not confidence about authorship;
- `reasonCode`: stable enum used by tests, telemetry-free diagnostics, and localization.

### 8.3 Context-safety rules

The primary **Clean safely** action is conservative. It must not blanket-delete every `Cf`, default-ignorable code point, non-ASCII space, or zero-width character.

Protect at least these legitimate contexts with fixtures and tests:

- ZWJ within a recognized extended emoji sequence;
- variation selectors within valid emoji or standardized variation sequences;
- emoji tag sequences that form recognized subdivision flags or standardized sequences;
- ZWNJ/ZWJ where a supported script uses them for orthographic or shaping behavior;
- ZWSP where it is a meaningful word-break opportunity in languages that commonly omit visible spaces, including Thai, Lao, Khmer, and Myanmar contexts;
- bidirectional isolates and controls when they form a structurally valid RTL segment;
- NBSP and narrow NBSP where removal would join tokens or break documented typographic meaning;
- line terminators and tabs explicitly permitted by product policy.

Flag isolated occurrences in Latin prose and malformed/orphan sequences more aggressively, but never infer author or model identity from that fact.

Implement two distinct cleaning modes:

1. **Safe clean:** removes only findings whose disposition is deterministically `remove`, applies only unambiguous replacements, and preserves every `review` or `preserve` finding. If no safe changes exist, say so.
2. **Strict clean:** proposes removal/replacement of all configured invisible findings but requires an explicit diff preview, lists protected-context consequences, and needs confirmation. Confusables remain non-destructive even in strict mode unless a future separately specified feature is approved.

Normalization is never part of either cleaning mode unless the user separately selects it. NFC and NFKC are independent commands because normalization can modify visible text and compatibility semantics.

### 8.4 Indexing and source fidelity

JavaScript strings, Unicode scalar values, grapheme clusters, visual columns, and CodeMirror document offsets are different coordinate systems. Model them explicitly.

For each finding record:

- UTF-16 start/end offsets, used for JavaScript slicing and CodeMirror decorations;
- Unicode scalar/code-point index;
- grapheme-cluster index when available;
- one-based line and user-facing column;
- the exact original substring and list of `U+XXXX`/`U+XXXXX` code points;
- surrounding context represented as plain text, never interpreted HTML.

Iterate by Unicode scalar value where classification requires it, while tracking consumed UTF-16 code units. Treat an unpaired surrogate as one invalid UTF-16 unit and continue deterministically. Do not use `string.length` as a code-point count or assume one code point equals one grapheme.

Text cleaning must apply non-overlapping edits in descending UTF-16 offset order, or use an equivalent proven algorithm, so earlier replacements do not invalidate later ranges. Reject overlapping/inconsistent edit plans in development and tests.

### 8.5 Pure domain API

Create a React-independent TypeScript domain API with documented immutable inputs and outputs. A representative shape is:

```ts
export type TextFinding = Readonly<{
  id: string;
  category: FindingCategory;
  severity: FindingSeverity;
  safeDisposition: SafeDisposition;
  reasonCode: FindingReasonCode;
  utf16Range: Readonly<{ start: number; end: number }>;
  codePointIndex: number;
  graphemeIndex: number | null;
  line: number;
  column: number;
  codePoints: readonly string[];
  source: string;
}>;

export type InspectionResult = Readonly<{
  findings: readonly TextFinding[];
  counts: Readonly<Record<FindingCategory, number>>;
  unicodeVersion: string;
  inputMetrics: TextMetrics;
}>;
```

The final names may differ, but the contracts must be readonly, serializable where appropriate, exhaustively discriminated, and documented. Public functions include at least `inspectText`, `buildSafeCleanPlan`, `buildStrictCleanPlan`, `applyTextEdits`, `buildTextMetrics`, and `describeFinding`. Pure functions do not access the DOM, translation runtime, network, browser storage, clocks, or random generators.

The Python backend does not need to reimplement editor decoration, but it must validate input structure, filename policy, export policy, and any shared text preconditions against the same fixture contracts.

## 9. Editor and interaction specification

### 9.1 Inspector layout

On narrow screens, present a single-column order:

1. concise privacy/capability notice;
2. editor label and input statistics;
3. editor;
4. primary safe-clean action and compact toolbar;
5. findings summary;
6. finding list/details;
7. export/copy controls.

On larger screens, the editor and findings panel may become a two-column workspace while preserving DOM order, reading order, and keyboard order. Do not create a desktop-only interaction.

Use CodeMirror decorations to render visible, non-destructive markers at exact ranges. A marker must use a compact representation such as `ZWSP · U+200B`, with a shorter inline label and a complete accessible description. Marker color, icon/shape, border, and text together convey status; color alone never does.

Clicking/focusing a marker selects the corresponding finding. Selecting a list item scrolls the editor marker into view without stealing focus unexpectedly. Avoid animation for bulk navigation when reduced motion is requested.

Never render input with `dangerouslySetInnerHTML`, an HTML parser, or a Markdown renderer. Input, context snippets, diffs, and exported textual previews are always data/plain text.

### 9.2 Accessibility fallback for the rich editor

CodeMirror accessibility must be proven, not assumed. Provide:

- an explicit programmatic label and instructions linked by accessible description;
- keyboard access to the entire editing surface and all commands;
- standard selection, clipboard, undo, and screen-reader editing behavior;
- a separate semantic findings list that exposes every marker independent of visual decorations;
- a polite live region announcing debounced result counts and action outcomes, never every keystroke;
- a direct “View findings” control after the editor;
- focus return to the invoking control after closing a dialog/menu;
- no keyboard trap, and `Escape` behavior documented for overlays;
- a plain-text textarea fallback if a supported assistive-technology/browser combination makes CodeMirror unusable, without losing inspection functionality.

Test the real editor in Chromium, Firefox, and WebKit automation where supported, then run a documented manual matrix with VoiceOver/Safari, NVDA/Firefox or Chrome, TalkBack/Chrome, and keyboard-only use. Record dates and known limitations in `docs/accessibility/manual-test-matrix.md` and the backlog.

### 9.3 Command and history behavior

- Use an explicit command layer; components invoke commands and render results rather than containing mutation rules.
- Preserve the original input until clear/replace-session confirmation.
- Keep undo/redo bounded by a documented memory budget. Do not duplicate arbitrarily large strings without analysis.
- Analysis never enters undo history because it does not mutate text.
- Cleaning, normalization, whitespace replacement, selected removal, restore, and clear are discrete transactions.
- Disable a command only when its precondition is false, and expose `accessibility-disabled`/native disabled semantics and a localized explanation when needed.
- A destructive confirmation describes the number and categories of changes, not a generic “Are you sure?”.
- The diff view must show insertions/removals accessibly in both a visual diff and an ordered textual change list.
- Do not automatically copy after cleaning; copying is an explicit action.

### 9.4 Clipboard behavior

Use the secure-context Async Clipboard API. Treat clipboard access as a user-initiated side effect:

- invoke it directly from a user gesture;
- copy only the explicitly chosen current/cleaned text;
- show a localized success toast/status without logging the content;
- on permission or API failure, provide a focusable fallback that lets the user select and copy manually;
- never read the clipboard automatically;
- never request persistent clipboard permissions;
- reset transient success announcements so repeated copy actions are announced.

## 10. Performance and resource budgets

The scanner must be linear in input size, `O(n)`, plus `O(k)` finding output. Sorting is acceptable only when justified and bounded, producing at most `O(k log k)`. No repeated whole-string slicing, regex backtracking, or per-character React state updates that create `O(n²)` behavior.

Start with these explicit limits and revise only with benchmark evidence:

- maximum interactive input: 1 MiB UTF-8-equivalent budget and at most 500,000 Unicode scalar values;
- debounced incremental analysis target: no more than 150 ms after ordinary typing;
- small-document scan target: less than 50 ms at the 95th percentile on the documented baseline mobile device;
- maximum main-thread blocking chunk: 50 ms;
- initial compressed JavaScript budget: 250 KiB for first-party application code plus a separately reported vendor budget;
- CLS below 0.1, LCP below 2.5 s, and INP below 200 ms at the 75th percentile target conditions;
- PWA app shell remains useful on a simulated slow 4G/mobile profile.

Run inspection in a Web Worker above a measured threshold. The worker protocol must be typed, versioned, abortable/supersedable, and resilient to stale responses. Only the latest document version may update UI state. Avoid transferring/logging the text anywhere other than the local worker context.

Large finding sets require virtualized or progressively rendered lists, but accessibility must retain total counts, stable navigation, and a non-visual way to access all findings. Cap decorative markers if necessary while keeping the complete semantic findings data and explaining the cap.

Benchmark at least ASCII prose, multilingual prose, emoji-heavy text, combining marks, every-findings-character adversarial input, long single lines, many line breaks, malformed surrogate sequences, and no-finding text. Commit benchmark inputs without personal data and record results in `docs/performance/benchmarks.md`.

Every exported public scanner/cleaner symbol must include complexity and allocation/lifecycle notes in TSDoc. Document worker termination, Blob URL revocation, event-listener cleanup, timers, and object-URL lifetime.

## 11. Design system and visual language

Create the design system before composing product screens. Its canonical documentation belongs in `docs/design-system/DesignSystem.md`, with one focused document for each reusable `cg*` package. Storybook is the visual planning and regression surface.

### 11.1 Brand direction

The visual idea is “forensic clarity without fear”: a dark precision-oriented anchor color, clean paper-like surfaces, mint for safe/clean outcomes, amber for items requiring review, and coral/red only for real danger or destructive actions. The generated artwork establishes the mood but is not itself the token authority.

Required initial color roles:

| Token | Light value | Intended use |
|---|---:|---|
| `--cg-color-page` | `#F7FAFC` | Page canvas. |
| `--cg-color-surface` | `#FFFFFF` | Cards, menus, dialogs. |
| `--cg-color-ink` | `#07162F` | Primary text. |
| `--cg-color-navy` | `#0B1F4B` | Brand/action anchor. |
| `--cg-color-mint` | `#11D7B0` | Decorative highlight and safe state; do not use as small body text on white. |
| `--cg-color-amber` | `#F59E0B` | Review/accent surface; use a contrast-safe dark foreground. |
| `--cg-color-coral` | `#F97066` | Decorative/destructive accent, subject to contrast role. |
| `--cg-color-info` | `#175CD3` | Informational semantics. |
| `--cg-color-success` | `#067647` | Success text/icon semantics. |
| `--cg-color-warning` | `#B45309` | Warning text/icon semantics. |
| `--cg-color-danger` | `#B42318` | Error/destructive text/icon semantics. |
| `--cg-color-muted` | `#475569` | Secondary text. |
| `--cg-color-border` | `#CBD5E1` | Neutral borders/dividers. |

Derive hover, active, selected, disabled, inverse, focus, and subtle-surface roles through documented contrast calculations. Never use a raw palette color merely because it looks close. Build a complete dark mode with semantic remapping; do not invert colors mechanically.

Meet at least WCAG AA contrast: 4.5:1 for ordinary text, 3:1 for large text and meaningful UI graphics/boundaries. Focus indicators must be clearly visible against adjacent colors and satisfy WCAG 2.2 focus appearance expectations. Test every state, not only the default.

### 11.2 Typography

- Self-host an open, license-compatible, legible UI family such as Atkinson Hyperlegible Next and record its license.
- Self-host one legible monospace family such as JetBrains Mono for code points and source snippets.
- Include robust system fallbacks. Never load runtime fonts from Google Fonts or another third-party CDN.
- Define semantic tokens for display, page heading, section heading, body, label, caption, code, button, and numeric/statistical text.
- Use responsive `clamp()` only through named tokens. Body copy remains at least 1rem under default browser settings.
- Preserve browser text scaling; never disable zoom or set an inaccessible maximum scale.
- Use comfortable line height, avoid fully justified paragraphs, and keep explanatory copy near 65–75 characters per line where practical.

### 11.3 Spacing, radii, borders, and shadows

Use a 4 px base spacing scale, exposed as semantic/custom-property tokens:

- spacing: `4, 8, 12, 16, 24, 32, 48, 64`;
- radii: `4, 8, 12, 16, 24`, plus a pill token reserved for pills/badges;
- border widths: `1, 2`, plus a focus-ring token;
- touch targets: at least `44 × 44` CSS px for primary interactive controls;
- content width: tokenized readable and workspace maxima, with fluid side gutters.

Create only four initial elevation roles: `xs`, `card`, `raised`, and `overlay`. Shadows must be subtle, tokenized, documented for light/dark modes, and never used as the sole boundary. When a rounded container needs a shadow and clipped children, use separate outer elevation and inner clipping layers so `overflow: hidden` does not cut off the shadow.

Do not invent one-off radii, pixel spacing, shadows, or opacity values in components. A new value requires a token rationale and documentation change.

### 11.4 Sass and BEM contract

Sass/SCSS with BEM is mandatory:

- every component block is prefixed `.cg-`, for example `.cg-button`, `.cg-button__icon`, `.cg-button--danger`;
- modifiers represent real variants/state contracts, not arbitrary DOM position;
- use `@use`/`@forward`; never use deprecated `@import`;
- nesting depth is at most three, excluding pseudo-classes and media/container queries;
- do not compose selectors with deep element nesting or tag selectors;
- use logical properties (`margin-inline`, `padding-block`, `inset-inline-start`) so RTL remains possible and layout is direction-safe;
- do not use `!important` except a documented accessibility/platform exception;
- React inline style objects, CSS-in-JS, utility-class soup, and dynamically constructed class fragments are forbidden;
- component state uses explicit BEM modifiers or `data-*`/ARIA selectors where semantic;
- global SCSS is restricted to reset, fonts, tokens, themes, and truly global document behavior;
- component styles remain colocated and imported by their owner;
- Stylelint must enforce BEM naming, property rules, token use, selector complexity, and no unknown/deprecated properties.

CSS custom properties are the runtime token output. Maintain one source of truth and generate typed TypeScript token metadata if JavaScript needs token names; never duplicate raw values independently in TS and SCSS.

### 11.5 Required reusable components

Build, document, test, and story these packages before their first product use:

- `CgAppShell`, `CgHeader`, `CgFooter`;
- `CgLanguageSelector`, `CgThemeToggle`;
- `CgButton`, `CgIconButton`;
- `CgTextInspector` and `CgInspectorToolbar`;
- `CgFindingMarker`, `CgFindingsSummary`, `CgFindingList`, `CgFindingDetails`;
- `CgRiskBadge` and `CgCleaningModeSelector`;
- `CgDiffPreviewDialog`;
- `CgExportMenu`;
- `CgToast`/live status host;
- `CgDisclosure` for explanatory content;
- `CgPrivacyNotice`;
- `CgOfflineBanner` and `CgUpdatePrompt`;
- `CgVisuallyHidden`.

Do not recreate buttons, badges, dialogs, menus, tooltips, toasts, switches, or fields inside feature code. If a primitive is missing, create the `cg*` package, story, tests, and docs first.

Every interactive component must define:

- semantic native element/role;
- accessible name and description strategy;
- disabled, busy, expanded, selected, checked, invalid, and current states when applicable;
- keyboard behavior and focus restoration;
- touch target size;
- loading behavior that prevents duplicate activation;
- visual states: default, hover, focus-visible, active, disabled, busy, error, high contrast, light, and dark as applicable.

Use accessible primitives only after dependency/security review when native HTML is insufficient. Prefer `<dialog>` with tested browser behavior or a small proven headless primitive over hand-rolled focus traps.

### 11.6 Storybook contract

Stories are required for all variants and meaningful states, including empty, populated, loading, disabled, busy, long localized content, narrow mobile, desktop, dark theme, reduced motion, high-contrast/forced-colors, RTL stress where useful, keyboard focus, and error states. Use representative Unicode fixtures without personal data.

Stories must use public component APIs and deterministic mock adapters. Never call production APIs. Add automated accessibility checks and visual regression snapshots for stable states; visual snapshots supplement rather than replace behavioral assertions.

## 12. Internationalization

English is the default locale. Supported launch locales are:

- `en` — English;
- `pt-BR` — Brazilian Portuguese;
- `es` — neutral, internationally understandable Spanish unless a regional variant is later approved.

All member/user-facing strings live in `apps/web/src/i18n/locales/`. Developer documentation, source comments, TSDoc/JSDoc, Python docstrings, commit messages, and repository policy are English only.

Use namespaced, semantic keys such as `inspector.actions.cleanSafely`, never English phrases as keys. Requirements:

- no hard-coded user-facing text in components, domain services, error handlers, manifests, document metadata, or API responses;
- full-sentence messages where grammar matters; do not concatenate translated fragments;
- ICU-style plural/select handling or an equivalent supported by the chosen stack;
- named interpolation with escaped values by default;
- identical placeholder contracts across locales;
- locale-aware number/date formatting through `Intl`, without formatting code in components;
- document title, metadata, PWA shortcuts, offline text, validation, errors, export labels, file names where localized, and accessibility labels are translated;
- update `<html lang>` and, if a future RTL locale is added, `<html dir>`;
- persist only the selected locale/theme preference, never inspected text;
- language names are recognizable in their own language: English, Português (Brasil), Español;
- fallback is deterministic: selected locale → English → visible missing-key failure in development;
- production never exposes raw stack traces or internal translation keys.

Create `pnpm i18n:verify` to fail on missing/extra keys, placeholder mismatches, invalid nesting, blank translations, accidental untranslated copies where detection is reliable, and invalid locale codes. Add a pseudo-locale in development/CI to catch truncation and string concatenation, but do not expose it as a production locale.

Translations must be human-reviewed before release. Machine-generated drafts may be used only when clearly marked in the backlog and may not be considered done. Test accented characters, punctuation, long Portuguese/Spanish labels, and file output metadata. The UI must remain usable when text expands by at least 35%.

## 13. PWA and offline contract

Build an installable PWA with a generated manifest, controlled service worker, icons derived from the provided source, theme colors, display mode, start URL, scope, and localized application metadata where platform support allows.

Use an explicit Workbox strategy:

- precache only versioned app-shell assets required for offline startup;
- use cache-first or stale-while-revalidate only for immutable same-origin hashed assets;
- use network-first for navigation with a static offline fallback;
- use `NetworkOnly` for every `POST`, `/api/*`, `.docx`, and `.pdf` request;
- never cache request or response bodies containing inspected text;
- never put text, findings, export content, or clipboard payloads in service-worker logs, Cache Storage, IndexedDB, localStorage, or background-sync queues;
- do not use Background Sync for document generation;
- clear obsolete named caches on activation without touching unrelated origin storage;
- version the worker protocol and provide a user-controlled update prompt rather than silently reloading during editing;
- if an update is accepted while text exists, preserve text only in memory across the controlled reload when technically safe, or ask the user to copy/download first. Never persist it without explicit future approval.

Offline behavior must be truthful:

- inspect, safe clean, strict preview, copy, `.txt`, `.md`, and `.mdc` downloads work offline after the app shell is available;
- `.docx` and `.pdf` are visibly unavailable offline and explain that secure server generation requires a connection;
- `.doc` works offline only if its chosen compatibility implementation is entirely local and tested;
- the offline banner does not obscure content and is announced once when status changes;
- install prompts are progressive and never block the primary task.

Test first install, update available, offline reload, stale cache cleanup, offline analysis, reconnection, failed export retry, and service-worker unregister/recovery. Run a built production bundle in these tests; dev mode is not evidence of PWA correctness.

## 14. Vercel deployment architecture

The project must deploy from one repository with Vite static output and Vercel Python Functions. Keep runtime state ephemeral and assume instances are disposable.

Define and document:

- frontend build command and output directory;
- `api/index.py` FastAPI entry point;
- routing/rewrites that preserve SPA navigation while never shadowing `/api/*`;
- Python include/exclude rules that keep the function bundle comfortably below current Vercel limits;
- environment variables with schema validation and no secret exposure through `VITE_*`;
- preview, production, and local-development origin rules;
- consistent security headers in both `vercel.json` and application responses where needed;
- local `vercel dev` workflow plus a reproducible `vercel build` quality gate;
- health/version diagnostics that expose only build ID, app version, Unicode version, and status—not environment secrets.

Use same-origin API calls in production. Development CORS must use an exact allowlist; no wildcard origins, credentials, methods, or headers. If no cross-origin production client exists, disable production CORS rather than configuring it broadly.

Design well below platform maximums. Set an application input limit of 1 MiB (or a smaller benchmark-supported limit), reject based on bytes and scalar count before expensive work, and do not rely on Vercel's 4.5 MB function body ceiling as the product limit. Document response-size and function-duration considerations for `.docx`/`.pdf`.

No filesystem persistence is assumed. Generate exports in memory, close buffers deterministically, and return them immediately. `/tmp` may be used only if a chosen library forces it, with randomized server-owned filenames, strict cleanup in `finally`, no user-derived paths, and tests/documentation.

Recommended API surface:

- `GET /api/health` — minimal liveness/version response;
- `GET /api/metadata` — supported formats, limits, Unicode policy version;
- `POST /api/exports/docx` — validated document export;
- `POST /api/exports/pdf` — validated PDF export;
- `POST /api/exports/doc` only if the compatibility export is server-owned.

Do not add a server inspection endpoint unless a documented need appears. The privacy-first scanner belongs in the browser.

## 15. Privacy and security architecture

Security and privacy are release criteria. Create `docs/security/threat-model.md` during Phase 0 and update it in the same change whenever a new input, export, dependency, browser capability, API route, cache, or data flow is introduced.

### 15.1 Data-flow and privacy contract

The default product is local-first:

- pasted/typed text remains in browser memory for inspection, cleaning, copy, and simple text exports;
- no account, database, server history, cloud sync, session replay, ad technology, or third-party analytics exists in the MVP;
- no inspected text is written to localStorage, sessionStorage, IndexedDB, Cache Storage, URL/query/hash, browser history, crash reports, analytics, logs, or metrics;
- `.docx` and `.pdf` require sending the current text to the same-origin Python function. Immediately before the first such export per session, present concise, localized disclosure and require affirmative user action;
- the server validates, generates in memory, returns with `no-store`, and does not retain or log the payload;
- operational metrics use counts, durations, sizes in coarse buckets, result codes, and build versions only—never text, snippets, filenames supplied by users, clipboard data, or finding context;
- errors exposed to users use correlation IDs generated by the server, while internal logs remain redacted and payload-free.

Write a plain-language privacy document and a technical data-flow diagram. The privacy UI must match reality and automated tests must verify cache/logging headers and service-worker exclusions.

### 15.2 Required threat model

At minimum, analyze assets, actors, trust boundaries, attack paths, mitigations, residual risk, owners, and verification for:

1. Unicode bidirectional controls that visually reorder source or UI text.
2. Confusable characters and mixed-script spoofing.
3. XSS through pasted HTML/Markdown/SVG-like payloads or filenames.
4. Formula/document-field injection and active content in Office-compatible outputs.
5. Header injection through `Content-Disposition` or localized filenames.
6. Path traversal, device names, and temporary-file races.
7. Zip bombs or malicious OOXML relationships if import is ever added; imports are out of MVP.
8. CPU/memory exhaustion from huge text, long lines, dense findings, pathological regexes, exports, or repeated requests.
9. ReDoS in scanner, filename, localization, or validation patterns.
10. Privacy leakage through logs, traces, error trackers, browser storage, worker messages, service workers, referrers, clipboard, and CDN caches.
11. Cross-origin abuse, CSRF-like export triggering, and origin confusion.
12. Supply-chain compromise in npm, Python, fonts, Actions, and generated Unicode data.
13. Cache poisoning and service-worker update attacks.
14. Clickjacking, MIME confusion, content sniffing, and malicious embedding.
15. SSRF or unexpected outbound calls introduced by document libraries; no user-controlled URL fetching is allowed.
16. Malformed UTF-16, Unicode noncharacters, null bytes, and encoding boundary corruption.
17. PDF/Word consumers executing links, actions, macros, remote relationships, or embedded files; outputs must contain none.
18. Abuse automation against document-generation endpoints and cost exhaustion.

Use a practical STRIDE-style review plus privacy threat analysis. Give every mitigation an executable or manual verification method. A risk without an owner/acceptance decision remains open in the backlog.

### 15.3 Input validation and output encoding

Validate syntactic and semantic constraints as early as possible, on both frontend and backend where a boundary exists:

- Pydantic request models are strict and set `extra='forbid'`;
- require `application/json` with a narrow charset policy and reject unexpected content types with `415`;
- limit request body bytes at the earliest available layer, then validate scalar count, filename length, requested format, locale, and page options;
- permit only enumerated export formats/locales/options;
- preserve plain text as data and encode it only for the target format;
- HTML-compatible `.doc` output uses a fixed sanitized template, escapes all content, forbids raw style/script/URL injection, and never concatenates untrusted attributes;
- DOCX construction uses library APIs for paragraphs/runs; do not inject raw OOXML from user input;
- PDF construction draws text through library APIs; do not interpret HTML or URLs;
- never use user input as a filesystem path, template path, shell command, module name, header name, or log format;
- reject null bytes and invalid transport encoding with localized, non-sensitive errors;
- avoid broad regexes for Unicode scanning; use deterministic code-point/property lookup tables.

Do not transform valid text merely to make it easier to validate. Keep validation and cleaning separate, and return explicit error codes.

### 15.4 Browser security

Prohibit:

- `dangerouslySetInnerHTML` for user or localized content;
- dynamic code evaluation (`eval`, `new Function`, string timers);
- runtime HTML/Markdown rendering of inspected text;
- external scripts, trackers, font CDNs, user-supplied URLs, and arbitrary iframes;
- secrets or security decisions in `VITE_*` client variables;
- automatic clipboard reads or writes outside user actions;
- text persistence as a convenience feature.

Use a strict Content Security Policy, initially targeting:

```text
default-src 'none';
base-uri 'none';
object-src 'none';
frame-ancestors 'none';
form-action 'self';
script-src 'self';
style-src 'self';
img-src 'self' data: blob:;
font-src 'self';
connect-src 'self';
worker-src 'self' blob:;
manifest-src 'self';
```

Prefer hashed external static CSS and avoid `'unsafe-inline'`. If Vite/Workbox or a library requires a deviation, document the exact reason, minimize scope, add a backlog removal path, and test the emitted production HTML. Never add `'unsafe-eval'` to production.

Set and test these response policies as applicable:

- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` after domain/subdomain readiness is confirmed;
- `X-Content-Type-Options: nosniff`;
- `Referrer-Policy: no-referrer`;
- a minimal `Permissions-Policy` disabling camera, microphone, geolocation, payment, USB, and other unused capabilities;
- `Cross-Origin-Opener-Policy: same-origin`;
- `Cross-Origin-Resource-Policy: same-origin` for same-origin app resources;
- `Content-Security-Policy` as above;
- legacy `X-XSS-Protection: 0` to avoid unsafe auditor behavior;
- no blanket COEP until fonts, PWA, downloads, and browser compatibility are tested.

Do not expose framework banners or detailed exception pages in production. Ensure source maps are not publicly deployed unless a future private error-reporting workflow needs them.

### 15.5 API security and abuse resistance

- Only HTTPS production traffic is valid; trust Vercel's forwarding contract carefully and never accept spoofed headers for authorization decisions.
- Use exact methods and return `405` with a correct `Allow` header.
- Set explicit timeouts and cancellation for generation.
- Reject oversized inputs with `413` and malformed input with `422`/an RFC 9457-compatible problem response.
- Normalize API errors to `application/problem+json` with stable type/code, localized frontend mapping, correlation ID, and no stack/path/library leakage.
- Require same-origin requests in production and validate `Origin`/`Sec-Fetch-Site` where reliable as defense in depth. Do not claim this is authentication.
- Add platform-compatible rate limiting or edge mitigation for export endpoints before public launch. If no robust store-backed rate limiter is justified for MVP, document the Vercel protection used, conservative concurrency/size limits, residual cost risk, and a backlog item.
- Ensure failed document generation frees buffers/resources.
- Never retry non-idempotent generation invisibly in a way that multiplies cost; client retries are explicit.
- Do not enable FastAPI interactive docs in production unless an explicit public-API decision is made.

### 15.6 Dependency and CI supply-chain security

- Pin direct dependencies and commit `pnpm-lock.yaml` and `uv.lock`.
- Use frozen/locked installs in CI.
- Review package provenance, maintainers, release history, transitive graph, license, install scripts, bundle size, and known vulnerabilities before adoption.
- Disable lifecycle scripts in untrusted contexts where practical; explicitly permit only required build scripts.
- Run `pnpm audit` or an approved equivalent, OSV scanning, `pip-audit`, Bandit, CodeQL, and secret scanning.
- Configure Dependabot or Renovate with grouped low-risk updates and separate security updates.
- Pin GitHub Actions by full commit SHA, with a comment naming the release tag; grant minimum `permissions` per job.
- Use no long-lived production secret in PR workflows. Vercel preview credentials follow least privilege and repository-environment protection.
- Generate an SBOM for release builds and retain it as a CI artifact.
- Fail release on critical/high runtime vulnerabilities unless a time-bounded, owner-approved exception documents exploitability, mitigation, and removal date. Quality thresholds are never silently lowered.
- Verify the official Unicode source checksums and self-hosted font hashes/licenses.

### 15.7 Security verification

Add automated tests for malicious strings including tags, script fragments, closing tags, entity text, template syntax, CR/LF filenames, path traversal, reserved names, null bytes, bidi reordering, massive combining sequences, unpaired surrogates, huge single lines, nested JSON, unsupported locales/formats, and repeated export requests.

Before release:

- run dependency, static-analysis, secret, header, CSP, and route-method tests;
- inspect generated DOCX relationships/content-types and PDF actions/annotations for forbidden active/remote content;
- run a production preview through OWASP ZAP baseline or an approved equivalent, triaging every finding;
- manually inspect browser storage, Cache Storage, network logs, Vercel logs, and downloadable headers using canary text to prove the content is not retained;
- document residual risks and accepted exceptions with owner and expiry.

## 16. Export implementation details

### 16.1 Shared export request

Use a minimal strict request such as:

```json
{
  "text": "current plain text",
  "filenameBase": "clearglyph-cleaned",
  "locale": "en",
  "options": {
    "title": null,
    "pageSize": "A4"
  }
}
```

Do not send findings or original text when only the current result is needed. Do not accept arbitrary templates, CSS, fonts, URLs, metadata objects, or filesystem paths.

### 16.2 Textual downloads

Create client-only adapters for `.txt`, `.md`, and `.mdc`. They must:

- encode with `TextEncoder`/Blob as UTF-8;
- preserve the exact string including leading/trailing whitespace and line endings unless the user explicitly ran a transformation;
- emit no BOM unless a separately documented compatibility option is approved;
- use the correct extension and safe MIME type;
- build, click, and revoke an object URL with deterministic cleanup;
- not interpolate content into HTML.

### 16.3 Legacy `.doc`

The UI and documentation must state the actual implementation. Recommended MVP behavior is Word-compatible HTML or RTF, generated from a fixed escaped template. If using HTML:

- use a conservative Word-compatible MIME type and extension policy verified against supported consumers;
- encode all user text as text nodes and preserve line breaks/whitespace with controlled template styles;
- include no script, external links, remote images, forms, fields, or arbitrary meta directives;
- test opening in current Microsoft Word desktop and a documented fallback suite;
- do not call it “native binary Word `.doc`.”

If the compatibility result is too unreliable or misleading, block release of that format, record the evidence, and request product direction instead of shipping a mislabeled file. User-required scope may not be silently dropped.

### 16.4 DOCX

Use `python-docx` with a deterministic template built in code:

- no macros, embedded objects, external hyperlinks/relationships, comments, tracked changes, custom XML, or remote media;
- safe app-owned document properties; do not copy untrusted content into author/company/keywords fields;
- preserve paragraphs, blank lines, tabs, and supported Unicode without interpreting Markdown;
- use bundled license-compatible fonts only as document preferences; understand that Word recipients may substitute fonts;
- generate to `BytesIO`, close/release resources, and set the correct OOXML MIME type;
- inspect the ZIP entries in tests and reject unexpected parts/relationships.

### 16.5 PDF

Perform a proof-of-capability before locking the PDF library. The proof must cover Latin accents, Spanish punctuation, Portuguese diacritics, Greek/Cyrillic samples, Arabic/Hebrew direction, combining marks, emoji behavior, long unbroken lines, page breaks, and unsupported-glyph reporting.

The implementation must:

- use bundled, licensed, hash-verified fonts and embed/subset them;
- calculate layout without interpreting HTML;
- wrap safely, preserve explicit line breaks, paginate predictably, and maintain selectable text where supported;
- have explicit behavior for bidi/shaping limitations; never reverse or corrupt silently;
- return a typed error listing unsupported code points when fidelity cannot be guaranteed;
- include no JavaScript, launch actions, embedded files, forms, remote resources, or automatic links;
- parse generated PDFs in tests, extract text for supported fixtures, verify page count limits, and scan catalog/action dictionaries.

Document the supported-script matrix honestly. Broadening full world-script/emoji PDF fidelity can be a backlog item; silent data loss cannot.

### 16.6 Export UX

- Default to exporting the current editor value, with a clear selector if both original and cleaned variants are available.
- Show format, local/server processing, privacy disclosure, and estimated limitation before activation.
- Keep copy and common textual downloads prominent; group advanced formats without hiding them from keyboard/screen-reader users.
- Mark server formats unavailable offline before activation.
- During generation set the action busy, prevent duplicates, provide a cancel option when supported, and announce progress/status without fake percentages.
- On success announce the format and safe filename. On failure keep text intact and offer retry or a fidelity-preserving alternative.

## 17. State management and boundaries

Prefer local React state/reducers and pure domain modules for the MVP. Do not introduce a global state library until cross-route state or complexity demonstrates the need in an architecture decision.

Separate:

- editor session state: original/current text, document revision, undo/redo metadata;
- derived inspection state: result, pending worker revision, selected finding;
- ephemeral UI state: dialogs, menu, toasts, disclosure acknowledgement;
- persisted preferences: locale, theme, reduced-data preference if added;
- network state: export request status/error, handled by a narrow service/hook.

Derived findings are never independently editable state when they can be recomputed from current text and policy version. Avoid effects that mirror props/state. Every effect has a documented synchronization purpose, cleanup, dependencies, and Strict Mode behavior.

No app store, component, or error object may persist full text beyond the live session. Development tools must not serialize it into Redux-like inspectors or log it.

## 18. TypeScript, TSDoc/JSDoc, and Python standards

### 18.1 TypeScript configuration

Enable maximum practical strictness, including at least:

- `strict`;
- `noImplicitOverride`;
- `noUncheckedIndexedAccess`;
- `exactOptionalPropertyTypes`;
- `noFallthroughCasesInSwitch`;
- `noImplicitReturns`;
- `noUnusedLocals` and `noUnusedParameters` where compatible with generated files;
- `useUnknownInCatchVariables`;
- `verbatimModuleSyntax`;
- isolated module settings required by Vite;
- separate checked configurations for app, worker, scripts, tests, and Storybook.

Use `unknown` at untrusted boundaries and narrow it. Prefer discriminated unions, readonly data, exhaustive `never` checks, explicit return types on exported symbols, and branded/opaque types where coordinate systems or sanitized filenames could be confused.

Forbidden shortcuts include `any`, `as any`, unjustified type assertions, unvalidated `JSON.parse`, non-null assertions without local proof, broad index signatures, magic strings for categories, and unchecked DOM element casts. Generated third-party types may be isolated behind a documented boundary; do not spread weakness into product code.

### 18.2 Mandatory TSDoc/JSDoc

TSDoc/JSDoc is required rigorously. Every exported function, type, interface, enum, constant with domain meaning, hook, React component, adapter, service method, command, worker message, and test helper must have useful English documentation. Significant internal functions, callbacks, and effects also require documentation when intent, invariants, lifecycle, or risk is not obvious.

Documentation must include:

- one-sentence responsibility;
- invariants and side effects;
- `@param` for each parameter and `@returns` for non-void functions;
- `@throws` for intentional error conditions;
- `@example` for non-trivial public APIs;
- security/privacy notes at trust boundaries;
- time and space complexity for scanners, cleaners, diff builders, list transforms, exporters, and other non-trivial work;
- lifecycle/cleanup notes for hooks, workers, event listeners, timers, object URLs, and requests;
- coordinate-system clarification for offsets/ranges;
- links to the canonical policy/design document where a complex contract is defined.

Do not write comments that narrate syntax, duplicate types, make unsupported guarantees, or preserve stale history. Enforce documentation coverage with ESLint/TSDoc tooling and a repository-owned verification script. The rule must not be weakened merely to pass CI.

Example quality:

```ts
/**
 * Builds a conservative edit plan from immutable findings.
 *
 * The returned ranges use UTF-16 offsets and never overlap. Findings marked
 * `review` or `preserve` are intentionally excluded.
 *
 * @param text - Original text whose revision produced `findings`.
 * @param findings - Findings from the same text revision and policy version.
 * @returns Descending, non-overlapping edits safe to apply to `text`.
 * @throws {StaleInspectionError} When a finding no longer matches its source.
 * @remarks Runs in O(n + k log k) time and O(k) additional space, where `n`
 * is the UTF-16 length and `k` is the finding count. It performs no I/O.
 */
```

### 18.3 Python standards and docstrings

- Use complete annotations and mypy strict mode; avoid `Any`, untyped decorators, and implicit optional values.
- Pydantic owns transport validation; domain functions accept already validated typed data.
- Use frozen dataclasses or immutable models where appropriate.
- All public modules, classes, functions, route handlers, validators, document builders, and security utilities require English docstrings in one consistent style enforced by Ruff.
- Docstrings describe parameters, returns, raised exceptions, privacy behavior, and complexity/resource limits where non-trivial.
- Catch only exceptions that can be handled meaningfully. Preserve causes internally and map to safe problem responses at one boundary.
- Never use mutable default arguments, shell execution, unsafe deserialization, dynamic imports from input, or broad `except Exception: pass`.
- Use timezone-aware UTC instants internally and do not include user text in representations/logging.

### 18.4 Code organization and dependency direction

- JSX belongs only in `.tsx` composition files.
- SCSS contains all component styling.
- Pure rules are framework independent and colocated with unit tests.
- Hooks orchestrate React lifecycles; they do not become unbounded business-logic containers.
- API schemas do not generate documents; routes do not contain document-layout rules.
- Feature components depend on public design-system APIs, never internal SCSS/selectors/files.
- Circular imports are forbidden and checked automatically.
- Path aliases are few, explicit, and identical across TypeScript, Vite, Vitest, Storybook, and ESLint.
- Add a new folder only when ownership is clear and document it in the file/folder policy.

## 19. Documentation system

Create the `docs/` tree before feature work. At minimum it contains:

```text
docs/
├── README.md
├── policy/
│   ├── development-rules.md
│   ├── file-and-folder-standards.md
│   ├── testing.md
│   └── security.md
├── architecture/
│   ├── system-architecture.md
│   ├── frontend.md
│   ├── python-api.md
│   ├── unicode-engine.md
│   ├── export-pipeline.md
│   ├── pwa-and-offline.md
│   ├── vercel-deployment.md
│   └── technology-decisions.md
├── design-system/
│   ├── DesignSystem.md
│   ├── brand-assets.md
│   ├── tokens.md
│   └── components/
├── features/
│   └── text-inspector.md
├── security/
│   ├── threat-model.md
│   ├── privacy-model.md
│   ├── data-flow.md
│   ├── dependency-policy.md
│   ├── secure-export-review.md
│   └── incident-response.md
├── accessibility/
│   ├── accessibility-standard.md
│   └── manual-test-matrix.md
├── quality/
│   ├── quality-gates.md
│   ├── test-matrix.md
│   └── release-checklist.md
├── performance/
│   ├── budgets.md
│   └── benchmarks.md
├── product/
│   ├── scope-and-non-goals.md
│   ├── unicode-taxonomy.md
│   └── copy-and-claims.md
├── research/
│   └── unicode-and-watermarks.md
└── project/
    ├── BACKLOG.md
    ├── PROGRESS_LOG.md
    ├── decisions/
    ├── RISK_REGISTER.md
    └── RELEASE_CHECKLIST.md
```

`docs/README.md` is the navigable documentation index. Add a document to the index in the same change that creates it. All relative links must pass an automated link checker on every operating system used in CI.

Documentation is part of the implementation, never cleanup for later:

- behavior changes update architecture/product docs in the same change;
- new/changed components update Storybook and the component doc;
- security boundaries update threat model and data-flow docs;
- dependencies update technology decisions, license/SBOM notes, and security review;
- performance-sensitive changes update budgets/benchmarks and TSDoc;
- known gaps enter `BACKLOG.md` immediately;
- every meaningful step is appended to `PROGRESS_LOG.md`.

Create `AGENTS.md` and `.cursor/rules/` from concise summaries of the canonical policies. At minimum provide always-applied project rules plus focused development, design-system, testing, security, accessibility, documentation, and i18n rules. Each rule names its canonical `docs/` source. Add an automated policy-sync check that verifies required references/headings and prevents summaries from drifting silently.

Repository-owned developer prose is English only. The three product locales live in the i18n resources and may appear in localization documentation as examples.

Every architecture decision record includes context, considered options, decision, positive/negative consequences, security/accessibility/performance impact, date, owner, and supersession status.

## 20. Testing strategy

Testing is layered evidence. A green build with shallow tests is not complete.

### 20.1 Test layers

1. **Pure unit tests:** Unicode classification, context rules, edit-plan construction, filename policy, formatting, metrics, state reducers, API domain functions.
2. **Property-based tests:** arbitrary Unicode strings, malformed UTF-16 strings in JavaScript, edit-plan invariants, idempotence, round trips, and length/range safety.
3. **Component tests in a real browser where necessary:** editor decorations, keyboard navigation, focus, dialogs, menus, clipboard adapter behavior, i18n, and responsive behavior.
4. **Frontend integration tests:** worker protocol, stale-result suppression, full inspect-clean-undo-copy/export flow, API adapter, errors/offline state.
5. **Python API tests:** strict validation, methods/content types/limits, problem responses, headers, cancellation/cleanup, and generated artifacts.
6. **Cross-language contract tests:** shared fixtures produce the same categories/dispositions/metadata and generated OpenAPI types remain current.
7. **End-to-end Playwright tests:** production build, desktop/mobile projects, primary flows, offline PWA, update behavior, server exports, locale persistence, dark mode, and accessibility smoke.
8. **Storybook interaction/accessibility/visual tests:** every reusable component and critical page state.
9. **Manual release checks:** screen readers, mobile installation, real Word/PDF readers, Vercel preview headers/log privacy, and supported browser/device matrix.

Use Arrange–Act–Assert, descriptive behavior names, deterministic clocks/randomness, and public behavior. Do not assert implementation details when observable behavior suffices. Do not use snapshots for business rules or generated documents. Visual snapshots are allowed only for intentional visual regression coverage.

### 20.2 Mandatory Unicode corpus

The committed corpus must include positive, negative, adjacent, repeated, start/end, and mixed-context cases for every taxonomy group, plus:

- ordinary ASCII/English with no findings;
- Portuguese and Spanish diacritics with no false positives;
- composed/decomposed equivalent samples without automatic normalization;
- supplementary-plane code points and surrogate pairs;
- unpaired high/low surrogates in JavaScript-only fixtures;
- emoji ZWJ families/professions, skin tones, keycaps, flags, valid/invalid tag sequences, and variation selectors;
- Arabic, Persian, Hebrew, Indic, Thai, Lao, Khmer, Myanmar, CJK, Greek, and Cyrillic context samples reviewed against the supported rules;
- valid and malformed bidi embeddings/isolates;
- BOM at beginning and middle;
- soft hyphen, word joiner, zero-width space/non-joiner/joiner;
- C0/C1 controls, tab, LF, CRLF, line/paragraph separators;
- every recognized unusual space;
- Unicode noncharacters and private-use characters, with explicit non-malicious policy;
- mixed-script confusable examples without automated replacement;
- long single lines, dense findings, large clean text, and adversarial regex-like content.

Each fixture states expected findings, exact UTF-16 ranges, code-point/grapheme positions where applicable, safe/strict disposition, output, and rationale. Avoid culturally naive assumptions; cite Unicode behavior in the fixture documentation.

### 20.3 Domain invariants

Property and example tests must prove:

- inspection never mutates input;
- applying an empty plan returns content equal to input;
- safe cleaning is idempotent;
- strict cleaning is idempotent under one fixed policy/mode;
- every edit range is within bounds, non-overlapping, and matches its source revision;
- applying a plan changes only declared ranges;
- safe clean preserves every `preserve` and `review` finding;
- inspect → safe clean → inspect contains no remaining finding that was legitimately classified `remove`, unless replacement introduced an explicitly documented category;
- scalar/UTF-16/line coordinates round-trip for fixtures;
- chunked/worker analysis equals direct analysis;
- stale worker results never replace a newer revision;
- normalization occurs only through an explicit normalization command;
- no rule makes an authorship/provider inference;
- output is deterministic for a fixed text, policy version, locale-independent rule set, and options.

### 20.4 Component and accessibility tests

For every interactive component test:

- accessible name/role/state;
- keyboard path and focus visibility/restoration;
- disabled and busy duplicate-prevention behavior;
- error/status announcements;
- touch target CSS contract;
- high contrast/forced colors and reduced motion where relevant;
- long copy and all three locales;
- 320 CSS px reflow and 400% zoom at the page level;
- no reliance on color alone;
- axe results with zero serious/critical violations, while acknowledging automation does not prove compliance.

The editor specifically needs paste/type, selection, composition/IME, undo/redo, marker navigation, finding synchronization, screen-reader fallback, huge input, worker cancellation, and clear/restore tests.

### 20.5 API/export tests

Test success and failure for every content type, format, locale, limit boundary, malformed payload, extra field, filename attack, method, origin, timeout, and library exception. Assert CSP/security/cache/content-disposition headers.

Parse generated outputs:

- text formats decode to the exact original current text;
- Word-compatible `.doc` opens/parses according to its documented contract and contains escaped text only;
- DOCX is a valid ZIP/OOXML package, reopens through `python-docx`, preserves paragraphs/text, and contains no macros/external relationships/unexpected entries;
- PDF is parsable, contains expected selectable text for supported fixtures, contains no actions/attachments/forms/remote references, and returns explicit unsupported-glyph errors;
- response filenames survive spaces, accents, emoji, reserved names, CR/LF, slashes, dot segments, and extreme lengths safely;
- responses use `no-store` and are not captured by the service worker.

### 20.6 Coverage and mutation expectations

Enforce:

- 100% statements, branches, functions, and lines for critical Unicode classification/cleaning, edit application, filename sanitization, export security rules, and privacy/cache decision modules;
- at least 95% statements/lines and 90% branches/functions across first-party frontend and Python application code, excluding narrowly documented generated/config glue;
- no new uncovered changed line in production code;
- mutation testing on the critical TypeScript rule modules and Python filename/export policy modules, with a documented surviving-mutant threshold and triage.

Never exclude difficult production files merely to raise coverage. Every exclusion names an owner, reason, risk, and expiry in policy/backlog. A skipped/quarantined test is a tracked release blocker unless an explicit, time-bounded exception is approved.

## 21. Mandatory quality gates

Expose stable root scripts so contributors and CI run the same commands. Exact package names may be adjusted, but the capability and zero-error behavior may not.

Frontend/root gates:

```bash
pnpm install --frozen-lockfile
pnpm format:check
pnpm lint
pnpm stylelint
pnpm typecheck
pnpm docs:verify
pnpm i18n:verify
pnpm unicode:verify
pnpm generated:check
pnpm test:unit --coverage
pnpm test:browser
pnpm test:storybook
pnpm test:e2e
pnpm storybook:build
pnpm build
pnpm security:frontend
```

Python gates:

```bash
uv sync --frozen --all-groups
uv run ruff format --check .
uv run ruff check .
uv run mypy api tests
uv run pytest --cov=api --cov-report=term-missing --cov-fail-under=95
uv run bandit -r api
uv run pip-audit
```

Deployment/security gates:

```bash
vercel build
pnpm test:headers
pnpm test:pwa
pnpm test:contracts
pnpm test:mutation:critical
```

Also run secret scanning, CodeQL, OSV/dependency auditing, license/SBOM generation, and a production preview smoke suite in CI.

Rules:

- every modified file is lint/type/test clean before work is considered complete;
- CI is a backstop, not the first validator;
- commands fail on warnings unless an upstream tool makes that impossible and the exception is documented;
- do not change a threshold, ignore pattern, test environment, or compiler flag merely to make a failing change green;
- capture command, timestamp, version, duration, exit status, and relevant summary in `PROGRESS_LOG.md` without logging text fixtures that could be sensitive;
- if the full suite is too slow, optimize/shard/cache it—do not omit it from the release gate;
- run gates on Windows and Linux for path/line-ending portability where feasible; Vercel/Linux remains the deployment authority;
- generate/verify files on a clean checkout and fail if generation leaves a diff.

CI stages should separate fast policy/static checks, frontend unit/component checks, Python checks, Storybook/build, browser E2E/PWA, security, and preview verification. Use concurrency cancellation for superseded branches without cancelling the current protected-branch release.

## 22. Accessibility acceptance standard

Conform to WCAG 2.2 Level AA. Treat the following as explicit acceptance criteria:

- semantic landmarks, one clear `h1`, logical headings, and meaningful document title;
- skip link and logical focus/reading order;
- all functionality available by keyboard with no trap;
- focus never disappears behind sticky content and remains visually strong;
- target size at least 44 × 44 CSS px for primary controls, with documented exceptions only where WCAG permits and usability remains good;
- text contrast 4.5:1, large text and meaningful non-text UI contrast 3:1;
- no information conveyed by color alone;
- reflow without two-dimensional page scrolling at 320 CSS px, except the editable code/text region where horizontal behavior is intentionally controlled;
- usable at 200% text spacing overrides and 400% browser zoom;
- reduced-motion support and no flashing content;
- errors identified in text, associated with the control, announced, and recoverable without losing input;
- labels/instructions remain visible; placeholders are not labels;
- dialogs/menus have correct name, state, keyboard behavior, and focus restoration;
- status messages use appropriate live regions without moving focus unnecessarily;
- pointer gestures have single-pointer alternatives and drag is never required;
- authentication criteria are not applicable in MVP; future auth must meet accessible-authentication requirements;
- clipboard/export success and failure are perceivable without relying on a transient toast alone;
- language changes are declared and localized file/document metadata is correct;
- Windows High Contrast/forced-colors behavior is explicitly tested.

Automated axe/Lighthouse checks are necessary but insufficient. A release is incomplete without the manual assistive-technology matrix and recorded results.

## 23. Implementation phases

Execute in order. At the beginning and end of every phase, update `BACKLOG.md` and append `PROGRESS_LOG.md`. Each phase ends with its scoped gates; no phase is declared done on plans or stubs.

### Phase 0 — Preflight, governance, and risk baseline

1. Confirm the dedicated repository and preserve supplied files.
2. Initialize Git safely; inspect rather than overwrite existing content.
3. Create `docs/`, its index, canonical policy files, `AGENTS.md`, `.cursor/rules`, backlog, progress log, decision-record template, contributing guide, and license decision backlog.
4. Record brand asset hashes/dimensions and image-generation provenance.
5. Create product scope/non-goals and claims policy.
6. Create threat model, privacy data flow, initial risk register, accessibility standard, performance budgets, and test matrix.
7. Record legal/domain/name and open-source license due diligence as backlog items.
8. Select initial browser/device support and Vercel regions/runtime only after current compatibility checks.

Exit evidence: governance files link correctly, required summaries reference canonical docs, initial backlog IDs exist, and the progress log records all decisions.

### Phase 1 — Reproducible scaffold and contracts

1. Scaffold pnpm workspace, Vite React TypeScript app, Python/uv project, FastAPI entry point, Storybook, Vitest, Playwright, Ruff, mypy, pytest, and Vercel configuration.
2. Pin versions/locks; document dependency rationale, license, bundle/runtime risk.
3. Enable strict compiler/lint/doc/style rules before writing features.
4. Configure aliases identically and add import-boundary/cycle checks.
5. Create typed problem-details/API client contracts and OpenAPI generation drift check.
6. Establish root scripts and initial CI with SHA-pinned actions/minimal permissions.
7. Prove a Vercel preview/local build with `/api/health` and SPA fallback behavior.

Exit evidence: fresh locked install, static gates, empty tests, Storybook build, production build, and `vercel build` all pass.

### Phase 2 — Design foundations and brand asset pipeline

1. Define semantic color, type, spacing, radius, border, elevation, motion, breakpoint/container, and z-index tokens for light/dark/forced-colors.
2. Set up Sass `@use` architecture, BEM/Stylelint enforcement, font self-hosting/licenses, reset, and focus styles.
3. Move master images to the prescribed source folder only after recording hashes; generate deterministic derivatives/icons/favicons.
4. Implement the app shell and foundational interactive `cg*` components with stories/tests/docs.
5. Build mobile, desktop, long-localized-copy, keyboard, dark, reduced-motion, and high-contrast stories.

Exit evidence: token linting, Storybook accessibility, visual baseline, asset-generation drift, and design-system documentation pass.

### Phase 3 — Unicode data and pure inspection engine

1. Pin/fetch/checksum official Unicode data at build time and generate/schema-validate the manifest.
2. Build the shared fixture corpus and Unicode upgrade report mechanism.
3. Implement scalar/UTF-16/grapheme coordinate mapping.
4. Implement data-driven classification and context-safe dispositions without React.
5. Implement immutable safe/strict edit-plan and application rules.
6. Add unit, property, parity, performance, and mutation tests.
7. Document taxonomy, algorithms, truth boundary, false-positive controls, and complexity.

Exit evidence: critical modules at 100% coverage, mutation target achieved, official sentinel/checksum tests pass, benchmarks meet budgets, and no product UI is needed to prove the engine.

### Phase 4 — Inspector UI and worker integration

1. Integrate CodeMirror with exact inline decorations and semantic finding list.
2. Add typed/versioned Web Worker analysis with revision cancellation/stale-response defense.
3. Implement selection synchronization, details, metrics, live announcements, loading/large-input behavior, and accessible fallback.
4. Implement command history and safe/strict cleaning with accessible diff/confirmation.
5. Add copy/fallback, clear, restore, selected removal, line-ending, whitespace, NFC, and advanced NFKC commands.
6. Test IME/composition, paste, keyboard, screen reader path, long text, dense findings, stale workers, and memory cleanup.

Exit evidence: complete local-only primary journey works in supported browsers and mobile viewport; browser/component/E2E/accessibility tests pass.

### Phase 5 — Export pipeline

1. Implement exact local `.txt`, `.md`, `.mdc` downloads and prove offline behavior.
2. Prototype/document the honest `.doc` compatibility strategy; test against declared consumers.
3. Implement strict FastAPI export schemas, filename policy, no-store/problem responses, origin/content-type/method/size validation.
4. Implement secure DOCX generation and package inspection tests.
5. Run PDF library proof, record ADR, implement supported fidelity and explicit unsupported-glyph behavior.
6. Implement localized privacy disclosure, busy/cancel/error UI, exact content-disposition parsing, and alternatives.
7. Verify no active/remote content and no text leakage to logs/cache/storage.

Exit evidence: every required format is valid and honestly labeled, parsed round trips pass, server privacy proof is recorded, and offline availability is truthful.

### Phase 6 — Complete i18n and content review

1. Extract every user-facing string and metadata value.
2. Complete English source copy with capability/claim review.
3. Add human-reviewed pt-BR and Spanish translations.
4. Add plural/interpolation parity, pseudo-locale, 35% expansion, locale persistence, `lang`, and document metadata tests.
5. Review scientific/security wording so translations make no authorship or universal-watermark claims.

Exit evidence: i18n verification has zero gaps, all primary E2E flows run in three locales, and human review is logged.

### Phase 7 — PWA, offline, and Vercel hardening

1. Finish manifest/install metadata, Workbox app shell, explicit API `NetworkOnly` rules, update prompt, offline banner, and cache cleanup.
2. Add CSP/security/permissions/cross-origin headers and production emitted-output tests.
3. Validate Vercel routes, bundle/function sizes, timeouts, environment schema, preview/prod origin behavior, and health metadata.
4. Test PWA install/update/offline/reconnect across supported mobile/desktop browsers.
5. Inspect storage/caches using canary text and prove user content is absent.

Exit evidence: production-built PWA passes offline contract, preview security-header suite, and Vercel deployment smoke tests.

### Phase 8 — Security and abuse review

1. Update/complete threat model for actual implementation.
2. Run malicious corpus, Bandit, audits, CodeQL, secret scan, SBOM/license checks, ZAP baseline, and manual document inspection.
3. Implement/document abuse mitigation for export functions.
4. Review dependency graph, service worker, CSP, logs, cache behavior, error exposure, and generated file internals.
5. Fix all critical/high issues and triage lower risks with owner/expiry/acceptance.

Exit evidence: security checklist is signed/logged, no unaccepted critical/high issue exists, and residual risks are in backlog.

### Phase 9 — Release-quality verification

1. Run every gate from a clean locked install on required OS matrices.
2. Run manual screen-reader, keyboard, zoom/reflow, forced-color, reduced-motion, mobile-install, Word, and PDF checks.
3. Measure performance/bundle/cold-start and compare to budgets.
4. Verify docs/backlog/progress/ADRs/release notes are accurate and links work.
5. Test clean Vercel preview and production-like configuration without secrets in artifacts.
6. Review all TODO/FIXME/skip/ignore/suppression searches; resolve or formally backlog approved non-quality future scope.

Exit evidence: definition of done below is fully supported by command output and manual records.

### Phase 10 — Release and follow-through

1. Tag/version through the documented release process.
2. Retain SBOM, test reports, coverage, accessibility, ZAP, build-size, and deployment evidence.
3. Verify production smoke flow and headers without submitting sensitive sample text.
4. Append the release to `PROGRESS_LOG.md`; update all backlog statuses/evidence.
5. Create immediate follow-up items for real production observations; never hide them in chat.

## 24. Initial backlog seeds

Create stable backlog entries for at least these future/decision items. These do not excuse incomplete MVP requirements:

- legal/trademark/domain/package/social-handle clearance for ClearGlyph;
- final open-source license and third-party notices review;
- browser/device support review and periodic upgrade cadence;
- expanded Unicode release upgrade automation;
- expert review for script-specific ZWJ/ZWNJ/ZWSP/bidi heuristics;
- expanded confusable/mixed-script analysis, still non-destructive;
- wider PDF script/font/emoji fidelity;
- feasibility of fully local/offline DOCX and PDF generation without unacceptable bundle risk;
- file import with format-specific sandboxing and zip-bomb protections;
- additional exports such as ODT, RTF, HTML source, JSON findings, and EPUB;
- browser extension and desktop/CLI variants;
- opt-in, content-free product metrics with a separate privacy review;
- statistical watermark research as a separate product/research track, not a hidden-character feature;
- additional locales and future RTL UI support;
- public API/SDK only after authentication, quotas, privacy, and abuse design;
- independent accessibility audit and external penetration test before high-scale launch;
- incident-response, vulnerability-disclosure, and security-contact processes;
- performance testing on representative low-end Android hardware;
- PWA store packaging/installation research.

Every seed gets a priority, rationale, risk, dependencies, and exit criteria. Do not mark speculative work `IN_PROGRESS`.

## 25. Definition of done

The MVP is done only when all of the following are true:

- a user can inspect pasted/typed text and see every supported hidden/unusual character at its exact location;
- safe clean demonstrably preserves protected legitimate contexts and removes only unambiguous configured artifacts;
- strict clean is separately labeled, previewed, confirmed, reversible, and never replaces confusables automatically;
- copy plus `.txt`, `.md`, `.mdc`, `.doc`, `.docx`, and `.pdf` work according to their honest documented contracts;
- simple/local features work offline and server-dependent formats fail gracefully offline;
- English is default and English, pt-BR, and Spanish are complete, human-reviewed, accessible, and tested;
- the app installs and updates as a PWA without caching user text or disrupting an edit silently;
- the Vercel production build and preview smoke suite pass with correct routing, limits, and headers;
- WCAG 2.2 AA automated and manual acceptance evidence is complete;
- critical rules have 100% coverage and mutation evidence; global thresholds pass;
- all lint, formatting, type, test, documentation, generated-artifact, build, security, dependency, PWA, and deployment gates are green from a clean checkout;
- no critical/high unaccepted vulnerability, failing/skipped test, compiler/linter warning, broken link, stale generated file, or accessibility blocker remains;
- no inspected text appears in browser persistence, service-worker caches, URLs, logs, traces, analytics, or server retention;
- performance and bundle budgets are measured and met, or a safer approved architecture correction has been completed;
- every reusable component has a public package API, SCSS/BEM styling, TSDoc, tests, stories, and documentation;
- every public TS/Python API is usefully documented and no type-safety suppression bypasses a defect;
- `docs/README.md`, policies, architecture, threat model, design system, test matrix, accessibility matrix, release checklist, ADRs, backlog, and progress log describe the actual implementation;
- the working tree contains no unexplained generated drift, debug file, secret, personal-data fixture, TODO, FIXME, or temporary artifact;
- the final report maps every requirement to files, tests, commands, and any explicitly approved residual risk.

“Works on my machine,” a successful dev server, screenshots, manually clicked happy paths, high line coverage without meaningful assertions, or a Vercel deployment by itself is not completion.

## 26. Required primary references

Use current primary sources at implementation time, record access/version dates in `docs/research/unicode-and-watermarks.md`, and prefer normative standards/official documentation over blog summaries.

Unicode/security semantics:

- [Unicode Standard Annex #15 — Unicode Normalization Forms](https://www.unicode.org/reports/tr15/)
- [Unicode Standard Annex #29 — Unicode Text Segmentation](https://www.unicode.org/reports/tr29/)
- [Unicode Standard Annex #31 — Unicode Identifiers and Syntax](https://www.unicode.org/reports/tr31/)
- [Unicode Standard Annex #44 — Unicode Character Database](https://www.unicode.org/reports/tr44/)
- [Unicode Technical Standard #39 — Unicode Security Mechanisms](https://www.unicode.org/reports/tr39/)
- [Unicode Standard Annex #9 — Unicode Bidirectional Algorithm](https://www.unicode.org/reports/tr9/)
- [Unicode 17.0.0 Core Specification, Chapter 5 — Implementation Guidelines](https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-5/)
- [Unicode 17.0.0 versioned data and specification](https://www.unicode.org/versions/Unicode17.0.0/)
- [Trojan Source: Invisible Vulnerabilities](https://www.usenix.org/conference/usenixsecurity23/presentation/boucher)

Scientific truth boundary:

- [Scalable watermarking for identifying large language model outputs — Nature/SynthID-Text](https://www.nature.com/articles/s41586-024-08025-4)

This paper is relevant because it describes a statistical token-selection watermark, not a hidden Unicode-character marker, and explicitly motivates careful limitations. It must not be used to claim that ClearGlyph detects or removes SynthID or establishes AI authorship.

Security:

- [OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
- [OWASP Content Security Policy Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html)
- [OWASP REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)
- [OWASP HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
- [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
- [OWASP File Download/Unrestricted File Upload guidance](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) for future import/export threat analysis; MVP does not accept file uploads.

Accessibility/platform/tooling:

- [W3C Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)
- [MDN Clipboard `writeText()`](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText)
- [Vite Features — CSS preprocessors/Sass](https://vite.dev/guide/features.html#css-pre-processors)
- [Vitest Browser Mode](https://main.vitest.dev/guide/browser/)
- [Vitest Coverage](https://main.vitest.dev/guide/coverage)
- [Vite PWA `injectManifest`/Workbox guidance](https://vite-pwa-org.netlify.app/workbox/inject-manifest)

Deployment:

- [Vercel Python runtime](https://vercel.com/docs/functions/runtimes/python)
- [Vercel platform and Functions limits](https://vercel.com/docs/limits)
- [Vercel project configuration (`vercel.json`)](https://vercel.com/docs/project-configuration/vercel-json)
- [Vercel response headers](https://vercel.com/docs/headers/response-headers)
- [Vercel request body size guidance](https://vercel.com/kb/guide/how-to-bypass-vercel-body-size-limit-serverless-functions)

If an official URL/version has moved, locate its current official equivalent and record the change. Time-sensitive version numbers, runtime status, limits, dependency recommendations, and browser compatibility must be verified at execution time. Do not cite this prompt as proof that a current external constraint is unchanged.

## 27. Final execution/reporting protocol

Work autonomously within the dedicated repository, but pause for a developer decision when:

- the target repository is ambiguous;
- a requested format cannot be implemented honestly/safely on Vercel;
- a cross-cutting error requires a scope change;
- legal/licensing issues block an asset/dependency;
- a security/privacy/accessibility requirement conflicts with product scope;
- completing work requires credentials, production mutation, external publication, or authority not explicitly granted.

Do not pause merely because the task is large. Break it into backlog IDs and proceed phase by phase. Never fabricate command results, browser tests, human reviews, deployment status, security scans, or file compatibility.

At each phase handoff report:

1. backlog IDs and outcome;
2. files created/changed;
3. architecture/security/accessibility/performance decisions;
4. exact commands run and their results;
5. coverage/bundle/performance measurements relevant to the phase;
6. open risks/blockers with backlog links;
7. next phase and prerequisites;
8. the new `PROGRESS_LOG.md` entry.

The final release report must include a requirement-to-evidence matrix, deployment URL/environment when authorized, exact version/commit, all quality-gate summaries, SBOM/security results, accessibility manual matrix, supported Unicode/PDF/browser constraints, and every remaining non-release-blocking backlog item.

Begin with **Phase 0**. First confirm the destination is a dedicated ClearGlyph repository. Then create `docs/project/BACKLOG.md` and `docs/project/PROGRESS_LOG.md`, record the work before doing feature implementation, and keep both files current throughout every subsequent action.
