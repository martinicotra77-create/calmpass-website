// Baut die Website und legt eine Kopie für GitHub Pages in den Ordner website/.
// Online: https://martinicotra77-create.github.io/calmpass-website/website/
// Aufruf im Website-Ordner: node veroeffentlichen.mjs  (danach committen und pushen)
//
// Warum: GitHub Pages zeigt das Repo unter /calmpass-website/. Die Website nutzt Pfade ab „/“
// (z. B. /bilder/hero-b.jpg). Das Skript setzt davor das Präfix /calmpass-website/website.
// Seit 11.12.2026 (Livegang ohne eigene Domain) ist das die echte Website. Leitfaden Rechtliches, Variante B:
// Solange die Anschrift im Impressum nicht geklärt ist, bekommt jede Seite „noindex“ (nur per Link teilen).
// Wenn die Anschrift steht: NOINDEX_ALLE auf false setzen. Die Platzhalter-Adresse aus astro.config.mjs
// wird in allen Seiten, sitemap.xml, robots.txt und llms.txt durch die Live-Adresse ersetzt.
// Mit eigener Domain später: site in astro.config.mjs ändern, praefix leeren, liveAdresse anpassen.
import { execSync } from 'node:child_process';
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const praefix = '/calmpass-website/website';
const ziel = 'website';
const NOINDEX_ALLE = true;
const platzhalter = 'https://calmpass.de';
const liveAdresse = 'https://martinicotra77-create.github.io' + praefix;

execSync('npx astro build', { stdio: 'inherit' });
rmSync(ziel, { recursive: true, force: true });
cpSync('dist', ziel, { recursive: true });

const dateien = (ordner) => readdirSync(ordner).flatMap((n) => {
  const p = join(ordner, n);
  return statSync(p).isDirectory() ? dateien(p) : [p];
});

let anzahl = 0;
for (const datei of dateien(ziel)) {
  const art = extname(datei);
  if (!['.html', '.css', '.js', '.xml', '.txt'].includes(art)) continue;
  let text = readFileSync(datei, 'utf8').split(platzhalter).join(liveAdresse);
  if (['.xml', '.txt'].includes(art)) { writeFileSync(datei, text); anzahl++; continue; }
  // href="/…", src="/…", action="/…", url(/…) und url("/…"), aber nicht „//“ (externe Adressen)
  text = text
    .replace(/(href|src|action|data-clip)="\/(?!\/)/g, `$1="${praefix}/`)
    .replace(/url\((["']?)\/(?!\/)/g, `url($1${praefix}/`);
  if (art === '.html' && NOINDEX_ALLE && !text.includes('<meta name="robots" content="noindex"')) text = text.replace('<head>', '<head><meta name="robots" content="noindex">');
  writeFileSync(datei, text);
  anzahl++;
}
console.log(`Fertig: ${anzahl} Dateien in ${ziel}/ angepasst.`);

// GitHub Pages liest 404.html nur ganz oben im Repo. Kopie der Calmpass-404 dorthin (Links sind schon absolut).
cpSync(`${ziel}/404.html`, '404.html');
console.log('404.html ins Repo-Hauptverzeichnis kopiert.');

// Dokumente für Miro (miro/) gleich mit erneuern
execSync('node miro-erzeugen.mjs', { stdio: 'inherit' });
console.log('Jetzt committen und pushen.');
