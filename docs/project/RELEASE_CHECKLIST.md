# ClearGlyph Release Checklist

This checklist is release evidence, not a ceremonial sign-off. Each item requires a link to a command result, report, pull request, deployment, or manual test record.

## Scope and governance

- [ ] Release commit and version are identified.
- [ ] Backlog contains no unresolved P0 item or unaccepted release blocker.
- [ ] Progress log describes final verification and deployment.
- [ ] Risk register has no unaccepted critical/high risk.
- [ ] Documentation describes actual behavior and all links pass.
- [ ] No TODO/FIXME/skip/ignore/suppression/debug artifact remains unexplained.

## Product

- [ ] Hidden/unusual characters are marked at exact positions.
- [ ] Safe clean preserves all protected/review contexts.
- [ ] Strict clean is previewed, confirmed, and reversible.
- [ ] Clipboard and all six required export extensions satisfy their contracts.
- [ ] English, pt-BR, and Spanish are complete and human-reviewed.
- [ ] Claims do not infer authorship or universal watermark removal.

## Quality

- [ ] Every gate in [`../quality/quality-gates.md`](../quality/quality-gates.md) passes from a clean locked install.
- [ ] Critical rule coverage is 100%; global thresholds and mutation target pass.
- [ ] Storybook, production build, PWA tests, and Vercel build pass.
- [ ] Performance, bundle, cold-start, and Core Web Vitals budgets pass.
- [ ] Generated artifacts produce no uncommitted diff.

## Accessibility

- [ ] WCAG 2.2 AA automated checks pass with no serious/critical axe issue.
- [ ] Manual screen-reader/browser matrix is current.
- [ ] Keyboard, focus, 320 px reflow, 400% zoom, forced colors, text spacing, and reduced motion pass.
- [ ] Rich-editor fallback and semantic findings path are verified.

## Security and privacy

- [ ] Threat model and data flow match the release.
- [ ] Dependency, static-analysis, secret, CodeQL, SBOM/license, ZAP, CSP, and header checks pass.
- [ ] Generated DOCX/PDF contain no forbidden active/remote content.
- [ ] Canary text is absent from browser persistence, service-worker caches, URLs, logs, traces, and retained server data.
- [ ] Export endpoints enforce content type, origin, methods, size/scalar limits, timeouts, and abuse controls.
- [ ] No critical/high runtime vulnerability remains without explicit owner-approved exception and expiry.

## Deployment

- [ ] Vercel preview uses production build/routing/security behavior.
- [ ] SPA routes and `/api/*` do not shadow one another.
- [ ] Health/metadata expose no secrets.
- [ ] PWA install, offline, update, and reconnect behavior pass.
- [ ] Production smoke test uses non-sensitive fixtures.
- [ ] Reports, SBOM, coverage, accessibility, security, build-size, and deployment evidence are retained.
