import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { postExport } from '../../../lib/api/apiClient';
import { downloadTextFile } from '../services/downloadService';
import { InspectorWorkspace } from './InspectorWorkspace';

vi.mock('../services/downloadService', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/downloadService')>();
  return {
    ...actual,
    downloadTextFile: vi.fn(),
  };
});

vi.mock('../../../lib/api/apiClient', () => ({
  postExport: vi.fn(),
}));

describe('InspectorWorkspace', () => {
  beforeEach(() => {
    vi.mocked(downloadTextFile).mockReset();
    vi.mocked(postExport).mockReset();
    vi.mocked(postExport).mockResolvedValue(new Blob(['pk']));
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
    Object.defineProperty(navigator, 'onLine', { configurable: true, value: true });
  });

  it('inspects hidden characters, cleans, and exercises local commands', async () => {
    render(<InspectorWorkspace />);
    expect(screen.getByText(/does not prove/i)).toBeInTheDocument();
    const editor = screen.getByLabelText(/plain-text inspector|text to inspect/i);
    fireEvent.change(editor, { target: { value: `\uFEFFhello` } });
    expect(await screen.findByText(/hidden or unusual characters found/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /U\+FEFF/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Clean safely' }));
    expect((await screen.findAllByText(/no literal artifacts detected/i)).length).toBeGreaterThan(
      0,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Use marked editor' }));
    expect(screen.getByLabelText(/visible character map/i)).toBeInTheDocument();
    fireEvent.change(editor, { target: { value: 'a\r\nb  ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Normalize line endings to LF' }));
    fireEvent.click(screen.getByRole('button', { name: 'Normalize to NFC' }));
    fireEvent.click(screen.getByRole('button', { name: 'Normalize to NFKC' }));
    fireEvent.click(screen.getByRole('button', { name: 'Trim trailing whitespace' }));
    fireEvent.click(screen.getByRole('button', { name: 'Replace unusual spaces' }));
    fireEvent.click(screen.getByRole('button', { name: 'Remove bidi controls' }));
    fireEvent.click(screen.getByRole('button', { name: 'Copy current text' }));
    await waitFor(() => expect(screen.getByText(/copied to the clipboard/i)).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Redo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Restore original' }));
    fireEvent.click(screen.getByRole('button', { name: 'Download .txt' }));
    fireEvent.click(screen.getByRole('button', { name: 'Download .md' }));
    fireEvent.click(screen.getByRole('button', { name: 'Download .mdc' }));
    fireEvent.click(screen.getByRole('button', { name: 'Download Word-compatible .doc' }));
    expect(downloadTextFile).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Download .docx' }));
    expect((await screen.findAllByText(/send the current text/i)).length).toBeGreaterThan(1);
    fireEvent.click(screen.getByLabelText('Send the current text to generate this file'));
    fireEvent.click(screen.getByRole('button', { name: 'Download .pdf' }));
    await waitFor(() => expect(postExport).toHaveBeenCalled());
    fireEvent.click(screen.getByRole('button', { name: 'Clean all flagged invisible artifacts' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    fireEvent.click(screen.getByRole('button', { name: 'Clean all flagged invisible artifacts' }));
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    const clearDialog = screen.getByRole('dialog', { name: 'Clear inspector?' });
    fireEvent.click(within(clearDialog).getByRole('button', { name: 'Cancel' }));
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    fireEvent.click(
      within(screen.getByRole('dialog', { name: 'Clear inspector?' })).getByRole('button', {
        name: 'Clear',
      }),
    );
  }, 10_000);

  it('reports copy failure, export failure, and offline server exports', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    });
    Object.defineProperty(navigator, 'onLine', { configurable: true, value: false });
    vi.mocked(postExport).mockRejectedValueOnce(new Error('network'));
    render(<InspectorWorkspace />);
    const editor = screen.getByLabelText(/plain-text inspector|text to inspect/i);
    fireEvent.change(editor, { target: { value: 'hello' } });
    fireEvent.click(screen.getByRole('button', { name: 'Download .pdf' }));
    expect(
      await screen.findByText(/server formats need a network connection/i),
    ).toBeInTheDocument();
    window.dispatchEvent(new Event('online'));
    fireEvent.click(screen.getByRole('button', { name: 'Copy current text' }));
    expect(await screen.findByText(/clipboard is unavailable/i)).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Send the current text to generate this file'));
    fireEvent.click(screen.getByRole('button', { name: 'Download .docx' }));
    expect(await screen.findByText(/export failed/i)).toBeInTheDocument();
  });
});
