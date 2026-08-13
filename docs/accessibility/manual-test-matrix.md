# Manual Accessibility Test Matrix

No release candidate exists yet. Populate every row with date, commit/build, tester, device/OS, browser/AT version, result, evidence, and defect backlog IDs.

| Environment                      | Required journeys                                                                                   | Status  |
| -------------------------------- | --------------------------------------------------------------------------------------------------- | ------- |
| Keyboard only — Chromium/Windows | Full inspect, marker/list, safe/strict diff, undo, copy, all exports, dialogs/menus, offline/update | Not run |
| NVDA — Firefox or Chrome/Windows | Editor/fallback, labels/instructions, findings/status, command/error/export flow                    | Not run |
| VoiceOver — Safari/macOS         | Same primary journey and PWA/update where supported                                                 | Not run |
| VoiceOver — Safari/iOS           | Mobile reflow, touch targets, rotor/order, editor/fallback, copy/export                             | Not run |
| TalkBack — Chrome/Android        | Mobile PWA install/offline, editor/fallback, findings/actions/status                                | Not run |
| 320 CSS px / 400% zoom           | Reflow and all controls/content without loss                                                        | Not run |
| 200% text spacing overrides      | No clipping/overlap/lost function                                                                   | Not run |
| Windows forced colors            | Meaning, boundaries, focus, selected/error states                                                   | Not run |
| Reduced motion                   | No non-essential motion; state remains perceivable                                                  | Not run |

Test all three locales and long/pseudo-locale in representative rows. A limitation needs a backlog item, user-facing fallback if material, owner, and release decision.
