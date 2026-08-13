import { describe, expect, it } from 'vitest';

import { canRunCommand } from './commandPreconditionRules';
import { describeFinding } from './describeFinding';
import {
  applyTextEdits,
  buildRemoveBidiPlan,
  buildRemoveSelectedPlan,
  buildReplaceSpacesPlan,
  buildSafeCleanPlan,
  buildStrictCleanPlan,
  OverlappingEditError,
  StaleInspectionError,
} from './editPlanRules';
import { classifyScalar, codePointLabel } from './classifyRules';
import { applyContextRules } from './contextRules';
import { defaultTimestampedBase, sanitizeFilenameBase } from './filenameRules';
import { inspectText } from './inspectText';
import { resolveSupportedLocale } from './localeRules';
import {
  cacheStrategyForRequest,
  isAllowedPreferenceKey,
  isLocalExportFormat,
  isServerExportFormat,
} from './privacyCacheRules';
import {
  normalizeLineEndingsToLf,
  normalizeToNfc,
  normalizeToNfkc,
  trimTrailingWhitespace,
} from './transformRules';
import { decodeCodeUnits, graphemeIndexByUtf16 } from './utf16Rules';
import {
  formatCodePoint,
  getCharacterPolicy,
  inRanges,
  isJoiningScript,
  isZwspScript,
  scriptForCodePoint,
} from './unicodePolicy';
import { WORKER_PROTOCOL_VERSION } from '../workers/protocol';
import { handleInspectRequest } from '../workers/inspectMessageHandler';

describe('command preconditions', () => {
  it('enables safe clean only for removable findings', () => {
    const inspection = inspectText(`\uFEFFhello`);
    expect(canRunCommand('safeClean', `\uFEFFhello`, '', inspection, [], false, false)).toBe(true);
    expect(canRunCommand('safeClean', 'hello', '', inspectText('hello'), [], false, false)).toBe(
      false,
    );
    expect(canRunCommand('copy', 'a', '', inspection, [], true, true)).toBe(true);
    expect(canRunCommand('copy', '', '', inspection, [], false, false)).toBe(false);
    expect(canRunCommand('undo', 'a', 'a', inspection, [], true, false)).toBe(true);
    expect(canRunCommand('undo', 'a', 'a', inspection, [], false, false)).toBe(false);
    expect(canRunCommand('redo', 'a', 'a', inspection, [], false, true)).toBe(true);
    expect(canRunCommand('clear', 'a', '', inspection, [], false, false)).toBe(true);
    expect(canRunCommand('restore', 'b', 'a', inspection, [], false, false)).toBe(true);
    expect(canRunCommand('restore', 'a', 'a', inspection, [], false, false)).toBe(false);
    expect(canRunCommand('normalizeLf', 'a\r\nb', '', inspection, [], false, false)).toBe(true);
    expect(canRunCommand('normalizeLf', 'a\nb', '', inspection, [], false, false)).toBe(false);
    expect(canRunCommand('normalizeNfc', '\u0065\u0301', '', inspection, [], false, false)).toBe(
      true,
    );
    expect(canRunCommand('normalizeNfkc', '\uFB01', '', inspection, [], false, false)).toBe(true);
    expect(canRunCommand('trimTrailing', 'ab  ', '', inspection, [], false, false)).toBe(true);
    const spaces = inspectText('a\u00A0b');
    expect(
      canRunCommand('replaceSpaces', 'a\u00A0b', '', spaces, spaces.findings, false, false),
    ).toBe(true);
    expect(canRunCommand('replaceSpaces', 'ab', '', inspectText('ab'), [], false, false)).toBe(
      false,
    );
    const bidi = inspectText('a\u202Eb');
    expect(canRunCommand('removeBidi', 'a\u202Eb', '', bidi, bidi.findings, false, false)).toBe(
      true,
    );
    expect(canRunCommand('removeBidi', 'ab', '', inspectText('ab'), [], false, false)).toBe(false);
    expect(canRunCommand('strictClean', 'a\u202Eb', '', bidi, [], false, false)).toBe(true);
    expect(
      canRunCommand('strictClean', 'paypal', '', inspectText('paypal'), [], false, false),
    ).toBe(false);
    expect(
      canRunCommand('removeSelected', 'a', '', inspection, inspection.findings, false, false),
    ).toBe(true);
    expect(canRunCommand('removeSelected', 'a', '', inspection, [], false, false)).toBe(false);
  });
});

describe('transforms', () => {
  it('normalizes line endings, NFC/NFKC, and trailing spaces', () => {
    expect(normalizeLineEndingsToLf('a\r\nb\rc')).toBe('a\nb\nc');
    expect(normalizeToNfc('\u0065\u0301')).toBe('é');
    expect(normalizeToNfkc('\uFB01')).not.toBe('\uFB01');
    expect(trimTrailingWhitespace('a  \nb\t')).toBe('a\nb');
  });
});

