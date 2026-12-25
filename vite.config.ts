import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

function cachePublicMedia(): Plugin {
  return {
    name: 'nexora-cache-public-media',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (
          req.url &&
          (req.url.startsWith('/images/') || req.url === '/favicon.svg')
        ) {
          res.setHeader('Cache-Control', 'public, max-age=3600');
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (
          req.url &&
          (req.url.startsWith('/images/') || req.url === '/favicon.svg')
        ) {
          res.setHeader('Cache-Control', 'public, max-age=3600');
        }
        next();
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss(), cachePublicMedia()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'three';
          }
        },
      },
    },
  },
  server: {
    host: true,
    port: 4173,
    allowedHosts: true,
    cors: true,
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: true,
    cors: true,
  },
})
