import { createServer, type Server as HttpServer } from 'node:http';
import express from 'express';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createHealthResponse } from '@madada/shared';
import { registerHttpRoutes } from './http.js';

describe('server health endpoint', () => {
  let httpServer: HttpServer;
  let serverUrl: string;

  beforeAll(async () => {
    const app = express();
    registerHttpRoutes(app);
    httpServer = createServer(app);

    await new Promise<void>((resolve, reject) => {
      httpServer.once('error', reject);
      httpServer.listen(0, '127.0.0.1', () => resolve());
    });

    const address = httpServer.address();
    if (address === null || typeof address === 'string') {
      throw new Error('The test HTTP server did not bind to a TCP port.');
    }

    serverUrl = `http://127.0.0.1:${address.port}`;
  });

  afterAll(async () => {
    if (httpServer?.listening) {
      await new Promise<void>((resolve, reject) => {
        httpServer.close((error) => {
          if (error) {
            reject(error);
            return;
          }
          resolve();
        });
      });
    }
  });

  it('returns the shared health contract over HTTP without exposing Express headers', async () => {
    const response = await fetch(`${serverUrl}/health`);

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/json');
    expect(response.headers.has('x-powered-by')).toBe(false);
    expect(await response.json()).toEqual(createHealthResponse());
  });
});
