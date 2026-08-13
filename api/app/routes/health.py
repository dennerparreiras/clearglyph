"""Liveness and version metadata. No payload is accepted or logged."""

from __future__ import annotations

from fastapi import APIRouter

from api.app.core.config import get_settings
from api.app.schemas.exports import HealthResponse

router = APIRouter()


@router.get("/api/health", response_model=HealthResponse)
def health() -> HealthResponse:
    """Return process liveness and public version metadata.

    Returns:
        Status, app version, build id, and Unicode policy version.
    """

    settings = get_settings()
    return HealthResponse.model_validate(
        {
            "status": "ok",
            "appVersion": settings.app_version,
            "buildId": settings.build_id,
            "unicodeVersion": settings.unicode_version,
        }
    )
