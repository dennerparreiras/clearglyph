# Brand Assets

## Identity

- Name: ClearGlyph
- Tagline: “See every character. Keep only what you mean.”
- Personality: calm, precise, transparent, privacy-respecting, technically honest.
- Working name only; legal/domain/package/social clearance is backlog item CG-009.

## Supplied master files

The master rasters currently remain at repository root until the web scaffold creates `apps/web/src/assets/brand/source/`.

| File                               |  Dimensions |     Bytes | SHA-256                                                            | Intended use                   |
| ---------------------------------- | ----------: | --------: | ------------------------------------------------------------------ | ------------------------------ |
| `clearglyph-pwa-icon-source.png`   | 1254 × 1254 | 1,215,418 | `45D27A41DA55B993C6548093324B8E45618FC761AB41FAE2EDAD56DBB66F581D` | PWA/favicon/install-art master |
| `clearglyph-hero-illustration.png` | 1536 × 1024 | 1,515,508 | `3576CDF06202C98DA257B1B0DC2F4AF1C4B4CA0D0BE498C8A0A95D5BA3583649` | Hero/landing illustration      |
| `clearglyph-empty-state.png`       | 1254 × 1254 |   891,701 | `8CF790111388F236DC7978400AD977BBCCCBEC60881B02A4E244DA2484E9B0ED` | Empty inspector/findings state |

Do not overwrite/regenerate masters without explicit approval. Before moving, verify hashes/dimensions and log the operation. Generate derivatives through a deterministic script and check them for drift.

## Required derivatives

- PWA icons: 192 × 192, 512 × 512, maskable variants with central symbol inside safe area.
- Favicons/platform icons derived from the master.
- Responsive AVIF/WebP hero and empty-state files plus a justified fallback.
- Deterministic Open Graph card using real rendered text plus supplied artwork; do not depend on generated-image lettering.

Set intrinsic dimensions/aspect ratio. Lazy-load non-critical images; measure before lazy-loading visible hero/LCP artwork. Decorative images use `alt=""` and stay outside the accessibility tree.

## Image-generation provenance

Built-in image-generation mode was used.

- Icon prompt: polished square app icon on midnight navy; magnifying lens intersects abstract text bars and reveals mint dots plus one amber hidden marker; centered mask-safe composition; no text, letters, numbers, border, or watermark. A targeted edit recomposed the source to exact 1:1 with equal padding and 48 px legibility.
- Hero prompt: wide vector-like privacy/SaaS illustration; paragraph-like abstract lines inspected under a lens; hidden mint/amber/coral markers become visible and clean lines exit; off-white/pale-mint space; no people, logo, text, or watermark.
- Empty-state prompt: compact square calm document surface with small lens and faint geometric hidden markers in the same palette/style; no text, logo, or watermark.

## License and ownership record

Record the final project license, image-generation terms applicable to the account, self-hosted font licenses, source/derivative ownership, compression commands, and use locations before release. The generated assets are project masters; do not mix unknown third-party imagery into derivatives.
