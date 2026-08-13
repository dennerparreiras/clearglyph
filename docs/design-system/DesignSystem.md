# ClearGlyph Design System

The design system communicates forensic precision without fear. It is calm, accessible, mobile-first, token-driven, and consistent across application, Storybook, PWA install surfaces, and exported UI captures.

## Rules

1. Build reusable `Cg*` primitives before feature composition.
2. Every reusable component has a public API, SCSS/BEM, tests, Storybook stories, TSDoc, and a document under [`components/`](components/README.md).
3. Use semantic tokens from [`tokens.md`](tokens.md); raw one-off colors, spacing, radii, shadows, z-indexes, durations, and type values are forbidden.
4. Sass uses `.cg-block__element--modifier`, `@use`/`@forward`, logical properties, and nesting depth at most three.
5. No CSS-in-JS, inline styles, cross-package selector overrides, deprecated `@import`, or unexplained `!important`.
6. Native semantic HTML is preferred; ARIA supplements. Every interaction documents accessible name/state/keyboard/focus/touch/error behavior.
7. Light, dark, forced-colors, reduced-motion, narrow, desktop, and long-locale states are designed—not patched later.

## Visual direction

- Midnight navy anchors trust and primary actions.
- Paper/off-white surfaces maximize inspection clarity.
- Mint identifies safe/clean outcomes; it is not body text on white.
- Amber marks review/context-dependent findings.
- Coral/red is reserved for actual destructive/error semantics.
- Rounded surfaces and restrained elevation feel approachable while crisp borders preserve precision.

## Layout

Mobile order: capability/privacy notice, labeled editor and metrics, editor, primary action/toolbar, findings summary/list/details, export/copy, supporting disclosure/footer. Wide layouts may use a two-column workspace without changing DOM, reading, or tab order.

Use fluid logical gutters, readable copy width, and a wider tokenized editor workspace. Primary controls are at least 44 × 44 CSS px. Content reflows at 320 CSS px and remains usable at 400% zoom.

## Required components

`CgAppShell`, `CgHeader`, `CgFooter`, `CgLanguageSelector`, `CgThemeToggle`, `CgButton`, `CgIconButton`, `CgTextInspector`, `CgInspectorToolbar`, `CgFindingMarker`, `CgFindingsSummary`, `CgFindingList`, `CgFindingDetails`, `CgRiskBadge`, `CgCleaningModeSelector`, `CgDiffPreviewDialog`, `CgExportMenu`, `CgToast`, `CgDisclosure`, `CgPrivacyNotice`, `CgOfflineBanner`, `CgUpdatePrompt`, and `CgVisuallyHidden`.

## Component acceptance

Stories cover variants and meaningful empty/populated/loading/busy/disabled/error/selected states, three locales plus pseudo-locale, narrow/desktop, light/dark, reduced motion, forced colors, long content, and keyboard focus. Interaction tests prove public behavior and automated accessibility; visual snapshots supplement them.

## Elevation and clipping

Only `xs`, `card`, `raised`, and `overlay` elevation roles exist initially. Boundaries include contrast-safe borders. When rounded children require clipping and the surface has a shadow, split the outer elevation layer from the inner clipping layer.

## Motion

Motion explains state and stays brief. No decorative continuous animation. Respect `prefers-reduced-motion`; essential state changes remain perceivable without animation. Never animate large text/layout in a way that degrades INP or creates motion sickness.
