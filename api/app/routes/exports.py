"""DOCX and PDF export routes. Handlers validate and orchestrate only."""

from __future__ import annotations

from fastapi import APIRouter, Request
from fastapi.responses import Response

from api.app.domain.exports.export_service import generate_export
from api.app.schemas.exports import ExportRequest, ServerFormat

router = APIRouter()


@router.post("/api/exports/docx")
def export_docx(payload: ExportRequest, request: Request) -> Response:
    """Generate a macro-free DOCX attachment from the current text.

    Args:
        payload: Strict JSON body. Extra fields are rejected.
        request: Used only for the correlation identifier already stored on state.

    Returns:
        In-memory attachment with ``no-store`` caching.

    Raises:
        ApiError: Mapped validation or generation failure.
    """

    del request
    return _export("docx", payload)


@router.post("/api/exports/pdf")
def export_pdf(payload: ExportRequest, request: Request) -> Response:
    """Generate a PDF attachment or fail with unsupported-glyph details.

    Args:
        payload: Strict JSON body. Extra fields are rejected.
        request: Used only to keep the handler signature consistent.

    Returns:
        In-memory PDF attachment.

    Raises:
        ApiError: When glyphs are unsupported or generation fails.
    """

    del request
    return _export("pdf", payload)


def _export(kind: ServerFormat, payload: ExportRequest) -> Response:
    artifact = generate_export(kind, payload)
    return Response(
        content=artifact.body,
        media_type=artifact.media_type,
        headers={
            "Content-Disposition": artifact.content_disposition,
            "Cache-Control": "no-store, private",
            "X-Content-Type-Options": "nosniff",
        },
    )
