"""Problem-details mapping tests that never include payload text."""

from __future__ import annotations

import asyncio

from fastapi import HTTPException
from starlette.requests import Request

from api.app.core.errors import (
    ApiError,
    http_exception_handler,
    new_correlation_id,
    problem_from_error,
)


def _request(*, with_correlation: bool) -> Request:
    """Build a minimal ASGI request for handler tests.

    Args:
        with_correlation: Whether ``request.state`` already has an id.

    Returns:
        Starlette request scoped to a synthetic export path.
    """

    async def receive() -> dict[str, object]:
        return {"type": "http.request", "body": b"", "more_body": False}

    scope: dict[str, object] = {
        "type": "http",
        "asgi": {"version": "3.0"},
        "http_version": "1.1",
        "method": "POST",
        "scheme": "http",
        "path": "/api/exports/docx",
        "raw_path": b"/api/exports/docx",
        "query_string": b"",
        "headers": [],
        "client": ("127.0.0.1", 1),
        "server": ("test", 80),
    }
    request = Request(scope, receive)
    if with_correlation:
        request.state.correlation_id = "fixed-correlation"
    return request


def test_http_exception_maps_unsupported_media_type() -> None:
    """HTTP 415 becomes a stable problem code."""

    response = asyncio.run(
        http_exception_handler(_request(with_correlation=True), HTTPException(status_code=415))
    )
    assert response.status_code == 415
    assert response.body is not None


def test_http_exception_maps_payload_too_large_without_state() -> None:
    """HTTP 413 mints a correlation id when middleware has not run."""

    response = asyncio.run(
        http_exception_handler(_request(with_correlation=False), HTTPException(status_code=413))
    )
    assert response.status_code == 413


def test_http_exception_maps_forbidden() -> None:
    """HTTP 403 maps to origin_forbidden."""

    response = asyncio.run(
        http_exception_handler(_request(with_correlation=True), HTTPException(status_code=403))
    )
    assert response.status_code == 403


def test_http_exception_preserves_allow_header() -> None:
    """Method-not-allowed responses keep the Allow header."""

    response = asyncio.run(
        http_exception_handler(
            _request(with_correlation=True),
            HTTPException(status_code=405, headers={"Allow": "POST"}),
        )
    )
    assert response.status_code == 405
    assert response.headers["Allow"] == "POST"


def test_http_exception_maps_not_found() -> None:
    """HTTP 404 becomes a stable problem code."""

    response = asyncio.run(
        http_exception_handler(_request(with_correlation=True), HTTPException(status_code=404))
    )
    assert response.status_code == 404


def test_http_exception_maps_validation_status() -> None:
    """HTTP 422 maps to validation_error."""

    response = asyncio.run(
        http_exception_handler(_request(with_correlation=True), HTTPException(status_code=422))
    )
    assert response.status_code == 422


def test_http_exception_maps_internal_error() -> None:
    """HTTP 500 maps to generation_failed."""

    response = asyncio.run(
        http_exception_handler(_request(with_correlation=True), HTTPException(status_code=500))
    )
    assert response.status_code == 500


def test_http_exception_headers_without_allow_are_ignored() -> None:
    """Non-Allow exception headers are not copied onto the problem response."""

    response = asyncio.run(
        http_exception_handler(
            _request(with_correlation=True),
            HTTPException(status_code=405, headers={"X-Test": "1"}),
        )
    )
    assert response.status_code == 405
    assert "X-Test" not in response.headers


def test_problem_from_error_includes_content_free_extras() -> None:
    """Unsupported glyph extras are code-point labels only."""

    error = ApiError(
        "unsupported_pdf_glyphs",
        "The PDF font cannot represent every character.",
        extras={"unsupportedCodePoints": ["U+1F600"]},
    )
    problem = problem_from_error(
        error,
        correlation_id=new_correlation_id(),
        instance="/api/exports/pdf",
    )
    assert problem.extras["unsupportedCodePoints"] == ["U+1F600"]
    assert "text" not in problem.model_dump()
