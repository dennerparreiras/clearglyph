import { describe, expect, it } from 'vitest';

import { initialInspectorState, inspectorReducer, selectedFinding } from './inspectorReducer';

describe('inspectorReducer', () => {
  it('does not record analysis-only inspection in undo history', () => {
    const withText = inspectorReducer(initialInspectorState, { type: 'setText', text: 'a' });
    const inspected = inspectorReducer(withText, {
      type: 'setInspection',
      revision: withText.revision,
      inspection: {
        findings: [],
        counts: {
          zeroWidthFormatting: 0,
          joinControl: 0,
          bidiControl: 0,
          variationSelector: 0,
          tag: 0,
          softHyphen: 0,
          c0Control: 0,
          c1Control: 0,
          unusualSpace: 0,
          defaultIgnorable: 0,
          invalidUtf16: 0,
          privateUse: 0,
          noncharacter: 0,
          confusable: 0,
        },
        unicodeVersion: '17.0.0',
        inputMetrics: {
          utf16Length: 1,
          scalarCount: 1,
          graphemeCount: 1,
          lineCount: 1,
          byteLengthUtf8: 1,
        },
      },
    });
    expect(inspected.past).toEqual([]);
  });

  it('covers restore, clear, fallback, privacy, and selection', () => {
    const committed = inspectorReducer(initialInspectorState, {
      type: 'setText',
      text: 'hello',
    });
    const next = inspectorReducer(committed, { type: 'commitText', text: 'hello!' });
    const undone = inspectorReducer(next, { type: 'undo' });
    expect(undone.currentText).toBe('hello');
    const redone = inspectorReducer(undone, { type: 'redo' });
    expect(redone.currentText).toBe('hello!');
    const restored = inspectorReducer(committed, { type: 'restore' });
    expect(restored.currentText).toBe('hello');
    const cleared = inspectorReducer(committed, { type: 'clear' });
    expect(cleared.currentText).toBe('');
    const toggled = inspectorReducer(initialInspectorState, { type: 'toggleFallback' });
    expect(toggled.fallbackEditor).toBe(false);
    const privacy = inspectorReducer(initialInspectorState, {
      type: 'setExportPrivacyAcknowledged',
      acknowledged: true,
    });
    expect(privacy.exportPrivacyAcknowledged).toBe(true);
    const privacyRevoked = inspectorReducer(privacy, {
      type: 'setExportPrivacyAcknowledged',
      acknowledged: false,
    });
    expect(privacyRevoked.exportPrivacyAcknowledged).toBe(false);
    const status = inspectorReducer(initialInspectorState, { type: 'setStatus', message: 'ok' });
    expect(status.statusMessage).toBe('ok');
    const strict = inspectorReducer(initialInspectorState, { type: 'setStrictOpen', open: true });
    expect(strict.strictOpen).toBe(true);
    const clearOpen = inspectorReducer(initialInspectorState, {
      type: 'setClearOpen',
      open: true,
    });
    expect(clearOpen.clearOpen).toBe(true);
    const selected = inspectorReducer(initialInspectorState, {
      type: 'selectFinding',
      id: 'missing',
    });
    expect(selectedFinding(selected)).toBeNull();
    const same = inspectorReducer(committed, { type: 'commitText', text: 'hello' });
    expect(same).toBe(committed);
    const withInspection = inspectorReducer(committed, {
      type: 'setInspection',
      revision: committed.revision,
      inspection: {
        findings: [
          {
            id: 'f-0',
            category: 'zeroWidthFormatting',
            severity: 'high',
            safeDisposition: 'remove',
            reasonCode: 'bom_signature',
            utf16Range: { start: 0, end: 1 },
            codePointIndex: 0,
            graphemeIndex: 0,
            line: 1,
            column: 1,
            codePoints: ['U+FEFF'],
            source: '\uFEFF',
            confidence: 'high',
            protectedContext: false,
          },
        ],
        counts: {
          zeroWidthFormatting: 1,
          joinControl: 0,
          bidiControl: 0,
          variationSelector: 0,
          tag: 0,
          softHyphen: 0,
          c0Control: 0,
          c1Control: 0,
          unusualSpace: 0,
          defaultIgnorable: 0,
          invalidUtf16: 0,
          privateUse: 0,
          noncharacter: 0,
          confusable: 0,
        },
        unicodeVersion: '17.0.0',
        inputMetrics: {
          utf16Length: 1,
          scalarCount: 1,
          graphemeCount: 1,
          lineCount: 1,
          byteLengthUtf8: 3,
        },
      },
    });
    const chosen = inspectorReducer(withInspection, { type: 'selectFinding', id: 'f-0' });
    expect(selectedFinding(chosen)?.id).toBe('f-0');
    const missed = inspectorReducer(withInspection, { type: 'selectFinding', id: 'other' });
    expect(selectedFinding(missed)).toBeNull();
    const undoneEmpty = inspectorReducer(initialInspectorState, { type: 'undo' });
    expect(undoneEmpty).toBe(initialInspectorState);
    const redoneEmpty = inspectorReducer(initialInspectorState, { type: 'redo' });
    expect(redoneEmpty).toBe(initialInspectorState);
    const stale = inspectorReducer(initialInspectorState, {
      type: 'setInspection',
      revision: 99,
      inspection: {
        findings: [],
        counts: {
          zeroWidthFormatting: 0,
          joinControl: 0,
          bidiControl: 0,
          variationSelector: 0,
          tag: 0,
          softHyphen: 0,
          c0Control: 0,
          c1Control: 0,
          unusualSpace: 0,
          defaultIgnorable: 0,
          invalidUtf16: 0,
          privateUse: 0,
          noncharacter: 0,
          confusable: 0,
        },
        unicodeVersion: '17.0.0',
        inputMetrics: {
          utf16Length: 0,
          scalarCount: 0,
          graphemeCount: 0,
          lineCount: 1,
          byteLengthUtf8: 0,
        },
      },
    });
    expect(stale.inspection).toBeNull();
  });

  it('preserves the pasted source as the restore baseline after transformations', () => {
    const typed = inspectorReducer(initialInspectorState, {
      type: 'setText',
      text: '\uFEFFhello',
    });
    const cleaned = inspectorReducer(typed, { type: 'commitText', text: 'hello' });
    const restored = inspectorReducer(cleaned, { type: 'restore' });

    expect(typed.originalText).toBe('\uFEFFhello');
    expect(cleaned.originalText).toBe('\uFEFFhello');
    expect(restored.currentText).toBe('\uFEFFhello');
  });
});
