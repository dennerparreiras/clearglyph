# Unicode Artifacts and LLM Watermarks Research Baseline

Access baseline: 2026-08-12. Re-verify versions and time-sensitive platform claims during implementation.

## Core distinction

Literal hidden Unicode characters are deterministic code points that ClearGlyph can enumerate. Confusables are visible lookalikes and need contextual, non-destructive security analysis. Statistical LLM watermarks alter token-selection distributions and are not equivalent to invisible characters. AI-authorship detection is a separate probabilistic claim.

Therefore ClearGlyph must not claim that deleting zero-width/default-ignorable characters detects authorship or removes statistical systems such as SynthID-Text.

## Primary sources

- [Unicode Standard Annex #9 — Bidirectional Algorithm](https://www.unicode.org/reports/tr9/)
- [Unicode Standard Annex #15 — Normalization Forms](https://www.unicode.org/reports/tr15/)
- [Unicode Standard Annex #29 — Text Segmentation](https://www.unicode.org/reports/tr29/)
- [Unicode Standard Annex #31 — Identifiers and Syntax](https://www.unicode.org/reports/tr31/)
- [Unicode Standard Annex #44 — Unicode Character Database](https://www.unicode.org/reports/tr44/)
- [Unicode Technical Standard #39 — Security Mechanisms](https://www.unicode.org/reports/tr39/)
- [Unicode 17.0.0 Core Specification, Chapter 5](https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-5/)
- [Unicode 17.0.0 versioned data/specification](https://www.unicode.org/versions/Unicode17.0.0/)
- [Trojan Source: Invisible Vulnerabilities](https://www.usenix.org/conference/usenixsecurity23/presentation/boucher)
- [Scalable watermarking for identifying large language model outputs (Nature/SynthID-Text)](https://www.nature.com/articles/s41586-024-08025-4)

## Implementation consequences

- Pin official UCD/UTS data and checksums; never runtime-fetch or use a hand list as authority.
- Keep normalization explicit because NFC/NFKC can change code-point sequences/compatibility semantics.
- Model UTF-16, scalar, grapheme, and visual position separately.
- Treat bidi controls as a security/visual-order concern while preserving legitimate RTL usage.
- Treat joiners, variation selectors, tags, ZWSP, and non-breaking spaces contextually.
- Use UTS #39 confusables only as an advanced warning; never automatic replacement.
- Maintain language/script fixtures and obtain expert review for sensitive heuristics.
