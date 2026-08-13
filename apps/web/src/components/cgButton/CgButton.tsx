import type { ButtonHTMLAttributes, ReactNode } from 'react';

import './CgButton.scss';

export type CgButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

export type CgButtonProps = Readonly<{
  children: ReactNode;
  variant?: CgButtonVariant;
  busy?: boolean;
}> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

/**
 * Accessible button with semantic variants and a 44px minimum target.
 *
 * @param props - Native button attributes plus visual variant and busy state.
 * @returns A native `button` element.
 */
export function CgButton({
  children,
  variant = 'secondary',
  busy = false,
  disabled,
  type = 'button',
  className,
  ...rest
}: CgButtonProps): ReactNode {
  const classes = ['cg-button', `cg-button--${variant}`];
  if (busy) {
    classes.push('cg-button--busy');
  }
  if (className) {
    classes.push(className);
  }
  return (
    <button
      {...rest}
      className={classes.join(' ')}
      type={type}
      disabled={disabled || busy}
      aria-busy={busy}
    >
      {children}
    </button>
  );
}
