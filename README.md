# ClearGlyph

**See every character. Keep only what you mean.**

ClearGlyph is a privacy-first, installable web app that reveals **literal hidden or unusual Unicode characters** in pasted or typed text, explains them in context, and lets you clean, copy, and export the result.

It does **not** prove AI authorship, identify a model or provider, or remove statistical token watermarks such as SynthID. Finding a hidden character does not mean a language model wrote the text, and a clean scan does not mean a human wrote it.

## What it does

- Inspect pasted or typed plain text locally in the browser.
- Mark exact hidden or unusual characters and list them semantically.
- Clean unambiguous artifacts safely, with a confirmed strict mode for ambiguous cases.
- Copy the current result, or download `.txt`, `.md`, `.mdc`, and a Word-compatible `.doc` locally.
- Generate `.docx` and `.pdf` on the same-origin server only after an explicit privacy disclosure.

Inspection, cleaning, clipboard, and simple text downloads stay in browser memory. User text is not stored, logged, cached, tracked, or placed in URLs.

## Stack

- React, strict TypeScript, Vite, Sass/BEM, i18next
- Accessible textarea inspector with a semantic findings list (CodeMirror decorations are CG-025)
- Python FastAPI on Vercel for document exports
- Installable PWA with an app-shell-only cache
- English default, plus Brazilian Portuguese and Spanish

## Development

Prerequisites: Node.js 22+, pnpm 11+, Python 3.12, [uv](https://docs.astral.sh/uv/).

```bash
pnpm install --frozen-lockfile
uv sync --frozen --all-groups
pnpm dev
uv run uvicorn api.app.main:app --reload --host 127.0.0.1 --port 8000
```

Quality gates are listed in [`docs/quality/quality-gates.md`](docs/quality/quality-gates.md). Canonical engineering policy is [`docs/policy/development-rules.md`](docs/policy/development-rules.md).

## Claims and privacy

Read [`docs/product/copy-and-claims.md`](docs/product/copy-and-claims.md) and [`docs/security/privacy-model.md`](docs/security/privacy-model.md) before changing user-facing copy or data flow.

## License

MIT. The working product name, fonts, and generated artwork still require legal and license review (backlog CG-009 and CG-021).
