# Product Scope and Non-goals

## Mission

ClearGlyph helps people see literal hidden or unusual Unicode characters in pasted/typed text, understand their context, clean selected artifacts safely, copy the result, and export it without making false AI-authorship claims.

## Primary journey

The user sees a concise privacy/capability explanation; enters text; sees exact inline markers and semantic findings; inspects name/category/code point/position/context; runs dominant safe clean; previews ambiguous strict changes; undoes/restores; copies; and exports `.txt`, `.md`, `.mdc`, `.doc`, `.docx`, or `.pdf`.

## Required actions

Analyze without mutation; safe clean; confirmed strict clean; replace selected unusual spaces; remove selected bidi/finding; explicit LF/NFC/advanced NFKC; trim trailing whitespace; copy current/clean result; undo/redo; restore original; confirmed clear; download all required formats.

Nothing is normalized, trimmed, collapsed, rendered, or changed on ingest.

## Launch qualities

React/TypeScript + Python; Vercel-ready PWA; mobile-first responsive web; WCAG 2.2 AA; English default plus pt-BR/es; Sass/BEM; rigorous TSDoc/docstrings; zero-error gates; local-first privacy; design-system components.

## MVP non-goals

- Accounts, authentication, database, cloud history/sync, collaboration, shareable server links.
- File upload/import.
- Statistical watermark or AI-authorship detection.
- Provider/model attribution.
- Automatic confusable replacement.
- Arbitrary HTML/Markdown preview.
- Ads, tracking, session replay, third-party analytics.
- External runtime fonts/CDNs.
- Public API/SDK, browser extension, CLI, or desktop packaging.

Non-goals require separate backlog/ADR/security/accessibility/privacy scope before implementation.
