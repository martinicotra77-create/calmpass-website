import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { versteckt } from './src/data/pages.mjs';

// Platzhalter-Domain, später durch die echte ersetzen.
const site = 'https://calmpass.de';

// Versteckte Seiten (Danke, Landingpages, 404) kommen nicht in die sitemap.xml.
const ausgeschlossen = versteckt.map((p) => new URL(p.url, site).href.replace(/\/?$/, '/'));

export default defineConfig({
  site,
  integrations: [
    sitemap({
      filter: (page) => !ausgeschlossen.includes(page.replace(/\/?$/, '/')),
    }),
  ],
});
