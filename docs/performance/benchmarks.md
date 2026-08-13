# Performance Benchmarks

No implementation benchmark exists yet. The implementation agent must create deterministic benchmark tooling and append results here rather than replacing historical baselines silently.

## Required corpora

- clean ASCII/English;
- Portuguese/Spanish/multilingual prose;
- emoji/ZWJ/variation/tag-heavy content;
- combining-mark sequences;
- every-character-is-a-finding adversarial input;
- long single line;
- many lines;
- invalid/unpaired UTF-16 units in JavaScript fixtures;
- no-finding maximum-size text;
- export fixtures for supported/unsupported PDF scripts and large pagination.

## Record format

For each run record date, commit, runtime/browser/Python/library versions, OS/device/CPU/memory, power/throttling profile, corpus/hash/size/scalars/findings, warmup/sample count, median/p95/max, allocations/peak memory where measurable, bundle/function size, and budget result.

Benchmarks contain synthetic/public test data only. Any regression above noise requires investigation and a backlog/progress entry.
