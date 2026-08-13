import { useEffect, useReducer, useState, type ReactElement } from 'react';
import { useTranslation } from 'react-i18next';

import { CgButton } from '../../../components/cgButton';
import {
  CgCleaningModeSelector,
  type CleaningMode,
} from '../../../components/cgCleaningModeSelector';
import { CgDiffPreviewDialog } from '../../../components/cgDiffPreviewDialog';
import { CgDisclosure } from '../../../components/cgDisclosure';
import { CgExportMenu } from '../../../components/cgExportMenu';
import { CgFindingDetails } from '../../../components/cgFindingDetails';
import { CgFindingList } from '../../../components/cgFindingList';
import { CgFindingsSummary } from '../../../components/cgFindingsSummary';
import { CgInspectorToolbar } from '../../../components/cgInspectorToolbar';
import { CgPrivacyNotice } from '../../../components/cgPrivacyNotice';
import { CgTextInspector } from '../../../components/cgTextInspector';
import { CgToast } from '../../../components/cgToast';
import { postExport } from '../../../lib/api/apiClient';
import './InspectorWorkspace.scss';
import { FINDING_CATEGORIES } from '../types';
import { canRunCommand } from '../rules/commandPreconditionRules';
import { describeFinding } from '../rules/describeFinding';
import {
  applyTextEdits,
  buildRemoveBidiPlan,
  buildReplaceSpacesPlan,
  buildSafeCleanPlan,
  buildStrictCleanPlan,
} from '../rules/editPlanRules';
import { defaultTimestampedBase, sanitizeFilenameBase } from '../rules/filenameRules';
import { inspectText } from '../rules/inspectText';
import { resolveSupportedLocale } from '../rules/localeRules';
import { isServerExportFormat } from '../rules/privacyCacheRules';
import {
  normalizeLineEndingsToLf,
  normalizeToNfc,
  normalizeToNfkc,
  trimTrailingWhitespace,
} from '../rules/transformRules';
import { copyText } from '../services/clipboardService';
import { buildWordCompatibleHtml, downloadTextFile } from '../services/downloadService';
import {
  initialInspectorState,
  inspectorReducer,
  selectedFinding,
} from '../state/inspectorReducer';

/**
 * Primary inspector workspace. Routes stay thin; this feature owns composition.
 *
 * @returns The inspect/clean/copy/export journey.
 */
