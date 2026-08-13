# Copy and Claims Policy

## Allowed truth

ClearGlyph can say it reveals literal hidden or unusual Unicode characters, displays code points/context, safely removes configured unambiguous artifacts, helps inspect suspicious formatting, and exports the resulting text.

Preferred phrases:

- “Hidden or unusual characters found.”
- “No literal artifacts detected under the current Unicode policy.”
- “This character may be legitimate in some languages or emoji sequences.”
- “Safe clean preserves context-dependent characters.”
- “Strict clean may change meaning or presentation; review the diff.”

## Prohibited claims

Never claim or imply:

- a finding proves an LLM wrote the text;
- no findings proves human authorship;
- removing literal characters removes every LLM watermark;
- ClearGlyph detects/removes SynthID or identifies a provider/model;
- all invisible characters are malicious or safe to delete;
- probabilistic authorship detection is certain;
- `.doc` is native binary if it is compatibility HTML/RTF;
- PDF supports a code point/script when it may silently replace it.

## Required explanation

An always-available “What ClearGlyph can and cannot detect” disclosure in all locales distinguishes literal artifacts, visible confusables, statistical token watermarks, and AI-authorship inference.

## Localization review

Review English, pt-BR, and Spanish for equal scientific caution, privacy disclosure, destructive-action clarity, and accessibility. Do not translate “watermark” in a way that collapses statistical and literal concepts. All translations require human review before release.

## Marketing and metadata

The same policy applies to page title/description, PWA manifest, Open Graph, README, onboarding, errors, export dialogs, help, app-store copy, screenshots, and external announcements. Legal/domain clearance is separate from the working brand.
