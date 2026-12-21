import { getServerPort } from './config.js';
import { createGameServer } from './server.js';

const server = createGameServer();

try {
  const port = getServerPort();
  await server.listen(port, '127.0.0.1');
  console.info(`[server] MADADA development server listening at http://127.0.0.1:${port}`);
  console.info(`[server] Health endpoint: http://127.0.0.1:${port}/health`);
} catch (error) {
  console.error('[server] Failed to start the local development server.', error);
  process.exitCode = 1;
}
