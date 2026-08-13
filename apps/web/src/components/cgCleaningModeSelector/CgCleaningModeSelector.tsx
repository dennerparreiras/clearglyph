import type { ChangeEvent, ReactNode } from 'react';

import './CgCleaningModeSelector.scss';

export type CleaningMode = 'safe' | 'strict';

export type CgCleaningModeSelectorProps = Readonly<{
  value: CleaningMode;
  onChange: (mode: CleaningMode) => void;
  safeLabel: string;
  strictLabel: string;
  legend: string;
}>;

/**
 * Safe vs strict cleaning mode. Strict still requires a separate confirmation.
 *
 * @param props - Mode and localized labels.
 * @returns A radiogroup.
 */
export function CgCleaningModeSelector({
  value,
  onChange,
  safeLabel,
  strictLabel,
  legend,
}: CgCleaningModeSelectorProps): ReactNode {
  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    onChange(event.target.value === 'strict' ? 'strict' : 'safe');
  };
  return (
    <fieldset className="cg-cleaning-mode-selector">
      <legend>{legend}</legend>
      <label>
        <input
          type="radio"
          name="cleaning-mode"
          value="safe"
          checked={value === 'safe'}
          onChange={handleChange}
        />
        {safeLabel}
      </label>
      <label>
        <input
          type="radio"
          name="cleaning-mode"
          value="strict"
          checked={value === 'strict'}
          onChange={handleChange}
        />
        {strictLabel}
      </label>
    </fieldset>
  );
}