describe('privacy cache rules', () => {
  it('keeps server exports and non-GET traffic off the app-shell cache', () => {
    expect(isLocalExportFormat('txt')).toBe(true);
    expect(isLocalExportFormat('pdf')).toBe(false);
    expect(isServerExportFormat('pdf')).toBe(true);
    expect(isServerExportFormat('md')).toBe(false);
    expect(cacheStrategyForRequest('POST', '/api/exports/pdf')).toBe('NetworkOnly');
    expect(cacheStrategyForRequest('GET', '/api/health')).toBe('NetworkOnly');
    expect(cacheStrategyForRequest('GET', '/')).toBe('AppShell');
    expect(isAllowedPreferenceKey('cg.theme')).toBe(true);
    expect(isAllowedPreferenceKey('cg.text')).toBe(false);
  });
});

describe('worker protocol', () => {
  it('pins a numeric protocol version and handles inspect messages', () => {
    expect(WORKER_PROTOCOL_VERSION).toBe(1);
    expect(handleInspectRequest({ type: 'ping' })).toBeNull();
    expect(handleInspectRequest(null)).toBeNull();
    const result = handleInspectRequest({
      type: 'inspect',
      protocolVersion: WORKER_PROTOCOL_VERSION,
      revision: 3,
      text: '\uFEFF',
    });
    expect(result?.type).toBe('result');
    const failed = handleInspectRequest(
      { type: 'inspect', protocolVersion: WORKER_PROTOCOL_VERSION, revision: 1, text: 'x' },
      () => {
        throw new Error('boom');
      },
    );
    expect(failed).toEqual({
      type: 'error',
      protocolVersion: WORKER_PROTOCOL_VERSION,
      revision: 1,
      code: 'inspect_failed',
    });
  });
});

describe('describeFinding and classification', () => {
  it('names known code points and classifies remaining policy branches', () => {
    const inspection = inspectText('\uFEFF');
    const finding = inspection.findings[0];
    expect(finding).toBeDefined();
    if (!finding) {
      return;
    }
    expect(describeFinding(finding).unicodeName.length).toBeGreaterThan(0);
    expect(describeFinding({ ...finding, codePoints: [] }).unicodeName).toBe('UNKNOWN CHARACTER');
    expect(classifyScalar(0xd800, true)?.category).toBe('invalidUtf16');
    expect(classifyScalar(0x0041, false)).toBeNull();
    expect(classifyScalar(0xe0100, false)?.category).toBe('variationSelector');
    expect(classifyScalar(0xe0000, false)?.category).toBe('tag');
    expect(classifyScalar(0x115f, false)?.category).toBe('defaultIgnorable');
    expect(codePointLabel(0x200b)).toBe('U+200B');
    expect(formatCodePoint(0x1f600)).toBe('U+1F600');
    expect(inspectText('\uE000').findings[0]?.category).toBe('privateUse');
    expect(inspectText('\uFFFF').findings[0]?.category).toBe('noncharacter');
    expect(inspectText('\u00AD').findings[0]?.category).toBe('softHyphen');
    expect(inspectText('\u0085').findings[0]?.category).toBe('c1Control');
    expect(inspectText('\t').findings[0]?.reasonCode).toBe('permitted_break');
    expect(inspectText('\uFE00').findings[0]?.reasonCode).toBe('variation_orphan');
    expect(inspectText('\u{E0067}').findings[0]?.reasonCode).toBe('tag_orphan');
    expect(getCharacterPolicy().unicodeVersion).toBe('17.0.0');
    expect(inRanges(1, [{ start: 10, end: 20 }])).toBe(false);
    expect(scriptForCodePoint(0x0041)).toBeNull();
    expect(isJoiningScript(null)).toBe(false);
    expect(isZwspScript(null)).toBe(false);
  });
});

