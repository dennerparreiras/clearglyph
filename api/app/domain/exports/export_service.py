"""Orchestrate validated document generation without retaining payloads."""

from __future__ import annotations

from dataclasses import dataclass

from api.app.core.errors import ApiError
from api.app.domain.exports.docx_exporter import (
    DOCX_CONTENT_TYPE,
    DocxExportError,
    build_docx_bytes,
)
from api.app.domain.exports.filename_rules import content_disposition, sanitize_filename_base
from api.app.domain.exports.pdf_exporter import (
    PDF_CONTENT_TYPE,
    PdfExportError,
    UnsupportedPdfGlyphError,
    build_pdf_bytes,
)
from api.app.schemas.exports import ExportRequest, ServerFormat


@dataclass(frozen=True, slots=True)
class ExportArtifact:
    """In-memory download payload and headers.

    Attributes:
        body: Generated document bytes.
        media_type: Exact MIME type.
        content_disposition: Safe attachment header value.
        extension: File extension without a dot.
    """

    body: bytes
    media_type: str
    content_disposition: str
    extension: str


def generate_export(kind: ServerFormat, request: ExportRequest) -> ExportArtifact:
    """Generate a DOCX or PDF from an already validated request.

    Args:
        kind: Server-owned format.
        request: Strict Pydantic request. The text is not logged.

    Returns:
        Artifact held only in memory for the HTTP response.

    Raises:
        ApiError: Mapped generation or glyph-support failure.

    Complexity:
        Delegates to the selected builder. Buffers are not written to disk.
    """

    basename = sanitize_filename_base(request.filenameBase)
    try:
        if kind == "docx":
            body = build_docx_bytes(request.text, title=request.options.title)
            media_type = DOCX_CONTENT_TYPE
            extension = "docx"
        else:
            body = build_pdf_bytes(
                request.text,
                title=request.options.title,
                page_size=request.options.pageSize,
            )
            media_type = PDF_CONTENT_TYPE
            extension = "pdf"
    except UnsupportedPdfGlyphError as exc:
        raise ApiError(
            "unsupported_pdf_glyphs",
            "The PDF font cannot represent every character. Download .txt or .docx instead.",
            extras={"unsupportedCodePoints": list(exc.code_points)},
        ) from exc
    except (DocxExportError, PdfExportError) as exc:
        raise ApiError("generation_failed", "Document generation failed.") from exc

    return ExportArtifact(
        body=body,
        media_type=media_type,
        content_disposition=content_disposition(basename, extension),
        extension=extension,
    )
