# File and Folder Standards

This policy defines ownership and dependency direction. New paths require an identifiable domain owner and a documentation update.

## Repository layout

```text
api/                         # Vercel Python Functions and FastAPI application
apps/web/                    # Vite React PWA
shared/                      # Machine-readable contracts/fixtures/data only
scripts/                     # Deterministic project automation
docs/                        # Canonical human documentation
.cursor/rules/               # Operational summaries linked to docs
.github/                     # CI, dependency automation, ownership
```

Do not create generic root `src/`, `utils/`, `helpers/`, `common/`, `misc/`, or `shared code` dumping grounds.

## Frontend layout

```text
apps/web/src/
├── app/                     # Composition, providers, routing, global error boundary
├── assets/brand/source/     # Original supplied brand masters
├── components/cg*/          # Reusable design-system packages
├── features/inspector/
│   ├── components/          # Feature-private compositions
│   ├── hooks/               # React lifecycle orchestration
│   ├── rules/               # Pure TS domain rules and colocated tests
│   ├── services/            # Clipboard/download/API adapters
│   ├── state/               # Reducers/session commands
│   ├── workers/             # Typed worker entry/protocol/client
│   └── types/               # Feature contracts without side effects
├── i18n/locales/{en,pt-BR,es}/
├── lib/                     # Narrow application infrastructure, never feature rules
├── styles/{abstracts,base,themes}/
├── test/                    # Test setup/factories not owned by one module
└── main.tsx
```

### Reusable component package

```text
components/cgButton/
├── CgButton.tsx
├── CgButton.scss
├── CgButton.test.tsx
├── CgButton.stories.tsx
├── CgButtonRules.ts          # only if decisions exist
├── CgButtonRules.test.ts
├── types.ts                  # only if locally shared
└── index.ts
```

- Use PascalCase for React components/types and camelCase for functions/modules that are not component packages.
- Package directory names use `cg` + PascalCase role (`cgButton`); component exports use `CgButton`.
- `*.tsx` contains JSX and narrow orchestration only. Styling is in the colocated SCSS file.
- Pure rules are named for the behavior, not generic “helpers.” Tests are colocated.
- `index.ts` exposes a deliberate public API. Broad `export *` barrels are forbidden.
- Feature code imports component public APIs, never internal files/selectors.

## Backend layout

```text
api/
├── index.py                  # Minimal ASGI export for Vercel
└── app/
    ├── main.py               # FastAPI composition/middleware/routes
    ├── core/                 # Config, errors, logging redaction, security headers
    ├── domain/exports/       # Pure filename/export policy and document builders
    ├── routes/               # Thin transport handlers
    └── schemas/              # Strict Pydantic transport contracts
tests/
├── api/                      # Route/integration tests
├── domain/                   # Pure Python rule tests/property tests
└── contracts/                # Shared contract/export artifact tests
```

- Routes validate/orchestrate only; domain services generate/decide.
- Schemas contain contracts, not document generation or logging side effects.
- Python modules/functions use snake_case; classes/types use PascalCase.
- Avoid `__init__.py` re-export magic; explicit imports are preferred.

## Shared artifacts

`shared/` contains versioned JSON/schema/fixtures that both runtimes or build tools consume. It does not contain React/Python source pretending to be cross-language.

Required initial artifacts:

- `shared/unicode/character-policy.v17.json`;
- `shared/unicode/character-policy.schema.json`;
- `shared/unicode/unicode-version.json`;
- `shared/fixtures/unicode-corpus.json`;
- API schema/error/limit contracts where machine sharing is useful.

Generated files include a provenance header/metadata and are checked for drift. Never edit a generated file manually.

## Internal source ordering

Use a predictable order where applicable:

1. file documentation;
2. imports (platform, external, internal, relative, styles);
3. public types/contracts;
4. private constants/types;
5. pure private helpers;
6. public implementation/exported component;
7. no unrelated trailing exports.

Do not optimize for arbitrary line limits, but review decomposition when TSX approaches 250 lines or cohesive logic approaches 400 lines. Split by responsibility, not mechanically.

## Dependency direction

```text
app/routes → feature composition → design-system public APIs
                         ↓
               commands/hooks/services
                         ↓
             pure domain rules/contracts

routes → schemas → domain export services → focused infrastructure
```

Pure rules do not depend on React, DOM, i18n runtime, network, storage, FastAPI, clocks, or UI. Circular imports are forbidden and checked.

## Styling ownership

- SCSS block belongs to one component package; global styles only own reset, fonts, tokens, themes, and document defaults.
- Use `.cg-block__element--modifier`, logical properties, token variables, and at most three nesting levels.
- No CSS-in-JS, inline style objects, deprecated Sass `@import`, raw one-off design values, or cross-package selector overrides.

## Tests, stories, and docs

- `*Rules.ts` has `*Rules.test.ts` in the same folder.
- Every reusable `Cg*` component has component tests and stories.
- Python tests mirror the bounded domain/API ownership.
- Every `Cg*` component has `docs/design-system/components/cg-name.md` and is linked from the component index.
- Architecture/feature/security behavior changes update the corresponding docs in the same change.

## Exceptions and migrations

An exception needs an ADR or documented policy exception with context, owner, risk, expiration/review date, tests, and migration/removal plan. “Temporary” without an owner and exit criterion is not an exception.
