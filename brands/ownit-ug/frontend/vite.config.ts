import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({ registerType: 'autoUpdate', manifest: { name: 'OwnIt UG', short_name: 'OwnIt', theme_color: '#0A7F2E' } }),
  ],
  server: { port: 3000, proxy: { '/api': 'http://localhost:4000' } },
});
