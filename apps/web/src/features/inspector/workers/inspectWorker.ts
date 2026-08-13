/// <reference lib="webworker" />

import { handleInspectRequest } from './inspectMessageHandler';

self.addEventListener('message', (event: MessageEvent<unknown>) => {
  const response = handleInspectRequest(event.data);
  if (response) {
    self.postMessage(response);
  }
});
