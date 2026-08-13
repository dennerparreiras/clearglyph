"""Validated runtime configuration for the ClearGlyph API.

Environment values are untrusted until parsed. No secret is required for the
MVP, and no inspected text is ever read from configuration.
"""

from __future__ import annotations

from functools import lru_cache
from typing import Literal

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Process settings loaded from environment variables.

    Attributes:
        environment: Deployment class used for CORS and docs behavior.
        app_version: Public application version exposed by health/metadata.
        build_id: Content-free build identifier, never a secret.
        unicode_version: Pinned Unicode policy version advertised to clients.
        dev_origins: Exact development Origin allowlist; unused in production.
    """

    model_config = SettingsConfigDict(
        env_prefix="CLEARGYPH_",
        extra="forbid",
        case_sensitive=False,
    )

    environment: Literal["development", "preview", "production"] = "development"
    app_version: str = "0.1.0"
    build_id: str = "local"
    unicode_version: str = "17.0.0"
    dev_origins: str = "http://127.0.0.1:5173,http://localhost:5173"
    enable_docs: bool = False

    @field_validator("build_id", "app_version")
    @classmethod
    def reject_blank(cls, value: str) -> str:
        """Reject empty public metadata strings.

        Args:
            value: Candidate metadata string.

        Returns:
            The stripped value.

        Raises:
            ValueError: If the value is empty.
        """

        stripped = value.strip()
        if stripped == "":
            message = "Public metadata values must not be empty."
            raise ValueError(message)
        return stripped

    @property
    def allowed_dev_origins(self) -> frozenset[str]:
        """Return the exact development Origin allowlist.

        Returns:
            Frozen set of absolute origins. Empty in production/preview.
        """

        if self.environment != "development":
            return frozenset()
        return frozenset(item.strip() for item in self.dev_origins.split(",") if item.strip())

    @property
    def is_production_like(self) -> bool:
        """Whether interactive docs and wildcard CORS must stay disabled."""

        return self.environment in {"preview", "production"}


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Load settings once per process.

    Returns:
        Immutable-style settings instance. Cached for the process lifetime.
    """

    return Settings()
