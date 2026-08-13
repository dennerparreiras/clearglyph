"""Dump or check the FastAPI OpenAPI document."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from api.app.main import app

OUTPUT = ROOT / "shared" / "contracts" / "openapi.json"


def main() -> int:
    """Write or verify OpenAPI JSON.

    Returns:
        Process exit code.
    """

    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    document = app.openapi()
    serialized = json.dumps(document, indent=2) + "\n"
    if args.check:
        if not OUTPUT.is_file() or OUTPUT.read_text(encoding="utf-8") != serialized:
            print("OpenAPI drift detected", file=sys.stderr)
            return 1
        print("openapi ok")
        return 0
    OUTPUT.write_text(serialized, encoding="utf-8")
    print(f"wrote {OUTPUT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
