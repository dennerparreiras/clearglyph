"""Kill a known mutant of filename sanitization.

The dedicated mutmut job remains a follow-up. This gate still fails if the
reserved-device-name prefix can be removed without a test noticing.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from api.app.domain.exports.filename_rules import sanitize_filename_base


def _mutant_skips_reserved_prefix(raw: str) -> str:
    """Mutant: return the capped name even when it is a reserved device."""

    return raw.strip() or "clearglyph-cleaned"


def main() -> int:
    """Fail if the reserved-name mutant is not distinguished from production.

    Returns:
        Process exit code.
    """

    original = sanitize_filename_base("NUL")
    mutant = _mutant_skips_reserved_prefix("NUL")
    if original == mutant:
        print("mutation survived: reserved device names are not prefixed")
        return 1
    if original != "file-nul":
        print("production sanitizer no longer prefixes NUL")
        return 1
    if mutant == "file-nul":
        print("mutant unexpectedly matches production")
        return 1
    print("python mutation: reserved-name mutant killed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
