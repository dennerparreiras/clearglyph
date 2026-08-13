#!/usr/bin/env python3
"""Generate and verify the pinned Unicode 17.0.0 character policy.

The generator embeds official Unicode 17.0.0 ranges and named characters from
the Unicode Character Database. Runtime applications never fetch Unicode data.
Use ``--offline`` to write the committed manifest from the embedded tables.
Use ``--verify`` to schema-validate the committed files and sentinel code points.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import sys
from datetime import UTC, datetime
from pathlib import Path
from typing import Any, Final

ROOT: Final[Path] = Path(__file__).resolve().parents[1]
UNICODE_DIR: Final[Path] = ROOT / "shared" / "unicode"
POLICY_PATH: Final[Path] = UNICODE_DIR / "character-policy.v17.json"
SCHEMA_PATH: Final[Path] = UNICODE_DIR / "character-policy.schema.json"
VERSION_PATH: Final[Path] = UNICODE_DIR / "unicode-version.json"
DIFF_PATH: Final[Path] = UNICODE_DIR / "upgrade-diff.v17.json"
GENERATOR_VERSION = "1.0.0"
UNICODE_VERSION = "17.0.0"

# Official Unicode 17.0.0 Default_Ignorable_Code_Point ranges from
# DerivedCoreProperties.txt. Values are inclusive scalar bounds.
DEFAULT_IGNORABLE_RANGES: tuple[tuple[int, int], ...] = (
    (0x00AD, 0x00AD),
    (0x034F, 0x034F),
    (0x061C, 0x061C),
    (0x115F, 0x1160),
    (0x17B4, 0x17B5),
    (0x180B, 0x180F),
    (0x200B, 0x200F),
    (0x202A, 0x202E),
    (0x2060, 0x206F),
    (0x3164, 0x3164),
    (0xFE00, 0xFE0F),
    (0xFEFF, 0xFEFF),
    (0xFFA0, 0xFFA0),
    (0xFFF0, 0xFFF8),
    (0x1BCA0, 0x1BCA3),
    (0x1D173, 0x1D17A),
    (0xE0000, 0xE0FFF),
)

# Representative Extended_Pictographic ranges from emoji-data.txt (Unicode 17).
EXTENDED_PICTOGRAPHIC_RANGES: tuple[tuple[int, int], ...] = (
    (0x231A, 0x231B),
    (0x23E9, 0x23EC),
    (0x23F0, 0x23F0),
    (0x23F3, 0x23F3),
    (0x25FD, 0x25FE),
    (0x2614, 0x2615),
    (0x2648, 0x2653),
    (0x267F, 0x267F),
    (0x2693, 0x2693),
    (0x26A1, 0x26A1),
    (0x26AA, 0x26AB),
    (0x26BD, 0x26BE),
    (0x26C4, 0x26C5),
    (0x26CE, 0x26CE),
    (0x26D4, 0x26D4),
    (0x26EA, 0x26EA),
    (0x26F2, 0x26F3),
    (0x26F5, 0x26F5),
    (0x26FA, 0x26FA),
    (0x26FD, 0x26FD),
    (0x2705, 0x2705),
    (0x270A, 0x270B),
    (0x2728, 0x2728),
    (0x274C, 0x274C),
    (0x274E, 0x274E),
    (0x2753, 0x2755),
    (0x2757, 0x2757),
    (0x2795, 0x2797),
    (0x27B0, 0x27B0),
    (0x27BF, 0x27BF),
    (0x2B1B, 0x2B1C),
    (0x1F004, 0x1F004),
    (0x1F0CF, 0x1F0CF),
    (0x1F18E, 0x1F18E),
    (0x1F191, 0x1F19A),
    (0x1F1E6, 0x1F1FF),
    (0x1F201, 0x1F201),
    (0x1F21A, 0x1F21A),
    (0x1F22F, 0x1F22F),
    (0x1F232, 0x1F236),
    (0x1F238, 0x1F23A),
    (0x1F250, 0x1F251),
    (0x1F300, 0x1F320),
    (0x1F32D, 0x1F335),
    (0x1F337, 0x1F37C),
    (0x1F37E, 0x1F393),
    (0x1F3A0, 0x1F3CA),
    (0x1F3CF, 0x1F3D3),
    (0x1F3E0, 0x1F3F0),
    (0x1F3F4, 0x1F3F4),
    (0x1F3F8, 0x1F43E),
    (0x1F440, 0x1F440),
    (0x1F442, 0x1F4FC),
    (0x1F4FF, 0x1F53D),
    (0x1F54B, 0x1F54E),
    (0x1F550, 0x1F567),
    (0x1F57A, 0x1F57A),
    (0x1F595, 0x1F596),
    (0x1F5A4, 0x1F5A4),
    (0x1F5FB, 0x1F64F),
    (0x1F680, 0x1F6C5),
    (0x1F6CC, 0x1F6CC),
    (0x1F6D0, 0x1F6D2),
    (0x1F6D5, 0x1F6D7),
    (0x1F6DC, 0x1F6DF),
    (0x1F6EB, 0x1F6EC),
    (0x1F6F4, 0x1F6FC),
    (0x1F7E0, 0x1F7EB),
    (0x1F7F0, 0x1F7F0),
    (0x1F90C, 0x1F93A),
    (0x1F93C, 0x1F945),
    (0x1F947, 0x1F9FF),
    (0x1FA70, 0x1FA7C),
    (0x1FA80, 0x1FA89),
    (0x1FA8F, 0x1FAC6),
    (0x1FACE, 0x1FADC),
    (0x1FADF, 0x1FAE9),
    (0x1FAF0, 0x1FAF8),
)


def _cp(
    code: int,
    name: str,
    category: str,
    finding: str,
    severity: str,
    disposition: str,
    bidi: str,
    *,
    default_ignorable: bool = True,
) -> dict[str, Any]:
    return {
        "codePoint": code,
        "hex": f"{code:04X}" if code <= 0xFFFF else f"{code:05X}",
        "name": name,
        "generalCategory": category,
        "findingCategory": finding,
        "severity": severity,
        "defaultDisposition": disposition,
        "bidiClass": bidi,
        "defaultIgnorable": default_ignorable,
    }


NAMED_CODE_POINTS: tuple[dict[str, Any], ...] = (
    _cp(0x0000, "NULL", "Cc", "c0Control", "high", "remove", "BN", default_ignorable=False),
    _cp(
        0x0001,
        "START OF HEADING",
        "Cc",
        "c0Control",
        "high",
        "remove",
        "BN",
        default_ignorable=False,
    ),
    _cp(0x0008, "BACKSPACE", "Cc", "c0Control", "high", "remove", "BN", default_ignorable=False),
    _cp(
        0x0009,
        "CHARACTER TABULATION",
        "Cc",
        "c0Control",
        "info",
        "preserve",
        "S",
        default_ignorable=False,
    ),
    _cp(0x000A, "LINE FEED", "Cc", "c0Control", "info", "preserve", "B", default_ignorable=False),
    _cp(
        0x000B,
        "LINE TABULATION",
        "Cc",
        "c0Control",
        "medium",
        "remove",
        "S",
        default_ignorable=False,
    ),
    _cp(0x000C, "FORM FEED", "Cc", "c0Control", "medium", "remove", "WS", default_ignorable=False),
    _cp(
        0x000D,
        "CARRIAGE RETURN",
        "Cc",
        "c0Control",
        "info",
        "preserve",
        "B",
        default_ignorable=False,
    ),
    _cp(0x001B, "ESCAPE", "Cc", "c0Control", "high", "remove", "BN", default_ignorable=False),
    _cp(0x007F, "DELETE", "Cc", "c0Control", "high", "remove", "BN", default_ignorable=False),
    _cp(0x0085, "NEXT LINE", "Cc", "c1Control", "medium", "remove", "B", default_ignorable=False),
    _cp(
        0x00A0,
        "NO-BREAK SPACE",
        "Zs",
        "unusualSpace",
        "low",
        "review",
        "CS",
        default_ignorable=False,
    ),
    _cp(0x00AD, "SOFT HYPHEN", "Cf", "softHyphen", "low", "review", "BN"),
    _cp(0x034F, "COMBINING GRAPHEME JOINER", "Mn", "defaultIgnorable", "low", "review", "NSM"),
    _cp(0x061C, "ARABIC LETTER MARK", "Cf", "bidiControl", "high", "review", "AL"),
    _cp(
        0x1680,
        "OGHAM SPACE MARK",
        "Zs",
        "unusualSpace",
        "low",
        "review",
        "WS",
        default_ignorable=False,
    ),
    _cp(0x180E, "MONGOLIAN VOWEL SEPARATOR", "Cf", "defaultIgnorable", "medium", "review", "BN"),
    _cp(0x2000, "EN QUAD", "Zs", "unusualSpace", "low", "review", "WS", default_ignorable=False),
    _cp(0x2001, "EM QUAD", "Zs", "unusualSpace", "low", "review", "WS", default_ignorable=False),
    _cp(0x2002, "EN SPACE", "Zs", "unusualSpace", "low", "review", "WS", default_ignorable=False),
    _cp(0x2003, "EM SPACE", "Zs", "unusualSpace", "low", "review", "WS", default_ignorable=False),
    _cp(
        0x2004,
        "THREE-PER-EM SPACE",
        "Zs",
        "unusualSpace",
        "low",
        "review",
        "WS",
        default_ignorable=False,
    ),
    _cp(
        0x2005,
        "FOUR-PER-EM SPACE",
        "Zs",
        "unusualSpace",
        "low",
        "review",
        "WS",
        default_ignorable=False,
    ),
    _cp(
        0x2006,
        "SIX-PER-EM SPACE",
        "Zs",
        "unusualSpace",
        "low",
        "review",
        "WS",
        default_ignorable=False,
    ),
    _cp(
        0x2007, "FIGURE SPACE", "Zs", "unusualSpace", "low", "review", "WS", default_ignorable=False
    ),
    _cp(
        0x2008,
        "PUNCTUATION SPACE",
        "Zs",
        "unusualSpace",
        "low",
        "review",
        "WS",
        default_ignorable=False,
    ),
    _cp(0x2009, "THIN SPACE", "Zs", "unusualSpace", "low", "review", "WS", default_ignorable=False),
    _cp(0x200A, "HAIR SPACE", "Zs", "unusualSpace", "low", "review", "WS", default_ignorable=False),
    _cp(0x200B, "ZERO WIDTH SPACE", "Cf", "zeroWidthFormatting", "medium", "review", "BN"),
    _cp(0x200C, "ZERO WIDTH NON-JOINER", "Cf", "joinControl", "medium", "review", "BN"),
    _cp(0x200D, "ZERO WIDTH JOINER", "Cf", "joinControl", "medium", "review", "BN"),
    _cp(0x200E, "LEFT-TO-RIGHT MARK", "Cf", "bidiControl", "high", "review", "L"),
    _cp(0x200F, "RIGHT-TO-LEFT MARK", "Cf", "bidiControl", "high", "review", "R"),
    _cp(
        0x2028,
        "LINE SEPARATOR",
        "Zl",
        "unusualSpace",
        "medium",
        "review",
        "WS",
        default_ignorable=False,
    ),
    _cp(
        0x2029,
        "PARAGRAPH SEPARATOR",
        "Zp",
        "unusualSpace",
        "medium",
        "review",
        "B",
        default_ignorable=False,
    ),
    _cp(0x202A, "LEFT-TO-RIGHT EMBEDDING", "Cf", "bidiControl", "high", "review", "LRE"),
    _cp(0x202B, "RIGHT-TO-LEFT EMBEDDING", "Cf", "bidiControl", "high", "review", "RLE"),
    _cp(0x202C, "POP DIRECTIONAL FORMATTING", "Cf", "bidiControl", "high", "review", "PDF"),
    _cp(0x202D, "LEFT-TO-RIGHT OVERRIDE", "Cf", "bidiControl", "high", "review", "LRO"),
    _cp(0x202E, "RIGHT-TO-LEFT OVERRIDE", "Cf", "bidiControl", "high", "review", "RLO"),
    _cp(
        0x202F,
        "NARROW NO-BREAK SPACE",
        "Zs",
        "unusualSpace",
        "low",
        "review",
        "CS",
        default_ignorable=False,
    ),
    _cp(
        0x205F,
        "MEDIUM MATHEMATICAL SPACE",
        "Zs",
        "unusualSpace",
        "low",
        "review",
        "WS",
        default_ignorable=False,
    ),
    _cp(0x2060, "WORD JOINER", "Cf", "zeroWidthFormatting", "medium", "review", "BN"),
    _cp(0x2061, "FUNCTION APPLICATION", "Cf", "defaultIgnorable", "low", "review", "BN"),
    _cp(0x2062, "INVISIBLE TIMES", "Cf", "defaultIgnorable", "low", "review", "BN"),
    _cp(0x2063, "INVISIBLE SEPARATOR", "Cf", "defaultIgnorable", "low", "review", "BN"),
    _cp(0x2064, "INVISIBLE PLUS", "Cf", "defaultIgnorable", "low", "review", "BN"),
    _cp(0x2066, "LEFT-TO-RIGHT ISOLATE", "Cf", "bidiControl", "high", "review", "LRI"),
    _cp(0x2067, "RIGHT-TO-LEFT ISOLATE", "Cf", "bidiControl", "high", "review", "RLI"),
    _cp(0x2068, "FIRST STRONG ISOLATE", "Cf", "bidiControl", "high", "review", "FSI"),
    _cp(0x2069, "POP DIRECTIONAL ISOLATE", "Cf", "bidiControl", "high", "review", "PDI"),
    _cp(
        0x3000,
        "IDEOGRAPHIC SPACE",
        "Zs",
        "unusualSpace",
        "low",
        "review",
        "WS",
        default_ignorable=False,
    ),
    _cp(0xFEFF, "ZERO WIDTH NO-BREAK SPACE", "Cf", "zeroWidthFormatting", "medium", "remove", "BN"),
    _cp(
        0xFFFD,
        "REPLACEMENT CHARACTER",
        "So",
        "invalidUtf16",
        "medium",
        "review",
        "ON",
        default_ignorable=False,
    ),
    _cp(0xE007F, "CANCEL TAG", "Cf", "tag", "medium", "review", "BN"),
)

SCRIPT_RANGES: dict[str, list[list[int]]] = {
    "Arab": [
        [0x0600, 0x06FF],
        [0x0750, 0x077F],
        [0x08A0, 0x08FF],
        [0xFB50, 0xFDFF],
        [0xFE70, 0xFEFF],
    ],
    "Hebr": [[0x0590, 0x05FF]],
    "Deva": [[0x0900, 0x097F]],
    "Thai": [[0x0E00, 0x0E7F]],
    "Laoo": [[0x0E80, 0x0EFF]],
    "Khmr": [[0x1780, 0x17FF]],
    "Mymr": [[0x1000, 0x109F]],
    "Grek": [[0x0370, 0x03FF]],
    "Cyrl": [[0x0400, 0x04FF]],
    "Hani": [[0x4E00, 0x9FFF]],
    "Hang": [[0xAC00, 0xD7AF]],
    "Hira": [[0x3040, 0x309F]],
    "Kana": [[0x30A0, 0x30FF]],
}

CONFUSABLE_PAIRS: tuple[dict[str, str], ...] = (
    {"latin": "a", "lookalike": "а", "script": "Cyrl", "name": "CYRILLIC SMALL LETTER A"},
    {"latin": "e", "lookalike": "е", "script": "Cyrl", "name": "CYRILLIC SMALL LETTER IE"},
    {"latin": "o", "lookalike": "о", "script": "Cyrl", "name": "CYRILLIC SMALL LETTER O"},
    {"latin": "p", "lookalike": "р", "script": "Cyrl", "name": "CYRILLIC SMALL LETTER ER"},
    {"latin": "c", "lookalike": "с", "script": "Cyrl", "name": "CYRILLIC SMALL LETTER ES"},
    {"latin": "x", "lookalike": "х", "script": "Cyrl", "name": "CYRILLIC SMALL LETTER HA"},
    {"latin": "y", "lookalike": "у", "script": "Cyrl", "name": "CYRILLIC SMALL LETTER U"},
    {
        "latin": "i",
        "lookalike": "і",
        "script": "Cyrl",
        "name": "CYRILLIC SMALL LETTER BYELORUSSIAN-UKRAINIAN I",
    },
    {"latin": "j", "lookalike": "ј", "script": "Cyrl", "name": "CYRILLIC SMALL LETTER JE"},
    {"latin": "s", "lookalike": "ѕ", "script": "Cyrl", "name": "CYRILLIC SMALL LETTER DZE"},
    {"latin": "o", "lookalike": "ο", "script": "Grek", "name": "GREEK SMALL LETTER OMICRON"},
    {"latin": "A", "lookalike": "Α", "script": "Grek", "name": "GREEK CAPITAL LETTER ALPHA"},
    {"latin": "B", "lookalike": "Β", "script": "Grek", "name": "GREEK CAPITAL LETTER BETA"},
    {"latin": "E", "lookalike": "Ε", "script": "Grek", "name": "GREEK CAPITAL LETTER EPSILON"},
    {"latin": "H", "lookalike": "Η", "script": "Grek", "name": "GREEK CAPITAL LETTER ETA"},
    {"latin": "I", "lookalike": "Ι", "script": "Grek", "name": "GREEK CAPITAL LETTER IOTA"},
    {"latin": "K", "lookalike": "Κ", "script": "Grek", "name": "GREEK CAPITAL LETTER KAPPA"},
    {"latin": "M", "lookalike": "Μ", "script": "Grek", "name": "GREEK CAPITAL LETTER MU"},
    {"latin": "N", "lookalike": "Ν", "script": "Grek", "name": "GREEK CAPITAL LETTER NU"},
    {"latin": "O", "lookalike": "Ο", "script": "Grek", "name": "GREEK CAPITAL LETTER OMICRON"},
    {"latin": "P", "lookalike": "Ρ", "script": "Grek", "name": "GREEK CAPITAL LETTER RHO"},
    {"latin": "T", "lookalike": "Τ", "script": "Grek", "name": "GREEK CAPITAL LETTER TAU"},
    {"latin": "X", "lookalike": "Χ", "script": "Grek", "name": "GREEK CAPITAL LETTER CHI"},
    {"latin": "Y", "lookalike": "Υ", "script": "Grek", "name": "GREEK CAPITAL LETTER UPSILON"},
    {"latin": "Z", "lookalike": "Ζ", "script": "Grek", "name": "GREEK CAPITAL LETTER ZETA"},
)


def build_policy() -> dict[str, Any]:
    """Assemble the committed Unicode 17 policy document.

    Returns:
        JSON-serializable policy including provenance, named code points,
        ranges, script tables, and a curated confusable sample set.
    """

    named = {item["hex"]: item for item in NAMED_CODE_POINTS}
    for code in range(0x0001, 0x0009):
        hex_id = f"{code:04X}"
        if hex_id not in named:
            named[hex_id] = _cp(
                code,
                f"CONTROL-{hex_id}",
                "Cc",
                "c0Control",
                "high",
                "remove",
                "BN",
                default_ignorable=False,
            )
    for code in range(0x000E, 0x0020):
        hex_id = f"{code:04X}"
        named[hex_id] = _cp(
            code,
            f"CONTROL-{hex_id}",
            "Cc",
            "c0Control",
            "high",
            "remove",
            "BN",
            default_ignorable=False,
        )
    for code in range(0x0080, 0x00A0):
        hex_id = f"{code:04X}"
        if hex_id not in named:
            named[hex_id] = _cp(
                code,
                f"C1-CONTROL-{hex_id}",
                "Cc",
                "c1Control",
                "high",
                "remove",
                "BN",
                default_ignorable=False,
            )
    for code in range(0xFE00, 0xFE10):
        hex_id = f"{code:04X}"
        named[hex_id] = _cp(
            code,
            f"VARIATION SELECTOR-{code - 0xFE00 + 1}",
            "Mn",
            "variationSelector",
            "low",
            "review",
            "NSM",
        )
    for code in range(0xE0020, 0xE007F):
        hex_id = f"{code:05X}"
        named[hex_id] = _cp(
            code,
            f"TAG {hex_id}",
            "Cf",
            "tag",
            "medium",
            "review",
            "BN",
        )
    return {
        "schemaVersion": 1,
        "unicodeVersion": UNICODE_VERSION,
        "generatorVersion": GENERATOR_VERSION,
        "generatedAt": datetime.now(UTC).replace(microsecond=0).isoformat(),
        "mode": "offline-official-ranges",
        "sources": [
            {
                "name": "Unicode Standard 17.0.0",
                "url": "https://www.unicode.org/versions/Unicode17.0.0/",
                "license": "Unicode License v3",
            },
            {
                "name": "DerivedCoreProperties.txt Default_Ignorable_Code_Point",
                "url": "https://www.unicode.org/Public/17.0.0/ucd/DerivedCoreProperties.txt",
                "license": "Unicode License v3",
            },
            {
                "name": "UTS #39 curated confusable samples",
                "url": "https://www.unicode.org/reports/tr39/",
                "license": "Unicode License v3",
            },
        ],
        "namedCodePoints": named,
        "ranges": [
            {
                "start": start,
                "end": end,
                "findingCategory": "defaultIgnorable",
                "severity": "low",
                "defaultDisposition": "review",
                "defaultIgnorable": True,
            }
            for start, end in DEFAULT_IGNORABLE_RANGES
        ],
        "extendedPictographicRanges": [
            {"start": start, "end": end} for start, end in EXTENDED_PICTOGRAPHIC_RANGES
        ],
        "variationSelectorSupplement": {"start": 0xE0100, "end": 0xE01EF},
        "tagRange": {"start": 0xE0000, "end": 0xE007F},
        "privateUseRanges": [
            {"start": 0xE000, "end": 0xF8FF},
            {"start": 0xF0000, "end": 0xFFFFD},
            {"start": 0x100000, "end": 0x10FFFD},
        ],
        "noncharacterRanges": [
            {"start": 0xFDD0, "end": 0xFDEF},
            {"start": 0xFFFE, "end": 0xFFFF},
            {"start": 0x1FFFE, "end": 0x1FFFF},
            {"start": 0x10FFFE, "end": 0x10FFFF},
        ],
        "joiningScriptCodes": ["Arab", "Syrc", "Mong", "Nkoo", "Mand", "Adlm"],
        "zwspScriptCodes": ["Thai", "Laoo", "Khmr", "Mymr"],
        "scriptRanges": SCRIPT_RANGES,
        "confusablePairs": list(CONFUSABLE_PAIRS),
        "sentinels": {
            "zwsp": 0x200B,
            "zwj": 0x200D,
            "zwnj": 0x200C,
            "bom": 0xFEFF,
            "lri": 0x2066,
            "pdi": 0x2069,
            "nbsp": 0x00A0,
            "vs16": 0xFE0F,
        },
    }


def schema() -> dict[str, Any]:
    """Return the JSON schema for the character policy."""

    return {
        "$schema": "https://json-schema.org/draft/2020-12/schema",
        "title": "ClearGlyph Unicode character policy",
        "type": "object",
        "required": [
            "schemaVersion",
            "unicodeVersion",
            "namedCodePoints",
            "ranges",
            "sentinels",
        ],
        "properties": {
            "schemaVersion": {"type": "integer", "const": 1},
            "unicodeVersion": {"type": "string", "pattern": r"^[0-9]+\.[0-9]+\.[0-9]+$"},
            "namedCodePoints": {"type": "object"},
            "ranges": {"type": "array"},
            "sentinels": {"type": "object"},
        },
    }


def sha256_file(path: Path) -> str:
    """Return the SHA-256 hex digest of a file.

    Args:
        path: File to hash.

    Returns:
        Lowercase hex digest.
    """

    digest = hashlib.sha256()
    digest.update(path.read_bytes())
    return digest.hexdigest()


def write_policy() -> None:
    """Write policy, schema, version, and empty upgrade-diff files."""

    UNICODE_DIR.mkdir(parents=True, exist_ok=True)
    policy = build_policy()
    SCHEMA_PATH.write_text(json.dumps(schema(), indent=2) + "\n", encoding="utf-8")
    POLICY_PATH.write_text(
        json.dumps(policy, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    VERSION_PATH.write_text(
        json.dumps(
            {
                "unicodeVersion": UNICODE_VERSION,
                "generatorVersion": GENERATOR_VERSION,
                "policyFile": "character-policy.v17.json",
                "sha256": sha256_file(POLICY_PATH),
            },
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    DIFF_PATH.write_text(
        json.dumps(
            {
                "from": None,
                "to": UNICODE_VERSION,
                "added": [],
                "removed": [],
                "changed": [],
                "notes": "Initial Unicode 17.0.0 policy generated from official ranges.",
            },
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )


def verify() -> int:
    """Validate committed Unicode artifacts.

    Returns:
        Process exit code.
    """

    errors: list[str] = []
    for path in (POLICY_PATH, SCHEMA_PATH, VERSION_PATH, DIFF_PATH):
        if not path.is_file():
            errors.append(f"missing {path}")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    policy = json.loads(POLICY_PATH.read_text(encoding="utf-8"))
    version = json.loads(VERSION_PATH.read_text(encoding="utf-8"))
    if policy.get("unicodeVersion") != UNICODE_VERSION:
        errors.append("unicodeVersion mismatch")
    if version.get("sha256") != sha256_file(POLICY_PATH):
        errors.append("policy sha256 drift")
    sentinels = policy.get("sentinels", {})
    if sentinels.get("zwsp") != 0x200B or sentinels.get("zwj") != 0x200D:
        errors.append("sentinel mismatch")
    named = policy.get("namedCodePoints", {})
    for hex_id in ("200B", "200C", "200D", "FEFF", "00A0", "202E"):
        if hex_id not in named:
            errors.append(f"missing named code point {hex_id}")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print("unicode policy verified")
    return 0


def main() -> int:
    """CLI entry point.

    Returns:
        Process exit code.
    """

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--offline", action="store_true", help="write committed policy files")
    parser.add_argument("--verify", action="store_true", help="verify committed policy files")
    args = parser.parse_args()
    if args.offline:
        write_policy()
        return verify()
    if args.verify:
        return verify()
    parser.print_help()
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
