# Export Pipeline Architecture

## Format ownership

| Format  | Owner             | Fidelity contract                                                                          |
| ------- | ----------------- | ------------------------------------------------------------------------------------------ |
| `.txt`  | Browser           | Exact UTF-8 current text, no surprise BOM.                                                 |
| `.md`   | Browser           | Exact UTF-8 Markdown source, never interpreted.                                            |
| `.mdc`  | Browser           | Exact UTF-8 text with `.mdc` extension.                                                    |
| `.doc`  | Browser or Python | Explicitly labeled Word-compatible HTML/RTF unless a real binary implementation is proven. |
| `.docx` | Python            | Valid macro-free OOXML from `python-docx`.                                                 |
| `.pdf`  | Python            | Valid PDF with supported Unicode fidelity and explicit unsupported-glyph errors.           |

## Shared rules

Export the explicitly selected current/original result. Never silently normalize, trim, render Markdown, or replace unsupported text. Sanitize filenames against CR/LF/control/path traversal/reserved names/trailing dot-space/length. Revoke Blob URLs. Server responses are attachments and `no-store`.

## Local formats

Use `TextEncoder`/Blob and preserve the string exactly. Download activation is a user gesture. No HTML interpolation. `.doc` uses a fixed escaped template with no script, URL, external resource, raw attributes, or active content; documentation names the true container.

## DOCX

Generate with `python-docx` into `BytesIO`. Preserve paragraphs, blank lines, tabs, and supported text. Use only safe app-owned metadata. No macros, embedded objects, tracked changes, custom XML, remote relationships, or untrusted raw OOXML. Tests inspect ZIP parts/relationships and reopen the file.

## PDF

Choose the library only after a Vercel-compatible proof across accents, combining marks, Greek/Cyrillic, Arabic/Hebrew shaping/direction, emoji behavior, long lines, pagination, and unsupported glyph reporting. Bundle licensed hash-verified fonts. No HTML interpretation, links/actions, attachments, forms, JavaScript, or remote content. Never silently emit replacement glyphs.

## UX/privacy

Display whether processing is local/server and disclose server transmission before first server export in a session. Disable server formats offline. Announce busy/success/failure, prevent duplicates, preserve text, and recommend exact text/DOCX when PDF cannot guarantee fidelity.

## Verification

Parse every output, round-trip expected text, test malicious filenames/content, inspect active-content structures, assert MIME/disposition/cache headers, exercise limit/timeouts/errors, and prove the service worker never caches export traffic.
