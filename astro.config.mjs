import { defineConfig } from 'astro/config';

// Cambiad "site" por el dominio definitivo cuando lo tengáis.
export default defineConfig({
  site: 'https://afueratalent.netlify.app',
  build: { format: 'directory', inlineStylesheets: 'always' },
});
