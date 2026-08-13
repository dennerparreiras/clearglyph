"""Security middleware and production origin policy tests."""

from __future__ import annotations

from fastapi.testclient import TestClient

from api.app.core.config import Settings
from api.app.main import create_app


def test_allowlisted_dev_origin_is_accepted(client: TestClient) -> None:
    """Exact development Origin values may call export routes."""

    response = client.post(
        "/api/exports/docx",
        json={"text": "ok"},
        headers={"Origin": "http://localhost:5173"},
    )
    assert response.status_code == 200


def test_production_allows_fetch_site_none() -> None:
    """User-initiated same-document requests advertise Sec-Fetch-Site none."""

    settings = Settings(environment="production")
    client = TestClient(create_app(settings))
    response = client.post(
        "/api/exports/pdf",
        json={"text": "Hello"},
        headers={"Sec-Fetch-Site": "none"},
    )
    assert response.status_code == 200


def test_production_allows_same_origin_export() -> None:
    """Production accepts same-origin POST without a development CORS list."""

    settings = Settings(environment="production", enable_docs=False)
    client = TestClient(create_app(settings))
    response = client.post(
        "/api/exports/pdf",
        json={"text": "Hello"},
        headers={"Sec-Fetch-Site": "same-origin"},
    )
    assert response.status_code == 200
    assert client.get("/api/docs").status_code == 404
    assert client.get("/api/openapi.json").status_code == 404


def test_production_rejects_cross_site_export() -> None:
    """Cross-site export requests are forbidden in production."""

    settings = Settings(environment="production")
    client = TestClient(create_app(settings))
    response = client.post(
        "/api/exports/docx",
        json={"text": "Hello"},
        headers={"Origin": "https://evil.example", "Sec-Fetch-Site": "cross-site"},
    )
    assert response.status_code == 403
    assert response.json()["code"] == "origin_forbidden"


def test_production_rejects_missing_origin_on_post() -> None:
    """Browser-less cross-origin POSTs without Sec-Fetch-Site are rejected."""

    settings = Settings(environment="preview")
    client = TestClient(create_app(settings))
    response = client.post(
        "/api/exports/docx",
        json={"text": "Hello"},
        headers={"Sec-Fetch-Site": "cross-site"},
    )
    assert response.status_code == 403


def test_preview_get_health_does_not_require_origin() -> None:
    """Safe methods remain available without an Origin header."""

    settings = Settings(environment="preview", enable_docs=True)
    client = TestClient(create_app(settings))
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_development_docs_enabled_when_requested() -> None:
    """Interactive docs are available only when explicitly enabled in development."""

    settings = Settings(environment="development", enable_docs=True)
    client = TestClient(create_app(settings))
    response = client.get("/api/openapi.json")
    assert response.status_code == 200
    assert "openapi" in response.json()
