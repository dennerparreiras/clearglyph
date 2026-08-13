"""FastAPI composition for the ClearGlyph document-export API."""

from __future__ import annotations

import logging
from collections.abc import Awaitable, Callable

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, Response
from starlette.exceptions import HTTPException as StarletteHTTPException

from api.app.core.config import Settings, get_settings
from api.app.core.errors import (
    ApiError,
    http_exception_handler,
    new_correlation_id,
    problem_from_error,
    problem_response,
)
from api.app.core.logging import configure_logging
from api.app.core.security import SecurityMiddleware
from api.app.routes.exports import router as exports_router
from api.app.routes.health import router as health_router
from api.app.routes.metadata import router as metadata_router

LOGGER = logging.getLogger("api")


def create_app(settings: Settings | None = None) -> FastAPI:
    """Compose the export API for a specific settings instance.

    Args:
        settings: Process settings. Defaults to the cached environment settings.

    Returns:
        Configured FastAPI application. Interactive docs are disabled in
        preview and production.
    """

    configure_logging()
    resolved = settings if settings is not None else get_settings()
    application = FastAPI(
        title="ClearGlyph API",
        version=resolved.app_version,
        docs_url=None if resolved.is_production_like or not resolved.enable_docs else "/api/docs",
        redoc_url=None,
        openapi_url="/api/openapi.json" if not resolved.is_production_like else None,
    )

    if resolved.environment == "development" and resolved.allowed_dev_origins:
        application.add_middleware(
            CORSMiddleware,
            allow_origins=sorted(resolved.allowed_dev_origins),
            allow_credentials=False,
            allow_methods=["GET", "POST", "OPTIONS"],
            allow_headers=["Content-Type", "Accept"],
            expose_headers=["Content-Disposition", "X-Correlation-ID"],
        )

    application.include_router(health_router)
    application.include_router(metadata_router)
    application.include_router(exports_router)
    _register_handlers(application)
    application.add_middleware(SecurityMiddleware, settings=resolved)
    return application


def _register_handlers(application: FastAPI) -> None:
    """Attach payload-free exception and correlation handlers.

    Args:
        application: FastAPI app being composed.
    """

    @application.middleware("http")
    async def attach_correlation(
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]],
    ) -> Response:
        """Ensure every request has a correlation id before logging.

        Args:
            request: Incoming request. Body is not read here.
            call_next: Downstream ASGI handler.

        Returns:
            Downstream response.
        """

        LOGGER.info(
            "request method=%s path=%s",
            request.method,
            request.url.path,
        )
        return await call_next(request)

    @application.exception_handler(ApiError)
    async def api_error_handler(request: Request, exc: ApiError) -> JSONResponse:
        """Map domain API errors to problem details.

        Args:
            request: Current request.
            exc: Safe API error.

        Returns:
            Problem-details response.
        """

        correlation_id = getattr(request.state, "correlation_id", new_correlation_id())
        problem = problem_from_error(exc, correlation_id=correlation_id, instance=request.url.path)
        LOGGER.info("error code=%s status=%s", exc.code, exc.status_code)
        return problem_response(problem)

    @application.exception_handler(RequestValidationError)
    async def validation_error_handler(
        request: Request,
        exc: RequestValidationError,
    ) -> JSONResponse:
        """Return a payload-free validation problem.

        Args:
            request: Current request. Input values are discarded.
            exc: Pydantic/FastAPI validation error.

        Returns:
            Problem-details response without input snapshots.
        """

        del exc
        correlation_id = getattr(request.state, "correlation_id", new_correlation_id())
        error = ApiError("validation_error", "The request body failed validation.")
        problem = problem_from_error(
            error,
            correlation_id=correlation_id,
            instance=request.url.path,
        )
        return problem_response(problem)

    @application.exception_handler(StarletteHTTPException)
    async def starlette_http_handler(
        request: Request,
        exc: StarletteHTTPException,
    ) -> JSONResponse:
        """Normalize Starlette HTTP errors.

        Args:
            request: Current request.
            exc: HTTP exception.

        Returns:
            Problem-details response.
        """

        return await http_exception_handler(request, exc)


app = create_app()
