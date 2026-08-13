"""Contract tests for filename sanitization shared with TypeScript."""

from __future__ import annotations

import json
from pathlib import Path

from api.app.domain.exports.filename_rules import sanitize_filename_base

CASES_PATH = Path(__file__).resolve().parents[2] / "shared" / "contracts" / "filename-cases.json"


def test_filename_contract_cases() -> None:
    """Every shared filename fixture must match the Python sanitizer."""

    payload = json.loads(CASES_PATH.read_text(encoding="utf-8"))
    cases = payload["cases"]
    assert isinstance(cases, list)
    assert cases
    for case in cases:
        assert sanitize_filename_base(case["input"]) == case["expectedBase"]
