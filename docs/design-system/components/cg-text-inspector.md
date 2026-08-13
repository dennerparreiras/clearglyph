# CgTextInspector

Labeled textarea for pasted or typed plain text. Fallback mode is the accessible default. Marked mode keeps the editable textarea and adds a read-only, exact-position character map whose buttons expose suspicious UTF-16 ranges and synchronize finding selection.

The map renders source text only as React text nodes and never as HTML. Markers are sorted in `O(k log k + n)` time and occupy `O(k)` node space. It is an inspection aid, not a replacement for the semantic findings list or future CodeMirror accessibility validation.
