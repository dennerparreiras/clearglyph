"""Log redaction tests. Fixtures never contain personal data."""

from __future__ import annotations

import logging

from api.app.core.logging import RedactingFilter, configure_logging


def test_redacting_filter_strips_key_value_payloads() -> None:
    """Known payload keys are replaced before emission."""

    record = logging.LogRecord(
        name="api",
        level=logging.INFO,
        pathname="test",
        lineno=1,
        msg="request text=secret-fixture body=also-secret",
        args=("filename=notes.docx",),
        exc_info=None,
    )
    record.__dict__["text"] = "should-not-leak"
    assert RedactingFilter().filter(record) is True
    assert "secret-fixture" not in str(record.msg)
    assert "[redacted]" in str(record.msg)
    assert record.__dict__["text"] == "[redacted]"
    assert record.args == ("filename=[redacted]",)


def test_redacting_filter_leaves_non_string_args() -> None:
    """Non-string log arguments are not stringified into payloads."""

    record = logging.LogRecord(
        name="api",
        level=logging.INFO,
        pathname="test",
        lineno=1,
        msg="count=%s",
        args=(3,),
        exc_info=None,
    )
    RedactingFilter().filter(record)
    assert record.args == (3,)


def test_redacting_filter_accepts_records_without_args() -> None:
    """Records with no args still pass through the filter."""

    record = logging.LogRecord(
        name="api",
        level=logging.INFO,
        pathname="test",
        lineno=1,
        msg="ready",
        args=None,
        exc_info=None,
    )
    assert RedactingFilter().filter(record) is True
    assert record.msg == "ready"


def test_configure_logging_is_idempotent() -> None:
    """Installing the filter twice does not raise."""

    configure_logging()
    configure_logging()
    assert any(isinstance(item, RedactingFilter) for item in logging.getLogger("api").filters)
