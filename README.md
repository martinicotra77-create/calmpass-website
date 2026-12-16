# Calmpass · Capstone-Website

Woche 2: Übung 1 (Website-Job) und Übung 2 (Sitemap), danach BRIEF.md (v1.11), DESIGN.md (v2.13, Look 2.0) und die Website-Texte in `texte/`. Seit 03.12.2026 hat die **Homepage den Look 2.0** aus dem Designkonzept (neutral, Off-White, Instrument Serif, Reisefotos, Intro mit Wortlogo). Handy und Desktop. Am 03.12.2026 (Kurs Tag 4) dazu: **Bausteine** als Komponenten in `src/components/bausteine/` (DESIGN.md Punkt 8, Stil-Board `/bausteine`), Menü als Pillen, Kartenstapel für die Agenten, Länder-Auswahl, FAQ mit Suche, Footer als Navy-Karte, Problem-Section, Stimmen-Section (Platzhalter), geschärfte Überschriften und ein **Moodboard** mit Leitbild-Prompt in `moodboard/`. Auch **So funktioniert's** (`/angebot`) ist fertig: Foto-Kopf (Phuket), Einblick in die App (Dashboard), Handy-Vorführung Vor · Während · Danach, Preiskarten mit Hover, FAQ wie auf der Startseite. Seit 04.12.2026 sind Homepage und `/angebot` **komplett aus Bausteinen** gebaut (neu: FotoKopf, Checkliste, ChipKarte, PreisKarten, Schluss), es gibt keine Pfeil-Icons mehr, und alle Buttons heben sich beim Drüberfahren. Seit 04.12.2026 stehen die finalen Texte aus `texte/` auf Homepage, `/angebot`, `/ueber-uns`, `/kontakt` und `/danke`, alles aus Bausteinen. Seit 04.12.2026 auch `/gratis-check`, `/reiseziele` mit allen 15 Länderseiten (Vorlage, Angaben pro Land noch in Prüfung) und beide Landingpages. Seit 07.12.2026: **AGB** im Design (Entwurf, vor dem Livegang prüfen lassen), neue Seite **Welcher Typ bist du?** (`/welcher-typ`, Frühplaner und Last-Minute auf einer Seite) und Menü in der Reihenfolge Home, So funktioniert's, Welcher Typ bist du?, Länder-Check, Gratis-Check, Über uns, Kontakt. Ebenfalls 07.12.2026: Preiskarten nach der Product Ladder (Pass, Pass Plus, Gruppen-Pass Plus mit „ca.“, Partner-Pass als Zusatz) und auf `/angebot` die Testwoche „jetzt oder Wunschtermin“ mit aufklappendem Ablauf. Seit 08.12.2026 sind auch Impressum, Datenschutz und 404 im Design. Seit 09.12.2026: Gratis-Check und Kontakt senden an HubSpot (Konto, Formular-IDs und Termin-Link in `src/data/hubspot.mjs`), Terminbuchung „Calmpass Testwoche-Start“ auf `/danke` und `/kontakt`, schema.org (Organisation, Produkt, FAQ), `public/llms.txt`. Am Abend: Seite **`/faq`** mit allen Fragen (Quelle `src/data/faq.mjs`, auf den Seiten nur 3), Buttons **„App herunterladen“** (Baustein `AppLaden`, Links in `src/data/app.mjs`), Abstände überall nach DESIGN.md, Miro-Seite mit Tabs **Website Computer / Handy** und dem klickbaren App-Prototyp `app-prototyp/app-einblick.html`. Seit 10.12.2026 (Kurs W3 Tag 4): **Sales-Pages** `/lp/last-minute` und `/lp/fruehplaner` mit 10 Sections, ohne Menü (`<Site schlicht>`, Bausteine `KopfSchlicht`/`FussSchlicht`), Test-Anfrage und Deal in HubSpot; neue **Titles und Descriptions** für Home, Angebot, Über uns, Kontakt (alle aus `seo-texte.md`); **canonical** und **Vorschaubild beim Teilen** (Open Graph, `public/og/calmpass.jpg`) auf jeder Seite; Fotos als **WebP**, Serif-Schrift als **WOFF2** (Homepage mobil Lighthouse 97–98); schema.org **WebSite** und **SoftwareApplication**; **GEO-Testprotokoll** `geo-protokoll.md`; Satz „Calmpass ist …“ oben auf Home und Angebot. **Seit 11.12.2026 live** auf GitHub Pages (noch keine eigene Domain): `node veroeffentlichen.mjs` setzt die echte Adresse in canonical, Vorschaubild, sitemap.xml, robots.txt, llms.txt und Schema ein, Seit dem Launch (Kurs W3 Tag 5, 11.12.2026) wieder **noindex auf allen Seiten** (`NOINDEX_ALLE`), bewusst so, weil Calmpass ein Capstone-Prototyp ohne Anschrift ist; Impressum und Datenschutz aus dem Generator, Footer mit Prototyp-Hinweis, **Cookie-Banner** (CookieConsent v3, `src/scripts/einwilligung.ts`), **GA4** erst nach Einwilligung (Mess-ID in `src/data/analytics.mjs`), Search-Console-Tag im Layout, eigene 404 auch live (`veroeffentlichen.mjs` kopiert sie ins Repo-Hauptverzeichnis).

