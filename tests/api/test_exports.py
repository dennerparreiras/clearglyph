"""Export route security, validation, and artifact tests."""

from __future__ import annotations

import io
import zipfile
from unittest.mock import patch

from docx import Document as DocxDocument
from fastapi.testclient import TestClient
from pypdf import PdfReader

from api.app.domain.exports.docx_exporter import DocxExportError
from api.app.domain.exports.limits import MAX_REQUEST_BYTES, MAX_TITLE_LENGTH


def test_rejects_non_json_content_type(client: TestClient) -> None:
    """Export endpoints require application/json."""

    response = client.post(
        "/api/exports/docx",
        content=b"{}",
        headers={"Content-Type": "text/plain"},
    )
    assert response.status_code == 415
    assert response.headers["content-type"].startswith("application/problem+json")
    assert response.json()["code"] == "unsupported_media_type"


def test_rejects_unknown_fields(client: TestClient) -> None:
    """Extra JSON fields are forbidden."""

    response = client.post(
        "/api/exports/docx",
        json={"text": "hello", "findings": []},
    )
    assert response.status_code == 422
    assert "hello" not in response.text
    assert response.json()["code"] == "validation_error"


def test_docx_round_trip_and_no_active_content(client: TestClient) -> None:
    """DOCX preserves paragraphs and contains no macros or hyperlinks."""

    payload = {"text": "alpha\n\nbeta\tgamma", "filenameBase": "notes", "locale": "en"}
    response = client.post("/api/exports/docx", json=payload)
    assert response.status_code == 200
    assert (
        response.headers["content-type"]
        == "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    )
    assert "attachment;" in response.headers["content-disposition"]
    assert response.headers["cache-control"] == "no-store, private"
    archive = zipfile.ZipFile(io.BytesIO(response.content))
    names = set(archive.namelist())
    assert "word/document.xml" in names
    assert not any(name.startswith("word/vba") for name in names)
    document_xml = archive.read("word/document.xml").decode("utf-8")
    assert "<w:hyperlink" not in document_xml
    document = DocxDocument(io.BytesIO(response.content))
    texts = [paragraph.text for paragraph in document.paragraphs]
    joined = "\n".join(texts)
    assert "alpha" in joined
    assert "beta" in joined
    assert "gamma" in joined


def test_docx_empty_text_and_title(client: TestClient) -> None:
    """Empty documents and optional titles still generate a valid package."""

    response = client.post(
        "/api/exports/docx",
        json={"text": "", "filenameBase": "empty", "options": {"title": "Notes"}},
    )
    assert response.status_code == 200
    document = DocxDocument(io.BytesIO(response.content))
    assert document.core_properties.title == "Notes"


def test_pdf_latin_text_extracts(client: TestClient) -> None:
    """Supported Latin text is selectable in the generated PDF."""

    payload = {
        "text": "Acao Sao Paulo cafe",
        "filenameBase": "notas",
        "locale": "pt-BR",
        "options": {"pageSize": "A4"},
    }
    response = client.post("/api/exports/pdf", json=payload)
    assert response.status_code == 200
    assert response.headers["content-type"] == "application/pdf"
    reader = PdfReader(io.BytesIO(response.content))
    extracted = "\n".join(page.extract_text() or "" for page in reader.pages)
    assert "Acao" in extracted
    raw = response.content
    assert b"/JavaScript" not in raw
    assert b"/EmbeddedFiles" not in raw
    assert b"/AcroForm" not in raw


def test_pdf_letter_empty_document(client: TestClient) -> None:
    """Letter-size empty PDFs are valid attachments."""

    response = client.post(
        "/api/exports/pdf",
        json={"text": "", "filenameBase": "blank", "options": {"pageSize": "Letter"}},
    )
    assert response.status_code == 200
    reader = PdfReader(io.BytesIO(response.content))
    assert len(reader.pages) == 1


def test_pdf_rejects_unsupported_glyphs(client: TestClient) -> None:
    """Emoji outside the bundled font fails explicitly instead of dropping glyphs."""

    response = client.post(
        "/api/exports/pdf",
        json={"text": "hello \U0001f600", "filenameBase": "emoji", "locale": "en"},
    )
    assert response.status_code == 422
    body = response.json()
    assert body["code"] == "unsupported_pdf_glyphs"
    assert "unsupportedCodePoints" in body
    assert "hello" not in response.text


def test_method_not_allowed(client: TestClient) -> None:
    """GET is not valid for export generation."""

    response = client.get("/api/exports/docx")
    assert response.status_code == 405
    assert "Allow" in response.headers


def test_nul_byte_rejected(client: TestClient) -> None:
    """NUL bytes are invalid transport content."""

    response = client.post(
        "/api/exports/docx",
        json={"text": "a\u0000b", "filenameBase": "x", "locale": "en"},
    )
    assert response.status_code == 422
    assert response.json()["code"] == "validation_error"


def test_null_title_is_accepted(client: TestClient) -> None:
    """Explicit JSON null titles use the application default."""

    response = client.post(
        "/api/exports/docx",
        json={"text": "ok", "options": {"title": None}},
    )
    assert response.status_code == 200


def test_title_control_characters_rejected(client: TestClient) -> None:
    """Document titles cannot carry control characters."""

    response = client.post(
        "/api/exports/docx",
        json={"text": "ok", "options": {"title": "bad\nname"}},
    )
    assert response.status_code == 422
    assert response.json()["code"] == "validation_error"


def test_title_length_rejected(client: TestClient) -> None:
    """Oversized titles are rejected before generation."""

    response = client.post(
        "/api/exports/docx",
        json={"text": "ok", "options": {"title": "t" * (MAX_TITLE_LENGTH + 1)}},
    )
    assert response.status_code == 422


def test_text_byte_limit_rejected(client: TestClient) -> None:
    """UTF-8 payloads above the application limit are rejected."""

    response = client.post(
        "/api/exports/docx",
        json={"text": "a" * 1_048_577},
    )
    assert response.status_code == 422


def test_invalid_content_length_rejected(client: TestClient) -> None:
    """Non-numeric Content-Length values are validation errors."""

    response = client.post(
        "/api/exports/docx",
        content=b'{"text":"ok"}',
        headers={"Content-Type": "application/json", "Content-Length": "nope"},
    )
    assert response.status_code == 422
    assert response.json()["code"] == "validation_error"


def test_oversized_content_length_rejected(client: TestClient) -> None:
    """Declared Content-Length above the request budget is rejected."""

    response = client.post(
        "/api/exports/docx",
        content=b'{"text":"ok"}',
        headers={
            "Content-Type": "application/json",
            "Content-Length": str(MAX_REQUEST_BYTES + 1),
        },
    )
    assert response.status_code == 413
    assert response.json()["code"] == "payload_too_large"


def test_disallowed_dev_origin_rejected(client: TestClient) -> None:
    """Development Origin values must match the exact allowlist."""

    response = client.post(
        "/api/exports/docx",
        json={"text": "ok"},
        headers={"Origin": "https://evil.example"},
    )
    assert response.status_code == 403
    assert response.json()["code"] == "origin_forbidden"


def test_generation_failure_is_problem_details(client: TestClient) -> None:
    """Builder failures map to payload-free generation errors."""

    with patch(
        "api.app.domain.exports.export_service.build_docx_bytes",
        side_effect=DocxExportError("Generated DOCX contains a forbidden relationship."),
    ):
        response = client.post("/api/exports/docx", json={"text": "ok"})
    assert response.status_code == 500
    assert response.json()["code"] == "generation_failed"
    assert "ok" not in response.text


def test_text_scalar_limit_rejected(client: TestClient) -> None:
    """Scalar counts above the application limit are rejected."""

    response = client.post(
        "/api/exports/docx",
        json={"text": "a" * 500_001},
    )
    assert response.status_code == 422
