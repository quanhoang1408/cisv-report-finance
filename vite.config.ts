import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icon.svg'],
      manifest: {
        name: 'CISV Delegation Finance',
        short_name: 'CISV Finance',
        description: 'Ghi chép chi tiêu đoàn CISV – offline, đa tiền tệ, minh bạch với phụ huynh',
        lang: 'vi',
        theme_color: '#0057B8',
        background_color: '#F7F8FA',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      // Add cache-busting for PWA service worker - especially for parent views
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        navigateFallback: '/index.html',
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.includes('/storage/v1/object/public/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'receipt-images',
              expiration: { maxEntries: 500, maxAgeSeconds: 60 * 60 * 24 * 90 },
            },
          },
          // Ensure parent view pages always get fresh data
          {
            urlPattern: /^\/p\/.*$/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'parent-page-content',
              expiration: { maxEntries: 1 }
            },
          }
        ],
      },
    }),
  ],
})
