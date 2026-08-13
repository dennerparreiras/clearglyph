import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { CgButton } from './CgButton';

describe('CgButton', () => {
  it('exposes a named button and prevents duplicate activation when busy', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <CgButton busy onClick={onClick}>
        Clean safely
      </CgButton>,
    );
    const button = screen.getByRole('button', { name: 'Clean safely' });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
