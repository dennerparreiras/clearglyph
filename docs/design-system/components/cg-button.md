# CgButton

Purpose: primary interactive control. Non-goals: links or menu items.

Anatomy: native `button` with BEM block `cg-button` and variant modifiers.

Public API: `CgButtonProps` — `children`, `variant`, `busy`, plus native button attributes.

Keyboard: Enter/Space activate. Disabled/busy prevent duplicate activation. Target 44px.

Stories: `CgButton.stories.tsx`. Tests: `CgButton.test.tsx`.
