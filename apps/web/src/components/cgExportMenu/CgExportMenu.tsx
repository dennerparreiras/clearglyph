import type { ReactNode } from 'react';

import { CgButton } from '../cgButton';
import './CgExportMenu.scss';

export type ExportItem = Readonly<{
  id: string;
  label: string;
  onSelect: () => void;
  disabled?: boolean;
  description?: string;
  meta?: string;
}>;

export type CgExportMenuProps = Readonly<{
  title: string;
  items: readonly ExportItem[];
}>;

/**
 * Export actions for local and server formats.
 *
 * @param props - Localized items.
 * @returns A group of download buttons.
 */
export function CgExportMenu({ title, items }: CgExportMenuProps): ReactNode {
  return (
    <section className="cg-export-menu" aria-labelledby="export-title">
      <h2 id="export-title">{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id} className="cg-export-menu__item">
            {item.meta ? <span className="cg-export-menu__meta">{item.meta}</span> : null}
            <CgButton disabled={item.disabled} onClick={item.onSelect}>
              {item.label}
            </CgButton>
            {item.description ? <p>{item.description}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
