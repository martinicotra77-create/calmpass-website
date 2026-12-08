// Erzeugt den Ordner miro/: alle Calmpass-Dokumente als HTML (lesbar im Browser) und als MD,
// dazu eine Übersicht miro/index.html. Über GitHub Pages kann jede:r die Links öffnen, z. B. in Miro eingebettet.
// Online: https://martinicotra77-create.github.io/calmpass-website/miro/
// Aufruf: node miro-erzeugen.mjs (läuft auch automatisch in veroeffentlichen.mjs). Danach committen und pushen.
// Ohne Zusatzpaket: ein kleiner Markdown-Umwandler unten reicht für unsere Dateien (Überschriften, Listen, Tabellen, Zitate, Code, Links).
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const ziel = 'miro';
const repo = 'https://github.com/martinicotra77-create/calmpass-website/blob/main/';
const calmpass = '..'; // Ordner Documents/Calmpass (Core Architecture, Branding liegen außerhalb des Repos)

// ---------- Markdown → HTML ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(esc(c)) - 1}\u0000`);
  s = esc(s)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img alt="$1" src="$2">')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2">$2</a>')
    .replace(/\*\*(.+?)\*\*(?!\*)/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/\[\[([^\]]+)\]\]/g, '$1');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
};
const zellen = (z) => z.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => inline(c.trim()));

function markdown(md) {
  const zeilen = md.replace(/\r/g, '').replace(/^---\n[\s\S]*?\n---\n/, '').split('\n');
  const out = [];
  let i = 0;
  while (i < zeilen.length) {
    const z = zeilen[i];
    if (!z.trim()) { i++; continue; }
    if (/^```/.test(z)) { const b = []; i++; while (i < zeilen.length && !/^```/.test(zeilen[i])) b.push(esc(zeilen[i++])); i++; out.push(`<pre><code>${b.join('\n')}</code></pre>`); continue; }
    const h = /^(#{1,6})\s+(.*)$/.exec(z);
    if (h) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue; }
    if (/^(-{3,}|\*{3,})\s*$/.test(z)) { out.push('<hr>'); i++; continue; }
    if (/^\|/.test(z) && /^\|?\s*:?-{2,}/.test(zeilen[i + 1] ?? '')) {
      const kopf = zellen(z); i += 2; const reihen = [];
      while (i < zeilen.length && /^\|/.test(zeilen[i])) reihen.push(zellen(zeilen[i++]));
      out.push(`<div class="tab"><table><thead><tr>${kopf.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${reihen.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^>/.test(z)) { const b = []; while (i < zeilen.length && /^>/.test(zeilen[i])) b.push(zeilen[i++].replace(/^>\s?/, '')); out.push(`<blockquote>${markdown(b.join('\n'))}</blockquote>`); continue; }
    if (/^\s*([-*+]|\d+[.)])\s+/.test(z)) {
      // Liste mit Einrückung: Unterpunkte werden verschachtelt
      const block = [];
      while (i < zeilen.length && (/^\s*([-*+]|\d+[.)])\s+/.test(zeilen[i]) || (/^\s{2,}\S/.test(zeilen[i]) && block.length))) block.push(zeilen[i++]);
      out.push(liste(block));
      continue;
    }
    const p = [];
    while (i < zeilen.length && zeilen[i].trim() && !/^(#{1,6}\s|```|>|\|)/.test(zeilen[i]) && !/^\s*([-*+]|\d+[.)])\s+/.test(zeilen[i])) p.push(zeilen[i++].trim());
    if (!p.length) p.push(zeilen[i++].trim()); // Schutz: Zeile passt zu keinem Muster (z. B. „|“ ohne Tabelle), sonst Endlosschleife
    out.push(`<p>${inline(p.join(' '))}</p>`);
  }
  return out.join('\n');
}
function liste(block) {
  const tiefe = (z) => z.match(/^\s*/)[0].length;
  const basis = tiefe(block[0]);
  const nummeriert = /^\s*\d+[.)]/.test(block[0]);
  const punkte = [];
  for (const z of block) {
    if (tiefe(z) <= basis && /^\s*([-*+]|\d+[.)])\s+/.test(z)) punkte.push({ text: z.replace(/^\s*([-*+]|\d+[.)])\s+/, ''), kinder: [] });
    else punkte.at(-1)?.kinder.push(z);
  }
  const tag = nummeriert ? 'ol' : 'ul';
  return `<${tag}>${punkte.map((p) => `<li>${inline(p.text.replace(/^\[( |x)\]\s*/i, (_, x) => (x === ' ' ? '☐ ' : '☑ ')))}${p.kinder.length ? (/^\s*([-*+]|\d+[.)])\s+/.test(p.kinder[0]) ? liste(p.kinder) : `<p>${inline(p.kinder.map((k) => k.trim()).join(' '))}</p>`) : ''}</li>`).join('')}</${tag}>`;
}

