import { useEffect, useId, useRef, type ReactNode } from 'react';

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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || dialog === null || dialog.open) {
      return;
    }
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
      return;
    }
    dialog.setAttribute('open', '');
  }, [open]);

  if (!open) {
    return null;
  }
  return (
    <dialog
      ref={dialogRef}
      className="cg-diff-preview-dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
    >
      <h2 id={titleId}>{title}</h2>
      <p>{body}</p>
      <ol>
        {changes.map((change) => (
          <li key={change.id}>{change.label}</li>
        ))}
      </ol>
      <div className="cg-diff-preview-dialog__actions">
        <CgButton autoFocus onClick={onCancel}>
          {cancelLabel}
        </CgButton>
        <CgButton variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </CgButton>
      </div>
    </dialog>
  );
}
