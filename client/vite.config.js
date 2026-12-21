import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const apiProxy = { '/api': { target: 'http://localhost:3001', changeOrigin: true } };

export default defineConfig({
  plugins: [tailwindcss()],
  server: { proxy: apiProxy },
  preview: { proxy: apiProxy },
});
