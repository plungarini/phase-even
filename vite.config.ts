import { existsSync, readdirSync, rmSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** The screenshots in public/ are for the repo and the listing, not for the package. */
const dropScreenshots = () => ({
  name: 'drop-screenshots',
  apply: 'build' as const,
  closeBundle() {
    rmSync('dist/screenshots', { recursive: true, force: true });
  },
});

/** @fontsource lists a .woff fallback after each .woff2; every WebView loads the .woff2. */
const dropWoffFallbacks = () => ({
  name: 'drop-woff-fallbacks',
  apply: 'build' as const,
  closeBundle() {
    if (!existsSync('dist/assets')) return;
    for (const file of readdirSync('dist/assets')) {
      if (file.endsWith('.woff')) rmSync(`dist/assets/${file}`);
    }
  },
});

/** React's error messages link to react.dev, which the Even Hub review reports as an undeclared host. */
const dropReactErrorUrl = () => ({
  name: 'drop-react-error-url',
  apply: 'build' as const,
  renderChunk(code: string) {
    const url = 'https://react.dev/errors/';
    if (!code.includes(url)) return null;
    // Same length, so the source maps stay exact.
    return { code: code.replaceAll(url, 'React error number: '.padEnd(url.length)), map: null };
  },
});

export default defineConfig({
  plugins: [react(), dropReactErrorUrl(), tailwindcss(), dropScreenshots(), dropWoffFallbacks()],
  base: './',
  server: {
    host: true,
    port: 5173,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/]react/, priority: 20 },
            { name: 'vendor', test: /node_modules/, priority: 10 },
          ],
        },
      },
    },
  },
});
