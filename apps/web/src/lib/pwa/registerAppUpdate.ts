/**
 * Register the generated service worker and surface an explicit update prompt.
 *
 * Reloads are never automatic while the inspector may hold text.
 */

export type RegisterSW = (options: {
  immediate?: boolean;
  onNeedRefresh?: () => void;
  onOfflineReady?: () => void;
}) => (reloadPage?: boolean) => Promise<void>;

export type RegisterAppUpdateOptions = Readonly<{
  onNeedRefresh: () => void;
  importRegister?: () => Promise<{ registerSW: RegisterSW }>;
}>;

/**
 * Subscribe to a waiting service worker. Missing virtual modules are ignored.
 *
 * @param options - Refresh callback and optional importer for tests.
 * @returns Disposer that ignores late registration.
 */
export function registerAppUpdate(options: RegisterAppUpdateOptions): () => void {
  let disposed = false;
  const load = options.importRegister ?? defaultImportRegister;
  void load()
    .then((mod) => {
      if (disposed) {
        return;
      }
      mod.registerSW({
        immediate: true,
        onNeedRefresh: options.onNeedRefresh,
        onOfflineReady: () => undefined,
      });
    })
    .catch(() => undefined);
  return () => {
    disposed = true;
  };
}

async function defaultImportRegister(): Promise<{ registerSW: RegisterSW }> {
  return import('virtual:pwa-register');
}
