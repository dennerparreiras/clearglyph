"""RFC 9457 problem-details helpers that never include user text."""

from __future__ import annotations

from collections.abc import Mapping
from uuid import uuid4

from fastapi import Request, status
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException

from api.app.schemas.errors import ProblemDetails

PROBLEM_TYPE_BASE = "https://clearglyph.app/problems/"

STATUS_BY_CODE: Mapping[str, int] = {
    "payload_too_large": status.HTTP_413_CONTENT_TOO_LARGE,
    "scalar_limit_exceeded": status.HTTP_413_CONTENT_TOO_LARGE,
    "unsupported_media_type": status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
    "method_not_allowed": status.HTTP_405_METHOD_NOT_ALLOWED,
    "origin_forbidden": status.HTTP_403_FORBIDDEN,
    "validation_error": status.HTTP_422_UNPROCESSABLE_CONTENT,
    "invalid_filename": status.HTTP_422_UNPROCESSABLE_CONTENT,
    "unsupported_locale": status.HTTP_422_UNPROCESSABLE_CONTENT,
    "unsupported_format": status.HTTP_422_UNPROCESSABLE_CONTENT,
    "unsupported_pdf_glyphs": status.HTTP_422_UNPROCESSABLE_CONTENT,
    "timeout": status.HTTP_504_GATEWAY_TIMEOUT,
    "generation_failed": status.HTTP_500_INTERNAL_SERVER_ERROR,
    "not_found": status.HTTP_404_NOT_FOUND,
}

TITLE_BY_CODE: Mapping[str, str] = {
    "payload_too_large": "Payload too large",
    "scalar_limit_exceeded": "Scalar limit exceeded",
    "unsupported_media_type": "Unsupported media type",
    "method_not_allowed": "Method not allowed",
    "origin_forbidden": "Origin not allowed",
    "validation_error": "Request validation failed",
    "invalid_filename": "Filename is not allowed",
    "unsupported_locale": "Locale is not supported",
    "unsupported_format": "Export format is not supported",
    "unsupported_pdf_glyphs": "PDF cannot represent every character",
    "timeout": "Document generation timed out",
    "generation_failed": "Document generation failed",
    "not_found": "Not found",
}


class ApiError(Exception):
    """Safe, payload-free API error mapped to a problem response.

    Args:
        code: Stable machine code from the shared error-code contract.
        detail: Non-sensitive explanation. Must never include user text.
        extras: Optional content-free extension members such as code points.
    """

    def __init__(
        self,
        code: str,
        detail: str,
        *,
        extras: Mapping[str, str | int | list[str]] | None = None,
    ) -> None:
        super().__init__(detail)
        self.code = code
        self.detail = detail
        self.extras = dict(extras) if extras is not None else {}

    @property
    def status_code(self) -> int:
        """HTTP status associated with the error code."""

        return STATUS_BY_CODE.get(self.code, status.HTTP_500_INTERNAL_SERVER_ERROR)


def new_correlation_id() -> str:
    """Create a random correlation identifier that is not derived from input.

    Returns:
        A UUID4 hex string suitable for logs and problem responses.
    """

    return uuid4().hex


def problem_from_error(error: ApiError, *, correlation_id: str, instance: str) -> ProblemDetails:
    """Map an ``ApiError`` to a problem-details document.

    Args:
        error: Domain/transport error that must not contain payload text.
        correlation_id: Request correlation identifier.
        instance: Request path template or path, never a query string with text.

    Returns:
        Strict problem-details model.
    """

    return ProblemDetails.model_validate(
        {
            "type": f"{PROBLEM_TYPE_BASE}{error.code}",
            "title": TITLE_BY_CODE.get(error.code, "Request failed"),
            "status": error.status_code,
            "detail": error.detail,
            "instance": instance,
            "code": error.code,
            "correlationId": correlation_id,
            "extras": error.extras,
        }
    )


def problem_response(problem: ProblemDetails) -> JSONResponse:
    """Serialize a problem-details document.

    Args:
        problem: Validated problem body.

    Returns:
        JSON response with ``application/problem+json``.
    """

    payload = problem.model_dump(mode="json", exclude_none=True)
    extras = payload.pop("extras", None)
    if extras:
        payload.update(extras)
    return JSONResponse(
        status_code=problem.status,
        content=payload,
        media_type="application/problem+json",
        headers={
            "Cache-Control": "no-store, private",
            "X-Content-Type-Options": "nosniff",
            "X-Correlation-ID": problem.correlation_id,
        },
    )


async def http_exception_handler(request: Request, exc: HTTPException) -> JSONResponse:
    """Convert FastAPI HTTPException values into problem details.

    Args:
        request: Current request. The body is never logged.
        exc: HTTP exception raised by FastAPI or application code.

    Returns:
        Problem-details JSON response.
    """

    correlation_id = getattr(request.state, "correlation_id", new_correlation_id())
    code = "not_found"
    if exc.status_code == status.HTTP_415_UNSUPPORTED_MEDIA_TYPE:
        code = "unsupported_media_type"
    elif exc.status_code == status.HTTP_405_METHOD_NOT_ALLOWED:
        code = "method_not_allowed"
    elif exc.status_code == status.HTTP_413_CONTENT_TOO_LARGE:
        code = "payload_too_large"
    elif exc.status_code == status.HTTP_403_FORBIDDEN:
        code = "origin_forbidden"
    elif exc.status_code == status.HTTP_422_UNPROCESSABLE_CONTENT:
        code = "validation_error"
    elif exc.status_code == status.HTTP_404_NOT_FOUND:
        code = "not_found"
    elif exc.status_code == status.HTTP_500_INTERNAL_SERVER_ERROR:
        code = "generation_failed"
    error = ApiError(code, "The request could not be processed.")
    problem = problem_from_error(error, correlation_id=correlation_id, instance=request.url.path)
    response = problem_response(problem)
    if exc.headers:
        allow = exc.headers.get("Allow")
        if allow is not None:
            response.headers["Allow"] = allow
    return response
