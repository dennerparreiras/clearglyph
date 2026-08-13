"""Configuration validation tests."""

from __future__ import annotations

import pytest
from pydantic import ValidationError

from api.app.core.config import Settings, get_settings


def test_blank_public_metadata_is_rejected() -> None:
    """Empty version strings are invalid."""

    with pytest.raises(ValidationError):
        Settings(app_version="   ")


def test_non_development_origins_are_empty() -> None:
    """Preview and production do not honor the development Origin list."""

    settings = Settings(environment="production", dev_origins="http://localhost:5173")
    assert settings.allowed_dev_origins == frozenset()
    assert settings.is_production_like is True


def test_get_settings_returns_cached_instance() -> None:
    """Process settings are loaded once."""

    get_settings.cache_clear()
    first = get_settings()
    second = get_settings()
    assert first is second
    get_settings.cache_clear()
