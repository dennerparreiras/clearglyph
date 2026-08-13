import { describe, expect, it, vi } from 'vitest';

import { ApiClientError, postExport } from './apiClient';

describe('apiClient', () => {
  it('returns a blob for successful exports', async () => {
    const blob = new Blob(['pk'], { type: 'application/pdf' });
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        blob: async () => blob,
      }),
    );
    const result = await postExport(
      '/api/exports/pdf',
      { text: 'Hello', filenameBase: 'notes', locale: 'en' },
      new AbortController().signal,
    );
    expect(result).toBe(blob);
    vi.unstubAllGlobals();
  });

  it('parses problem details without echoing payload text', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 422,
        json: async () => ({
          code: 'unsupported_pdf_glyphs',
          title: 'PDF cannot represent every character',
          detail: 'Download .txt or .docx instead.',
          correlationId: 'abc',
          unsupportedCodePoints: ['U+1F600'],
        }),
      }),
    );
    await expect(
      postExport(
        '/api/exports/pdf',
        { text: 'secret-fixture', filenameBase: 'x', locale: 'en' },
        new AbortController().signal,
      ),
    ).rejects.toMatchObject({
      status: 422,
      problem: { code: 'unsupported_pdf_glyphs' },
    });
    vi.unstubAllGlobals();
  });

  it('handles non-JSON error bodies', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => {
          throw new Error('no json');
        },
      }),
    );
    try {
      await postExport(
        '/api/exports/docx',
        { text: 'Hello', filenameBase: 'x', locale: 'en' },
        new AbortController().signal,
      );
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(ApiClientError);
      expect((error as ApiClientError).problem).toBeNull();
    }
    vi.unstubAllGlobals();
  });
});
