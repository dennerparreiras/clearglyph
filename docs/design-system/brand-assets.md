# Brand Assets

## Identity

- Name: ClearGlyph
- Tagline: “See every character. Keep only what you mean.”
- Personality: precise, calm, elegant, privacy-respecting, and technically honest.
- Working name only; legal, domain, package, and social clearance remains backlog item CG-009.

## Active purple masters

These versioned files are the active source assets. They live outside component packages so the deterministic build script can create web and install derivatives without importing multi-megabyte masters into the application bundle.

| Source file                                                      | SHA-256                                                            | Intended use                         |
| ---------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------ |
| `apps/web/src/assets/brand/source/clearglyph-pwa-icon-v2.png`    | `39ABDA2B54854488C61C5B9DF5971094B0458AD56466990817DFCDCB7E395AD1` | PWA, favicon, and header mark master |
| `apps/web/src/assets/brand/source/clearglyph-hero-v2.png`        | `C19E4C884179232F383D0AD05E5AA1653A2A428671CB5BF53A2E7A75697C026A` | Product hero and social-card master  |
| `apps/web/src/assets/brand/source/clearglyph-empty-state-v2.png` | `54DEA175093AEE43378F04F2EEBF646E058E53B2460A20BCC1E00A618BD1BD1D` | Empty findings illustration master   |

The original navy/mint masters remain preserved in the same directory and at repository root for provenance. They are not active runtime inputs. Do not overwrite any master; add a versioned source, record its hash and prompt, then intentionally switch the generator.

## Deterministic derivatives

`pnpm generated:write` runs `scripts/generate-brand-assets.mjs` through Sharp. It creates:

- `public/icons/favicon.png`, `icon-192.png`, `icon-512.png`, and a mask-safe `icon-maskable-512.png`;
- responsive hero AVIF/WebP at 960 px;
- empty-state AVIF/WebP at 480 px;
- a 1200 × 630 WebP social card without generated lettering.

`apps/web/src/assets/brand/generated-manifest.json` records output dimensions, byte sizes, and SHA-256 checksums. `pnpm generated:check` validates source hashes, derivative hashes, dimensions, and required generated contracts. Generated output drift is a failing gate.

Set intrinsic image dimensions. The hero is eager because it participates in LCP; below-fold empty artwork is lazy. All current artwork is decorative, uses an empty alternative, and stays outside the accessibility tree. Text, findings, status, and controls remain meaningful if images fail or forced-colors mode hides them.

## Image-generation provenance

The built-in image-generation skill produced the active v2 masters on 2026-08-12.

- `clearglyph-hero-v2.png`: premium SaaS hero illustration in deep aubergine and luminous violet; frosted-glass scanning field over abstract ivory text lines revealing small violet particles; wide composition with focal detail on the right and negative space on the left; no text, logo, watermark, people, or literal UI screenshot.
- `clearglyph-empty-state-v2.png`: compact pale-lavender and white empty-state illustration; frosted magnifier, abstract text bars, and subtle revealed particles; centered square composition; no text, logo, watermark, or people.
- `clearglyph-pwa-icon-v2.png`: square mask-safe deep-plum app icon; geometric lens inspecting three abstract lines and three revealed dots; generous safe padding; no text, wordmark, watermark, or border.

Generated imagery is never evidence that the product detects probabilistic AI authorship or watermarks. It only reinforces literal character inspection.

## License and ownership record

Before release, record the final project license, image-generation terms applicable to the account, `@fontsource-variable` and font licenses, source/derivative ownership, Sharp version, and use locations. Do not mix unknown third-party imagery into the derivative pipeline.
