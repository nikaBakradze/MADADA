import { describe, expect, it } from 'vitest';
import {
  APPLICATION_NAME,
  APPLICATION_VERSION,
  PROTOCOL_VERSION,
  createHealthResponse,
} from './index.js';

describe('shared foundation contracts', () => {
  it('exposes stable application and protocol versions', () => {
    expect(APPLICATION_NAME).toBe('MADADA');
    expect(APPLICATION_VERSION).toBe('0.1.0');
    expect(PROTOCOL_VERSION).toBe(1);
  });

  it('creates the minimal health response contract', () => {
    expect(createHealthResponse()).toEqual({
      status: 'ok',
      application: 'MADADA',
      version: '0.1.0',
      protocolVersion: 1,
    });
  });
});
