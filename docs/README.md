# ClearGlyph Documentation

This directory is the canonical engineering and product knowledge base for ClearGlyph. Documentation is part of the product: behavior, architecture, security boundaries, tests, and operational records must change together.

## Authority

When instructions conflict, use this precedence:

1. The developer's latest explicit instruction.
2. [`policy/development-rules.md`](policy/development-rules.md).
3. The focused policy documents under [`policy/`](policy/).
4. Architecture, product, security, design-system, accessibility, performance, and quality documents in this directory.
5. Root [`AGENTS.md`](../AGENTS.md) and [`.cursor/rules/`](../.cursor/rules/), which are operational summaries and may not contradict this directory.
6. [`clearglyph-mega-prompt.md`](../clearglyph-mega-prompt.md), which preserves the original execution brief and research baseline.

Correct the lower-precedence source in the same change whenever drift is found.

## Mandatory project records

- [`project/BACKLOG.md`](project/BACKLOG.md) records every pending, blocked, deferred, or completed unit of work with acceptance evidence.
- [`project/PROGRESS_LOG.md`](project/PROGRESS_LOG.md) is the append-only history of meaningful work, decisions, validations, risks, and next actions.
- [`project/RISK_REGISTER.md`](project/RISK_REGISTER.md) tracks active security, privacy, accessibility, delivery, and product risks.
- [`project/IMPLEMENTATION_PLAN.md`](project/IMPLEMENTATION_PLAN.md) maps the required phase order, outcomes, and evidence.
- [`project/RELEASE_CHECKLIST.md`](project/RELEASE_CHECKLIST.md) is the production-release evidence checklist.
- [`project/decisions/README.md`](project/decisions/README.md) defines architecture decision records.

Updating the backlog before work and the progress log after each meaningful step is mandatory in every development session.

## Policies

- [`policy/development-rules.md`](policy/development-rules.md) — master engineering policy and definition of a valid work cycle.
- [`policy/file-and-folder-standards.md`](policy/file-and-folder-standards.md) — ownership, naming, dependency direction, and canonical layouts.
- [`policy/testing.md`](policy/testing.md) — test layers, coverage, property tests, mutation tests, and test quality.
- [`policy/security.md`](policy/security.md) — secure-by-design requirements and release blockers.

## Architecture

- [`architecture/system-architecture.md`](architecture/system-architecture.md)
- [`architecture/frontend.md`](architecture/frontend.md)
- [`architecture/python-api.md`](architecture/python-api.md)
- [`architecture/unicode-engine.md`](architecture/unicode-engine.md)
- [`architecture/export-pipeline.md`](architecture/export-pipeline.md)
- [`architecture/pwa-and-offline.md`](architecture/pwa-and-offline.md)
- [`architecture/vercel-deployment.md`](architecture/vercel-deployment.md)
- [`architecture/technology-decisions.md`](architecture/technology-decisions.md)

## Product and research

- [`product/scope-and-non-goals.md`](product/scope-and-non-goals.md)
- [`product/unicode-taxonomy.md`](product/unicode-taxonomy.md)
- [`product/copy-and-claims.md`](product/copy-and-claims.md)
- [`features/text-inspector.md`](features/text-inspector.md)
- [`research/unicode-and-watermarks.md`](research/unicode-and-watermarks.md)

## Design and accessibility

- [`design-system/DesignSystem.md`](design-system/DesignSystem.md)
- [`design-system/tokens.md`](design-system/tokens.md)
- [`design-system/brand-assets.md`](design-system/brand-assets.md)
- [`design-system/components/README.md`](design-system/components/README.md)
- [`accessibility/accessibility-standard.md`](accessibility/accessibility-standard.md)
- [`accessibility/manual-test-matrix.md`](accessibility/manual-test-matrix.md)

## Security, performance, and quality

- [`security/threat-model.md`](security/threat-model.md)
- [`security/privacy-model.md`](security/privacy-model.md)
- [`security/data-flow.md`](security/data-flow.md)
- [`security/dependency-policy.md`](security/dependency-policy.md)
- [`security/secure-export-review.md`](security/secure-export-review.md)
- [`security/release-checklist.md`](security/release-checklist.md)
- [`security/incident-response.md`](security/incident-response.md)
- [`performance/budgets.md`](performance/budgets.md)
- [`performance/benchmarks.md`](performance/benchmarks.md)
- [`quality/quality-gates.md`](quality/quality-gates.md)
- [`quality/test-matrix.md`](quality/test-matrix.md)
- [`quality/release-checklist.md`](quality/release-checklist.md)

## Documentation rules

- Developer-facing content is English only. End-user content belongs in i18n locale files.
- Add new documents to this index in the same change.
- Use relative links and run the documentation link checker.
- Record decisions, constraints, verification, owner, and revision date; do not preserve stale implementation claims.
- A behavior change without its documentation change is incomplete.
