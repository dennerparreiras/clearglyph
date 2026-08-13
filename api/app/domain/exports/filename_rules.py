"""Pure filename sanitization for download Content-Disposition values.

The function never uses the unsanitized input as a filesystem path. It is
locale-independent and has no I/O. Complexity is O(n) in the input length.
"""

from __future__ import annotations

import re
from email.utils import encode_rfc2231
from typing import Final

from api.app.domain.exports.limits import DEFAULT_FILENAME_BASE, MAX_FILENAME_BASE_LENGTH

_CONTROL_RE: Final[re.Pattern[str]] = re.compile(r"[\x00-\x1f\x7f]")
_WINDOWS_RESERVED: Final[frozenset[str]] = frozenset(
    {
        "con",
        "prn",
        "aux",
        "nul",
        *{f"com{index}" for index in range(1, 10)},
        *{f"lpt{index}" for index in range(1, 10)},
    }
)
_ILLEGAL_RE: Final[re.Pattern[str]] = re.compile(r'[<>:"|?*]')
_ASCII_FALLBACK_RE: Final[re.Pattern[str]] = re.compile(r"[^A-Za-z0-9._-]+")


def sanitize_filename_base(raw: str) -> str:
    """Return a safe download basename without an extension.

    Args:
        raw: Untrusted filename base supplied by a client.

    Returns:
        A sanitized basename that is not a reserved device name, does not
        contain path or header metacharacters, and is at most 80 characters.

    Complexity:
        O(n) time and O(n) space where n is the input length.
    """

    without_controls = _CONTROL_RE.sub("", raw)
    segments = [
        segment
        for segment in re.split(r"[\\/]+", without_controls)
        if segment not in {"", ".", ".."}
    ]
    joined = "-".join(segments)
    without_illegal = _ILLEGAL_RE.sub(" ", joined)
    collapsed = re.sub(r"\s+", " ", without_illegal).strip(" .")
    if collapsed == "":
        return DEFAULT_FILENAME_BASE
    capped = collapsed[:MAX_FILENAME_BASE_LENGTH].rstrip(" .")
    stem = capped.split(".", maxsplit=1)[0]
    if stem.lower() in _WINDOWS_RESERVED or capped.lower() in _WINDOWS_RESERVED:
        return f"file-{capped.lower()}"
    return capped


def ascii_filename_fallback(basename: str, extension: str) -> str:
    """Build a conservative ASCII filename for the ``filename`` parameter.

    Args:
        basename: Already sanitized basename.
        extension: File extension without a dot.

    Returns:
        ASCII-only ``name.ext`` suitable for legacy user agents.
    """

    ascii_base = _ASCII_FALLBACK_RE.sub("-", basename).strip("-._")
    if ascii_base == "":
        ascii_base = DEFAULT_FILENAME_BASE
    return f"{ascii_base}.{extension}"


def rfc5987_filename(basename: str, extension: str) -> str:
    """Encode ``filename*`` according to RFC 5987.

    Args:
        basename: Already sanitized basename, which may contain Unicode.
        extension: File extension without a dot.

    Returns:
        Value for the ``filename*`` parameter, including the UTF-8 prefix.
    """

    full_name = f"{basename}.{extension}"
    return encode_rfc2231(full_name, charset="utf-8")


def content_disposition(basename: str, extension: str) -> str:
    """Build a safe attachment Content-Disposition header.

    Args:
        basename: Already sanitized basename.
        extension: File extension without a dot.

    Returns:
        Header value with ASCII fallback and RFC 5987 ``filename*``.
    """

    fallback = ascii_filename_fallback(basename, extension)
    encoded = rfc5987_filename(basename, extension)
    return f'attachment; filename="{fallback}"; filename*={encoded}'
