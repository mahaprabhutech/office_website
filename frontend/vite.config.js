import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const source = (folder) => fileURLToPath(new URL('./src/' + folder, import.meta.url));

export default defineConfig(({ mode }) => {
  const { BACKEND_URL = 'http://127.0.0.1:8000' } = loadEnv(mode, process.cwd(), 'BACKEND_');
  const proxy = {
    '/api': { target: BACKEND_URL, changeOrigin: true },
    '/storage': { target: BACKEND_URL, changeOrigin: true },
  };

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@website': source('website'),
        '@admin': source('admin'),
        '@shared': source('shared'),
      },
    },
    server: { port: 5173, strictPort: true, proxy },
    preview: { proxy },
  };
});
