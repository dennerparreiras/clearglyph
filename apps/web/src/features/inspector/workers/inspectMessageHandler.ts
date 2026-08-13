/**
 * Pure worker request handler. The worker file only wires `postMessage`.
 */

import { inspectText } from '../rules/inspectText';
import type { InspectionResult } from '../types/inspection';
import {
  WORKER_PROTOCOL_VERSION,
  type InspectError,
  type InspectRequest,
  type InspectResponse,
} from './protocol';

export type InspectFn = (text: string) => InspectionResult;

function isInspectRequest(message: unknown): message is InspectRequest {
  if (typeof message !== 'object' || message === null) {
    return false;
  }
  const candidate = message as Partial<InspectRequest>;
  return (
    candidate.type === 'inspect' &&
    candidate.protocolVersion === WORKER_PROTOCOL_VERSION &&
    typeof candidate.revision === 'number' &&
    typeof candidate.text === 'string'
  );
}

/**
 * Handle one inspect request without touching Worker globals.
 *
 * @param message - Untrusted worker payload.
 * @param inspect - Injected inspector; defaults to {@link inspectText}.
 * @returns A result, an error, or `null` when the message is ignored.
 */
export function handleInspectRequest(
  message: unknown,
  inspect: InspectFn = inspectText,
): InspectResponse | InspectError | null {
  if (!isInspectRequest(message)) {
    return null;
  }
  try {
    const result = inspect(message.text);
    return {
      type: 'result',
      protocolVersion: WORKER_PROTOCOL_VERSION,
      revision: message.revision,
      resultJson: JSON.stringify(result),
    };
  } catch {
    return {
      type: 'error',
      protocolVersion: WORKER_PROTOCOL_VERSION,
      revision: message.revision,
      code: 'inspect_failed',
    };
  }
}
