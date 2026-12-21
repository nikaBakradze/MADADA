import type { Application } from 'express';
import { createHealthResponse } from '@madada/shared';

export function registerHttpRoutes(app: Application): void {
  app.disable('x-powered-by');
  app.get('/health', (_request, response) => {
    response.status(200).json(createHealthResponse());
  });
}
