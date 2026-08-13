import type { ButtonHTMLAttributes, ReactNode } from 'react';

import './CgIconButton.scss';

export type CgIconButtonProps = Readonly<{
  label: string;
}> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'>;

/**
 * Icon-only button that requires a visible accessible name.
 *
 * @param props - Native button attributes plus a required label.
 * @returns A native `button` with a 44px target.
 */
export function CgIconButton({
  label,
  className,
  type = 'button',
  ...rest
}: CgIconButtonProps): ReactNode {
  const classes = ['cg-icon-button'];
  if (className) {
    classes.push(className);
  }
  return (
    <button {...rest} className={classes.join(' ')} type={type} aria-label={label} title={label}>
      {label.slice(0, 1)}
    </button>
  );
}
