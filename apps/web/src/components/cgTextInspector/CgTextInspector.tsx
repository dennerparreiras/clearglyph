import type { ChangeEvent, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import './CgTextInspector.scss';

export type CgTextInspectorProps = Readonly<{
  value: string;
  onChange: (value: string) => void;
  findingCount: number;
  selectedId: string | null;
  fallback: boolean;
  describedBy: string;
  markers?: readonly InspectorMarker[];
  onSelectMarker?: (id: string) => void;
}>;

export type InspectorMarker = Readonly<{
  id: string;
  utf16Start: number;
  utf16End: number;
  label: string;
  title: string;
}>;

/**
 * Accessible inspector surface. The plain textarea is the semantic fallback
 * and the default MVP editor; decorations never replace the findings list.
 *
 * @param props - Text value and inspection metadata.
 * @returns A labeled textarea.
 */
export function CgTextInspector({
  value,
  onChange,
  findingCount,
  selectedId,
  fallback,
  describedBy,
  markers = [],
  onSelectMarker,
}: CgTextInspectorProps): ReactNode {
  const { t } = useTranslation();
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    onChange(event.target.value);
  };
  return (
    <div className="cg-text-inspector">
      <label htmlFor="inspector-input">
        {fallback ? t('inspector.fallbackLabel') : t('inspector.label')}
      </label>
      <p id={describedBy}>{t('inspector.instructions')}</p>
      <textarea
        id="inspector-input"
        className="cg-text-inspector__input"
        value={value}
        onChange={handleChange}
        aria-describedby={describedBy}
        spellCheck={false}
        data-selected-finding={selectedId ?? undefined}
        data-finding-count={findingCount}
      />
      {!fallback ? (
        <section className="cg-text-inspector__map" aria-label={t('inspector.visualMap')}>
          <div className="cg-text-inspector__map-header">
            <span>{t('inspector.visualMap')}</span>
            <span>{t('inspector.visualMapCount', { count: markers.length })}</span>
          </div>
          {markers.length > 0 ? (
            <pre className="cg-text-inspector__marked-text">
              {renderMarkedText(value, markers, selectedId, onSelectMarker)}
            </pre>
          ) : (
            <p className="cg-text-inspector__map-empty">{t('inspector.empty')}</p>
          )}
        </section>
      ) : null}
    </div>
  );
}

/**
 * Renders source text and exact-position marker buttons from exclusive UTF-16 ranges.
 *
 * @param value - Current editor text.
 * @param markers - Non-overlapping markers produced from the same text revision.
 * @param selectedId - Currently selected marker, if any.
 * @param onSelect - Optional selection callback.
 * @returns Text and marker nodes in source order.
 * @remarks Runs in O(k log k + n) time and O(k) node space for `k` markers.
 */
function renderMarkedText(
  value: string,
  markers: readonly InspectorMarker[],
  selectedId: string | null,
  onSelect: ((id: string) => void) | undefined,
): readonly ReactNode[] {
  const sorted = [...markers].sort((left, right) => left.utf16Start - right.utf16Start);
  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const marker of sorted) {
    if (marker.utf16Start < cursor || marker.utf16End > value.length) {
      continue;
    }
    if (marker.utf16Start > cursor) {
      nodes.push(value.slice(cursor, marker.utf16Start));
    }
    nodes.push(
      <button
        key={marker.id}
        type="button"
        className={
          marker.id === selectedId
            ? 'cg-text-inspector__marker cg-text-inspector__marker--selected'
            : 'cg-text-inspector__marker'
        }
        title={marker.title}
        aria-pressed={marker.id === selectedId}
        onClick={() => onSelect?.(marker.id)}
      >
        {marker.label}
      </button>,
    );
    cursor = marker.utf16End;
  }
  if (cursor < value.length) {
    nodes.push(value.slice(cursor));
  }
  return nodes;
}
