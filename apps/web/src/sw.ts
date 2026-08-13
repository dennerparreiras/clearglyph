/// <reference lib="webworker" />

import { clientsClaim } from 'workbox-core';
import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';
import { NetworkFirst, NetworkOnly } from 'workbox-strategies';

declare const self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<{ url: string; revision: string | null }>;
};

cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);
clientsClaim();

registerRoute(
  ({ url, request }) => request.method !== 'GET' || url.pathname.startsWith('/api/'),
  new NetworkOnly(),
);

registerRoute(
  new NavigationRoute(
    new NetworkFirst({
      cacheName: 'cg-navigations',
      networkTimeoutSeconds: 3,
    }),
  ),
);

self.addEventListener('message', (event: ExtendableMessageEvent) => {
  if (event.data === 'SKIP_WAITING') {
    void self.skipWaiting();
  }
});