export function InspectorWorkspace(): ReactElement {
  const { t, i18n } = useTranslation();
  const [state, dispatch] = useReducer(inspectorReducer, initialInspectorState);
  const [mode, setMode] = useState<CleaningMode>('safe');
  const [offline, setOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const onOffline = (): void => setOffline(true);
    const onOnline = (): void => setOffline(false);
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  useEffect(() => {
    const revision = state.revision;
    const inspection = inspectText(state.currentText);
    dispatch({ type: 'setInspection', inspection, revision });
  }, [state.currentText, state.revision]);

  const inspection = state.inspection;
  const selected = selectedFinding(state);
  const findings = inspection?.findings ?? [];
  const locale = resolveSupportedLocale(i18n.language);
  const canUndo = state.past.length > 0;
  const canRedo = state.future.length > 0;

  const commit = (text: string): void => {
    dispatch({ type: 'commitText', text });
  };

  const runSafe = (): void => {
    if (!inspection) {
      return;
    }
    const plan = buildSafeCleanPlan(state.currentText, inspection.findings);
    if (plan.edits.length === 0) {
      dispatch({ type: 'setStatus', message: t('inspector.noSafeChanges') });
      return;
    }
    commit(applyTextEdits(state.currentText, plan));
  };

  const runStrict = (): void => {
    if (!inspection) {
      return;
    }
    const plan = buildStrictCleanPlan(state.currentText, inspection.findings);
    commit(applyTextEdits(state.currentText, plan));
    dispatch({ type: 'setStrictOpen', open: false });
  };

  const downloadLocal = (extension: 'txt' | 'md' | 'mdc' | 'doc'): void => {
    const base = sanitizeFilenameBase(defaultTimestampedBase(new Date().toISOString()));
    const filename = `${base}.${extension}`;
    if (extension === 'doc') {
      downloadTextFile({
        text: buildWordCompatibleHtml(state.currentText),
        filename,
        mimeType: 'application/msword',
      });
      return;
    }
    downloadTextFile({
      text: state.currentText,
      filename,
      mimeType: 'text/plain;charset=utf-8',
    });
  };

  const downloadServer = async (format: 'docx' | 'pdf'): Promise<void> => {
    if (offline) {
      dispatch({ type: 'setStatus', message: t('privacy.offlineServer') });
      return;
    }
    if (!state.exportPrivacyAcknowledged) {
      dispatch({ type: 'setStatus', message: t('privacy.acknowledge') });
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 25000);
    try {
      const blob = await postExport(
        format === 'docx' ? '/api/exports/docx' : '/api/exports/pdf',
        {
          text: state.currentText,
          filenameBase: sanitizeFilenameBase(defaultTimestampedBase(new Date().toISOString())),
          locale,
        },
        controller.signal,
      );
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `clearglyph-cleaned.${format}`;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      dispatch({
        type: 'setStatus',
        message: t('export.success', { filename: `clearglyph-cleaned.${format}` }),
      });
    } catch {
      dispatch({ type: 'setStatus', message: t('export.failure') });
    } finally {
      window.clearTimeout(timer);
    }
  };

  const handleTextChange = (text: string): void => {
    dispatch({ type: 'setText', text });
  };
  const handleToggleFallback = (): void => {
    dispatch({ type: 'toggleFallback' });
  };
  const handleOpenStrict = (): void => {
    dispatch({ type: 'setStrictOpen', open: true });
  };
  const handleReplaceSpaces = (): void => {
    if (!inspection) {
      return;
    }
    commit(
      applyTextEdits(
        state.currentText,
        buildReplaceSpacesPlan(state.currentText, inspection.findings),
      ),
    );
  };
  const handleRemoveBidi = (): void => {
    if (!inspection) {
      return;
    }
    commit(
      applyTextEdits(
        state.currentText,
        buildRemoveBidiPlan(state.currentText, inspection.findings),
      ),
    );
  };
  const handleNormalizeLf = (): void => {
    commit(normalizeLineEndingsToLf(state.currentText));
  };
  const handleNormalizeNfc = (): void => {
    commit(normalizeToNfc(state.currentText));
  };
  const handleNormalizeNfkc = (): void => {
    commit(normalizeToNfkc(state.currentText));
  };
  const handleTrim = (): void => {
    commit(trimTrailingWhitespace(state.currentText));
  };
  const handleCopy = (): void => {
    void copyText(state.currentText).then((result) => {
      dispatch({
        type: 'setStatus',
        message: result === 'copied' ? t('inspector.copied') : t('inspector.copyFailed'),
      });
    });
  };
  const handleUndo = (): void => {
    dispatch({ type: 'undo' });
  };
  const handleRedo = (): void => {
    dispatch({ type: 'redo' });
  };
  const handleRestore = (): void => {
    dispatch({ type: 'restore' });
  };
  const handleClear = (): void => {
    dispatch({ type: 'clear' });
  };
  const handleSelectFinding = (id: string): void => {
    dispatch({ type: 'selectFinding', id });
  };
  const handleDownloadTxt = (): void => {
    downloadLocal('txt');
  };
  const handleDownloadMd = (): void => {
    downloadLocal('md');
  };
  const handleDownloadMdc = (): void => {
    downloadLocal('mdc');
  };
  const handleDownloadDoc = (): void => {
    downloadLocal('doc');
  };
  const handleDownloadDocx = (): void => {
    void downloadServer('docx');
  };
  const handleDownloadPdf = (): void => {
    void downloadServer('pdf');
  };
  const handleAcknowledgePrivacy = (): void => {
    dispatch({ type: 'acknowledgeExportPrivacy' });
  };
  const handleCancelStrict = (): void => {
    dispatch({ type: 'setStrictOpen', open: false });
  };

  const summaryItems = FINDING_CATEGORIES.map((category) => ({
    id: category,
    label: t(`categories.${category}`),
    count: inspection?.counts[category] ?? 0,
  }));

  return (
    <div className="cg-inspector-workspace">
      <CgPrivacyNotice />
      <p>
        {t('inspector.metrics', {
          scalars: inspection?.inputMetrics.scalarCount ?? 0,
          lines: inspection?.inputMetrics.lineCount ?? 1,
          bytes: inspection?.inputMetrics.byteLengthUtf8 ?? 0,
        })}
      </p>
      <CgTextInspector
        value={state.currentText}
        onChange={handleTextChange}
        findingCount={findings.length}
        selectedId={state.selectedFindingId}
        fallback={state.fallbackEditor}
        describedBy="inspector-help"
      />
      <CgButton onClick={handleToggleFallback}>
        {state.fallbackEditor ? t('inspector.useRich') : t('inspector.useFallback')}
      </CgButton>
      <CgCleaningModeSelector
        value={mode}
        onChange={setMode}
        legend={t('inspector.cleanSafely')}
        safeLabel={t('inspector.cleanSafely')}
        strictLabel={t('inspector.cleanStrict')}
      />
      <CgInspectorToolbar
        label={t('inspector.title')}
        actions={[
          {
            id: 'safe',
            label: t('inspector.cleanSafely'),
            variant: 'primary',
            disabled: !canRunCommand(
              'safeClean',
              state.currentText,
              state.originalText,
              inspection,
              findings,
              canUndo,
              canRedo,
            ),
            onClick: runSafe,
          },
          {
            id: 'strict',
            label: t('inspector.cleanStrict'),
            variant: 'danger',
            onClick: handleOpenStrict,
          },
          {
            id: 'spaces',
            label: t('inspector.replaceSpaces'),
            onClick: handleReplaceSpaces,
          },
          {
            id: 'bidi',
            label: t('inspector.removeBidi'),
            onClick: handleRemoveBidi,
          },
          {
            id: 'lf',
            label: t('inspector.normalizeLf'),
            onClick: handleNormalizeLf,
          },
          {
            id: 'nfc',
            label: t('inspector.normalizeNfc'),
            onClick: handleNormalizeNfc,
          },
          {
            id: 'nfkc',
            label: t('inspector.normalizeNfkc'),
            onClick: handleNormalizeNfkc,
          },
          {
            id: 'trim',
            label: t('inspector.trimTrailing'),
            onClick: handleTrim,
          },
          {
            id: 'copy',
            label: t('inspector.copy'),
            onClick: handleCopy,
          },
          {
            id: 'undo',
            label: t('inspector.undo'),
            disabled: !canUndo,
            onClick: handleUndo,
          },
          {
            id: 'redo',
            label: t('inspector.redo'),
            disabled: !canRedo,
            onClick: handleRedo,
          },
          {
            id: 'restore',
            label: t('inspector.restore'),
            onClick: handleRestore,
          },
          {
            id: 'clear',
            label: t('inspector.clear'),
            onClick: handleClear,
          },
        ]}
      />
      <CgToast message={state.statusMessage} />
      <p role="status" aria-live="polite">
        {findings.length === 0
          ? t('inspector.empty')
          : t('inspector.summary', { count: findings.length })}
      </p>
      <CgFindingsSummary
        title={t('inspector.viewFindings')}
        items={summaryItems}
        emptyLabel={t('inspector.empty')}
      />
      <CgFindingList
        title={t('inspector.viewFindings')}
        selectedId={state.selectedFindingId}
        onSelect={handleSelectFinding}
        items={findings.map((finding) => ({
          id: finding.id,
          label: `${finding.codePoints.join(' ')} · ${t(`categories.${finding.category}`)}`,
          meta: t('inspector.position', { line: finding.line, column: finding.column }),
        }))}
      />
      <CgFindingDetails
        title={t('inspector.finding')}
        emptyLabel={t('inspector.empty')}
        rows={
          selected
            ? [
                { label: t('inspector.codePoint'), value: selected.codePoints.join(' ') },
                { label: t('inspector.name'), value: describeFinding(selected).unicodeName },
                { label: t('inspector.category'), value: t(`categories.${selected.category}`) },
                {
                  label: t('inspector.position'),
                  value: t('inspector.position', { line: selected.line, column: selected.column }),
                },
                { label: t('inspector.disposition'), value: selected.safeDisposition },
              ]
            : []
        }
      />
      <CgExportMenu
        title={t('export.title')}
        items={[
          { id: 'txt', label: t('export.txt'), onSelect: handleDownloadTxt },
          { id: 'md', label: t('export.md'), onSelect: handleDownloadMd },
          { id: 'mdc', label: t('export.mdc'), onSelect: handleDownloadMdc },
          {
            id: 'doc',
            label: t('export.doc'),
            description: t('export.docHelp'),
            onSelect: handleDownloadDoc,
          },
          {
            id: 'docx',
            label: t('export.docx'),
            onSelect: handleDownloadDocx,
          },
          {
            id: 'pdf',
            label: t('export.pdf'),
            onSelect: handleDownloadPdf,
          },
        ]}
      />
      {isServerExportFormat('docx') ? (
        <label>
          <input
            type="checkbox"
            checked={state.exportPrivacyAcknowledged}
            onChange={handleAcknowledgePrivacy}
          />
          {t('privacy.acknowledge')}
        </label>
      ) : null}
      <CgDisclosure title={t('privacy.title')}>
        <p>{t('inspector.contextDependent')}</p>
        <p>{t('inspector.safePreserves')}</p>
        <p>{t('inspector.nfkcWarning')}</p>
      </CgDisclosure>
      <CgDiffPreviewDialog
        open={state.strictOpen}
        title={t('inspector.strictTitle')}
        body={t('inspector.strictBody')}
        confirmLabel={t('inspector.confirm')}
        cancelLabel={t('inspector.cancel')}
        onConfirm={runStrict}
        onCancel={handleCancelStrict}
        changes={findings
          .filter(
            (finding) => finding.category !== 'confusable' && finding.category !== 'unusualSpace',
          )
          .map((finding) => ({
            id: finding.id,
            label: `${finding.codePoints.join(' ')} ${t(`categories.${finding.category}`)}`,
          }))}
      />
    </div>
  );
}
