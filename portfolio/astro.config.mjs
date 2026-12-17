// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Live Vercel URL: alejandrozumbado.dev is not registered yet, so canonical/og:image/sitemap pointed nowhere.
  // Switch back here (and in public/robots.txt) once the custom domain is bought and connected.
  site: 'https://portfolio-nu-snowy-la9e4pckqe.vercel.app',
  // Prefetch any internal page on hover/focus so clicks feel instant
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
});