import { fileURLToPath, URL } from 'node:url'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // Django backend used by the dev server proxy. In production nginx serves the
  // built files and proxies /api and /ws, so the browser always talks to one origin.
  const apiTarget = env.DEV_API_TARGET || 'http://localhost:8000'

  return {
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    plugins: [
      // Must run before the React plugin: it generates src/routeTree.gen.ts.
      tanstackRouter({ target: 'react', autoCodeSplitting: true }),
      react(),
      VitePWA({
        // Own service worker (src/sw.ts) so the web push handler from legacy sw.js can
        // be ported into it; Workbox injects the precache manifest at build time.
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'sw.ts',
        registerType: 'prompt',
        injectRegister: false,
        manifest: {
          name: 'LAB Manager',
          short_name: 'LAB Manager',
          description: 'Tish texnikasi laboratoriyasi va shifokorlar uchun platforma',
          lang: 'uz',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          background_color: '#2f5d8f',
          theme_color: '#2f5d8f',
          icons: [
            { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
            { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        injectManifest: {
          // Manifest icons are added by the plugin itself.
          globPatterns: ['**/*.{js,css,html,svg,woff2}'],
        },
        devOptions: {
          // Set to true to test the service worker with `npm run dev`.
          enabled: false,
          type: 'module',
          navigateFallback: 'index.html',
        },
      }),
    ],
    server: {
      port: 5173,
      proxy: {
        // changeOrigin stays false: Django compares the Origin header with Host for
        // CSRF, and both must be the dev server's address.
        '/api': { target: apiTarget },
        '/ws': { target: apiTarget, ws: true },
      },
    },
    build: {
      // Maps are generated for error tracking but not referenced from the shipped JS.
      sourcemap: 'hidden',
    },
  }
})
