import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      // Do not modulepreload the Firebase chunk on public pages: it loads
      // lazily after first paint via loadFirebase() (auth/inquiries only).
      modulePreload: {
        resolveDependencies: (_filename, deps) =>
          deps.filter((dep) => !dep.includes('firebase-vendor')),
      },
      target: 'es2020',
      minify: 'esbuild',
      cssMinify: true,
      // Source maps OFF in production (2026-12-21, security pentest fix):
      // public .map files (9.5MB total, index map 374KB) let anyone
      // reconstruct readable source. Trade-off accepted: Lighthouse Best
      // Practices may flag missing maps for large first-party JS; that
      // audit is advisory, source exposure is not. Debug locally with
      // `vite build --sourcemap` when needed.
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('firebase')) {
                return 'firebase-vendor';
              }
              if (id.includes('lucide-react')) {
                return 'icons-vendor';
              }
              if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
                return 'react-vendor';
              }
              if (id.includes('gsap') || id.includes('motion') || id.includes('lenis')) {
                return 'motion-vendor';
              }
            }
            // NOTE (2026-12-21): no manual 'admin-panel' chunk. Forcing all
            // admin code into one manual chunk also pulled its shared
            // dependencies (Firebase, icons, data) into that chunk, and the
            // public entry then statically imported + modulepreloaded the
            // whole 991KB chunk on every page. Natural code-splitting from
            // the lazy /admin routes keeps admin code out of public pages.
          },
        },
      },
      chunkSizeWarningLimit: 1200,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
