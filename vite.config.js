import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Pre-bundle heavy dependencies so the browser gets a single cached file
  // instead of hundreds of individual icon module requests on first load.
  optimizeDeps: {
    include: ['lucide-react', 'react', 'react-dom'],
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        admin: 'admin.html',
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    open: true,            // auto-open browser on npm run dev
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3001',  // use IPv4 explicitly to avoid IPv6 resolution issues
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
    },
  },
});
