import { useId, type ReactNode } from 'react';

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
  emptyTitle?: string;
  showArtwork?: boolean;
}>;

/**
 * Category/severity summary that remains available when markers are capped.
 *
 * @param props - Grouped counts.
 * @returns A list of counts, or an empty message.
 */
export function CgFindingsSummary({
  title,
  items,
  emptyLabel,
  emptyTitle,
  showArtwork = false,
}: CgFindingsSummaryProps): ReactNode {
  const titleId = useId();
  const visible = items.filter((item) => item.count > 0);
  return (
    <section className="cg-findings-summary" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      {visible.length === 0 ? (
        <div className="cg-findings-summary__empty">
          {showArtwork ? (
            <picture aria-hidden="true">
              <source srcSet="/brand/clearglyph-empty-480.avif" type="image/avif" />
              <img
                src="/brand/clearglyph-empty-480.webp"
                width="480"
                height="480"
                alt=""
                loading="lazy"
              />
            </picture>
          ) : null}
          <div>
            {emptyTitle ? <h3>{emptyTitle}</h3> : null}
            <p>{emptyLabel}</p>
          </div>
        </div>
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
