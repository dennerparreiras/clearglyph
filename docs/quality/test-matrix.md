# Test Matrix

| Capability                     | Unit/property                            | Component/browser              | API/contract                                | E2E/manual                                  |
| ------------------------------ | ---------------------------------------- | ------------------------------ | ------------------------------------------- | ------------------------------------------- |
| Unicode classification/context | Full corpus, arbitrary strings, mutation | Marker rendering               | Manifest/schema drift                       | Multilingual real editor                    |
| Coordinates/edit plans         | Round-trip/invariants/idempotence        | Selection/decorations          | Shared limits/error codes                   | Inspect → clean → undo                      |
| Worker                         | Protocol/revision reducer                | stale/cancel/large input       | N/A                                         | Responsiveness on target devices            |
| Editor/commands                | Reducer/preconditions                    | typing/paste/IME/focus/history | N/A                                         | Keyboard/screen readers/mobile              |
| Clipboard/local download       | Filename/blob adapters                   | success/failure/fallback       | N/A                                         | Secure context/offline/real download        |
| DOC/DOCX/PDF                   | Policy/builders/property                 | export UI/status               | Strict routes, parse/active-content/headers | Real Word/PDF readers/Vercel preview        |
| i18n                           | key/interpolation parity                 | all locales/pseudo/long copy   | locale enum/error mapping                   | Primary flow in en/pt-BR/es                 |
| PWA                            | cache-strategy decisions                 | offline/update UI              | API never cached                            | production install/offline/update/reconnect |
| Security/privacy               | sanitizer/cache/header rules             | injection rendering            | origins/methods/limits/errors/log redaction | ZAP, canary storage/log review              |
| Accessibility                  | state/view models                        | roles/name/state/focus/axe     | error semantics                             | AT matrix, zoom/reflow/forced colors        |
| Performance                    | benchmark core rules                     | render/worker/list             | cold start/memory/generation                | CWV/mobile profile                          |

Every feature PR/change maps acceptance criteria to this matrix and adds missing coverage. “Covered elsewhere” requires an exact linked test/evidence.
