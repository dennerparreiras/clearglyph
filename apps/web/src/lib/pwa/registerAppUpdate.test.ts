import { describe, expect, it, vi } from 'vitest';

import { registerAppUpdate } from './registerAppUpdate';

describe('registerAppUpdate', () => {
  it('invokes onNeedRefresh when a waiting worker is reported', async () => {
    const onNeedRefresh = vi.fn();
    const registerSW = vi.fn((options: { onNeedRefresh?: () => void }) => {
      options.onNeedRefresh?.();
      return async () => undefined;
    });
    const dispose = registerAppUpdate({
      onNeedRefresh,
      importRegister: async () => ({ registerSW }),
    });
    await Promise.resolve();
    expect(onNeedRefresh).toHaveBeenCalled();
    dispose();
  });

  it('ignores a late registration after dispose and import failure', async () => {
    const onNeedRefresh = vi.fn();
    const dispose = registerAppUpdate({
      onNeedRefresh,
      importRegister: () =>
        new Promise((resolve) => {
          queueMicrotask(() => {
            resolve({
              registerSW: (options) => {
                options.onNeedRefresh?.();
                return async () => undefined;
              },
            });
          });
        }),
    });
    dispose();
    await Promise.resolve();
    await Promise.resolve();
    expect(onNeedRefresh).not.toHaveBeenCalled();
    const failed = registerAppUpdate({
      onNeedRefresh,
      importRegister: async () => {
        throw new Error('missing virtual module');
      },
    });
    await Promise.resolve();
    failed();
    const fallback = registerAppUpdate({ onNeedRefresh: vi.fn() });
    await Promise.resolve();
    fallback();
  });
});
