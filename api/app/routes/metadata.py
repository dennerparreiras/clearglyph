"""Public capability advertisement for clients."""

from __future__ import annotations

from fastapi import APIRouter

from api.app.core.config import get_settings
from api.app.domain.exports.limits import LIMITS
from api.app.schemas.exports import ExportLocale, MetadataResponse, PageSize, ServerFormat

router = APIRouter()


@router.get("/api/metadata", response_model=MetadataResponse)
def metadata() -> MetadataResponse:
    """Describe supported formats, locales, and application limits.

    Returns:
        Content-free capability document. No user text is included.
    """

    settings = get_settings()
    locales: list[ExportLocale] = ["en", "pt-BR", "es"]
    page_sizes: list[PageSize] = ["A4", "Letter"]
    server_formats: list[ServerFormat] = ["docx", "pdf"]
    return MetadataResponse.model_validate(
        {
            "unicodeVersion": settings.unicode_version,
            "appVersion": settings.app_version,
            "locales": locales,
            "localFormats": list(LIMITS.local_export_formats),
            "serverFormats": server_formats,
            "maxInputBytes": LIMITS.max_input_bytes,
            "maxScalarCount": LIMITS.max_scalar_count,
            "pageSizes": page_sizes,
        }
    )
