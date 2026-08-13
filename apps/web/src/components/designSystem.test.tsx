import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { CgAppShell } from './cgAppShell';
import { CgButton } from './cgButton';
import { CgCleaningModeSelector } from './cgCleaningModeSelector';
import { CgDiffPreviewDialog } from './cgDiffPreviewDialog';
import { CgDisclosure } from './cgDisclosure';
import { CgExportMenu } from './cgExportMenu';
import { CgFindingDetails } from './cgFindingDetails';
import { CgFindingList } from './cgFindingList';
import { CgFindingMarker } from './cgFindingMarker';
import { CgFindingsSummary } from './cgFindingsSummary';
import { CgFooter } from './cgFooter';
import { CgHeader } from './cgHeader';
import { CgHero } from './cgHero';
import { CgIconButton } from './cgIconButton';
import { CgInspectorToolbar } from './cgInspectorToolbar';
import { CgLanguageSelector } from './cgLanguageSelector';
import { CgOfflineBanner } from './cgOfflineBanner';
import { CgPrivacyNotice } from './cgPrivacyNotice';
import { CgRiskBadge } from './cgRiskBadge';
import { CgTextInspector } from './cgTextInspector';
import { CgThemeToggle } from './cgThemeToggle';
import { CgToast } from './cgToast';
import { CgUpdatePrompt } from './cgUpdatePrompt';
import { CgVisuallyHidden } from './cgVisuallyHidden';

describe('design system packages', () => {
  it('renders landmarks, skip link, and privacy claims', async () => {
    const user = userEvent.setup();
    const onLocale = vi.fn();
    const onTheme = vi.fn();
    render(
      <CgAppShell
        banner={<CgOfflineBanner offline />}
        header={
          <CgHeader
            tools={
              <>
                <CgLanguageSelector value="en" onChange={onLocale} />
                <CgThemeToggle theme="light" onChange={onTheme} />
              </>
            }
          />
        }
        footer={<CgFooter />}
      >
        <CgHero />
        <CgPrivacyNotice />
        <CgVisuallyHidden>Hidden label</CgVisuallyHidden>
      </CgAppShell>,
    );
    expect(screen.getByRole('link', { name: 'Skip to inspector' })).toHaveAttribute(
      'href',
      '#inspector',
    );
    expect(screen.getByRole('heading', { name: 'See every character.' })).toBeInTheDocument();
    expect(screen.getByText(/does not prove/i)).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/offline/i);
    await user.selectOptions(screen.getByLabelText('Language'), 'es');
    expect(onLocale).toHaveBeenCalledWith('es');
    await user.click(screen.getByRole('button', { name: /theme/i }));
    expect(onTheme).toHaveBeenCalledWith('dark');
  });

  it('hides optional banners when idle', () => {
    const { container } = render(
      <>
        <CgOfflineBanner offline={false} />
        <CgUpdatePrompt available={false} onReload={() => undefined} onDismiss={() => undefined} />
        <CgToast message="" />
      </>,
    );
    expect(container.querySelector('.cg-offline-banner')).toBeNull();
    expect(container.querySelector('.cg-update-prompt')).toBeNull();
  });

  it('supports inspector widgets, dialogs, and export actions', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onSelect = vi.fn();
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    const onExport = vi.fn();
    const onReload = vi.fn();
    const onDismiss = vi.fn();
    const onMode = vi.fn();
    render(
      <>
        <CgButton className="extra" variant="primary">
          Go
        </CgButton>
        <CgIconButton className="extra" label="Undo" />
        <CgTextInspector
          value="abc"
          onChange={onChange}
          findingCount={1}
          selectedId="f1"
          fallback
          describedBy="help"
        />
        <CgInspectorToolbar
          label="Commands"
          actions={[
            { id: 'safe', label: 'Clean safely', variant: 'primary', onClick: () => undefined },
          ]}
        />
        <CgCleaningModeSelector
          value="safe"
          onChange={onMode}
          legend="Mode"
          safeLabel="Safe"
          strictLabel="Strict"
        />
        <CgFindingsSummary
          title="Summary"
          emptyLabel="None"
          items={[
            { id: 'hidden', label: 'Hidden', count: 2 },
            { id: 'empty', label: 'Empty', count: 0 },
          ]}
        />
        <CgFindingsSummary title="Empty summary" emptyLabel="None" items={[]} />
        <CgFindingList
          title="Findings"
          selectedId="a"
          onSelect={onSelect}
          items={[
            { id: 'a', label: 'U+200B', meta: '1:1' },
            { id: 'b', label: 'U+200C', meta: '1:2' },
          ]}
        />
        <CgFindingDetails title="Details" emptyLabel="Pick one" rows={[]} />
        <CgFindingDetails
          title="Selected"
          emptyLabel="Pick one"
          rows={[{ label: 'Code point', value: 'U+200B' }]}
        />
        <CgFindingMarker label="ZWSP" title="U+200B ZERO WIDTH SPACE" />
        <CgRiskBadge severity="high" label="High" />
        <CgDiffPreviewDialog
          open
          title="Review"
          body="Confirm"
          confirmLabel="Confirm"
          cancelLabel="Cancel"
          onConfirm={onConfirm}
          onCancel={onCancel}
          changes={[{ id: '1', label: 'Remove ZWSP' }]}
        />
        <CgDiffPreviewDialog
          open={false}
          title="Closed"
          body="Hidden"
          confirmLabel="Confirm"
          cancelLabel="Cancel"
          onConfirm={onConfirm}
          onCancel={onCancel}
          changes={[]}
        />
        <CgExportMenu
          title="Export"
          items={[
            { id: 'txt', label: 'Download .txt', onSelect: onExport },
            {
              id: 'doc',
              label: 'Download .doc',
              description: 'HTML container',
              onSelect: onExport,
            },
            { id: 'pdf', label: 'Download .pdf', disabled: true, onSelect: onExport },
          ]}
        />
        <CgDisclosure title="More">
          <p>Details</p>
        </CgDisclosure>
        <CgUpdatePrompt available onReload={onReload} onDismiss={onDismiss} />
        <CgToast message="Copied" politeness="assertive" />
        <CgThemeToggle theme="dark" onChange={() => undefined} />
      </>,
    );
    await user.type(screen.getByLabelText('Plain-text inspector'), 'z');
    expect(onChange).toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'U+200C 1:2' }));
    expect(onSelect).toHaveBeenCalledWith('b');
    await user.click(screen.getByRole('button', { name: 'Confirm' }));
    expect(onConfirm).toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onCancel).toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Download .txt' }));
    expect(onExport).toHaveBeenCalled();
    await user.click(screen.getByRole('radio', { name: 'Strict' }));
    expect(onMode).toHaveBeenCalledWith('strict');
    await user.click(screen.getByRole('button', { name: /reload/i }));
    expect(onReload).toHaveBeenCalled();
    expect(screen.getByText('Hidden: 2')).toBeInTheDocument();
    expect(screen.getByText('None')).toBeInTheDocument();
    expect(screen.getByText('Pick one')).toBeInTheDocument();
    expect(screen.getAllByText('U+200B').length).toBeGreaterThan(0);
  });
});
