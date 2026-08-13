# Design Tokens

CSS custom properties are the runtime output of one canonical token source. If TypeScript needs token names, generate typed metadata; never duplicate raw values.

## Initial light roles

| Token                |     Value | Role                          |
| -------------------- | --------: | ----------------------------- |
| `--cg-color-page`    | `#F7FAFC` | Page canvas                   |
| `--cg-color-surface` | `#FFFFFF` | Cards/dialogs/menus           |
| `--cg-color-ink`     | `#07162F` | Primary text                  |
| `--cg-color-navy`    | `#0B1F4B` | Brand/primary action          |
| `--cg-color-mint`    | `#11D7B0` | Safe decorative/state surface |
| `--cg-color-amber`   | `#F59E0B` | Review/accent surface         |
| `--cg-color-coral`   | `#F97066` | Destructive decorative accent |
| `--cg-color-info`    | `#175CD3` | Information                   |
| `--cg-color-success` | `#067647` | Success text/icon             |
| `--cg-color-warning` | `#B45309` | Warning text/icon             |
| `--cg-color-danger`  | `#B42318` | Error/destructive text/icon   |
| `--cg-color-muted`   | `#475569` | Secondary text                |
| `--cg-color-border`  | `#CBD5E1` | Neutral boundary              |

Derive interaction/selected/disabled/inverse/focus/subtle roles through documented contrast tests. Do not use mint/amber/coral as small text without a verified foreground/background pair. Dark mode semantically remaps roles; it is not mechanical inversion.

## Scales

- Spacing: `4, 8, 12, 16, 24, 32, 48, 64` px.
- Radius: `4, 8, 12, 16, 24` px and one pill role.
- Border: `1, 2` px and a focus-ring role.
- Elevation: `xs`, `card`, `raised`, `overlay` only.
- Primary target: minimum `44 × 44` CSS px.
- Z-index roles: base, sticky, dropdown, modal, toast; numeric values remain centralized.
- Motion roles: instant, fast, standard; reduced-motion maps non-essential duration to zero.

## Typography

Self-host a licensed highly legible UI family such as Atkinson Hyperlegible Next and one monospace family such as JetBrains Mono, with system fallbacks. No external font CDN. Define semantic display, page-heading, section-heading, body, label, caption, code, button, and numeric tokens. Body is at least 1rem with comfortable line height. Use tokenized `clamp()` only where needed and never disable zoom/text scaling.

## Contrast

Verify every state: ordinary text at least 4.5:1; large text and meaningful UI graphics/boundaries at least 3:1. Focus indicators satisfy WCAG 2.2 focus appearance against adjacent colors. Forced-colors mode must preserve meaning and focus.

## Change process

A new token needs documented use cases, state matrix, contrast checks, light/dark/forced-color behavior, Storybook evidence, and confirmation that existing tokens cannot serve the role.
