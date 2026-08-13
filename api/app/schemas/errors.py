"""RFC 9457 problem-details transport schema."""

from __future__ import annotations

from pydantic import BaseModel, ConfigDict, Field


class ProblemDetails(BaseModel):
    """RFC 9457 problem details with a stable ClearGlyph error code.

    Restricted content such as inspected text, snippets, and user filenames
    must never appear in this document.
    """

    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    type: str
    title: str
    status: int = Field(ge=400, le=599)
    detail: str
    instance: str
    code: str
    correlation_id: str = Field(alias="correlationId")
    extras: dict[str, str | int | list[str]] = Field(default_factory=dict)
