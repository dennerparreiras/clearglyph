"""Hypothesis tests for filename sanitizer invariants."""

from __future__ import annotations

from hypothesis import given, settings
from hypothesis import strategies as st

from api.app.domain.exports.filename_rules import content_disposition, sanitize_filename_base
from api.app.domain.exports.limits import MAX_FILENAME_BASE_LENGTH


@given(st.text(max_size=400))
@settings(max_examples=80, deadline=None)
def test_sanitized_names_are_safe(raw: str) -> None:
    """Any string sanitizes to a bounded, header-safe basename."""

    result = sanitize_filename_base(raw)
    assert result != ""
    assert len(result) <= MAX_FILENAME_BASE_LENGTH
    assert "\r" not in result
    assert "\n" not in result
    assert "\x00" not in result
    assert "/" not in result
    assert "\\" not in result
    header = content_disposition(result, "txt")
    assert "\r" not in header
    assert "\n" not in header
