"""Pytest configuration for API and domain tests."""

from __future__ import annotations

import pytest
from fastapi.testclient import TestClient

from api.app.core.config import get_settings
from api.app.main import app


@pytest.fixture
def client() -> TestClient:
    """Return an ASGI test client with development settings.

    Returns:
        FastAPI test client. Request bodies in tests use synthetic fixtures only.
    """

    get_settings.cache_clear()
    return TestClient(app)
