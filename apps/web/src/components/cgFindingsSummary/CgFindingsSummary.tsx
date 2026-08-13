import type { ReactNode } from 'react';

import './CgFindingsSummary.scss';

export type SummaryItem = Readonly<{
  id: string;
  label: string;
  count: number;
}>;

export type CgFindingsSummaryProps = Readonly<{
  title: string;
  items: readonly SummaryItem[];
  emptyLabel: string;
}>;

/**
 * Category/severity summary that remains available when markers are capped.
 *
 * @param props - Grouped counts.
 * @returns A list of counts, or an empty message.
 */
export function CgFindingsSummary({ title, items, emptyLabel }: CgFindingsSummaryProps): ReactNode {
  const visible = items.filter((item) => item.count > 0);
  return (
    <section className="cg-findings-summary" aria-labelledby="findings-summary-title">
      <h2 id="findings-summary-title">{title}</h2>
      {visible.length === 0 ? (
        <p>{emptyLabel}</p>
      ) : (
        <ul>
          {visible.map((item) => (
            <li key={item.id}>
              {item.label}: {item.count}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
