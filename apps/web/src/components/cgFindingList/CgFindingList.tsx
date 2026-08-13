import type { ReactNode } from 'react';

import './CgFindingList.scss';

export type FindingListItem = Readonly<{
  id: string;
  label: string;
  meta: string;
}>;

export type CgFindingListProps = Readonly<{
  title: string;
  items: readonly FindingListItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}>;

/**
 * Semantic findings list that remains complete if visual markers are capped.
 *
 * @param props - Items and selection.
 * @returns A selectable list.
 */
export function CgFindingList({
  title,
  items,
  selectedId,
  onSelect,
}: CgFindingListProps): ReactNode {
  return (
    <section className="cg-finding-list" aria-labelledby="finding-list-title">
      <h2 id="finding-list-title">{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={
                item.id === selectedId
                  ? 'cg-finding-list__item cg-finding-list__item--selected'
                  : 'cg-finding-list__item'
              }
              onClick={() => onSelect(item.id)}
              aria-current={item.id === selectedId}
            >
              <span>{item.label}</span>
              <span>{item.meta}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