## Ansehen und ändern

| Was | Wie |
| --- | --- |
| **`vorschau-starten.bat`** | Doppelklick: startet die Website und öffnet `vorschau.html` mit Handy (375 px) und Desktop (1280 px) nebeneinander. Zum Beenden das Fenster „Calmpass Website“ schließen. |
| **`website-ansehen.bat`** | Doppelklick: baut die Website und zeigt sie unter http://localhost:4325 (fertiger Stand, wie in den Sitzungen). Zum Beenden das Fenster „Calmpass Website 4325“ schließen. |
| **`Calmpass Website (online).url`** | Doppelklick: öffnet die Website online, geht immer, auch ohne Server. |
| `vorschau.html` | Vorschau Handy + Desktop. Zeigt nur etwas, wenn die Website läuft (`npm run dev`). |
| **`uebungen.html`** | Doppelklick, öffnet im Browser. Übung 1 und 2 auf einer Seite: Job wählen, Fragen, Seiten und Plätze ändern, Variante A/B umschalten. Diagramm und Checkliste passen sich sofort an. Gespeichert wird im Browser, Export per „Als Markdown herunterladen“. |
| `website-job.md` | Übung 1 als Text: drei Vorschläge und meine Entscheidung (Vorschlag 3, Vertrauen + Planen ohne Stress) |
| `sitemap.md` | Übung 2 als Text: 10 Fragen, Variante A und B, Empfehlung, Mermaid-Diagramm, Checkliste |
| `keyword-detektiv.md` | Breakout Keyword-Detektiv: drei Wettbewerber, Tabelle und Gap, Hauptkeyword „Einreisebestimmungen“, fünf Long-Tails, Google-Check, was auf der Website umgesetzt ist |
| `seo-keywordmapping.md` | SEO (08.12.2026): Websitestruktur, Keywordrecherche (Trends + Google-Suchvorschläge), Primär- und Sekundärkeywords für jede Seite inkl. 15 Länderseiten, SEO-Text Thailand (833 Wörter) |
| `seo-texte.md` | SEO-Texte (08.12.2026) für Home, So funktioniert's, Länder-Check, Welcher Typ, Gratis-Check, Über uns, Kontakt (322–549 Wörter) und Thailand (835); die Website liest sie beim Bauen (Baustein Ratgeber); seit 10.12.2026 auch die Snippets (SEO-Titel, Meta) für Home, Angebot, Über uns, Kontakt |
| `geo-protokoll.md` | GEO-Testprotokoll (10.12.2026): 5 Fragen an ChatGPT, Perplexity und Google, ob Calmpass genannt wird. Startwert 0 von 15, nach dem Livegang monatlich wiederholen |
| **`WERKZEUGE.md`** | Welches Werkzeug bei welchem Schritt (AI-Toolbox Part II): was eingerichtet ist, Landkarte bis Livegang, Prompt-Vorlage mit STOPP, Shot-Board Hero-Clip, Kosten und Rechte |
| `fundament.md` | Kurzfassung des Strategischen Fundaments für die Website |
| `BRIEF.md` | Briefing für die Website, Version 1.9 (mit Keyword-Map, Regeln für Texte und Sales-Page-Skizze am Ende) |
| `DESIGN.md` | Look der Website, Version 2.10: Farben, Schrift, Abstände, Formen, Bilder, Bewegung, Gestaltungsregeln mit Abschluss-Check, Punkt 8 Bausteine, Länder-Clips mit Links |
| **`moodboard/moodboard.html`** | Doppelklick: Bildwelt „Weite, Licht und Ruhe“ (5 Fotos, So ja / So nicht, Farben). `moodboard/leitbild-prompt.md`: Prompt fürs Hero-Bild. `moodboard/bildset-prompts.md`: Prompts für alle KI-Bilder (Welle 1 und 2 eingebaut, Rohfassungen in `bilder-roh/`, nicht im Repo) |
| **`konzept/designkonzept-v1.html`** | Doppelklick: Designkonzept Startseite + KI-Reiseplaner-Dashboard (Umschalter unten). Bilder in `konzept/bilder/`, Schrift in `konzept/schriften/` |
| `referenzen/` | Die vier gültigen Referenzbilder für den Look 2.0 (DESIGN.md Punkt 7) |
| `public/clips/` | Stumme Länder-Clips (mp4 + Standbild jpg) für die Länderköpfe, Herkunft in `src/data/bildnachweis.mjs` und DESIGN.md „Länder-Clips“ |
| `miro/` | Alle Dokumente zum Teilen und für Miro: jede MD-Datei als lesbares HTML und als MD, Core Architecture, Brand Board, Übersicht `miro/index.html`. Online: https://martinicotra77-create.github.io/calmpass-website/miro/ · erzeugt von `miro-erzeugen.mjs` (läuft bei `veroeffentlichen.mjs` mit) |
| `texte/` | Website-Texte: `home.md`, `angebot.md`, `ueber-uns.md`, `kontakt.md` (final seit 04.12.2026, Kurs Tag 5, noch nicht in die Seiten eingebaut), `beweise.md`, `danke.md`, `gratis-check.md`, `lp-fruehplaner.md`, `lp-last-minute.md` (08.12.2026). Die Angaben der Länderseiten stehen in `src/data/laender-angaben.mjs`. |
| Online | https://martinicotra77-create.github.io/calmpass-website/website/ (Website) · https://martinicotra77-create.github.io/calmpass-website/miro/ (alle Dokumente, für Miro) · https://martinicotra77-create.github.io/calmpass-website/website/bausteine/ (Stil-Board) |
| Website | Im Ordner im Terminal: `npm run dev`, dann http://localhost:4321 öffnen. Alle Seiten im Look 2.0 (seit 08.12.2026). |

