# Text Inspector Feature

## Purpose

The inspector is the primary product surface. It keeps original/current text in memory, derives findings under one versioned Unicode policy, shows exact visual and semantic representations, and executes explicit reversible commands.

## Mobile-first composition

1. Capability/privacy notice.
2. Visible label, instructions, and text metrics.
3. CodeMirror editor or accessible fallback.
4. Dominant “Clean safely” and compact command toolbar.
5. Findings summary by category/severity.
6. Synchronized finding list/details.
7. Copy/export controls and detection-limit disclosure.

Wide layout may place editor/findings side by side without changing DOM/tab/reading order.

## Marker and details contract

Decorations identify exact ranges with concise labels such as `ZWSP · U+200B`; the semantic list exposes all data and remains complete if visual markers are capped for performance. Marker/list selection synchronizes predictably without surprise focus. Color is never the sole signal.

## Cleaning modes

- Safe: only `remove` and unambiguous `replace`, preserving `review`/`preserve`.
- Strict: proposes all configured invisible changes, accessible visual/textual diff, explicit consequence list and confirmation.
- Normalization: separate LF/NFC/NFKC commands; NFKC has an advanced warning.

Every mutation is one undo transaction. Original input remains until a confirmed clear/new session. Analysis never enters undo history. Copy is explicit.

## Accessibility

Label/description the editor; complete keyboard path; semantic findings list; polite debounced result/status announcements; focus restoration; no trap; plain textarea fallback if real assistive-technology testing requires it. Test IME/composition and standard selection/clipboard/undo behavior.

## Limits and failure

Enforce documented byte/scalar limits before expensive work. Worker requests are revisioned and abortable; stale results are ignored. On export/clipboard/worker failure preserve text and provide a localized recovery. Never log content.
