import { describe, expect, it } from 'vitest';
import * as fc from 'fast-check';

import { applyTextEdits, buildSafeCleanPlan } from './editPlanRules';
import { inspectText } from './inspectText';
import { sanitizeFilenameBase } from './filenameRules';

describe('inspectText properties', () => {
  it('never mutates arbitrary strings and stays deterministic', () => {
    fc.assert(
      fc.property(fc.string({ unit: 'binary' }), (text) => {
        const first = inspectText(text);
        const second = inspectText(text);
        expect(first).toEqual(second);
        const plan = buildSafeCleanPlan(text, first.findings);
        const cleaned = applyTextEdits(text, plan);
        const again = applyTextEdits(
          cleaned,
          buildSafeCleanPlan(cleaned, inspectText(cleaned).findings),
        );
        expect(again).toBe(cleaned);
        for (const finding of first.findings) {
          expect(finding.utf16Range.start).toBeGreaterThanOrEqual(0);
          expect(finding.utf16Range.end).toBeLessThanOrEqual(text.length);
          expect(text.slice(finding.utf16Range.start, finding.utf16Range.end)).toBe(finding.source);
        }
      }),
      { numRuns: 40 },
    );
  });

  it('filename sanitizer never emits CR/LF or path separators', () => {
    fc.assert(
      fc.property(fc.string({ unit: 'binary' }), (raw) => {
        const result = sanitizeFilenameBase(raw);
        expect(result.includes('\n')).toBe(false);
        expect(result.includes('\r')).toBe(false);
        expect(result.includes('/')).toBe(false);
        expect(result.includes('\\')).toBe(false);
        expect(result.length).toBeGreaterThan(0);
        expect(result.length).toBeLessThanOrEqual(80);
      }),
      { numRuns: 40 },
    );
  });
});
