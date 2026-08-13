"""Unit tests for pure filename sanitization."""

from __future__ import annotations

from api.app.domain.exports.filename_rules import (
    ascii_filename_fallback,
    content_disposition,
    sanitize_filename_base,
)


def test_empty_input_uses_default() -> None:
    """Blank names fall back to the product default."""

    assert sanitize_filename_base("") == "clearglyph-cleaned"
    assert sanitize_filename_base("   ") == "clearglyph-cleaned"


def test_reserved_device_names_are_prefixed() -> None:
    """Windows reserved device names cannot be used as the download stem."""

    assert sanitize_filename_base("NUL") == "file-nul"
    assert sanitize_filename_base("lpt9") == "file-lpt9"


def test_content_disposition_blocks_header_injection() -> None:
    """CR/LF cannot appear in the Content-Disposition header."""

    header = content_disposition(sanitize_filename_base("a\r\nLocation: x"), "docx")
    assert "\r" not in header
    assert "\n" not in header
    assert header.startswith("attachment;")
    assert "filename=" in header
    assert "filename*=" in header


def test_ascii_fallback_is_ascii() -> None:
    """Legacy filename parameter stays ASCII."""

    fallback = ascii_filename_fallback("acao", "pdf")
    assert fallback.isascii()
    assert fallback.endswith(".pdf")
    unicode_fallback = ascii_filename_fallback("ação", "pdf")
    assert unicode_fallback.isascii()
    assert unicode_fallback.endswith(".pdf")
