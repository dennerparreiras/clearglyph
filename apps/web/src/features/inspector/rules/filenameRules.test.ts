import { describe, expect, it } from 'vitest';

import cases from '@shared/contracts/filename-cases.json';

import { sanitizeFilenameBase } from './filenameRules';

describe('filename contract', () => {
  it('matches shared Python/TypeScript fixtures', () => {
    for (const item of cases.cases) {
      expect(sanitizeFilenameBase(item.input)).toBe(item.expectedBase);
    }
  });
});
