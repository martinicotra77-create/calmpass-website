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
  ['seo-texte.md', 'seo-texte', 'SEO-Texte (Ratgeber)', 'Texte', 'SEO-Texte und Snippets (Title, Description) für 8 Seiten, Stand 10.12.2026'],
  ['geo-protokoll.md', 'geo-protokoll', 'GEO-Testprotokoll', 'Planung', '5 Fragen an ChatGPT, Perplexity und Google: wird Calmpass genannt? Startwert 10.12.2026'],
  ['texte/home.md', 'text-home', 'Text: Homepage', 'Texte', 'Finale Texte, Kurs Tag 5'],
  ['texte/angebot.md', 'text-angebot', 'Text: Angebot', 'Texte', 'So funktioniert\'s'],
  ['texte/ueber-uns.md', 'text-ueber-uns', 'Text: Über uns', 'Texte', 'Wer dahintersteht'],
  ['texte/beweise.md', 'text-beweise', 'Text: Beweise', 'Texte', 'Woher die Infos kommen'],
  ['texte/kontakt.md', 'text-kontakt', 'Text: Kontakt', 'Texte', 'Fragen und Antwortzeit'],
  ['texte/danke.md', 'text-danke', 'Text: Danke', 'Texte', 'Nach dem Gratis-Check'],
  ['texte/gratis-check.md', 'text-gratis-check', 'Text: Gratis-Check', 'Texte', 'Formular, Liste per Mail'],
  ['texte/lp-fruehplaner.md', 'text-lp-fruehplaner', 'Text: Sales-Page Frühplaner', 'Texte', 'Für Mara, 10 Sections, ohne Menü (10.12.2026)'],
  ['texte/lp-last-minute.md', 'text-lp-last-minute', 'Text: Sales-Page Last-Minute', 'Texte', 'Für Tim, 10 Sections, ohne Menü (10.12.2026)'],
];

rmSync(ziel, { recursive: true, force: true });
mkdirSync(join(ziel, 'md'), { recursive: true });

