# Calmpass · Capstone-Website

Woche 2: Übung 1 (Website-Job) und Übung 2 (Sitemap), danach BRIEF.md (v1.3), DESIGN.md (Look nach Branding v4) und die Website-Texte in `texte/`. Seit 03.12.2026 steht die **Homepage als erstes Grid** im Calmpass-Look (Handy und Desktop, Hamburger-Menü). Die Unterseiten sind innen noch graue Wireframes, Kopf und Fuß haben schon das Design.

## Ansehen und ändern

| Was | Wie |
| --- | --- |
| **`vorschau-starten.bat`** | Doppelklick: startet die Website und öffnet `vorschau.html` mit Handy (375 px) und Desktop (1280 px) nebeneinander. Zum Beenden das Fenster „Calmpass Website“ schließen. |
| `vorschau.html` | Vorschau Handy + Desktop. Zeigt nur etwas, wenn die Website läuft (`npm run dev`). |
| `raster-detektive.md` | Breakout 1: Flighty, Gumroad /about und Monzo bei 375, 768 und 1440 px zerlegt (Raster, Elemente, Mobile), mit Ideen für Calmpass |
| **`uebungen.html`** | Doppelklick, öffnet im Browser. Übung 1 und 2 auf einer Seite: Job wählen, Fragen, Seiten und Plätze ändern, Variante A/B umschalten. Diagramm und Checkliste passen sich sofort an. Gespeichert wird im Browser, Export per „Als Markdown herunterladen“. |
| `website-job.md` | Übung 1 als Text: drei Vorschläge und meine Entscheidung (Vorschlag 3, Vertrauen + Planen ohne Stress) |
| `sitemap.md` | Übung 2 als Text: 10 Fragen, Variante A und B, Empfehlung, Mermaid-Diagramm, Checkliste |
| `fundament.md` | Kurzfassung des Strategischen Fundaments für die Website |
| `BRIEF.md` | Briefing für die Website, Version 1.3 |
| `DESIGN.md` | Look der Website, Version 1.5: Farben, Schrift, Abstände, Formen, Animationen, Gestaltungsregeln mit Abschluss-Check, Referenzen, CSS-Tokens |
| `texte/` | Website-Texte: `angebot.md`, `ueber-uns.md`, `beweise.md`, `kontakt.md`, `danke.md`. Länderseiten folgen. |
| `vorlagen/handy-vorfuehrung.html` | Vorlage für die Animationen (Doppelklick): Handy-Vorführung Vor der Reise · Während · Danach, ruhige Buttons, Karten. Grundlage für den Einbau |
| Website | Im Ordner im Terminal: `npm run dev`, dann http://localhost:4321 öffnen. Homepage im Calmpass-Design, Unterseiten noch Wireframes. |

## Aufbau des Codes

| Datei | Inhalt |
| --- | --- |
| `src/styles/tokens.css` | Farben, Schriftgrößen, Abstände (aus DESIGN.md, Anhang). Handy-Werte im eigenen Block unten |
| `src/styles/global.css` | Grundstil: Buttons, Karten, Sticker, Status, Bild-Platzhalter |
| `src/layouts/Site.astro` | Kopf mit Hamburger-Menü (unter 1024 px), Fuß. Gilt für alle Seiten |
| `src/layouts/Base.astro` | Wireframe-Inhalt der Unterseiten (innerhalb von `Site`) |
| `src/components/home/` | Die 8 Sections der Homepage: Hero, Problem, Loesung, Schritte, Quellen, PlanenOhneStress, Faq, SchlussCta |
| `public/fonts/`, `public/logo/` | Lexend und Logos (aus `../branding/`) |

## Seiten ändern im Gerüst

Alle Seiten stehen in **`src/data/pages.mjs`** (Titel, URL, Platz, Job). Navigation, Footer, `noindex` und die `sitemap.xml` richten sich danach. Die Sections einer Seite stehen in der jeweiligen Datei unter `src/pages/`.

Hinweis: `uebungen.html` hat eigene Daten. Wenn du dort etwas änderst und es übernehmen willst, die Änderung auch in `pages.mjs` und `sitemap.md` eintragen (oder Claude darum bitten).

## Pro-Variante (laut Übungsblatt)

- `sitemap.md` mit Job, URL, Status und Mermaid-Diagramm
- Astro-Gerüst mit leeren Routen für jede Seite
- `sitemap.xml` über `@astrojs/sitemap`, versteckte Seiten (Danke, Landingpages, 404) ausgelassen
- 15 Länderseiten `/reiseziele/[land]` aus der Liste `laender` in `src/data/pages.mjs`
