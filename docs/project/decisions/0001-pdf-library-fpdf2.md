# ADR 0001 — PDF library fpdf2

- Status: Accepted
- Date: 2026-08-12
- Owner: Export owner
- Backlog: CG-006

## Context

PDF export must run in a Vercel Python Function without native renderers, without HTML interpretation, and without silent glyph replacement.

## Decision drivers

Unicode fidelity for Latin scripts, Vercel packaging, license, cold start, and explicit unsupported-glyph errors.

## Options considered

WeasyPrint (native deps), ReportLab, fpdf2, browser-side PDF.

## Decision

Use fpdf2 with a bundled Noto Sans Regular font. Characters missing from the cmap fail the export with `unsupported_pdf_glyphs`.

## Consequences

Portuguese, Spanish, and English text succeed. Emoji, Arabic, Hebrew, and many CJK code points fail explicitly. Broader coverage is CG-011.

## Security, privacy, accessibility, and performance impact

No HTML, links, JavaScript, attachments, or forms. Generation is in memory.

## Verification and rollback

Parse PDFs in tests, extract Latin fixtures, and assert catalog has no OpenAction/AA. Roll back by disabling PDF in metadata if packaging fails.

## References

`docs/architecture/export-pipeline.md`, `docs/architecture/technology-decisions.md`
