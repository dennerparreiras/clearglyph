# Unicode Finding Taxonomy

Classification is data-driven from a pinned Unicode release. Severity, removability, and confidence are separate.

| Category                       | Representative examples                                  | Safe default                                                                   |
| ------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Zero-width formatting          | ZWSP `U+200B`, word joiner `U+2060`, BOM/ZWNBSP `U+FEFF` | Flag; remove only when context is unambiguous.                                 |
| Join controls                  | ZWNJ `U+200C`, ZWJ `U+200D`                              | Preserve valid shaping/orthography/emoji; review others.                       |
| Bidi controls                  | embeddings, overrides, PDF, isolates                     | High visibility; preserve structurally valid RTL use; selected/strict removal. |
| Variation selectors            | VS1–VS16, supplementary VS                               | Preserve valid standardized/emoji sequence; flag orphan/unexpected.            |
| Tags                           | `U+E0000`–`U+E007F`                                      | Preserve recognized sequence; flag malformed/orphan.                           |
| Soft hyphen/deprecated formats | SHY and deprecated controls                              | Explain; contextual disposition.                                               |
| C0/C1 controls                 | Except permitted tab/line breaks                         | Remove disallowed controls safely.                                             |
| Unusual spaces/separators      | NBSP, narrow NBSP, figure/hair/ideographic space, Zl/Zp  | Visible; explicit replace, never blanket delete.                               |
| Other default ignorables       | Normative `Default_Ignorable_Code_Point`                 | Conservative data-driven review/remove.                                        |
| Invalid UTF-16                 | Unpaired surrogate units                                 | Flag; never crash/corrupt/export silently.                                     |
| Confusable/mixed scripts       | UTS #39 lookalikes/mixed identifiers                     | Advanced non-destructive warning only.                                         |

Private-use and noncharacter code points are not inherently malicious; classify/explain them separately if surfaced. Ordinary accented Portuguese/Spanish and composed/decomposed text must not trigger false hidden-character findings.

## Context protections

Safe clean protects emoji ZWJ/variation/tag sequences, orthographic joiners, ZWSP in scripts/languages where it is meaningful, valid RTL isolates/controls, meaningful non-breaking spaces, and permitted tabs/line endings. Ambiguity becomes `review`, never an aggressive default.

## Presentation

Every finding exposes localized human label, stable reason code, Unicode name, `U+XXXX`, category, severity, disposition, exact source range and line/column, plain-text context, why it matters, and recommended action. The UI uses “hidden or unusual,” “potentially suspicious,” and “context-dependent,” not “AI detected.”
