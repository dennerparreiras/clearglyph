# Accessibility Standard

ClearGlyph targets WCAG 2.2 AA and selected AAA usability practices. Accessibility defects are product defects.

## Acceptance requirements

- Semantic landmarks, one clear `h1`, logical headings, meaningful titles, and skip link.
- Complete keyboard operation, logical order, visible focus, no traps, and focus restoration.
- Focus is not obscured by sticky content and dialogs/menus implement expected escape behavior.
- Primary controls are at least 44 × 44 CSS px; documented standards-compliant exceptions only.
- Text contrast 4.5:1; large text and meaningful UI graphics/boundaries 3:1; focus appearance meets WCAG 2.2.
- No meaning by color alone; use text/shape/icon/border too.
- Reflow at 320 CSS px, 400% zoom, 200% text spacing overrides, and no unintended two-dimensional page scrolling.
- Reduced-motion and forced-colors support; no flashing/continuous decorative motion.
- Visible labels (placeholder is not a label), instructions, associated errors, recoverability without lost text.
- Polite live status for debounced finding counts/actions; do not announce every keystroke or move focus unnecessarily.
- Pointer gestures have simple alternatives; drag is never required.
- User-controlled zoom/text scaling is never disabled.

## Rich editor

CodeMirror has an explicit label/instructions, standard selection/editing/IME/clipboard/undo behavior, keyboard marker navigation, semantic findings list, direct findings control, and a plain-text fallback when tested assistive-technology combinations require it. Decorations are supplemental, not the only information source.

## Dialogs, menus, notifications

Use native/proven accessible semantics. Name overlays, manage initial/return focus, contain focus only while modal, support Escape, expose expanded/selected/busy/disabled states, prevent duplicate activation, and retain status beyond a fleeting toast where action is important.

## Validation

Automated semantic/axe/contrast tests plus manual keyboard, screen reader, zoom/reflow, text spacing, touch, reduced motion, forced colors, and mobile PWA checks. Automated tools cannot sign off compliance.

Follow [`manual-test-matrix.md`](manual-test-matrix.md) and log date, build, device/browser/AT, tester, outcome, evidence, and backlog defects.
