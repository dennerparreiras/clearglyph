# Contributing to ClearGlyph

Developer-facing repository content is English. End-user strings belong in locale resources.

## Authority

1. The maintainer's latest explicit instruction.
2. [`docs/policy/development-rules.md`](docs/policy/development-rules.md).
3. Focused policies under [`docs/policy/`](docs/policy/).
4. Other canonical documents under [`docs/`](docs/README.md).
5. [`AGENTS.md`](AGENTS.md) and [`.cursor/rules/`](.cursor/rules/).

## Work cycle

1. Read the relevant canonical docs.
2. Inspect Git status and preserve unrelated changes.
3. Update a `CG-NNN` item in [`docs/project/BACKLOG.md`](docs/project/BACKLOG.md) and mark bounded work `IN_PROGRESS`.
4. Append a start entry to [`docs/project/PROGRESS_LOG.md`](docs/project/PROGRESS_LOG.md).
5. Implement with tests, i18n, accessibility, and documentation in the same change.
6. Run applicable gates from [`docs/quality/quality-gates.md`](docs/quality/quality-gates.md).
7. Record evidence in the progress log. Mark `DONE` only when acceptance criteria pass.

## Product truth

ClearGlyph detects literal hidden or unusual Unicode. It does not prove authorship, identify a provider, or remove statistical watermarks. Follow [`docs/product/copy-and-claims.md`](docs/product/copy-and-claims.md).

## Layout

See [`docs/policy/file-and-folder-standards.md`](docs/policy/file-and-folder-standards.md). Do not add generic `utils`, `helpers`, `common`, or `misc` folders.

## Pull requests

Use small cohesive English commits. Do not include secrets, personal text, coverage output, or temporary exports. Do not deploy production or tag a release without explicit authorization.
