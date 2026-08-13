"""In-memory DOCX generation with python-docx.

The builder uses library paragraph/run APIs only. It never interpolates user
text into raw OOXML, paths, or document settings. Generation is O(n) in the
number of characters plus paragraph splits.
"""

from __future__ import annotations

from io import BytesIO

from docx import Document

DOCX_CONTENT_TYPE = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
FORBIDDEN_RELATIONSHIP_SUFFIXES = (
    "/hyperlink",
    "/image",
    "/oleObject",
    "/package",
    "/subDocument",
    "/aFChunk",
    "/attachedTemplate",
    "/vbaProject",
    "/vbaData",
)


class DocxExportError(Exception):
    """Raised when DOCX generation cannot complete safely."""


def build_docx_bytes(text: str, *, title: str | None) -> bytes:
    """Generate a macro-free DOCX document in memory.

    Args:
        text: Current plain text. Line breaks become paragraphs.
        title: Optional core-property title. Author/company are app-owned.

    Returns:
        DOCX file bytes.

    Raises:
        DocxExportError: If the package contains unexpected parts.

    Complexity:
        O(n) time and O(n) space where n is the text length. Buffers are
        released when the returned bytes object is discarded.
    """

    document = Document()
    core = document.core_properties
    core.author = "ClearGlyph"
    core.last_modified_by = "ClearGlyph"
    if title is not None:
        core.title = title
    else:
        core.title = "ClearGlyph export"

    paragraphs = text.split("\n")
    document.add_paragraph(paragraphs[0])
    for line in paragraphs[1:]:
        document.add_paragraph(line)

    buffer = BytesIO()
    try:
        document.save(buffer)
        payload = buffer.getvalue()
    finally:
        buffer.close()
    _assert_safe_package(document)
    return payload


def _assert_safe_package(document: object) -> None:
    """Reject unexpected relationships that could introduce active content.

    Args:
        document: In-memory python-docx document.

    Raises:
        DocxExportError: If a forbidden relationship type is present.
    """

    part = getattr(document, "part", None)
    rels = getattr(part, "rels", None)
    values = getattr(rels, "values", None)
    if not callable(values):
        message = "Generated DOCX is missing relationship metadata."
        raise DocxExportError(message)
    for rel in values():
        reltype = str(getattr(rel, "reltype", "")).lower()
        if any(reltype.endswith(suffix.lower()) for suffix in FORBIDDEN_RELATIONSHIP_SUFFIXES):
            message = "Generated DOCX contains a forbidden relationship."
            raise DocxExportError(message)
