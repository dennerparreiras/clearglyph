import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from './app/App';
import { AppErrorBoundary } from './app/ErrorBoundary';
import { initI18n } from './i18n';
import { readTheme } from './lib/preferences/themePreference';
import './styles/main.scss';

async function bootstrap(): Promise<void> {
  document.documentElement.dataset.theme = readTheme();
  await initI18n();
  const container = document.getElementById('root');
  if (!container) {
    throw new Error('Root element missing');
  }
  createRoot(container).render(
    <StrictMode>
      <AppErrorBoundary>
        <App />
      </AppErrorBoundary>
    </StrictMode>,
  );
}

void bootstrap();
