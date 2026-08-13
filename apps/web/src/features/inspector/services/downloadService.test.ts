import { describe, expect, it, vi } from 'vitest';

import { copyText } from './clipboardService';
import { buildWordCompatibleHtml, downloadTextFile } from './downloadService';

describe('clipboardService', () => {
  it('reports copied when the clipboard API succeeds', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
    await expect(copyText('Hello')).resolves.toBe('copied');
  });

  it('reports failed when the clipboard API is missing', async () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
    await expect(copyText('Hello')).resolves.toBe('failed');
  });
});

describe('downloadService', () => {
  it('escapes HTML for the Word-compatible container', () => {
    const html = buildWordCompatibleHtml('<hi>&"\n');
    expect(html).toContain('&lt;hi&gt;');
    expect(html).toContain('&amp;');
    expect(html).toContain('&quot;');
    expect(html).toContain('<br>');
    expect(html).not.toContain('<hi>');
  });

  it('creates and revokes a blob URL', () => {
    const click = vi.fn();
    HTMLAnchorElement.prototype.click = click;
    downloadTextFile({ text: 'Hello', filename: 'notes.txt', mimeType: 'text/plain' });
    expect(click).toHaveBeenCalled();
  });
});
