import { describe, expect, it } from 'vitest';

import {
  cacheStrategyForRequest,
  isLocalExportFormat,
  isServerExportFormat,
} from './privacyCacheRules';

describe('privacyCacheRules', () => {
  it('keeps document POSTs network-only', () => {
    expect(cacheStrategyForRequest('POST', '/api/exports/pdf')).toBe('NetworkOnly');
    expect(isLocalExportFormat('txt')).toBe(true);
    expect(isServerExportFormat('pdf')).toBe(true);
  });
});