## Aufbau des Codes

| Datei | Inhalt |
| --- | --- |
| `src/styles/tokens.css` | Farben, Schriften (Lexend, Instrument Serif), Größen, Abstände, Radien, Schatten (DESIGN.md 2.4) |
| `src/styles/global.css` | Grundstil und Bausteine: Überschriften, Section-Kopf, Raster, Buttons, Karten, Akkordeon, Zitat, Formularfeld, Mini-Pop-up, CTA-Band, Status-Punkte und Chips |
| `src/styles/intro.css` | Intro mit Wortlogo beim Öffnen der Startseite (einmal pro Besuch, `?intro` zum Testen) |
| `src/layouts/Site.astro` | Rahmen für alle Seiten: Schriften, Tokens, Intro, dazu die Bausteine Kopf und Fuß |
| `src/components/bausteine/` | Die Bausteine aus DESIGN.md Punkt 8 als Komponenten: Kopf, Fuss, SektionKopf, Knopf, Karte, DreiKarten, Kartenstapel, Schritte, Auswahl, Akkordeon, Zitat, Laufband, Feld, Toast, TextBild, CtaBand, FotoKopf, Checkliste, ChipKarte, PreisKarten, Schluss, GratisCheck, Zeitachse, Beweis, Rechtstext (AGB, Impressum, Datenschutz). Alle Seiten nur daraus bauen |
| `src/components/home/` | Die 8 Sections der Homepage, gebaut aus den Bausteinen: Hero (Foto Wat Arun mit Navy-Verlauf), Problem, Agenten (Kartenstapel + HandyBeispiel daneben), Ablauf, Stimmen (Platzhalter mit Laufband), Reiseziele (Länder-Auswahl), FotoBand, Faq (mit Suche) |
| `src/components/angebot/` | AppEinblick (Dashboard mit Karte, Tagesplan, Checkliste) und ReiseVorfuehrung (Handy Vor · Während · Danach) für `/angebot` |
| `public/fonts/`, `public/logo/`, `public/bilder/` | Schriften, Logos, Reisefotos (Unsplash, freie Lizenz) |

