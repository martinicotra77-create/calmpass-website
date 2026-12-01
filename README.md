# Calmpass · Capstone-Website

Woche 2, Phase 1 (Briefing). Hier liegen Übung 1 (Website-Job) und Übung 2 (Sitemap). Das Design ist bewusst neutral, das Branding kommt später.

## Ansehen und ändern

| Was | Wie |
| --- | --- |
| **`uebungen.html`** | Doppelklick, öffnet im Browser. Übung 1 und 2 auf einer Seite: Job wählen, Fragen, Seiten und Plätze ändern, Variante A/B umschalten. Diagramm und Checkliste passen sich sofort an. Gespeichert wird im Browser, Export per „Als Markdown herunterladen“. |
| `website-job.md` | Übung 1 als Text: drei Vorschläge und meine Entscheidung (Vorschlag 3, Vertrauen + Planen ohne Stress) |
| `sitemap.md` | Übung 2 als Text: 10 Fragen, Variante A und B, Empfehlung, Mermaid-Diagramm, Checkliste |
| `fundament.md` | Kurzfassung des Strategischen Fundaments für die Website |
| Website-Gerüst | Im Ordner im Terminal: `npm run dev`, dann http://localhost:4321 öffnen. Graue Wireframes für jede Seite. |

## Seiten ändern im Gerüst

Alle Seiten stehen in **`src/data/pages.mjs`** (Titel, URL, Platz, Job). Navigation, Footer, `noindex` und die `sitemap.xml` richten sich danach. Die Sections einer Seite stehen in der jeweiligen Datei unter `src/pages/`.

Hinweis: `uebungen.html` hat eigene Daten. Wenn du dort etwas änderst und es übernehmen willst, die Änderung auch in `pages.mjs` und `sitemap.md` eintragen (oder Claude darum bitten).

## Pro-Variante (laut Übungsblatt)

- `sitemap.md` mit Job, URL, Status und Mermaid-Diagramm
- Astro-Gerüst mit leeren Routen für jede Seite
- `sitemap.xml` über `@astrojs/sitemap`, versteckte Seiten (Danke, Landingpages, 404) ausgelassen
- 15 Länderseiten `/reiseziele/[land]` aus der Liste `laender` in `src/data/pages.mjs`
