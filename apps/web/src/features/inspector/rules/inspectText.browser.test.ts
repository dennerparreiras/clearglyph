import { describe, expect, it } from 'vitest';

import { inspectText } from './inspectText';

describe('browser inspect', () => {
  it('flags a zero-width space in the browser runtime', () => {
    const result = inspectText(`a\u200Bb`);
    expect(result.findings.length).toBeGreaterThan(0);
  });
});
