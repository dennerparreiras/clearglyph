"""Structured logging that cannot emit inspected text or filenames."""

from __future__ import annotations

import logging
import re
from typing import Final

REDACT_KEYS: Final[frozenset[str]] = frozenset(
    {
        "text",
        "filename",
        "filenamebase",
        "filename_base",
        "body",
        "payload",
        "snippet",
        "content",
        "title",
        "authorization",
        "cookie",
    }
)
_KEY_VALUE_RE = re.compile(
    r"(?P<key>text|filename|filenameBase|body|payload|snippet|content)=(?P<value>\S+)",
    re.IGNORECASE,
)


class RedactingFilter(logging.Filter):
    """Drop or redact fields that could contain restricted content.

    The filter is conservative: known sensitive keys are replaced with
    ``[redacted]``, and key=value fragments in messages are stripped.
    """

    def filter(self, record: logging.LogRecord) -> bool:
        """Redact the log record in place.

        Args:
            record: Standard library log record.

        Returns:
            Always ``True`` so the redacted record can be emitted.
        """

        record.msg = _redact_message(str(record.msg))
        if record.args:
            record.args = tuple(_redact_value(item) for item in record.args)
        for key, value in list(record.__dict__.items()):
            if key.lower() in REDACT_KEYS:
                setattr(record, key, "[redacted]")
            elif isinstance(value, str):
                setattr(record, key, _redact_message(value))
        return True


def _redact_value(value: object) -> object:
    if isinstance(value, str):
        return _redact_message(value)
    return value


def _redact_message(message: str) -> str:
    return _KEY_VALUE_RE.sub(lambda match: f"{match.group('key')}=[redacted]", message)


def configure_logging() -> None:
    """Install the redacting filter on the root and uvicorn loggers."""

    redactor = RedactingFilter()
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s %(message)s")
    for name in ("", "uvicorn", "uvicorn.error", "uvicorn.access", "api"):
        logging.getLogger(name).addFilter(redactor)
