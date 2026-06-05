import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

/**
 * OwnIt UG PWA Configuration
 * Role: Orchestrates the React frontend, Tailwind CSS integration, 
 * and Workbox service worker for offline-first capabilities.
 */
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate', // Ensures the "instant-on" feel [3]
      injectRegister: 'auto',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'], // Cache core assets for offline use [5]
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.ownitug\.com\/api\/.*/i,
            handler: 'NetworkFirst', // Prioritize fresh property data when online [5]
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 // 24 hours
              }
            }
          }
        ]
      },
      manifest: {
        name: 'OwnIt UG - Real Estate Intelligence',
        short_name: 'OwnIt',
        description: 'Discovery-focused property marketplace for Uganda',
        theme_color: '#0A7F2E', // Trust-Green primary action color [6]
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:4000', // Proxy to the Express Public API backend [7]
        changeOrigin: true,
      }
    }
  },
  resolve: {
    alias: {
      // Direct resolution for workspace packages to prevent rootDir leakage [8, 9]
      '@creftys': path.resolve(__dirname, '../../packages')
    }
  },
  build: {
    target: 'es2022', // Aligns with the Phase 0 TypeScript Baseline [10]
    outDir: 'dist',
    sourcemap: true
  }
});