"""Direct PDF builder tests for glyph preflight and empty documents."""

from __future__ import annotations

from pathlib import Path
from unittest.mock import patch

import pytest
from fpdf.errors import FPDFException

from api.app.domain.exports.pdf_exporter import (
    PdfExportError,
    UnsupportedPdfGlyphError,
    build_pdf_bytes,
    find_unsupported_glyphs,
    supported_font_codepoints,
)


def test_latin_text_has_no_unsupported_glyphs() -> None:
    """ASCII and Portuguese diacritics are present in Noto Sans Regular."""

    assert find_unsupported_glyphs("Acao Sao Paulo cafe\n\t ") == ()


def test_emoji_is_reported_as_five_digit_code_point() -> None:
    """Supplementary-plane scalars use U+XXXXX labels."""

    labels = find_unsupported_glyphs("\U0001f600")
    assert labels == ("U+1F600",)


def test_missing_font_file_is_a_generation_error(tmp_path: Path) -> None:
    """A missing bundled font fails closed."""

    supported_font_codepoints.cache_clear()
    missing = tmp_path / "missing.ttf"
    try:
        with (
            patch("api.app.domain.exports.pdf_exporter.FONT_PATH", missing),
            pytest.raises(PdfExportError),
        ):
            supported_font_codepoints()
    finally:
        supported_font_codepoints.cache_clear()


def test_build_pdf_bytes_raises_for_unsupported_glyphs() -> None:
    """Builders do not emit a PDF when glyphs are missing."""

    with pytest.raises(UnsupportedPdfGlyphError) as error:
        build_pdf_bytes("\u4e00", title=None, page_size="A4")
    assert error.value.code_points


def test_fpdf_exception_maps_to_generation_error() -> None:
    """Library failures after glyph checks become PdfExportError."""

    with (
        patch(
            "api.app.domain.exports.pdf_exporter.FPDF.output",
            side_effect=FPDFException("layout failed"),
        ),
        pytest.raises(PdfExportError),
    ):
        build_pdf_bytes("Hello", title="T", page_size="A4")
