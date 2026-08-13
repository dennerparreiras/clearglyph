# Quality Gates

Root scripts must expose stable commands equivalent to these once the project is scaffolded.

## Frontend and repository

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

## Python

```bash
uv sync --frozen --all-groups
uv run ruff format --check .
uv run ruff check .
uv run mypy api tests
uv run pytest --cov=api --cov-report=term-missing --cov-fail-under=95
uv run bandit -r api
uv run pip-audit
```

## Deployment, PWA, and security

```bash
vercel build
pnpm test:headers
pnpm test:pwa
pnpm test:contracts
pnpm test:mutation:critical
```

CI additionally runs secret scanning, CodeQL, OSV/dependency review, license/SBOM generation, production-preview smoke/security/privacy checks, and required Windows/Linux portability gates.

## Enforcement

- Warnings fail where the tool supports it.
- Never alter threshold/ignore/compiler/CSP/test environment merely to pass.
- Run scoped checks during editing and full applicable gates before completion/release.
- Generated commands run on a clean checkout and must leave no diff.
- Record command, version, timestamp, duration, exit, and relevant result in the progress log without sensitive content.
- A red/timeout/OOM gate is not a pass. Diagnose, optimize/shard/resource it, or record a real blocker and keep work incomplete.
