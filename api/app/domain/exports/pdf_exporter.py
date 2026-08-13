"""In-memory PDF generation with explicit unsupported-glyph failures.

fpdf2 draws text through its text API. HTML, links, JavaScript, attachments,
and forms are never enabled. Characters missing from the bundled Noto Sans
Regular font fail the export instead of being replaced silently.
"""

from __future__ import annotations

from functools import lru_cache
from pathlib import Path
from typing import Final

from fontTools.ttLib import TTFont
from fpdf import FPDF
from fpdf.enums import XPos, YPos
from fpdf.errors import FPDFException

FONT_PATH: Final[Path] = Path(__file__).resolve().parent / "fonts" / "NotoSans-Regular.ttf"
FONT_FAMILY: Final[str] = "NotoSans"
PDF_CONTENT_TYPE = "application/pdf"


class UnsupportedPdfGlyphError(Exception):
    """Raised when the bundled font cannot represent one or more characters.

    Args:
        code_points: Unique ``U+XXXX`` labels for unsupported scalars.
    """

    def __init__(self, code_points: tuple[str, ...]) -> None:
        super().__init__("PDF cannot represent every requested character.")
        self.code_points = code_points


class PdfExportError(Exception):
    """Raised when PDF generation fails for a non-glyph reason."""


@lru_cache(maxsize=1)
def supported_font_codepoints() -> frozenset[int]:
    """Read the bundled TTF cmap.

    Returns:
        Code points present in Noto Sans Regular.

    Raises:
        PdfExportError: If the font file is missing or unreadable.
    """

    if not FONT_PATH.is_file():
        message = "Bundled PDF font is missing."
        raise PdfExportError(message)
    font = TTFont(str(FONT_PATH))
    try:
        cmap = font.getBestCmap() or {}
        return frozenset(cmap.keys())
    finally:
        font.close()


def find_unsupported_glyphs(text: str) -> tuple[str, ...]:
    """List unsupported scalar values in ``U+XXXX`` form.

    Args:
        text: Current export text.

    Returns:
        Sorted unique unsupported code point labels. Line breaks, tabs, and
        spaces that the layout engine consumes are not reported.

    Complexity:
        O(n) time where n is the scalar count.
    """

    supported = supported_font_codepoints()
    missing: set[int] = set()
    for char in text:
        code_point = ord(char)
        if char in {"\n", "\r", "\t", " "}:
            continue
        if code_point not in supported:
            missing.add(code_point)
    return tuple(_format_code_point(value) for value in sorted(missing))


def build_pdf_bytes(text: str, *, title: str | None, page_size: str) -> bytes:
    """Generate a PDF in memory or fail with unsupported glyphs.

    Args:
        text: Current plain text.
        title: Optional document title metadata.
        page_size: ``A4`` or ``Letter``.

    Returns:
        PDF file bytes.

    Raises:
        UnsupportedPdfGlyphError: When one or more glyphs cannot be embedded.
        PdfExportError: When the library fails after validation.

    Complexity:
        O(n) scan plus layout work proportional to wrapped line count.
    """

    unsupported = find_unsupported_glyphs(text)
    if unsupported:
        raise UnsupportedPdfGlyphError(unsupported)

    pdf = FPDF(format=page_size, unit="mm")
    pdf.set_auto_page_break(auto=True, margin=18)
    pdf.set_title(title or "ClearGlyph export")
    pdf.set_author("ClearGlyph")
    pdf.set_creator("ClearGlyph")
    pdf.set_display_mode("default")
    pdf.add_page()
    try:
        pdf.add_font(FONT_FAMILY, fname=str(FONT_PATH))
        pdf.set_font(FONT_FAMILY, size=12)
        if text == "":
            pdf.cell(0, 8, "", new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        else:
            pdf.multi_cell(0, 8, text.replace("\r\n", "\n").replace("\r", "\n"))
        payload = bytes(pdf.output())
    except FPDFException as exc:
        raise PdfExportError("PDF generation failed.") from exc
    return payload


def _format_code_point(value: int) -> str:
    if value <= 0xFFFF:
        return f"U+{value:04X}"
    return f"U+{value:05X}"
