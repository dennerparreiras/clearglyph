# Technology Decisions

This is the decision baseline. Exact versions are selected and recorded during scaffolding after verifying current compatibility and Vercel support. Material deviations require an ADR.

| Area           | Baseline                                                        | Decision driver                                                            |
| -------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Workspace      | pnpm workspaces with committed lockfile                         | Fast deterministic JS installs and monorepo scripts.                       |
| Frontend       | React + strict TypeScript + Vite official React plugin          | Current component ecosystem, fast standards-based build, typed UI.         |
| Editor         | CodeMirror 6                                                    | Exact range decorations and mature editor behavior.                        |
| i18n           | i18next + react-i18next                                         | Namespaced locale runtime and plural/interpolation support.                |
| Validation     | Zod at frontend external boundaries                             | Runtime validation of unknown data.                                        |
| Styling        | Sass Embedded/SCSS + BEM + Stylelint                            | Required authoring model and enforceable component ownership.              |
| Components     | Storybook React/Vite                                            | Visual planning, states, a11y, interaction, visual regression.             |
| PWA            | vite-plugin-pwa + Workbox                                       | Explicit production service-worker/cache control.                          |
| Frontend tests | Vitest, Testing Library/user-event, axe, fast-check, Playwright | Unit/property/browser/E2E/accessibility layers.                            |
| Python         | Stable Vercel-supported Python + uv                             | Reproducible modern dependency/tool management.                            |
| API            | FastAPI + Pydantic v2                                           | Typed strict ASGI contracts compatible with Vercel Functions.              |
| DOCX           | python-docx                                                     | Focused OOXML generation without office binaries.                          |
| PDF            | Decision pending capability proof                               | Must prove Unicode fidelity, Vercel packaging, license, and resource cost. |
| Python quality | Ruff, strict mypy, pytest, Hypothesis, HTTPX, Bandit, pip-audit | Unified static, property, transport, and security verification.            |
| Unicode        | Pinned official UCD/UTS data transformed at build time          | Deterministic normative classification and upgrades.                       |
| Deployment     | Vercel static output + Python Functions                         | User requirement; same-origin app/API and preview workflow.                |

## Dependency admission checklist

For each direct dependency record exact version/range, owner/use, alternatives, provenance/maintainers, license, install scripts, transitive/runtime surface, known vulnerabilities, bundle/function/cold-start impact, update plan, and removal cost. Avoid packages for functionality safely provided by the platform or a small owned pure module.

## Accepted design dependencies

| Dependency                                                        | Admission record                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@fontsource-variable/manrope` `^5.3.0` (lockfile `5.3.0`)        | Design-system owner; build-time WOFF2 source maintained by Fontsource, with Manrope under OFL-1.1. Replaces OS-dependent display typography or manually vendored font binaries. No runtime request or executable API surface; 39.96 KiB emitted across Latin/Latin Extended files, loaded with `font-display: swap`. Audit reports no known vulnerability. Update through reviewed lockfile/font-license changes; remove by returning `--cg-font-sans` to system fallbacks. Final license notices remain CG-021.                                                                                                        |
| `@fontsource-variable/jetbrains-mono` `^5.3.0` (lockfile `5.3.0`) | Design-system owner; build-time WOFF2 source maintained by Fontsource, with JetBrains Mono under OFL-1.1. Replaces manual vendoring and improves stable inspection/code metrics. No runtime request or executable API surface; one 40.40 KiB Latin file is emitted. Audit reports no known vulnerability. Update with the Manrope review; remove by returning `--cg-font-mono` to system monospace fallbacks. Final license notices remain CG-021.                                                                                                                                                                      |
| `sharp` `^0.35.3` (lockfile `0.35.3`)                             | Build-tooling owner; established Sharp/libvips image pipeline maintained by the Sharp project under Apache-2.0. Chosen over hand-maintained derivatives or a larger application image stack. It runs only in repository asset generation, never ships in browser/API output, and adds no production cold-start or client bundle cost; platform binaries/install behavior stay lockfile- and audit-reviewed. `pnpm audit --prod` reports no production vulnerability. Update with cross-platform deterministic-output verification; removal requires replacing the generator while retaining the manifest/hash contract. |

## Pending ADRs

- Python/PDF library and supported-script matrix.
- Exact browser support and fallback policy.
- `.doc` compatibility container/consumer matrix.
- Rate/abuse protection compatible with Vercel.
- Font families/licenses/subsetting.
- Any state library beyond React local reducer/state.
