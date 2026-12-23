// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://rajeevkrishna.rajeevkrishna-work.workers.dev',
  output: 'static',
  // Emit CSS as files (no inline <style>) so the strict CSP in public/_headers works.
  build: { inlineStylesheets: 'never' },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Never inline scripts/assets into HTML: keeps CSP at script-src 'self' (no 'unsafe-inline').
    build: { assetsInlineLimit: 0 },
  },
});
