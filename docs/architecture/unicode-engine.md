# Unicode Engine Architecture

## Objective

Deterministically expose literal hidden/unusual Unicode structure and build conservative edit plans without making authorship claims or destroying legitimate text.

## Data authority

Generate a compact schema-validated manifest from pinned official Unicode data (initial target Unicode 17.0.0): general categories, `Default_Ignorable_Code_Point`, bidi properties/controls, variation data, joining/script data, names/labels, grapheme expectations, and UTS #39 confusables for a non-destructive advanced view.

The generator uses official HTTPS URLs and hard-coded SHA-256 checksums, runs only at build/update time, records provenance/license/version, validates sentinel ranges, and emits an upgrade diff. Runtime never downloads Unicode data.

## Classification model

Each immutable finding contains stable ID, category, severity, safe disposition, reason code, confidence in contextual classification, exact UTF-16 range, scalar/grapheme/line/column coordinates, source code points, and plain-text context.

Severity and removability are independent:

- severity: `info | low | medium | high`;
- disposition: `preserve | remove | replace | review`.

## Contextual safety

Safe mode preserves valid emoji ZWJ/variation/tag sequences, orthographic join controls, meaningful ZWSP contexts, valid bidi isolates/segments, meaningful non-breaking spaces, and permitted line/tab characters. Isolated/malformed occurrences may be removable, but ambiguous cases are `review`.

Strict mode proposes configured invisible removals/replacements only after an accessible diff and confirmation. It remains reversible and never auto-replaces confusables. NFC/NFKC are separate explicit commands.

## Coordinates and edits

JavaScript UTF-16 offsets drive slicing/CodeMirror. Scan by scalar while tracking UTF-16 units; treat unpaired surrogates as invalid units without crashing. Use `Intl.Segmenter` with a tested fallback where required.

Apply source-validated, non-overlapping edits in descending UTF-16 order. Reject stale/overlapping plans. Do not assume string length equals scalar or grapheme count.

## Performance

Inspection is `O(n + k)` and edit application is linear plus justified ordering. Avoid broad/backtracking regex and repeated slicing. Above a measured threshold, use the revisioned worker. Input/finding/history limits and benchmark corpus are defined in performance docs.

## Required pure APIs

At minimum: `inspectText`, `buildSafeCleanPlan`, `buildStrictCleanPlan`, `applyTextEdits`, `buildTextMetrics`, and `describeFinding`. Names may evolve through an ADR; their pure, immutable, locale-independent contract may not.

## Verification

Critical modules require 100% coverage, property tests, mutation tests, official sentinel/checksum/schema tests, multilingual fixtures, worker/direct parity, coordinate round trips, safe-preservation invariants, idempotence, stale-revision tests, and benchmarks.
