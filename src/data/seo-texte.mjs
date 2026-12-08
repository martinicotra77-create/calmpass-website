// SEO-Texte (08.12.2026): liest seo-texte.md im Website-Ordner beim Bauen ein. Eine Quelle für Doku und Website.
// Aufbau je Seite in seo-texte.md: „## N · Name `/pfad`“, Zeilen **SEO-Titel:** und **Meta:**, dann der Text ab der
// ersten „### “-Überschrift. Erste ### = Überschrift des Ratgebers mit Einleitung, weitere ### = Abschnitte,
// eine ### mit „Fragen“ = FAQ (Frage fett in einer Zeile, Antwort in der nächsten).
// Erlaubt im Text: Absätze, Listen mit „- “ oder „1. “, **fett**, [Link](/pfad). Mehr kann der kleine Umwandler nicht.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s)
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

// Block (durch Leerzeilen getrennt) → HTML: Liste oder Absatz
function block(text) {
  const zeilen = text.split('\n').filter((z) => z.trim());
  if (zeilen.every((z) => z.startsWith('- '))) return `<ul>${zeilen.map((z) => `<li>${inline(z.slice(2))}</li>`).join('')}</ul>`;
  if (zeilen.every((z) => /^\d+\.\s/.test(z))) return `<ol>${zeilen.map((z) => `<li>${inline(z.replace(/^\d+\.\s/, ''))}</li>`).join('')}</ol>`;
  return `<p>${inline(zeilen.join(' '))}</p>`;
}
const bloecke = (text) => text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);

// Fragen: **Frage** in einer Zeile, Antwort darunter
function fragen(text) {
  const out = [];
  for (const b of bloecke(text)) {
    const [kopf, ...rest] = b.split('\n');
    const m = /^\*\*(.+)\*\*$/.exec(kopf.trim());
    if (m) out.push({ frage: m[1], antwort: inline(rest.join(' ').trim()) });
  }
  return out;
}

// Überschrift in Titel + betontes Ende teilen (für SektionKopf): an „:“ oder am letzten Komma
function teilen(t) {
  const i = t.indexOf(':') >= 0 ? t.indexOf(':') + 1 : t.lastIndexOf(',') + 1;
  if (i <= 0) return { titel: t, betont: undefined };
  return { titel: t.slice(0, i).trim(), betont: t.slice(i).trim() };
}

function lesen() {
  const md = readFileSync(join(process.cwd(), 'seo-texte.md'), 'utf8').replace(/\r/g, '');
  const seiten = {};
  for (const teil of md.split(/\n(?=## \d+ · )/).slice(1)) {
    const pfad = /`([^`]+)`/.exec(teil.split('\n')[0])?.[1];
    if (!pfad) continue;
    const seoTitel = /^\*\*SEO-Titel:\*\* (.+)$/m.exec(teil)?.[1].trim();
    const meta = /^\*\*Meta:\*\* (.+)$/m.exec(teil)?.[1].trim();
    const koerper = teil.slice(teil.indexOf('\n### ') + 1).replace(/\n---\s*$/, '');
    const h3 = koerper.split(/\n(?=### )/).map((s) => {
      const [kopf, ...rest] = s.split('\n');
      return { titel: kopf.replace(/^### /, '').trim(), text: rest.join('\n') };
    });
    const [erste, ...weitere] = h3;
    const faq = weitere.find((a) => /Fragen/.test(a.titel));
    seiten[pfad] = {
      seoTitel,
      meta,
      ...teilen(erste.titel),
      einleitung: bloecke(erste.text).map(block).join(''),
      abschnitte: weitere.filter((a) => a !== faq).map((a, i) => ({
        titel: a.titel,
        id: `r${i + 1}`,
        html: bloecke(a.text).map(block).join(''),
      })),
      fragen: faq ? fragen(faq.text) : [],
    };
  }
  return seiten;
}

export const seoTexte = lesen();
