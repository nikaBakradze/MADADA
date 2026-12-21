import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';

const DEFAULT_SERVER_PORT = 2567;
const repositoryEnvironmentFile = fileURLToPath(new URL('../../.env', import.meta.url));

if (existsSync(repositoryEnvironmentFile)) {
  loadEnvFile(repositoryEnvironmentFile);
}

export function getServerPort(value = process.env.MADADA_SERVER_PORT): number {
  if (value === undefined || value.trim() === '') {
    return DEFAULT_SERVER_PORT;
  }

  const port = Number(value);
  if (!Number.isInteger(port) || port < 1024 || port > 65535) {
    throw new Error('MADADA_SERVER_PORT must be an integer from 1024 through 65535.');
  }

  return port;
}
