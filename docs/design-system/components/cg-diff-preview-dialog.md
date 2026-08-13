# CgDiffPreviewDialog

Native modal confirmation dialog listing pending changes. It calls `showModal()`, traps focus through browser dialog semantics, focuses the safe cancel action first, and maps Escape to cancellation. The title ID is unique per instance.

Public API is the exported `CgDiffPreviewDialogProps` type. Stories live beside the package. Styling is SCSS/BEM with logical properties.