// ---------- Seite im Calmpass-Look ----------
const seite = (titel, inhalt, zurueck = true) => `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${titel} · Calmpass</title>
<link rel="icon" href="../public/logo/favicon.svg" type="image/svg+xml">
<style>
@font-face{font-family:"Lexend";src:url("../public/fonts/lexend-latin.woff2") format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:"Instrument Serif";src:url("../public/fonts/InstrumentSerif-Regular.ttf");font-display:swap}
@font-face{font-family:"Instrument Serif";src:url("../public/fonts/InstrumentSerif-Italic.ttf");font-style:italic;font-display:swap}
*{box-sizing:border-box}
body{margin:0;background:#F7F7F5;color:#0E2F4E;font-family:"Lexend",system-ui,sans-serif;font-size:16px;line-height:1.65}
main{max-width:860px;margin:0 auto;padding:40px 24px 80px}
.oben{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:32px;font-size:14px}
.oben img{height:30px}
a{color:#1F6B70;text-underline-offset:.18em;overflow-wrap:anywhere}
h1,h2{font-family:"Instrument Serif",Georgia,serif;font-weight:400;line-height:1.05;letter-spacing:-.01em}
h1{font-size:clamp(2.5rem,2rem + 2.5vw,3.75rem);margin:0 0 16px}
h2{font-size:clamp(1.75rem,1.5rem + 1vw,2.4rem);margin:48px 0 12px;padding-top:24px;border-top:1px solid rgba(14,47,78,.12)}
h3{font-size:1.1rem;margin:28px 0 8px}
h4,h5,h6{font-size:1rem;margin:20px 0 6px}
h1 em,h2 em{color:#1F6B70}
code{font-family:Consolas,monospace;font-size:.88em;background:#ECEFF2;padding:1px 5px;border-radius:5px;overflow-wrap:anywhere}
pre{background:#0E2F4E;color:#F7F7F5;padding:16px;border-radius:12px;overflow-x:auto}
pre code{background:none;color:inherit}
.tab{overflow-x:auto;margin:16px 0}
table{border-collapse:collapse;width:100%;font-size:14px;background:#fff}
th,td{border:1px solid rgba(14,47,78,.14);padding:8px 10px;text-align:left;vertical-align:top}
th{background:#E4F1F1}
blockquote{margin:16px 0;padding:4px 18px;border-left:3px solid #85CED1;background:#fff;border-radius:0 12px 12px 0}
hr{border:0;border-top:1px solid rgba(14,47,78,.12);margin:32px 0}
img{max-width:100%}
.knopf{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid rgba(14,47,78,.2);background:#fff;color:#0E2F4E;font-weight:600;text-decoration:none}
.karten{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));margin:16px 0}
.karte{display:flex;flex-direction:column;gap:6px;padding:18px 20px;background:#fff;border:1px solid rgba(14,47,78,.1);border-radius:18px}
.karte b{font-size:1.05rem}
.karte span{font-size:14px;color:rgba(14,47,78,.72)}
.karte .links{display:flex;gap:14px;margin-top:auto;padding-top:6px;font-size:14px;font-weight:600}
.leise{color:rgba(14,47,78,.72)}
</style></head>
<body><main>
<div class="oben"><img src="../public/logo/calmpass-logo-kombi-hell.svg" alt="calmpass">${zurueck ? '<a class="knopf" href="./">Alle Dokumente</a>' : ''}</div>
${inhalt}
</main></body></html>
`;

