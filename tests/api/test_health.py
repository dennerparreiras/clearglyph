"""Health and metadata route tests."""

from __future__ import annotations

from fastapi.testclient import TestClient


def test_health_returns_public_metadata(client: TestClient) -> None:
    """Health is content-free and cache-controlled."""

    response = client.get("/api/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert "unicodeVersion" in body
    assert "text" not in body
    assert response.headers["cache-control"] == "no-store, private"
    assert response.headers["x-content-type-options"] == "nosniff"


def test_metadata_lists_server_formats(client: TestClient) -> None:
    """Metadata advertises local and server formats without secrets."""

    response = client.get("/api/metadata")
    assert response.status_code == 200
    body = response.json()
    assert "docx" in body["serverFormats"]
    assert "pdf" in body["serverFormats"]
    assert "txt" in body["localFormats"]
    assert body["maxInputBytes"] == 1048576
