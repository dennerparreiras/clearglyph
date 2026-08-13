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
    </div>
  );
}