const karten = { Strategie: [], Branding: [], Planung: [], Design: [], Texte: [], Website: [], Social: [] };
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
// Social Media (Kurs Woche 4): liegt neben dem Website-Ordner in Calmpass/social-media
const social = join(calmpass, 'social-media');
if (existsSync(social)) {
  const sm = [
    ['INSTAGRAM.md', 'instagram', 'INSTAGRAM.md', 'Instagram-Kanal: Zutaten, Spielregeln, Vorbilder, Profil, Content-System'],
    ['VOICE.md', 'voice', 'VOICE.md', 'Stimmprofil für alle Instagram-Texte'],
    ['SOCIAL-CD.md', 'social-cd', 'SOCIAL-CD.md', 'Instagram-Design: Farben pro Thema, Schriften, Carousel- und Reel-Regeln'],
    ['redaktionsplan.md', 'redaktionsplan', 'Redaktionsplan 22.12.–29.01.', '17 Feed-Posts mit Säule, Job, Formel, Hook, CTA, Cover-Farbe und Status'],
    ['woche1-texte.md', 'woche1-texte', 'Woche 1: Texte', 'Posts 1–6 (22.12.–10.01.): Reel-Skripte, Carousel-Folien, Captions'],
    ['woche-2-texte.md', 'woche-2-texte', 'Woche 2: Texte', 'Posts 7–9 (12.–15.01., Wissen): Carousels und Reel-Skript'],
    ['woche-3-texte.md', 'woche-3-texte', 'Woche 3: Texte', 'Posts 10–13 (17.–22.01., Mitmachen): Carousels, Reel-Skripte, POV-Reel'],
    ['woche-4-texte.md', 'woche-4-texte', 'Woche 4: Texte', 'Posts 14–17 (24.–29.01., Angebot): Carousels, Reel-Skripte, Story mit Link'],
  ];
  for (const [quelle, name, titel, text] of sm) {
    const roh = readFileSync(join(social, quelle), 'utf8');
    writeFileSync(join(ziel, 'md', `${name}.md`), roh);
    writeFileSync(join(ziel, `${name}.html`), seite(titel, markdown(roh)));
    karten.Social.push({ titel, text, html: `${name}.html`, md: `md/${name}.md` });
  }
  mkdirSync(join(ziel, 'social-media'), { recursive: true });
  mkdirSync(join(ziel, 'social-media', 'logbuch'), { recursive: true });
  for (const d of ['oekosystem-map.svg', 'profilbild.png', 'redaktionsplan.csv', 'logbuch/profilraster.png', 'logbuch/highlights.png']) cpSync(join(social, d), join(ziel, 'social-media', d));
  karten.Social.unshift({ titel: 'Ökosystem-Map', text: 'Alle Kanäle um die Website, Paid, Owned, Shared, Earned', html: 'social-media/oekosystem-map.svg' });
  karten.Social.push({ titel: 'Profilraster', text: 'Vorschau des Feeds: eine Cover-Farbe pro Thema', html: 'social-media/logbuch/profilraster.png' });
  karten.Social.push({ titel: 'Highlight-Cover', text: 'Start hier, Länder, So geht\'s, Quellen, FAQ in den Palettenfarben', html: 'social-media/logbuch/highlights.png' });
  karten.Social.push({ titel: 'Redaktionsplan als CSV', text: 'Zum Import in Google Sheets', html: 'social-media/redaktionsplan.csv' });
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
// Alle fertigen Seiten (Stand 09.12.2026, alle aus Bausteinen)
karten.Website.push({ titel: 'Homepage', text: 'Hero, Agenten, Ablauf, Reiseziele, FAQ', html: 'https://martinicotra77-create.github.io/calmpass-website/website/' });
karten.Website.push({ titel: "So funktioniert's", text: 'App-Einblick mit Buttons „App herunterladen“, Vor · Während · Danach, Testwoche, Preise nach der Product Ladder, FAQ', html: 'https://martinicotra77-create.github.io/calmpass-website/website/angebot/' });
karten.Website.push({ titel: 'Testwoche (auf So funktioniert\x27s)', text: 'Zwei Karten Sofort und Später, Klick zeigt den Ablauf 01–03 (07.12.2026)', html: 'https://martinicotra77-create.github.io/calmpass-website/website/angebot/#testwoche' });
karten.Website.push({ titel: 'Welcher Typ bist du?', text: 'Frühplaner und Last-Minute auf einer Seite (07.12.2026)', html: 'https://martinicotra77-create.github.io/calmpass-website/website/welcher-typ/' });
karten.Website.push({ titel: 'Über uns', text: 'Geschichte mit Mauritius, Werte, KI-Agenten', html: 'https://martinicotra77-create.github.io/calmpass-website/website/ueber-uns/' });
karten.Website.push({ titel: 'Kontakt', text: 'Formular an HubSpot, Terminbuchung „Testwoche-Start“, was danach passiert (09.12.2026)', html: 'https://martinicotra77-create.github.io/calmpass-website/website/kontakt/' });
karten.Website.push({ titel: 'FAQ', text: 'Alle Fragen an einem Ort, nach Themen und mit Suche; die Seiten zeigen nur ihre 3 wichtigsten (09.12.2026)', html: 'https://martinicotra77-create.github.io/calmpass-website/website/faq/' });
karten.Website.push({ titel: 'Länder-Check', text: 'Die 15 Startländer', html: 'https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/' });
karten.Website.push({ titel: 'Länderseite (Beispiel Thailand)', text: 'Vorlage für alle 15, Angaben pro Land noch in Prüfung', html: 'https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/thailand/' });
karten.Website.push({ titel: 'Gratis-Check', text: 'Formular: Vorname, Ziel, Abflugdatum, Mail, sendet an HubSpot (09.12.2026)', html: 'https://martinicotra77-create.github.io/calmpass-website/website/gratis-check/' });
karten.Website.push({ titel: 'Danke', text: 'Nach dem Gratis-Check: Testwoche jetzt oder Wunschtermin, Terminbuchung eingebettet (versteckt)', html: 'https://martinicotra77-create.github.io/calmpass-website/website/danke/' });
karten.Website.push({ titel: 'Landingpage Last-Minute', text: 'Für Tim, aus Anzeigen (versteckt)', html: 'https://martinicotra77-create.github.io/calmpass-website/website/lp/last-minute/' });
karten.Website.push({ titel: 'Landingpage Frühplaner', text: 'Für Mara, aus Anzeigen und Newsletter (versteckt)', html: 'https://martinicotra77-create.github.io/calmpass-website/website/lp/fruehplaner/' });
karten.Website.push({ titel: 'AGB', text: 'Gratis-Check, Testwoche, Pass und Varianten (Entwurf, 07.12.2026)', html: 'https://martinicotra77-create.github.io/calmpass-website/website/agb/' });
karten.Website.push({ titel: 'Stil-Board', text: 'Alle Bausteine aus DESIGN.md Punkt 8', html: 'https://martinicotra77-create.github.io/calmpass-website/website/bausteine/' });

// ---------- Drei Ansichten am Ende (09.12.2026): Website am Computer, Website am Handy, Ein Blick in die App ----------
const seitenListe = [
  ['Startseite', ''], ["So funktioniert's", 'angebot/'], ['Welcher Typ bist du?', 'welcher-typ/'], ['Länder-Check', 'reiseziele/'],
  ['Länderseite Thailand', 'reiseziele/thailand/'], ['Länderseite Japan', 'reiseziele/japan/'], ['Gratis-Check', 'gratis-check/'],
  ['Über uns', 'ueber-uns/'], ['Kontakt', 'kontakt/'], ['FAQ', 'faq/'], ['Danke (nach dem Gratis-Check)', 'danke/'],
  ['Landingpage Frühplaner', 'lp/fruehplaner/'], ['Landingpage Last-Minute', 'lp/last-minute/'],
  ['Impressum', 'impressum/'], ['Datenschutz', 'datenschutz/'], ['AGB', 'agb/'], ['404', '404.html'],
];
const ansicht = (art) => {
  const handy = art === 'handy';
  const w = handy ? 390 : 1440, hgt = handy ? 844 : 900;
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Website am ${handy ? 'Handy' : 'Computer'} · Calmpass</title>
<link rel="icon" href="../public/logo/favicon.svg" type="image/svg+xml">
<style>
@font-face{font-family:"Lexend";src:url("../public/fonts/lexend-latin.woff2") format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box}html,body{height:100%}
body{margin:0;background:#E9ECEE;color:#0E2F4E;font-family:"Lexend",system-ui,sans-serif;display:flex;flex-direction:column}
.leiste{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:12px 16px;background:#0E2F4E;color:#F7F7F5;font-size:14px}
.leiste b{font-weight:600}
.leiste select{min-height:40px;padding:0 12px;border-radius:999px;border:1px solid rgba(247,247,245,.4);background:#173D60;color:#F7F7F5;font:inherit}
.leiste a{color:#85CED1;font-weight:600}
.leiste :focus-visible{outline:2px solid #85CED1;outline-offset:2px}
.buehne{flex:1;min-height:0;display:flex;justify-content:center;align-items:${handy ? 'center' : 'flex-start'};overflow:auto;padding:${handy ? '24px' : '0'}}
${handy
  ? '.rahmen{width:414px;height:868px;padding:12px;border-radius:52px;background:#0E2F4E;box-shadow:0 30px 60px rgba(14,47,78,.25);flex:none}.rahmen iframe{width:390px;height:844px;border:0;border-radius:40px;background:#fff;display:block}'
  : '.skala{width:100%;height:100%;overflow:hidden;position:relative}.skala iframe{position:absolute;top:0;left:0;width:1440px;border:0;background:#fff;transform-origin:0 0}'}
</style></head><body>
<div class="leiste"><b>Calmpass · Website am ${handy ? 'Handy (390 px)' : 'Computer (1440 px)'}</b>
<label>Seite: <select id="seite">${seitenListe.map(([t, u]) => `<option value="${u}">${t}</option>`).join('')}</select></label>
<a id="neu" href="https://martinicotra77-create.github.io/calmpass-website/website/" target="_blank" rel="noopener">In neuem Tab öffnen</a></div>
<div class="buehne">${handy ? '<div class="rahmen"><iframe id="f" title="Calmpass Website am Handy" src="https://martinicotra77-create.github.io/calmpass-website/website/"></iframe></div>' : '<div class="skala" id="s"><iframe id="f" title="Calmpass Website am Computer" src="https://martinicotra77-create.github.io/calmpass-website/website/"></iframe></div>'}</div>
<script>
const f = document.getElementById('f'), sel = document.getElementById('seite'), neu = document.getElementById('neu');
const start = new URLSearchParams(location.search).get('seite');
if (start !== null && [...sel.options].some((o) => o.value === start)) { sel.value = start; f.src = 'https://martinicotra77-create.github.io/calmpass-website/website/' + start; neu.href = f.src; }
sel.addEventListener('change', () => { f.src = 'https://martinicotra77-create.github.io/calmpass-website/website/' + sel.value; neu.href = f.src; });
${handy ? `const b = document.querySelector('.buehne'), r = document.querySelector('.rahmen');
f.addEventListener('load', () => { try { const st = f.contentDocument.createElement('style'); st.textContent = 'html{scrollbar-width:none}html::-webkit-scrollbar{display:none}'; f.contentDocument.head.append(st); } catch {} });
function passen(){ r.style.zoom = Math.min(1, (b.clientHeight - 32) / 868, (b.clientWidth - 32) / 414); }
addEventListener('resize', passen); passen();` : `const s = document.getElementById('s');
function passen(){ const k = s.clientWidth / 1440; f.style.transform = 'scale(' + k + ')'; f.style.height = (s.clientHeight / k) + 'px'; }
addEventListener('resize', passen); passen();`}
</script></body></html>`;
};
writeFileSync(join(ziel, 'website-computer.html'), ansicht('computer'));
writeFileSync(join(ziel, 'website-handy.html'), ansicht('handy'));
const prototyp = 'app-prototyp/app-einblick.html';
const mitApp = existsSync(prototyp);
if (mitApp) cpSync(prototyp, join(ziel, 'app-einblick.html'));
karten.Website.push({ titel: 'Website am Computer', text: 'Alle Seiten in Desktop-Ansicht (1440 px), Seite oben wählen', html: 'website-computer.html' });
karten.Website.push({ titel: 'Website am Handy', text: 'Alle Seiten im Handy-Rahmen (390 px), Seite oben wählen', html: 'website-handy.html' });
if (mitApp) karten.Design.push({ titel: 'Ein Blick in die App', text: 'Klickbarer Prototyp: so funktioniert Calmpass als Web-App und als App', html: 'app-einblick.html' });
const tabs = [
  ['computer', 'Website · Computer', 'website-computer.html'],
  ['handy', 'Website · Handy', 'website-handy.html'],
  ...(mitApp ? [['app', 'Ein Blick in die App', 'app-einblick.html']] : []),
];
const tabBereich = `<section class="ansichten" aria-labelledby="ansichten-titel">
<h2 id="ansichten-titel">Die Website und die App <em>ansehen</em></h2>
<p class="leise">Die komplette Website am Computer und am Handy, dazu ein klickbarer Prototyp der App. Jede Ansicht gibt es auch als eigenen Link zum Einbetten in Miro.</p>
<div class="tabs" role="tablist" aria-label="Ansichten">${tabs.map(([id, t], i) => `<button role="tab" id="tab-${id}" aria-controls="panel-${id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${t}</button>`).join('')}</div>
${tabs.map(([id, t, src], i) => `<div role="tabpanel" id="panel-${id}" aria-labelledby="tab-${id}"${i ? ' hidden' : ''}><p class="leise klein"><a href="${src}" target="_blank" rel="noopener">${t} in eigenem Tab öffnen</a></p><iframe title="${t}" data-src="${src}"${i ? '' : ` src="${src}"`}></iframe></div>`).join('')}
</section>
<style>
.ansichten{position:relative;left:50%;width:min(1400px,calc(100vw - 32px));translate:-50% 0;margin-top:56px}
.ansichten h2,.ansichten > p{max-width:860px;margin-inline:auto}
.tabs{display:flex;flex-wrap:wrap;gap:8px;max-width:860px;margin:20px auto 16px}
.tabs button{min-height:44px;padding:0 20px;border-radius:999px;border:1px solid rgba(14,47,78,.2);background:#fff;color:#0E2F4E;font:inherit;font-weight:600;cursor:pointer}
.tabs button[aria-selected="true"]{background:#0E2F4E;color:#F7F7F5;border-color:#0E2F4E}
.tabs button:focus-visible{outline:2px solid #1F6B70;outline-offset:3px}
.ansichten [role="tabpanel"] iframe{display:block;width:100%;height:min(960px,88vh);border:1px solid rgba(14,47,78,.12);border-radius:20px;background:#fff}
.klein{font-size:14px;max-width:860px;margin:0 auto 10px}
</style>
<script>
const tabs = [...document.querySelectorAll('[role="tab"]')];
function zeige(t){ tabs.forEach((x) => { const an = x === t; x.setAttribute('aria-selected', an); x.tabIndex = an ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); p.hidden = !an; if (an) { const f = p.querySelector('iframe'); if (!f.src) f.src = f.dataset.src; } }); }
tabs.forEach((t, i) => { t.addEventListener('click', () => zeige(t)); t.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; zeige(n); n.focus(); } }); });
</script>`;

// ---------- Goal Achieved: Website (11.12.2026), alles für den Miro-Bereich an einer Stelle ----------
const shots = join(calmpass, 'screenshots-launch');
const bilder = ['desktop-home.jpeg', 'handy-home.jpeg', 'handy-salespage.jpeg'].filter((b) => existsSync(join(shots, b)));
bilder.forEach((b) => cpSync(join(shots, b), join(ziel, 'screenshots', b)));
const L = 'https://martinicotra77-create.github.io/calmpass-website';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const bildLeiste = bilder.length ? `<div class="goal-bilder">${bilder.map((b) => `<a href="screenshots/${b}" target="_blank" rel="noopener"><img src="screenshots/${b}" alt="Calmpass live: ${b.replace('.jpeg', '').replace('-', ' ')}" loading="lazy"></a>`).join('')}</div>` : '';
const goalBereich = `<section class="goal" aria-labelledby="goal-titel">
<p class="goal-label">Woche 3 · Showcase</p>
<h2 id="goal-titel">Goal Achieved: <em>Website</em></h2>
<div class="goal-raster">
<div class="goal-karte"><b>1 · Cockpit</b><p>Strategie, Entscheidungen, Werkzeug-Stack, PageSpeed mobil 100, GA4. Neu: Reiter „2.2 Website“ mit Vorgehen und Ergebnis.</p><p>${a('https://martinicotra77-create.github.io/calmpass-cockpit/', 'Cockpit öffnen')}</p></div>
<div class="goal-karte"><b>2 · Aufbau mit Claude Code</b><p>In Phasen mit STOPP gebaut: Briefing → Design → Build → Conversion → SEO/GEO → Launch. Die wichtigsten Etappen:</p><ol><li>${a(L + '/miro/brief.html', 'BRIEF: Website-Job, Sitemap, Keyword-Map')}</li><li>${a(L + '/miro/design.html', 'DESIGN: Farben, Schriften, Bausteine')}</li><li>${a(L + '/website/bausteine/', 'Stil-Board aller Bausteine')}</li><li>${a(L + '/miro/geo-protokoll.html', 'GEO-Testprotokoll mit Startwert')}</li></ol></div>
<div class="goal-karte"><b>3 · Live-Website</b><p>${a(L + '/website/', 'calmpass-website/website/')}</p><p>Gratis-Check-Formular → HubSpot, Terminbuchung, Cookie-Banner mit Consent Mode, GA4, Schema, Search Console.</p></div>
</div>
${bildLeiste}
<div class="goal-raster zwei">
<div class="goal-karte"><b>Rollen-Kompass</b>
<p><strong>Rolle: SEO-, Content- und GEO-Manager:in</strong> · operative Ebene · Start-up oder KMU</p>
<p><strong>Beleg aus der Website:</strong> Keyword-Map mit Hauptkeyword „Einreisebestimmungen“, 15 Länderseiten mit Quelle und Prüfdatum, Schema und llms.txt, GEO-Testprotokoll mit Startwert.</p>
<p><strong>Drei echte Stellen:</strong></p><ul><li>${a('https://himalayas.app/companies/we-love-x/jobs/seo-manager-m-f-d', 'SEO Manager (m/f/d) · We Love X')}</li><li>${a('https://himalayas.app/companies/animalz/jobs/senior-content-marketer-seo-218974187', 'Senior Content Marketer, SEO · Animalz')}</li><li>${a('https://himalayas.app/companies/discovered/jobs/seo-strategist', 'SEO Strategist (SEO/AEO) · Discovered Labs')}</li></ul>
<p><strong>Nächster Schritt:</strong> Search Console nach 4 Wochen auswerten und den GEO-Test wiederholen, als Mini-Projekt mit Vorher-Nachher-Zahl.</p>
<p class="leise klein"><strong>Zweite Option:</strong> Marketing-Automation/CRM (HubSpot): Formulare per API, Pipeline nach dem Sales Cycle, Consent Mode v2. Stellen z. B. ${a('https://himalayas.app/companies/sport-alliance-gmbh/jobs/marketing-technology-automation-manager-m-f-d', 'Sport Alliance')} und ${a('https://himalayas.app/companies/cookie-information/jobs/marketing-automation-manager', 'Cookie Information')}.</p></div>
<div class="goal-karte"><b>Entscheidung und Learning</b>
<p><strong>Entscheidung:</strong> Kein Hero-Video, ein ruhiges Standbild. Ruhe ist das Markenversprechen, ein Clip lenkt ab und kostet Ladezeit. Ergebnis: PageSpeed mobil 100.</p>
<p><strong>Learning:</strong> Live ist nicht lokal. Erst auf der echten Domain kam heraus, dass HubSpot die Formulare als Spam abfängt. Darum teste ich ab jetzt immer einmal als Kundin auf der Live-Seite.</p></div>
</div>
</section>
<style>
.goal{margin:56px 0 8px;padding:28px;border-radius:24px;background:#fff;border:1px solid rgba(14,47,78,.12)}
.goal-label{margin:0 0 6px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:#1F6B70}
.goal h2{margin-top:0}
.goal-raster{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-top:16px}
.goal-raster.zwei{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.goal-karte{padding:18px 20px;border-radius:16px;background:#F7F7F5}
.goal-karte b{display:block;margin-bottom:6px;color:#0E2F4E}
.goal-karte p,.goal-karte li{font-size:15px;line-height:1.5}
.goal-karte ol,.goal-karte ul{padding-left:20px;margin:6px 0}
.goal-bilder{display:flex;gap:12px;flex-wrap:wrap;margin-top:16px;align-items:flex-start}
.goal-bilder img{display:block;height:220px;width:auto;max-width:100%;object-fit:contain;border-radius:12px;border:1px solid rgba(14,47,78,.12)}
</style>`;

const namen = { Strategie: 'Strategie', Branding: 'Branding', Planung: 'Website-Planung', Design: 'Design', Texte: 'Website-Texte', Website: 'Website', Social: 'Social Media (Woche 4)' };
const uebersicht = `<p class="leise" style="margin:0 0 8px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:#1F6B70">Für Miro und zum Teilen</p>
<h1>Calmpass · <em>alle Dokumente</em></h1>
<p class="leise">Jeder Link lässt sich ohne Anmeldung öffnen und in Miro einbetten. „Öffnen“ zeigt das Dokument lesbar im Browser, „MD“ lädt die Markdown-Datei, „GitHub“ zeigt sie formatiert im Repository.</p>
<p><strong>Website live (seit 11.12.2026):</strong> <a href="https://martinicotra77-create.github.io/calmpass-website/website/" target="_blank" rel="noopener">martinicotra77-create.github.io/calmpass-website/website/</a></p>
${Object.entries(karten).filter(([, k]) => k.length).map(([b, k]) => `<h2>${namen[b]}</h2><div class="karten">${k.map((x) => `<div class="karte"><b>${x.titel}</b>${x.text ? `<span>${x.text}</span>` : ''}<div class="links"><a href="${x.html}">${x.html.endsWith('.zip') ? 'ZIP' : 'Öffnen'}</a>${x.md ? `<a href="${x.md}">MD</a>${x.github ? `<a href="${x.github}">GitHub</a>` : ''}` : ''}</div></div>`).join('')}</div>`).join('\n')}
${tabBereich}
${goalBereich}
<p class="leise" style="margin-top:48px;font-size:14px">Stand: ${new Date().toLocaleDateString('de-DE')}. Wird bei jedem Veröffentlichen neu erzeugt.</p>`;
writeFileSync(join(ziel, 'index.html'), seite('Alle Dokumente', uebersicht, false));
console.log(`Fertig: ${md.length} MD-Dateien als HTML und MD in ${ziel}/, Übersicht ${ziel}/index.html.`);
