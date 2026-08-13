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

## Pending ADRs

- Python/PDF library and supported-script matrix.
- Exact browser support and fallback policy.
- `.doc` compatibility container/consumer matrix.
- Rate/abuse protection compatible with Vercel.
- Font families/licenses/subsetting.
- Any state library beyond React local reducer/state.
