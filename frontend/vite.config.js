import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 8085,
    open: '/ranking.html',
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
  build: {
    outDir: '../target/classes/static',
    emptyOutDir: true,
    rollupOptions: {
      input: 'ranking.html',
    },
  },
});