describe('context rules', () => {
  it('preserves tag sequences and ignores joiners without findings', () => {
    const flag = '\u{1F3F4}\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}';
    const inspection = inspectText(flag);
    const tags = inspection.findings.filter((finding) => finding.category === 'tag');
    expect(tags.length).toBeGreaterThan(0);
    expect(tags.every((finding) => finding.safeDisposition === 'preserve')).toBe(true);
    const incomplete = inspectText('\u{1F3F4}\u{E0067}');
    expect(incomplete.findings.some((finding) => finding.reasonCode === 'tag_orphan')).toBe(true);
    const units = decodeCodeUnits('👨\u200D👩');
    expect(applyContextRules(units, [])).toEqual([]);
    const leadingJoiner = inspectText('\u200D👩');
    expect(leadingJoiner.findings[0]?.safeDisposition).not.toBe('preserve');
    const trailingJoiner = inspectText('👨\u200D');
    expect(trailingJoiner.findings[0]?.safeDisposition).not.toBe('preserve');
    const unpairedVs = inspectText(`${String.fromCharCode(0xd800)}\uFE0F`);
    expect(unpairedVs.findings.some((finding) => finding.reasonCode === 'variation_orphan')).toBe(
      true,
    );
    const unmatchedPdf = inspectText('\u202C');
    expect(unmatchedPdf.findings[0]?.reasonCode).toBe('bidi_malformed');
    const unmatchedPdi = inspectText('\u2069');
    expect(unmatchedPdi.findings[0]?.reasonCode).toBe('bidi_malformed');
    const validEmbed = inspectText('\u202Aabc\u202C');
    expect(
      validEmbed.findings.every((finding) => finding.reasonCode === 'bidi_valid_structure'),
    ).toBe(true);
  });
});

describe('edit plans', () => {
  it('replaces unusual spaces and removes bidi controls', () => {
    const spaced = 'a\u00A0b';
    const spacedInspection = inspectText(spaced);
    expect(applyTextEdits(spaced, buildReplaceSpacesPlan(spaced, spacedInspection.findings))).toBe(
      'a b',
    );
    const bidi = 'a\u202Eb';
    const bidiInspection = inspectText(bidi);
    const removed = applyTextEdits(bidi, buildRemoveBidiPlan(bidi, bidiInspection.findings));
    expect(removed.includes('\u202E')).toBe(false);
    const selected = applyTextEdits(bidi, buildRemoveSelectedPlan(bidi, bidiInspection.findings));
    expect(selected.includes('\u202E')).toBe(false);
    const strict = applyTextEdits(
      '\uFEFFx',
      buildStrictCleanPlan('\uFEFFx', inspectText('\uFEFFx').findings),
    );
    expect(strict).toBe('x');
    expect(buildSafeCleanPlan('hello', inspectText('hello').findings).edits).toHaveLength(0);
  });

  it('rejects stale and overlapping edits', () => {
    expect(() =>
      applyTextEdits('xy', {
        mode: 'safe',
        policyVersion: '17.0.0',
        edits: [
          {
            utf16Range: { start: 0, end: 1 },
            source: 'a',
            replacement: '',
            findingId: 'a',
            protectedContext: false,
          },
        ],
      }),
    ).toThrow(StaleInspectionError);
    expect(() =>
      applyTextEdits('abcd', {
        mode: 'safe',
        policyVersion: '17.0.0',
        edits: [
          {
            utf16Range: { start: 0, end: 2 },
            source: 'ab',
            replacement: '',
            findingId: 'a',
            protectedContext: false,
          },
          {
            utf16Range: { start: 1, end: 3 },
            source: 'bc',
            replacement: '',
            findingId: 'b',
            protectedContext: false,
          },
        ],
      }),
    ).toThrow(OverlappingEditError);
    expect(() =>
      applyTextEdits('a', {
        mode: 'safe',
        policyVersion: '17.0.0',
        edits: [
          {
            utf16Range: { start: 0, end: 99 },
            source: 'a',
            replacement: '',
            findingId: 'a',
            protectedContext: false,
          },
        ],
      }),
    ).toThrow(StaleInspectionError);
    const staleFinding = inspectText('\uFEFF').findings[0];
    expect(staleFinding).toBeDefined();
    if (!staleFinding) {
      return;
    }
    expect(() => buildSafeCleanPlan('hello', [staleFinding])).toThrow(StaleInspectionError);
  });
});

describe('timestamped filenames and locales', () => {
  it('formats valid timestamps and falls back otherwise', () => {
    expect(defaultTimestampedBase('2026-08-12T21:33:00.000Z')).toBe(
      'clearglyph-cleaned-20260812-213300',
    );
    expect(defaultTimestampedBase('not-a-date')).toBe('clearglyph-cleaned');
    expect(sanitizeFilenameBase('   ')).toBe('clearglyph-cleaned');
    expect(sanitizeFilenameBase('COM1')).toBe('file-com1');
    expect(resolveSupportedLocale('pt-BR')).toBe('pt-BR');
    expect(resolveSupportedLocale('es-MX')).toBe('es');
    expect(resolveSupportedLocale('fr')).toBe('en');
  });
});

describe('utf16 decoding', () => {
  it('tracks CRLF lines and grapheme indexes', () => {
    const units = decodeCodeUnits('a\r\nb');
    expect(units[units.length - 1]?.line).toBe(2);
    const graphemes = graphemeIndexByUtf16('é');
    expect(graphemes).not.toBeNull();
    expect(graphemes?.[0]).toBe(0);
  });
});
