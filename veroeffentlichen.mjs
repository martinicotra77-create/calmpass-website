// Baut die Website und legt eine Kopie für GitHub Pages in den Ordner website/.
// Online: https://martinicotra77-create.github.io/calmpass-website/website/
// Aufruf im Website-Ordner: node veroeffentlichen.mjs  (danach committen und pushen)
//
// Warum: GitHub Pages zeigt das Repo unter /calmpass-website/. Die Website nutzt Pfade ab „/“
// (z. B. /bilder/hero-b.jpg). Das Skript setzt davor das Präfix /calmpass-website/website.
// Die Vorschau bekommt „noindex“, damit Google die Testversion nicht aufnimmt.
import { execSync } from 'node:child_process';
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const praefix = '/calmpass-website/website';
const ziel = 'website';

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
  if (!['.html', '.css', '.js'].includes(art)) continue;
  let text = readFileSync(datei, 'utf8');
  // href="/…", src="/…", action="/…", url(/…) und url("/…"), aber nicht „//“ (externe Adressen)
  text = text
    .replace(/(href|src|action|data-clip)="\/(?!\/)/g, `$1="${praefix}/`)
    .replace(/url\((["']?)\/(?!\/)/g, `url($1${praefix}/`);
  if (art === '.html') text = text.replace('<head>', '<head><meta name="robots" content="noindex">');
  writeFileSync(datei, text);
  anzahl++;
}
console.log(`Fertig: ${anzahl} Dateien in ${ziel}/ angepasst.`);

// Dokumente für Miro (miro/) gleich mit erneuern
execSync('node miro-erzeugen.mjs', { stdio: 'inherit' });
console.log('Jetzt committen und pushen.');
