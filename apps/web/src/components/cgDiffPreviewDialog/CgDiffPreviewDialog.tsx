import type { ReactNode } from 'react';

import { CgButton } from '../cgButton';
import './CgDiffPreviewDialog.scss';

export type DiffChange = Readonly<{
  id: string;
  label: string;
}>;

export type CgDiffPreviewDialogProps = Readonly<{
  open: boolean;
  title: string;
  body: string;
  changes: readonly DiffChange[];
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}>;

/**
 * Accessible confirmation dialog with a textual change list.
 *
 * @param props - Open state, copy, and actions.
 * @returns A native dialog, or null when closed.
 */
export function CgDiffPreviewDialog({
  open,
  title,
  body,
  changes,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: CgDiffPreviewDialogProps): ReactNode {
  if (!open) {
    return null;
  }
  return (
    <dialog className="cg-diff-preview-dialog" open aria-labelledby="diff-title">
      <h2 id="diff-title">{title}</h2>
      <p>{body}</p>
      <ol>
        {changes.map((change) => (
          <li key={change.id}>{change.label}</li>
        ))}
      </ol>
      <div className="cg-diff-preview-dialog__actions">
        <CgButton variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </CgButton>
        <CgButton onClick={onCancel}>{cancelLabel}</CgButton>
      </div>
    </dialog>
  );
}