## Seiten ändern im Gerüst

Alle Seiten stehen in **`src/data/pages.mjs`** (Titel, URL, Platz, Job). Navigation, Footer, `noindex` und die `sitemap.xml` richten sich danach. Die Sections einer Seite stehen in der jeweiligen Datei unter `src/pages/`.

Hinweis: `uebungen.html` hat eigene Daten. Wenn du dort etwas änderst und es übernehmen willst, die Änderung auch in `pages.mjs` und `sitemap.md` eintragen (oder Claude darum bitten).

## Pro-Variante (laut Übungsblatt)

- `sitemap.md` mit Job, URL, Status und Mermaid-Diagramm
- Astro-Gerüst mit leeren Routen für jede Seite
- `sitemap.xml` über `@astrojs/sitemap`, versteckte Seiten (Danke, Landingpages, Stil-Board, 404) ausgelassen
- 15 Länderseiten `/reiseziele/[land]` aus der Liste `laender` in `src/data/pages.mjs`, die Einreise-Angaben (Pass, Visum, Formulare, Impfpflicht, mit offiziellem Antragslink, Quelle und Abrufdatum) aus `src/data/laender-angaben.mjs` (Auswärtiges Amt, abgerufen am 08.12.2026)

## Start-Prompt für jeden neuen Chat (Kurs W3 Tag 3, seit 09.12.2026)

Zu Beginn jedes neuen Chats zur Website einfügen:

```
Hier sind BRIEF.md (mit Keyword-Map und Abschnitt „Conversion“) und
DESIGN.md meiner Capstone-Website, dazu meine Seiten, Formular,
Danke-Seite und Terminbuchung. Arbeite auf dieser Basis. Wenn etwas
fehlt, widersprüchlich ist oder du etwas Neues vorschlägst: frag
mich zuerst.
```

## Stand nach dem Launch (11.12.2026)

- **HubSpot:** Live-Formulare kommen direkt im CRM an. Dafür steht `martinicotra77-create.github.io` in HubSpot unter Tracking-Code → Erweitertes Tracking → „Zusätzliche Website-Domains“.
- **GA4:** 14 Monate Aufbewahrung, Google Signals aus, `generate_lead` als wichtiges Ereignis, mit der Search Console verknüpft.
- **Search Console:** mit zwei Google-Konten bestätigt. Darum stehen in `src/layouts/Site.astro` zwei `google-site-verification`-Tags, beide drinlassen.
- **Alle Dokumente** (`miro/index.html`, erzeugt von `miro-erzeugen.mjs`): unten der Abschnitt „Goal Achieved: Website“ für Miro, Screenshots aus `../screenshots-launch/`.

### Seit Woche 4 (16.12.2026)

- `BRIEF.md` 1.12 hat am Ende den Abschnitt „Netz und Kanäle“ (Ökosystem-Map, Mix, Linkziele mit UTM, Barrieren, Kampagnen).
- `miro-erzeugen.mjs` nimmt jetzt auch `../social-media/` mit (Bereich „Social Media (Woche 4)“).
- Sobald der Instagram-Name feststeht: Link in den Footer und in Schema `sameAs` (nur dann `node veroeffentlichen.mjs`).

