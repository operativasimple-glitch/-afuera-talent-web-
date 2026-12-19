import { defineConfig } from 'astro/config';

// Cambiad "site" por el dominio definitivo cuando lo tengáis.
export default defineConfig({
  site: 'https://afueratalent.com',
  build: { format: 'directory', inlineStylesheets: 'always' },
});
