import { useEffect, useState, type ReactElement } from 'react';
import { useTranslation } from 'react-i18next';

import { CgAppShell } from '../components/cgAppShell';
import { CgFooter } from '../components/cgFooter';
import { CgHeader } from '../components/cgHeader';
import { CgLanguageSelector } from '../components/cgLanguageSelector';
import { CgOfflineBanner } from '../components/cgOfflineBanner';
import { CgThemeToggle } from '../components/cgThemeToggle';
import { CgUpdatePrompt } from '../components/cgUpdatePrompt';
import { InspectorWorkspace } from '../features/inspector/components/InspectorWorkspace';
import { resolveSupportedLocale } from '../features/inspector/rules/localeRules';
import { registerAppUpdate } from '../lib/pwa/registerAppUpdate';
import { readTheme, writeTheme, type ThemeName } from '../lib/preferences/themePreference';

/**
 * Root application composition.
 *
 * @returns The ClearGlyph app shell and inspector.
 */
export function App(): ReactElement {
  const { i18n } = useTranslation();
  const [theme, setTheme] = useState<ThemeName>(() => readTheme());
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [offline, setOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const onOffline = (): void => setOffline(true);
    const onOnline = (): void => setOffline(false);
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  useEffect(() => {
    return registerAppUpdate({
      onNeedRefresh: () => setUpdateAvailable(true),
    });
  }, []);

  const changeTheme = (next: ThemeName): void => {
    setTheme(next);
    writeTheme(next);
  };

  const changeLocale = (locale: string): void => {
    void i18n.changeLanguage(locale);
    document.documentElement.lang = resolveSupportedLocale(locale);
  };

  const dismissUpdate = (): void => {
    setUpdateAvailable(false);
  };

  const reloadApp = (): void => {
    window.location.reload();
  };

  return (
    <CgAppShell
      banner={
        <>
          <CgOfflineBanner offline={offline} />
          <CgUpdatePrompt
            available={updateAvailable}
            onReload={reloadApp}
            onDismiss={dismissUpdate}
          />
        </>
      }
      header={
        <CgHeader
          tools={
            <>
              <CgLanguageSelector value={i18n.language} onChange={changeLocale} />
              <CgThemeToggle theme={theme} onChange={changeTheme} />
            </>
          }
        />
      }
      footer={<CgFooter />}
    >
      <InspectorWorkspace />
    </CgAppShell>
  );
}
