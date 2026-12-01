// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import critters from 'astro-critters';
import compress from '@playform/compress';

// https://astro.build/config
export default defineConfig({
  site: 'https://jonichrishannon-eng.github.io',
  base: '/TdoT2026',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [
    critters({
      Critters: {
        publicPath: '/TdoT2026/',
      },
    }),
    compress({
      CSS: true,
      HTML: true,
      Image: true,
      JavaScript: true,
      SVG: true,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    oxc: {
      dropConsole: true,
      dropDebugger: true,
    },
    build: {
      cssCodeSplit: true,
      minify: 'oxc',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/gsap')) {
              return 'vendor-gsap';
            }
          },
        },
      },
    },
  }
});