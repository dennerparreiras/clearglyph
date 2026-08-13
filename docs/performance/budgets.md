# Performance Budgets

Initial budgets are hypotheses to validate on representative low-end mobile and desktop profiles. Tighten or change through benchmark evidence and an ADR; never relax only to pass.

| Area                              | Initial budget                                                                            |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| Interactive input                 | ≤ 1 MiB application byte budget and ≤ 500,000 Unicode scalars                             |
| Scanner                           | `O(n + k)`; no catastrophic regex/repeated whole-string work                              |
| Ordinary typing analysis          | Debounced result within 150 ms target                                                     |
| Small-document scan               | < 50 ms p95 on documented baseline mobile hardware                                        |
| Main-thread task                  | < 50 ms; worker above measured threshold                                                  |
| First-party initial compressed JS | ≤ 250 KiB; vendor reported separately                                                     |
| Web vitals                        | LCP < 2.5 s, INP < 200 ms, CLS < 0.1 at target p75 conditions                             |
| PWA                               | Useful app shell on simulated slow 4G/mobile; offline local journey works                 |
| API input                         | ≤ 1 MiB plus scalar/page/filename limits, below Vercel ceiling                            |
| Document functions                | Budget cold start, generation duration, peak memory, response size per format after proof |

Bound undo history, finding render count, inline decorations, buffers, and worker messages. Virtualization/progressive rendering must preserve semantic access and stable navigation.

Every hot symbol documents complexity/allocation/lifecycle in TSDoc/docstrings. Bundle/performance regressions block release unless the design is corrected or an explicit safer decision is approved.