### Offen

**Am Präsentationstag (Pflicht):**
- Link „Alle Dokumente“ in Miro einfügen
- GA4-Echtzeit im zweiten Tab öffnen
- Live-Link in den Gruppen-Chat posten

**Instagram (vor Fr 18.12.2026):**
- Instagram-Konto anlegen (Business, Kategorie App-Seite): prüfen, ob @calmpass frei ist, sonst @calmpass.app. Profil aus INSTAGRAM.md Abschnitt 4 eintragen, Profilbild hochladen, noch nichts posten
- 6 Vorbild-Accounts in Instagram ansehen, Screenshots von Profil und Reels → Reel-Aufrufe für View-Ratio und Outlier-Faktor nachtragen
- 2–3 Sprachmemos (je 2 Min.) aufnehmen → VOICE.md 1.1
- Woche 1 laut lesen, Hashtags in der Instagram-Suche prüfen, Fremden-Test für den Account-Satz, Peer Review
- Eigenes Mauritius-Foto für Post 1 aussuchen · „in 2 Minuten“ (Post 2) einmal nachmessen, sonst „in wenigen Minuten“
- Do 17.12.: Instagram-CD, Vorlagen und Highlight-Cover in Canva · Fr 18.12.: Reels drehen, erste 3 Posts live
- Danach: Instagram-Link in Website-Footer und Schema sameAs

**Instagram danach:**
- Woche 2–4 ausformulieren (Werkstatt) · W5: Kampagne „Was brauche ich für …?“, Keyword-DM, Freebie
- Vor jedem Post: Länderangaben mit dem Auswärtigen Amt abgleichen (Website-Stand: abgerufen 08.12.2026)

**Bald, laut Kursplan:**
- Mittwoch (Pricing): feste Preise statt „ca.“ (`preise.mjs`)
- Woche 7: Mail nach dem Gratis-Check, Double-Opt-in

**Nach der Präsentation:**
- Test-Kontakte und Test-Deals in HubSpot löschen
- In HubSpot die Währung von USD auf Euro stellen

**Gegenlesen, wenn du Zeit hast (nur Kontrolle, nichts Neues):**
- Text Gratis-Check, SEO-Texte, Abschnitt „Kampagne“ im BRIEF
- Angaben der 15 Länderseiten und 4 offizielle Links von Hand prüfen
- Fristen im App-Prototyp gegenprüfen

**Bewusst offen, für den Prototyp unwichtig:**
- `hubspot.com`-Verweis in GA4, LinkedIn Post Inspector
- Anschrift, noindex, gelbe Kästen im Datenschutz

**Erst bei einem echten Start:** eigene Domain, Rechtstexte prüfen lassen, echte Stimmen und Fotos, Store-Links für die App.

**Weitere Punkte (aus der alten Liste):**
- Ratgeber-Texte für die anderen 14 Länderseiten (zuerst Japan, USA), Titel „Einreise Bali“ / „Einreise Sansibar“
- Google-Trends-Werte über einen Anker-Begriff vergleichbar machen
- Absolute Suchvolumen erst mit Google-Ads-Konto (Keyword Planner)
- Sitemap-Status in der Search Console prüfen
- GEO-Test wiederholen (nur KI-Assistenten, Google indexiert wegen noindex nicht)
- Sales-Pages sind noch von `/angebot` verlinkt (Checkliste: nur `/welcher-typ`)
- Text „Beweise“ erwähnt die KI-Agenten noch nicht
- Moodboard online stellen? (bisher nur lokal)
- Puffer „Holy Grail“: `WEBSITE.md` mit Überblick auf einer Seite
- Canva-Guidelines von Hand: Titel auf Instrument Serif
- Einmal anmelden über `/mcp`: claude.ai Adobe
- Tresor mit Impfpass: eigenes Häkchen im App-Formular (erst bei einer echten App)
- Länderangaben vor einem echten Start neu abrufen
