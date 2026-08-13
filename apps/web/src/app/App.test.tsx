import type { ReactElement } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { App } from './App';
import { AppErrorBoundary } from './ErrorBoundary';

vi.mock('../lib/pwa/registerAppUpdate', () => ({
  registerAppUpdate: (options: { onNeedRefresh: () => void }) => {
    options.onNeedRefresh();
    return () => undefined;
  },
}));

describe('App', () => {
  it('renders the inspector shell', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'See every character.' })).toBeInTheDocument();
    expect(screen.getByText(/does not prove/i)).toBeInTheDocument();
  });

  it('updates theme, locale, offline status, and the update prompt', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByText(/an update is ready/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /not now/i }));
    expect(screen.queryByText(/an update is ready/i)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /theme/i }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    await user.selectOptions(screen.getByLabelText('Language'), 'es');
    window.dispatchEvent(new Event('offline'));
    expect(await screen.findByText(/you are offline/i)).toBeInTheDocument();
    window.dispatchEvent(new Event('online'));
  });
});

describe('AppErrorBoundary', () => {
  it('shows a generic error without rendering the thrown message', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    function Boom(): ReactElement {
      throw new Error('secret-fixture');
    }
    render(
      <AppErrorBoundary>
        <Boom />
      </AppErrorBoundary>,
    );
    expect(
      screen.getByRole('heading', {
        name: 'Something went wrong. Your text was not sent anywhere.',
      }),
    ).toBeInTheDocument();
    expect(screen.queryByText('secret-fixture')).not.toBeInTheDocument();
    errorSpy.mockRestore();
  });
});
