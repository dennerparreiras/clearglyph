# Design Tokens

`apps/web/src/styles/abstracts/_tokens.scss` is the runtime source of truth. Components consume semantic custom properties; they do not introduce private palettes, spacing scales, radii, shadows, z-index values, or motion timings.

## Purple brand foundation

| Semantic role | Light value | Required use                                           |
| ------------- | ----------: | ------------------------------------------------------ |
| Deep brand    |   `#2E1065` | Stable chrome, identity, and the darkest gradient stop |
| Brand         |   `#6D28D9` | Primary action, active selection, and branded emphasis |
| Brand hover   |   `#5B21B6` | Hover state for brand actions                          |
| Brand active  |   `#4C1D95` | Pressed state and high-contrast brand text             |
| Lilac         |   `#C4B5FD` | Decorative highlight on deep purple only               |
| Brand soft    |   `#F0E9FF` | Selected or branded low-emphasis surface               |
| Page          |   `#F8F7FC` | Cool neutral page canvas                               |
| Surface       |   `#FFFFFF` | Editor, findings, export, and dialog surfaces          |
| Ink           |   `#211534` | Primary body text                                      |

Purple communicates brand, navigation, focus, selection, and primary action. It must not communicate success, warning, or danger. Those roles remain green, amber, and red so state meaning never depends on a decorative brand color. The permanent chrome tokens (`--cg-color-chrome`, `--cg-color-on-chrome`, and related border/muted roles) remain contrast-stable in both themes; theme-remapped brand tokens must not be used on fixed dark-purple surfaces.

## Gradient and artwork restraint

- `--cg-gradient-chrome` is limited to the global header and product hero.
- `--cg-gradient-button` is limited to the primary action and may not be applied to secondary commands.
- `--cg-gradient-page` may provide quiet ambient depth but cannot reduce surface or text contrast.
- Generated artwork is decorative. It cannot contain text, carry a product claim, replace a status, or become the only explanation of an action.
- Hero artwork is cropped behind a deliberate contrast mask. Empty-state artwork is lazy loaded, bounded, and paired with semantic text.

## Scales

- Spacing: `4, 8, 12, 16, 24, 32, 48, 64` px.
- Radius: `6, 10, 14, 20, 28` px plus one pill role. Nested radii step down from their parent.
- Border: `1, 2` px and a 3 px focus-ring role.
- Elevation: `xs`, `card`, `raised`, and `overlay` only. Shadows use a purple-black tint in light mode and neutral black in dark mode.
- Primary target: minimum `44 × 44` CSS px.
- Z-index: base, sticky, dropdown, modal, toast; numeric values stay centralized.
- Motion: instant, fast (`140 ms`), standard (`240 ms`); reduced motion maps non-essential duration to zero.

## Typography

Manrope Variable is the self-hosted interface family; JetBrains Mono Variable is the self-hosted inspection/code family. Both are bundled through `@fontsource-variable` packages and never requested from a runtime CDN. The system fallback stack remains mandatory.

Display type uses a tight line height and negative tracking only at large sizes. Body copy is at least `1rem` with a comfortable line height. Metrics, code points, and source text use the mono family. Do not disable browser zoom or text scaling.

## Responsive composition

Mobile is the canonical order: brand promise, editor, primary clean/copy actions, history, advanced actions, findings, exports, privacy/safety. At `64rem` and above, editor and findings may form a two-column workbench while preserving DOM, reading, and tab order. Content must reflow at 320 CSS px and remain usable at 400% zoom.

## Contrast and alternate modes

Ordinary text is at least 4.5:1; large text and meaningful graphics/boundaries are at least 3:1. Focus indicators meet WCAG 2.2 Focus Appearance against adjacent colors. Dark mode semantically remaps roles instead of mechanically inverting them. Forced-colors mode removes non-semantic artwork and preserves boundaries, text, controls, and focus.

## Change process

A new token requires a documented use case, state matrix, contrast verification, light/dark/forced-color behavior, Storybook evidence, and proof that an existing semantic role cannot serve the need. Update this document, the runtime token source, backlog, and progress log in the same change.
