# Quality Release Checklist

This focused checklist complements [`../project/RELEASE_CHECKLIST.md`](../project/RELEASE_CHECKLIST.md).

- [ ] Clean locked installs succeed for pnpm and uv.
- [ ] Format/lint/Stylelint/Ruff/mypy/TypeScript have zero errors/warnings.
- [ ] Unit/property/browser/API/contract/E2E/Storybook/PWA suites pass with no skip/focus/quarantine.
- [ ] Critical 100% and global coverage thresholds pass; mutation target passes.
- [ ] i18n, documentation links, Unicode checksums/schema, generated/OpenAPI/assets drift pass.
- [ ] Storybook and production frontend build pass.
- [ ] Vercel build/preview/routing/headers/security/privacy smoke pass.
- [ ] Dependency/OSV/pip-audit/Bandit/CodeQL/secret/license/SBOM/ZAP gates pass or accepted risks are documented.
- [ ] Accessibility automated and manual matrix passes.
- [ ] Performance/bundle/CWV/Python cold-start/generation budgets pass.
- [ ] Real `.doc`/DOCX/PDF consumers and parsed artifact security/fidelity pass.
- [ ] Git diff/status contain only intentional tracked source/generated assets and no secret/private/temp output.
- [ ] Backlog, progress log, risk register, ADRs, docs, and release evidence are current.
