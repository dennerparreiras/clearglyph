import type { ReactNode } from 'react';

import './CgFindingDetails.scss';

export type CgFindingDetailsProps = Readonly<{
  title: string;
  rows: readonly Readonly<{ label: string; value: string }>[];
  emptyLabel: string;
}>;

/**
 * Details pane for the selected finding.
 *
 * @param props - Labeled rows or empty state.
 * @returns A definition list.
 */
export function CgFindingDetails({ title, rows, emptyLabel }: CgFindingDetailsProps): ReactNode {
  return (
    <section className="cg-finding-details" aria-labelledby="finding-details-title">
      <h2 id="finding-details-title">{title}</h2>
      {rows.length === 0 ? (
        <p>{emptyLabel}</p>
      ) : (
        <dl>
          {rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
