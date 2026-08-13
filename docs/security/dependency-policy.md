# Dependency and Supply-chain Policy

## Admission

Before adding a direct npm/Python/tool/font dependency, record purpose/owner, exact version strategy, alternatives/native capability, maintainer/provenance/release health, license, install scripts, transitive graph, vulnerabilities, bundle/function/cold-start/memory impact, browser/Vercel compatibility, update cadence, and exit/removal cost.

Prefer platform APIs and small owned pure modules when security/correctness is maintainable. Do not add a framework/library for speculative future scope.

## Reproducibility

- Commit `pnpm-lock.yaml`, `uv.lock`, `.python-version`, tool configs, and generated provenance.
- CI uses frozen/locked installs and fails on drift.
- Pin direct production dependencies. Automate upgrades through reviewed PRs.
- Pin GitHub Actions by full commit SHA and document the human-readable release tag.
- Verify Unicode/font downloads by official URL/version/SHA-256 and retain license notices.

## CI checks

Run npm/pnpm audit or approved equivalent, OSV scan, `pip-audit`, Bandit, CodeQL, secret scanning, license scanning, SBOM generation, generated-data checksum/drift, and dependency review on PRs.

## Vulnerability response

Critical/high runtime issues block release unless a named owner documents exploitability, compensating control, remediation task, and near-term expiry. Medium/low issues are risk-triaged with deadlines. Never suppress or downgrade a finding merely to make CI green.

## Automation security

Jobs receive minimum explicit permissions; untrusted PR code receives no production secret; artifact scopes/retention are bounded; release environments use protection. Dependency install scripts are disabled where practical and explicitly allowlisted where required.
