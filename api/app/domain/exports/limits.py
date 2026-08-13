"""Shared application limits loaded from the machine-readable contract."""

from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path
from typing import Final

from pydantic import BaseModel, ConfigDict, Field

_REPO_ROOT: Final[Path] = Path(__file__).resolve().parents[4]
CONTRACT_PATH: Final[Path] = _REPO_ROOT / "shared" / "contracts" / "limits.json"


class LimitsContract(BaseModel):
    """JSON contract for application limits."""

    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    max_input_bytes: int = Field(alias="maxInputBytes")
    max_scalar_count: int = Field(alias="maxScalarCount")
    max_filename_base_length: int = Field(alias="maxFilenameBaseLength")
    max_title_length: int = Field(alias="maxTitleLength")
    max_undo_entries: int = Field(alias="maxUndoEntries")
    max_undo_bytes: int = Field(alias="maxUndoBytes")
    max_decorated_findings: int = Field(alias="maxDecoratedFindings")
    worker_threshold_utf16: int = Field(alias="workerThresholdUtf16")
    analysis_debounce_ms: int = Field(alias="analysisDebounceMs")
    request_timeout_ms: int = Field(alias="requestTimeoutMs")
    supported_locales: list[str] = Field(alias="supportedLocales")
    supported_page_sizes: list[str] = Field(alias="supportedPageSizes")
    local_export_formats: list[str] = Field(alias="localExportFormats")
    server_export_formats: list[str] = Field(alias="serverExportFormats")


@lru_cache(maxsize=1)
def load_limits() -> LimitsContract:
    """Load the committed limits contract.

    Returns:
        Validated limits model.

    Raises:
        FileNotFoundError: If the contract is missing from the repository.
        ValidationError: If the contract does not match the schema.
    """

    raw = json.loads(CONTRACT_PATH.read_text(encoding="utf-8"))
    return LimitsContract.model_validate(raw)


LIMITS = load_limits()
MAX_INPUT_BYTES = LIMITS.max_input_bytes
MAX_SCALAR_COUNT = LIMITS.max_scalar_count
MAX_FILENAME_BASE_LENGTH = LIMITS.max_filename_base_length
MAX_TITLE_LENGTH = LIMITS.max_title_length
MAX_REQUEST_BYTES = MAX_INPUT_BYTES + 8192
DEFAULT_FILENAME_BASE = "clearglyph-cleaned"
