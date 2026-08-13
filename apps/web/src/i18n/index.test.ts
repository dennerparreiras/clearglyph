import { describe, expect, it } from 'vitest';

import { initI18n, i18n } from './index';

describe('i18n', () => {
  it('initializes English as the default locale', async () => {
    await initI18n();
    expect(i18n.t('app.name')).toBe('ClearGlyph');
    expect(i18n.t('privacy.summary')).toMatch(/does not prove/i);
  });
});