// ---------- Dokumente ----------
const md = [
  // [Quelle im Repo, Name, Titel, Bereich, Beschreibung]
  ['website-job.md', 'website-job', 'Website-Job (Übung 1)', 'Planung', 'Der eine Job der Website'],
  ['sitemap.md', 'sitemap', 'Sitemap (Übung 2)', 'Planung', 'Alle Seiten mit Aufgabe'],
  ['fundament.md', 'fundament', 'Strategisches Fundament', 'Planung', 'Kurzfassung der Strategie für die Website'],
  ['kommerzialisierung.md', 'kommerzialisierung', 'Kommerzialisierung', 'Strategie', ''],
  ['BRIEF.md', 'brief', 'BRIEF.md', 'Planung', 'Was auf die Website kommt'],
  ['keyword-detektiv.md', 'keyword-detektiv', 'Keyword-Detektiv', 'Planung', 'Wettbewerber, Keywords und SEO-Tags'],
  ['DESIGN.md', 'design', 'DESIGN.md', 'Design', 'Wie die Website aussieht, mit Bausteinen'],
  ['raster-detektive.md', 'raster-detektive', 'Raster-Detektive', 'Design', 'Auswertung der Referenz-Websites'],
  ['WERKZEUGE.md', 'werkzeuge', 'WERKZEUGE.md', 'Planung', 'Welches Werkzeug bei welchem Schritt'],
  ['moodboard/leitbild-prompt.md', 'leitbild-prompt', 'Leitbild-Prompt', 'Design', 'Prompt fürs Hero-Bild'],
  ['seo-keywordmapping.md', 'seo-keywordmapping', 'SEO: Keywordmapping', 'Planung', 'Websitestruktur, Keywordrecherche, Keywords pro Seite und Land (08.12.2026)'],
  ['moodboard/bildset-prompts.md', 'bildset-prompts', 'Bildset: KI-Bilder', 'Design', 'Prompts für alle KI-Bilder, Welle 1 und 2 eingebaut (08.12.2026)'],
  ['seo-texte.md', 'seo-texte', 'SEO-Texte (Ratgeber)', 'Texte', 'SEO-Texte für 8 Seiten, auf der Website als Ratgeber (08.12.2026)'],
  ['texte/home.md', 'text-home', 'Text: Homepage', 'Texte', 'Finale Texte, Kurs Tag 5'],
  ['texte/angebot.md', 'text-angebot', 'Text: Angebot', 'Texte', 'So funktioniert\'s'],
  ['texte/ueber-uns.md', 'text-ueber-uns', 'Text: Über uns', 'Texte', 'Wer dahintersteht'],
  ['texte/beweise.md', 'text-beweise', 'Text: Beweise', 'Texte', 'Woher die Infos kommen'],
  ['texte/kontakt.md', 'text-kontakt', 'Text: Kontakt', 'Texte', 'Fragen und Antwortzeit'],
  ['texte/danke.md', 'text-danke', 'Text: Danke', 'Texte', 'Nach dem Gratis-Check'],
  ['texte/gratis-check.md', 'text-gratis-check', 'Text: Gratis-Check', 'Texte', 'Formular, Liste per Mail'],
  ['texte/lp-fruehplaner.md', 'text-lp-fruehplaner', 'Text: Landingpage Frühplaner', 'Texte', 'Für Mara, Beispiel Japan'],
  ['texte/lp-last-minute.md', 'text-lp-last-minute', 'Text: Landingpage Last-Minute', 'Texte', 'Für Tim, Beispiel Kenia'],
];

rmSync(ziel, { recursive: true, force: true });
mkdirSync(join(ziel, 'md'), { recursive: true });

const karten = { Strategie: [], Branding: [], Planung: [], Design: [], Texte: [], Website: [] };
for (const [quelle, name, titel, bereich, text] of md) {
  const roh = readFileSync(quelle, 'utf8');
  writeFileSync(join(ziel, 'md', `${name}.md`), roh);
  writeFileSync(join(ziel, `${name}.html`), seite(titel, markdown(roh)));
  karten[bereich].push({ titel, text, html: `${name}.html`, md: `md/${name}.md`, github: repo + quelle });
}

// Core Architecture (eigenständige HTML-Datei)
if (existsSync(join(calmpass, 'Calmpass_Core_Architecture.html'))) {
  cpSync(join(calmpass, 'Calmpass_Core_Architecture.html'), join(ziel, 'core-architecture.html'));
  karten.Strategie.push({ titel: 'Core Architecture', text: 'Das Gesamtdokument: Strategie, Zielgruppen, Markt, Preis', html: 'core-architecture.html' });
}
karten.Strategie.push({ titel: 'Cockpit', text: 'Status, Reiter und To-dos des Capstones', html: 'https://martinicotra77-create.github.io/calmpass-cockpit/' });

// Brand Board mit Logos und Schriften, Moodboard-Fotos aus dem Repo
const branding = join(calmpass, 'branding');
if (existsSync(branding)) {
  for (const t of ['logo', 'schriften', 'calmpass-logos.zip']) cpSync(join(branding, t), join(ziel, 'branding', t), { recursive: true });
  const board = readFileSync(join(branding, 'calmpass-branding-v4-1.html'), 'utf8').replaceAll('../capstone-website/moodboard/', '../../moodboard/');
  writeFileSync(join(ziel, 'branding', 'brand-board.html'), board);
  karten.Branding.push({ titel: 'Brand Board v4.1', text: 'Farben, Schriften, Logos, Bildsprache', html: 'branding/brand-board.html' });
  karten.Branding.push({ titel: 'Logos zum Herunterladen', text: 'SVG und PNG als ZIP', html: 'branding/calmpass-logos.zip' });
}
karten.Branding.push({ titel: 'Brand Guidelines (Canva)', text: '10 Folien in Canva', html: 'https://www.canva.com/design/DAHclsjVljQ/edit' });

