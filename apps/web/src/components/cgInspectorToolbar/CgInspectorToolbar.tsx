import type { ReactNode } from 'react';

import { CgButton } from '../cgButton';
import './CgInspectorToolbar.scss';

export type ToolbarAction = Readonly<{
  id: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
}>;

export type CgInspectorToolbarProps = Readonly<{
  actions: readonly ToolbarAction[];
  label: string;
}>;

/**
 * Compact command toolbar. Primary clean remains visually dominant.
 *
 * @param props - Command actions and accessible toolbar name.
 * @returns A toolbar role grouping buttons.
 */
export function CgInspectorToolbar({ actions, label }: CgInspectorToolbarProps): ReactNode {
  return (
    <div className="cg-inspector-toolbar" role="toolbar" aria-label={label}>
      {actions.map((action) => (
        <CgButton
          key={action.id}
          variant={action.variant ?? 'secondary'}
          disabled={action.disabled}
          onClick={action.onClick}
        >
          {action.label}
        </CgButton>
      ))}
    </div>
  );
}
