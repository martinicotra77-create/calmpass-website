import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { nichtInSitemap } from './src/data/pages.mjs';

// Platzhalter-Domain. Beim Veröffentlichen ersetzt veroeffentlichen.mjs sie durch die Live-Adresse
// auf GitHub Pages (noch keine eigene Domain, Stand 11.12.2026).
const site = 'https://calmpass.de';

// Versteckte Seiten (Danke, Landingpages, 404) sowie Impressum und Datenschutz kommen nicht in die sitemap.xml.
const ausgeschlossen = nichtInSitemap.map((p) => new URL(p.url, site).href.replace(/\/?$/, '/'));

export default defineConfig({
  site,
  integrations: [
    sitemap({
      filter: (page) => !ausgeschlossen.includes(page.replace(/\/?$/, '/')),
    }),
  ],
});
