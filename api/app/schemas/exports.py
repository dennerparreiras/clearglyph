"""Strict export request and metadata contracts."""

from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

from api.app.domain.exports.limits import MAX_INPUT_BYTES, MAX_SCALAR_COUNT, MAX_TITLE_LENGTH

ExportLocale = Literal["en", "pt-BR", "es"]
PageSize = Literal["A4", "Letter"]
ServerFormat = Literal["docx", "pdf"]


class ExportOptions(BaseModel):
    """Optional document generation settings.

    JSON field names match the shared OpenAPI contract (camelCase). Domain
    code reads these transport names directly so FastAPI/Pydantic v2 does not
    wrap ``Field(alias=...)`` as TypeAdapter metadata.

    Attributes:
        title: Optional document title. Never copied into unsafe metadata fields.
        pageSize: PDF page size. Ignored for DOCX.
    """

    model_config = ConfigDict(extra="forbid")

    title: str | None = None
    pageSize: PageSize = "A4"

    @field_validator("title")
    @classmethod
    def validate_title(cls, value: str | None) -> str | None:
        """Reject oversized or control-bearing titles.

        Args:
            value: Optional title.

        Returns:
            The original title when valid.

        Raises:
            ValueError: If the title contains controls or exceeds the limit.
        """

        if value is None:
            return None
        if len(value) > MAX_TITLE_LENGTH:
            message = "Title exceeds the maximum length."
            raise ValueError(message)
        if any(ord(char) < 32 for char in value):
            message = "Title must not contain control characters."
            raise ValueError(message)
        return value


class ExportRequest(BaseModel):
    """JSON body for server document generation.

    Only the current text is accepted. Findings and original text are rejected
    as unknown fields because extras are forbidden.
    """

    model_config = ConfigDict(extra="forbid")

    text: str
    filenameBase: str = "clearglyph-cleaned"
    locale: ExportLocale = "en"
    options: ExportOptions = Field(default_factory=ExportOptions)

    @field_validator("text")
    @classmethod
    def validate_text_budget(cls, value: str) -> str:
        """Enforce byte and scalar limits before document generation.

        Args:
            value: Current editor text.

        Returns:
            The original text when within budget.

        Raises:
            ValueError: If the UTF-8 size or scalar count exceeds policy.
        """

        encoded_size = len(value.encode("utf-8"))
        if encoded_size > MAX_INPUT_BYTES:
            message = "Text exceeds the 1 MiB application limit."
            raise ValueError(message)
        if _scalar_count(value) > MAX_SCALAR_COUNT:
            message = "Text exceeds the Unicode scalar limit."
            raise ValueError(message)
        if "\x00" in value:
            message = "Text must not contain NUL bytes."
            raise ValueError(message)
        return value


class HealthResponse(BaseModel):
    """Content-free liveness document."""

    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    status: Literal["ok"]
    app_version: str = Field(alias="appVersion")
    build_id: str = Field(alias="buildId")
    unicode_version: str = Field(alias="unicodeVersion")


class MetadataResponse(BaseModel):
    """Public export capability advertisement."""

    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    unicode_version: str = Field(alias="unicodeVersion")
    app_version: str = Field(alias="appVersion")
    locales: list[ExportLocale]
    local_formats: list[str] = Field(alias="localFormats")
    server_formats: list[ServerFormat] = Field(alias="serverFormats")
    max_input_bytes: int = Field(alias="maxInputBytes")
    max_scalar_count: int = Field(alias="maxScalarCount")
    page_sizes: list[PageSize] = Field(alias="pageSizes")


def _scalar_count(text: str) -> int:
    """Count Unicode scalar values, treating unpaired surrogates as one unit.

    Args:
        text: Python string. Python 3 strings are already scalar sequences
            except when isolated surrogates were injected.

    Returns:
        Scalar count used by the shared application limit.
    """

    return len(text)
