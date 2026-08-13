# Secure Export Review

Complete this review for every export implementation/change.

## Common

- [ ] Input schema is strict, bounded, enumerated, and rejects extras/unexpected content type.
- [ ] Filename sanitizer blocks control/CRLF/path/traversal/reserved/trailing dot-space/length attacks.
- [ ] Exact attachment MIME/disposition, RFC 5987 name, `nosniff`, and `no-store` are tested.
- [ ] Text is not logged, persisted, cached, placed in paths, or included in errors.
- [ ] Busy/cancel/timeout/resource cleanup and explicit user action are tested.
- [ ] Malicious HTML/XML/Markdown/template/Unicode strings remain inert data.
- [ ] Generated artifact is parsed and inspected, not only size-checked.

## `.doc`

- [ ] UI/docs name the true compatibility container.
- [ ] Fixed escaped template only; no raw attributes, CSS, scripts, URLs, remote resources, or active fields.
- [ ] Declared Word/consumer matrix is tested.

## `.docx`

- [ ] Library text APIs only; no untrusted raw OOXML.
- [ ] No macros, external relationships, embedded objects, comments/tracked changes, custom XML, or unsafe metadata.
- [ ] ZIP entries/relationships/content types are allowlisted in tests.
- [ ] Reopened text/paragraph round trip passes.

## `.pdf`

- [ ] Bundled font license/hash and supported-script matrix are current.
- [ ] No silent unsupported-glyph replacement.
- [ ] No JavaScript/actions/launch/attachments/forms/remote content.
- [ ] Text extraction, pagination, long-line, shaping/direction, and error fixtures pass.

## Privacy proof

- [ ] Disclosure precedes first server export.
- [ ] Service worker treats request as `NetworkOnly`.
- [ ] Canary text absent from browser/provider logs, storage, cache, errors, and traces.
