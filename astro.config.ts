import { readFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { parse } from 'yaml';

const { url } = parse(readFileSync('src/data/site.yaml', 'utf8'));

export default defineConfig({
  site: url,
  trailingSlash: 'never',
  build: { format: 'file' },
  i18n: { defaultLocale: 'es', locales: ['es', 'en'] },
  // Direcciones cortas para material impreso y códigos QR.
  redirects: { '/links': '/enlaces', '/faq': '/preguntas' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404') })],
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['.ngrok-free.dev'],
    },
  },
});
