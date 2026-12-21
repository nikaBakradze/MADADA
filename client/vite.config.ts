import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

const repositoryRoot = fileURLToPath(new URL('..', import.meta.url));
const DEFAULT_CLIENT_PORT = 5173;

function parsePort(value: string | undefined): number {
  if (value === undefined || value.trim() === '') {
    return DEFAULT_CLIENT_PORT;
  }

  const port = Number(value);
  if (!Number.isInteger(port) || port < 1024 || port > 65535) {
    throw new Error('MADADA_CLIENT_PORT must be an integer from 1024 through 65535.');
  }

  return port;
}

export default defineConfig(({ mode }) => {
  const environment = loadEnv(mode, repositoryRoot, 'MADADA_');

  return {
    envDir: repositoryRoot,
    plugins: [react()],
    server: {
      host: '127.0.0.1',
      port: parsePort(environment.MADADA_CLIENT_PORT),
      strictPort: true,
    },
    preview: {
      host: '127.0.0.1',
      port: parsePort(environment.MADADA_CLIENT_PORT),
      strictPort: true,
    },
  };
});
