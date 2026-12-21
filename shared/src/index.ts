export const APPLICATION_NAME = 'MADADA' as const;
export const APPLICATION_VERSION = '0.1.0' as const;
export const PROTOCOL_VERSION = 1 as const;

export interface HealthResponse {
  readonly status: 'ok';
  readonly application: typeof APPLICATION_NAME;
  readonly version: typeof APPLICATION_VERSION;
  readonly protocolVersion: typeof PROTOCOL_VERSION;
}

export function createHealthResponse(): HealthResponse {
  return {
    status: 'ok',
    application: APPLICATION_NAME,
    version: APPLICATION_VERSION,
    protocolVersion: PROTOCOL_VERSION,
  };
}
