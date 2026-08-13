/**
 * Typed worker protocol. Stale revisions never update UI.
 */

export const WORKER_PROTOCOL_VERSION = 1 as const;

export type InspectRequest = Readonly<{
  type: 'inspect';
  protocolVersion: typeof WORKER_PROTOCOL_VERSION;
  revision: number;
  text: string;
}>;

export type InspectResponse = Readonly<{
  type: 'result';
  protocolVersion: typeof WORKER_PROTOCOL_VERSION;
  revision: number;
  resultJson: string;
}>;

export type InspectError = Readonly<{
  type: 'error';
  protocolVersion: typeof WORKER_PROTOCOL_VERSION;
  revision: number;
  code: string;
}>;
