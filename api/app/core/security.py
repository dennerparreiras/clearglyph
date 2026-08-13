"""Request security controls: origin, content type, size, and headers."""

from __future__ import annotations

from collections.abc import Awaitable, Callable

from fastapi import Request
from fastapi.responses import Response
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.types import ASGIApp

from api.app.core.config import Settings
from api.app.core.errors import (
    ApiError,
    new_correlation_id,
    problem_from_error,
    problem_response,
)
from api.app.domain.exports.limits import MAX_REQUEST_BYTES

JSON_CONTENT_TYPE = "application/json"

SECURITY_HEADERS: dict[str, str] = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
    "X-XSS-Protection": "0",
    "Permissions-Policy": (
        "camera=(), microphone=(), geolocation=(), payment=(), usb=(), "
        "interest-cohort=(), browsing-topics=()"
    ),
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Cache-Control": "no-store, private",
}


class SecurityMiddleware(BaseHTTPMiddleware):
    """Apply origin, method, size, and header policy before route handlers.

    Args:
        app: Downstream ASGI app.
        settings: Validated process settings.
    """

    def __init__(self, app: ASGIApp, settings: Settings) -> None:
        super().__init__(app)
        self._settings = settings

    async def dispatch(
        self,
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]],
    ) -> Response:
        """Validate the request and attach a correlation identifier.

        Args:
            request: Incoming ASGI request. The body is not logged.
            call_next: Downstream handler.

        Returns:
            Downstream response with security headers, or a problem response.
        """

        correlation_id = new_correlation_id()
        request.state.correlation_id = correlation_id
        try:
            _reject_oversized(request)
            _reject_disallowed_origin(request, self._settings)
            _reject_invalid_content_type(request)
        except ApiError as error:
            problem = problem_from_error(
                error,
                correlation_id=correlation_id,
                instance=request.url.path,
            )
            return problem_response(problem)

        response = await call_next(request)
        for header_name, header_value in SECURITY_HEADERS.items():
            response.headers.setdefault(header_name, header_value)
        response.headers["X-Correlation-ID"] = correlation_id
        return response


def _reject_oversized(request: Request) -> None:
    content_length = request.headers.get("content-length")
    if content_length is None:
        return
    try:
        length = int(content_length)
    except ValueError as exc:
        raise ApiError("validation_error", "Content-Length is invalid.") from exc
    if length > MAX_REQUEST_BYTES:
        raise ApiError("payload_too_large", "The request exceeds the 1 MiB application limit.")


def _reject_disallowed_origin(request: Request, settings: Settings) -> None:
    if request.method in {"GET", "HEAD", "OPTIONS"}:
        return
    origin = request.headers.get("origin")
    fetch_site = request.headers.get("sec-fetch-site", "").lower()
    if settings.environment == "development":
        if origin is None:
            return
        if origin not in settings.allowed_dev_origins:
            raise ApiError("origin_forbidden", "The request origin is not allowlisted.")
        return
    if fetch_site in {"same-origin", "none"}:
        return
    if origin is None:
        raise ApiError("origin_forbidden", "Cross-origin export requests are not allowed.")
    raise ApiError("origin_forbidden", "Cross-origin export requests are not allowed.")


def _reject_invalid_content_type(request: Request) -> None:
    if request.method not in {"POST", "PUT", "PATCH"}:
        return
    content_type = request.headers.get("content-type", "")
    media_type = content_type.split(";", maxsplit=1)[0].strip().lower()
    if media_type != JSON_CONTENT_TYPE:
        raise ApiError(
            "unsupported_media_type",
            "Export requests must use application/json.",
        )
