"""DOCX builder safety tests."""

from __future__ import annotations

from io import BytesIO
from unittest.mock import MagicMock, patch

import pytest
from docx import Document

from api.app.domain.exports.docx_exporter import (
    DocxExportError,
    _assert_safe_package,
    build_docx_bytes,
)


def test_build_docx_bytes_writes_paragraphs() -> None:
    """Line breaks become paragraphs and tabs remain text."""

    payload = build_docx_bytes("one\ntwo", title=None)
    document = Document(BytesIO(payload))
    texts = [paragraph.text for paragraph in document.paragraphs]
    assert texts[0] == "one"
    assert "two" in texts
    assert document.core_properties.author == "ClearGlyph"


def test_missing_relationships_fail_closed() -> None:
    """Documents without relationship metadata are rejected."""

    with pytest.raises(DocxExportError):
        _assert_safe_package(object())


def test_forbidden_relationship_fails_closed() -> None:
    """Unexpected active-content relationships abort generation."""

    document = Document()
    rel = MagicMock()
    rel.reltype = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink"
    with (
        patch.object(document.part.rels, "values", return_value=[rel]),
        pytest.raises(DocxExportError),
    ):
        _assert_safe_package(document)