// Seiten, die schon als HTML im Repo liegen
karten.Design.push({ titel: 'Designkonzept v1', text: 'Startseite und Dashboard als Entwurf', html: '../konzept/designkonzept-v1.html' });
karten.Design.push({ titel: 'Moodboard', text: 'Weite, Licht und Ruhe: fünf Fotos', html: '../moodboard/moodboard.html' });
karten.Planung.unshift({ titel: 'Übungen 1 und 2', text: 'Website-Job und Sitemap auf einer Seite', html: '../uebungen.html' });
// Alle fertigen Seiten (Stand 07.12.2026, alle aus Bausteinen)
karten.Website.push({ titel: 'Homepage', text: 'Hero, Agenten, Ablauf, Reiseziele, FAQ', html: '../website/' });
karten.Website.push({ titel: "So funktioniert's", text: 'App-Einblick, Vor · Während · Danach, Testwoche jetzt oder Wunschtermin, Preise nach der Product Ladder, FAQ', html: '../website/angebot/' });
karten.Website.push({ titel: 'Testwoche (auf So funktioniert\x27s)', text: 'Zwei Karten Sofort und Später, Klick zeigt den Ablauf 01–03 (07.12.2026)', html: '../website/angebot/#testwoche' });
karten.Website.push({ titel: 'Welcher Typ bist du?', text: 'Frühplaner und Last-Minute auf einer Seite (07.12.2026)', html: '../website/welcher-typ/' });
karten.Website.push({ titel: 'Über uns', text: 'Geschichte mit Mauritius, Werte, KI-Agenten', html: '../website/ueber-uns/' });
karten.Website.push({ titel: 'Kontakt', text: 'Formular, Mail, was danach passiert', html: '../website/kontakt/' });
karten.Website.push({ titel: 'Länder-Check', text: 'Die 15 Startländer', html: '../website/reiseziele/' });
karten.Website.push({ titel: 'Länderseite (Beispiel Thailand)', text: 'Vorlage für alle 15, Angaben pro Land noch in Prüfung', html: '../website/reiseziele/thailand/' });
karten.Website.push({ titel: 'Gratis-Check', text: 'Formular: Ziel, Abflugdatum, Mail', html: '../website/gratis-check/' });
karten.Website.push({ titel: 'Danke', text: 'Nach dem Gratis-Check, Testwoche jetzt oder Wunschtermin (versteckt)', html: '../website/danke/' });
karten.Website.push({ titel: 'Landingpage Last-Minute', text: 'Für Tim, aus Anzeigen (versteckt)', html: '../website/lp/last-minute/' });
karten.Website.push({ titel: 'Landingpage Frühplaner', text: 'Für Mara, aus Anzeigen und Newsletter (versteckt)', html: '../website/lp/fruehplaner/' });
karten.Website.push({ titel: 'AGB', text: 'Gratis-Check, Testwoche, Pass und Varianten (Entwurf, 07.12.2026)', html: '../website/agb/' });
karten.Website.push({ titel: 'Stil-Board', text: 'Alle Bausteine aus DESIGN.md Punkt 8', html: '../website/bausteine/' });

const namen = { Strategie: 'Strategie', Branding: 'Branding', Planung: 'Website-Planung', Design: 'Design', Texte: 'Website-Texte', Website: 'Website' };
const uebersicht = `<p class="leise" style="margin:0 0 8px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:#1F6B70">Für Miro und zum Teilen</p>
<h1>Calmpass · <em>alle Dokumente</em></h1>
<p class="leise">Jeder Link lässt sich ohne Anmeldung öffnen und in Miro einbetten. „Öffnen“ zeigt das Dokument lesbar im Browser, „MD“ lädt die Markdown-Datei, „GitHub“ zeigt sie formatiert im Repository.</p>
${Object.entries(karten).filter(([, k]) => k.length).map(([b, k]) => `<h2>${namen[b]}</h2><div class="karten">${k.map((x) => `<div class="karte"><b>${x.titel}</b>${x.text ? `<span>${x.text}</span>` : ''}<div class="links"><a href="${x.html}">${x.html.endsWith('.zip') ? 'ZIP' : 'Öffnen'}</a>${x.md ? `<a href="${x.md}">MD</a><a href="${x.github}">GitHub</a>` : ''}</div></div>`).join('')}</div>`).join('\n')}
<p class="leise" style="margin-top:48px;font-size:14px">Stand: ${new Date().toLocaleDateString('de-DE')}. Wird bei jedem Veröffentlichen neu erzeugt.</p>`;
writeFileSync(join(ziel, 'index.html'), seite('Alle Dokumente', uebersicht, false));
console.log(`Fertig: ${md.length} MD-Dateien als HTML und MD in ${ziel}/, Übersicht ${ziel}/index.html.`);
