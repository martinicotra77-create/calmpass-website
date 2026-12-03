# DESIGN.md · Calmpass Website

**Version 1.5 · 03.12.2026** · Phase 2 (Design). 1.5: erstes Grid gebaut (Kurs Schritt 4), dabei nachgeschärft: Handy luftiger mit kleineren Überschriften, Hero-Überschrift mit Zeilenabstand 1,1 und am Desktop 72 px, am Handy deutliche Farbe beim Antippen und Karten ohne Bewegung, Hamburger-Menü unter 1024 px, im Hero nur der Button. Referenzen fürs Aussehen nur noch Flighty, Gumroad und Monzo (Raster-Detektive, `raster-detektive.md`). 1.1: Section 5 mit Beweis-Block, Verweis auf Website-Texte. 1.2: Abstände (Handy luftig, Computer Mischung), Formen dezenter, Button auf Navy in Maize. 1.3: Referenzen gewählt, Animationen entschieden (Vorlage `vorlagen/handy-vorfuehrung.html`), alles gegen die Referenzen geprüft und fertig. 1.4: Punkt 6 „Nicht so“ wird zu „So gestalten wir“ (Regeln positiv formuliert, Abschluss-Check). Gliederung nach Kurs-Leitfaden „Von der Marke zum Website-Design“, Schritt 3.

**BRIEF.md** sagt, *was* auf die Website kommt. **DESIGN.md** sagt, *wie es aussieht*. Claude hält sich bei allem, was gebaut wird, an beide Dateien, besonders an Punkt 6 „So gestalten wir“ (nach dem Bauen den Abschluss-Check abhaken). Wenn etwas fehlt oder sich widerspricht: zuerst fragen.

**Grundlage:** Brand Board `../branding/calmpass-branding-v4.html` (Branding v4, alle Entscheidungen mit Begründung) · Logos in `../branding/logo/` · Schriften in `../branding/schriften/`

---

## 1 · Marke

- **Drei Adjektive:** entspannt · smart · verspielt
- **Zielgruppe:** junge Berufstätige (25–35), die eine Fernreise selbst planen. A Frühplaner:innen (Mara, > 6 Wochen vor Abflug), B Last-Minute (Tim, ≤ 6 Wochen). Sie sind mit dem Handy unterwegs und lesen die Website zuerst dort.
- **Gewünschte Wirkung:** „Hier kann ich mich drauf verlassen, und es macht sogar Spaß.“ Ruhig wie ein Plan, mit Vorfreude wie ein Reisetagebuch. Nie Panik, nie Behörde, nie Hochglanz.
- **Ansprache:** du. Locker, klar, mit Augenzwinkern, wie eine Nachricht von einer Freundin. Kurze Sätze, höchstens ein Emoji pro Textblock (nur im Text, nie als Icon).
- **Leitsatz:** Du sagst, wohin du fliegst. Calmpass sagt dir, was du brauchst.

---

## 2 · Farbe

| Rolle | Name | Hex | Einsatz |
|---|---|---|---|
| Hauptfarbe | Calm Navy | `#0E2F4E` | Text, Überschriften, Konturen, Schatten, Logo, dunkle Sections |
| **Akzent für den CTA** | Tiefes Aqua | `#1F6B70` | Haupt-Buttons, Links, Häkchen. **Nur für Aktionen** |
| Akzent Ruhe | Aqua Splash (Pantone 2027) | `#85CED1` | Fortschritt, „erledigt“, Hervorhebungs-Flächen, Sticker |
| Akzent Vorfreude | Maize | `#F2C14E` | Sticker, Countdown, Abzeichen, **Button auf Navy-Flächen** (mit Navy-Schrift). Sonst nur kleine Flächen |
| Neutral 1 | Cloud Creme | `#F4F1E8` | Seiten-Hintergrund |
| Neutral 2 | Weiß | `#FFFFFF` | Karten, Formulare, wechselnde Sections |
| Signal (keine Markenfarbe) | Dringend | `#B54A2A` | nur „!! Dringend“, sehr sparsam |

**Mengen pro Seite:** ca. 50 % Creme · 22 % Weiß · 12 % Navy · 7 % Aqua Splash · 5 % Tiefes Aqua · 4 % Maize. Neutraltöne tragen, Tiefes Aqua führt zum CTA.

**Kontrast (WCAG 2.2, selbst nachgerechnet):**

| Kombination | Verhältnis | Ergebnis |
|---|---|---|
| Navy auf Creme / Weiß | 12,11 : 1 / 13,68 : 1 | ✓ AAA, Fließtext |
| Weiß auf Tiefem Aqua | 6,19 : 1 | ✓ AA, Button-Text |
| Tiefes Aqua auf Creme | 5,48 : 1 | ✓ AA, Links (immer unterstrichen) |
| Navy auf Aqua Splash | 7,65 : 1 | ✓ AAA |
| Navy auf Maize | 8,15 : 1 | ✓ AAA |
| Creme auf Navy | 12,11 : 1 | ✓ AAA, dunkle Sections |
| Aqua Splash auf Navy | 7,65 : 1 | ✓ AAA, Links/Akzente in dunklen Sections |
| Weiß auf Dringend | 5,28 : 1 | ✓ AA |
| Maize / Aqua Splash als Schrift auf Creme | 1,49 / 1,58 : 1 | ✕ **verboten** |

**Status:** nie nur über Farbe, immer Symbol + Wort: `✓ Erledigt` (Aqua Splash) · `! Bald fällig` (Maize) · `!! Dringend` (Dringend) · `○ Offen` (Weiß mit Navy-Kontur).

---

## 3 · Schrift

- **Lexend** (Google Fonts, variabel 100–900) für **alles**: Überschriften, Text, Buttons, Zahlen. Lokal eingebunden aus `../branding/schriften/lexend/` (WOFF2), **kein Abruf bei Google** (DSGVO).
- **Bricolage Grotesque** nur im Wortlogo, und das kommt als SVG (`calmpass-wortlogo-hell.svg`). Auf der Website wird Bricolage **nicht** als Schrift geladen.
- Warum eine Schrift: Lexend ist für leichtes Lesen gebaut, trennt I, l, 1 und O, 0 klar (wichtig bei Passnummern), lädt auf dem Handy schnell.

**Größen** (fließend zwischen 375 px und 1280 px Breite, CSS `clamp()`):

| Stufe | Handy → Desktop | Gewicht | Zeilenhöhe | Einsatz |
|---|---|---|---|---|
| Display | 38 → 72 px | 800 | 1,1 | nur Hero-Headline (Desktop ab 1024 px fest 72 px) |
| H1 | 34 → 64 px | 800 | 1,05 | Seitentitel |
| H2 | 26 → 44 px | 800 | 1,1 | Section-Titel |
| H3 | 20 → 24 px | 700 | 1,2 | Karten, Zwischentitel |
| Groß | 18 → 20 px | 400 | 1,6 | Sublines, Einleitungen |
| Text | 16 → 18 px | 400 | 1,6 | Fließtext |
| Klein | 14 px | 400 | 1,5 | Quellen, Stand-Datum, Hinweise |
| Label | 12 px | 700, Großbuchstaben, Abstand 0,14 em | 1,4 | Kicker über Section-Titeln (nur kurze Wörter) |
| Button | 16 px | 700 | 1 | Buttons |

- Kontrast H1 zu Text mindestens 2,5 : 1 in der Größe.
- Text nie unter 16 px (Ausnahme: Klein und Label). Zeilenlänge max. 70 Zeichen (`max-width: 68ch`).
- Überschriften links bündig, nie kursiv, nie ganz in Großbuchstaben. Buchstabenabstand Überschriften −0,02 em.
- Zahlen im Countdown: Gewicht 800, `font-variant-numeric: tabular-nums`.

---

## 4 · Abstände und Raster

**Abstands-System (nur diese Werte):** 4 · 8 · 16 · 24 · 32 · 48 · 64 · 80 · 96 · 128 px

**Entschieden 02.12.2026 (mit Testseite verglichen):** Handy **luftig**, Computer **Mischung** aus luftig und kompakt: oben/unten etwas knapper, innen in Karten und am Rand luftig.

| Wo | Handy | Desktop |
|---|---|---|
| Zwischen Sections (oben und unten) | 80 px | 80 px |
| Section-Titel → Inhalt | 32 px | 24 px |
| Zwischen Karten | 24 px | 24 px |
| Innenabstand Karten | 24 px | 32 px |
| Innenabstand Buttons | 14 × 24 px | 14 × 28 px |
| Seitenrand | 24 px | 32 px |

**Handy (unter 768 px), nachgeschärft am 03.12.2026 beim ersten Grid:** noch luftiger (Werte oben in der Spalte „Handy“) und Überschriften kleiner (Punkt 3: Display 38, H1 34, H2 26 px). Tablet behält die Desktop-Regeln mit 64 px zwischen den Sections.

**Navigation:** unter 1024 px ein Knopf „Menü“ (Hamburger), der das Menü bildschirmfüllend in Creme öffnet: große Links, darunter der Haupt-Button „Länder-Check starten“, Schließen per Knopf oder Esc. Ab 1024 px Menü als Zeile im Kopf, „Länder-Check“ als weißer Nebenbutton (der Haupt-Button der Ansicht steht im Hero).

**Raster:**
- Maximale Breite Inhalt **1120 px**, Text-Spalten max. 68 Zeichen.
- **Mobile first:** Basis 375 px, eine Spalte. Ab 768 px zwei Spalten, ab 1024 px bis zu drei. Breakpoints: 768 · 1024 · 1280 px.
- 12-Spalten-Raster auf Desktop, Gutter 24 px.

**Formen:**
**Entschieden 02.12.2026 (Testseite): dezenter Sticker-Look.** Gleiche Idee wie im Branding, aber feiner, damit die Website ruhig und erwachsen wirkt.
- Eckenradien: Karten und Bilder **16 px** · Formularfelder und FAQ **10 px** · Buttons, Sticker, Chips **ganz rund** (999 px) · kleine Elemente 8 px.
- Konturen: **1,5 px Navy** um Karten, Buttons, Felder, Fotos, Sticker.
- Schatten: **hart, ohne Weichzeichner, klein.** Karten `3px 3px 0 #0E2F4E`, Buttons `2px 2px 0 #0E2F4E`. Keine weichen Schatten.
- **Button auf Navy-Flächen** (Schluss-CTA, Footer): **Maize** mit Navy-Schrift (8,15 : 1), Creme-Rand, Creme-Schatten `2px 2px 0 #F4F1E8`. Tiefes Aqua hebt sich auf Navy nicht genug ab.
- Tap-Flächen mindestens **44 × 44 px**.
- Fokus-Rahmen: **3 px Navy**, 3 px Abstand (auf Navy-Flächen: 3 px Aqua Splash). Immer sichtbar.

**Icons:** einfache Linien-Icons, 2 px Strich in Navy, runde Enden (z. B. Lucide), 24 px. Keine Emojis als Icons.

**Logo im Kopf:** Kombination `calmpass-logo-kombi-hell.svg`, Höhe 32 px (Handy) / 40 px (Desktop), Alt-Text „calmpass, zur Startseite“. Im Footer auf Navy: `calmpass-logo-kombi-dunkel.svg`. Favicon: `favicon.svg`.

---

## 5 · Rhythmus und Bewegung

**Hintergrund-Wechsel** (nie zwei gleiche Sections hintereinander) und **Form-Wechsel** auf der Homepage (Storyline aus BRIEF.md, Punkt 7):

| # | Section | Hintergrund | Form |
|---|---|---|---|
| 1 | Hero | Creme | Text links (Headline, Subline, Länder-Auswahl „Wohin fliegst du?“), rechts Collage: 2 schräge Fotos + Sticker + Logo-Sticker. Auf dem Handy: Collage unter dem Text, kleiner |
| 2 | Problem | Weiß | kurzer Text + „Chaos“-Liste (30 Tabs, Forum sagt ja, Forum sagt nein …), locker gesetzt, leicht schräg |
| 3 | Lösung | Creme | Vorher/Nachher, zwei Spalten (Handy: untereinander): links Chaos, rechts Calmpass-Liste im App-Look |
| 4 | So geht's in 3 Schritten | Navy (Text Creme) | nummerierter Weg mit gepunkteter Flugroute zwischen ① ② ③, **keine drei gleichen Karten** |
| 5 | Quellen | Weiß | Beweis-Block aus `texte/beweise.md`: großes Statement „Warum du uns vertrauen kannst“ + Beispielkarte (Quelle, Stand-Datum) + kurze Punkte (15 Länder, offizielle Visa-Seiten, EU-Server) + ehrlicher Satz zu Kundenstimmen |
| 6 | Planen ohne Stress | Creme | **Handy-Vorführung zum Anklicken** (Idee Flighty): Handy links, Text rechts (Handy: untereinander). Drei Knöpfe **Vor der Reise · Während · Danach** wechseln Bildschirm, schwebende Hinweise und Text. Vorlage: `vorlagen/handy-vorfuehrung.html` |
| 7 | FAQ | Weiß | Akkordeon, 7 Fragen, eine offen |
| 8 | Schluss-CTA | Navy | ein Satz + ein Button „Länder-Check starten“ in **Maize** (siehe Formen), sonst nichts |

**Bildsprache:** „Reise-Scrapbook aus der Kamerarolle“. Fotos im Handy-Look (Blitz, Fensterplatz, Pass in der Hand), freigestellt mit Creme-Rand + Navy-Kontur, 2–6° schräg, 1–3 Sticker, Logo-Sticker einmal. Kein Text im Bild. Jedes Foto mit Alt-Text, Deko-Sticker mit `alt=""`. Bis echte Fotos da sind: neutrale Flächen mit Beschriftung.

**Bewegung: sanft und mit Absicht.**
- Dauer **200–450 ms**, Kurve weich federnd `cubic-bezier(.32,.94,.6,1)`. Nichts länger als 900 ms.
- **Buttons: nichts bewegt sich, der Schatten bleibt fest.** Nur die Farbe ändert sich: Drüberfahren etwas dunkler (Tiefes Aqua `#185a5e`, Maize `#e6b23c`), Klicken noch dunkler (`#12474a`, `#d9a52f`), 200 ms. (Entschieden 02.12.2026: Bewegen und bunte Lagen wie bei Gumroad waren zu unruhig.) **Am Handy und auf Touch-Geräten** (03.12.2026) wechselt die Farbe beim Antippen deutlich: Tiefes Aqua → Navy, Weiß → Aqua Splash, Maize auf Navy → Aqua Splash. Drüberfahren nur mit Maus.
- Karten: beim Drüberfahren 2 px nach oben links, Schatten von 3 auf 5 px, der kleine Sticker in der Karte kippt von −6° auf 6°. **Nur Tablet/Desktop mit Maus.** Am Handy bleiben die Info-Karten ruhig (03.12.2026).
- Sections: beim Hineinscrollen einmal sanft einblenden (Deckkraft 0 → 1, 12 px nach oben), nur einmal, nicht bei jedem Scrollen.
- Logo: Das Flugzeug hebt beim ersten Laden einmal ab (600 ms). Sticker im Hero wackeln beim Laden einmal leicht.
- Countdown und Fortschritt: Balken füllt sich beim Erscheinen einmal.
- **Handy-Vorführung:** wechselt **nur per Klick**, nicht beim Scrollen. Neuer Bildschirm blendet weich ein (450 ms), die zwei Hinweise kommen nacheinander wie Nachrichten (250 ms / 700 ms), Fortschrittsbalken füllt sich. Inhalt: **Vor der Reise** To-dos nach Frist · **Während** Tresor offline, Erinnerung Rückflug · **Danach** Rückblick, Dokumente löschen oder behalten, Calmpass weiterempfehlen (aus 1.2 „Rückblick und Empfehlung“).
- **`prefers-reduced-motion`:** alle Animationen aus, Inhalte sofort sichtbar.
- Keine Endlos-Animationen, kein Parallax, kein Mitscrollen (Scroll-Effekte), keine Effekte, die vom CTA ablenken.

---

## 6 · So gestalten wir

### Eigenständiger Stil

- **Clean, professionell und trotzdem spielerisch** (wie Flighty, Gumroad und Monzo): Raster, Schrift und Farben bleiben ruhig und streng. Spielerisch wird es durch **ein** auffälliges Element pro Ansicht (Sticker, Collage im Hero oder Handy-Vorführung) und durch kleine Momente beim Drüberfahren: Bewegung weich federnd, Karten heben sich leicht, der Sticker in der Karte kippt (Punkt 5).
- **Flächen:** nur Volltöne aus Punkt 2. Tiefe entsteht durch harte Schatten, Abstände und Schriftgrößen.
- **Schrift:** nur **Lexend**, für Headlines und für Fließtext. Bricolage Grotesque steckt nur im Wortlogo-SVG.
- **Hero:** asymmetrisch und linksbündig, die Headline dominiert. Features folgen in unterschiedlicher Gewichtung, z. B. 1 großes + 2 kleine Elemente oder eine Liste.
- **Icons:** nur aus **Lucide** (Linien, 2 px Strich, runde Enden, 24 px), einfarbig in Navy, auf Navy-Flächen in Creme.
- **Sprache:** konkret und prüfbar: Situationen, Orte, Zahlen, Nutzen in einem Satz. Ton: ruhig, direkt, auf Augenhöhe.
- **Hierarchie:** Hero-Headline und CTA tragen das meiste Gewicht. Alles andere ordnet sich darunter in klar abgestuften Größen ein (Punkt 3).

### Calmpass-Regeln

- **Farben:** ausschließlich die Palette aus Punkt 2. Normale Hinweise in **Maize** (`! Bald fällig`), Dringend-Rot nur für `!! Dringend`.
- **Text auf hellem Grund:** in **Navy**, Links in Tiefem Aqua (unterstrichen). Maize und Aqua Splash sind für Flächen, Sticker und Akzente da.
- **Schatten:** hart, klein, in Navy (auf Navy-Flächen in Creme).
- **Bilder:** Bildsprache aus Punkt 5 („Reise-Scrapbook aus der Kamerarolle“): echte Reisemomente im Handy-Look, ungestellt.
- **Bild und Text:** Text steht nie im Bild, sondern daneben, darüber oder darunter, als HTML.
- **Sticker:** max. 3 pro Bild oder Section.
- **Tonalität:** ruhige Optik. Wichtiges wird durch Position und Größe hervorgehoben. Höchstens ein Ausrufezeichen, nie mehrere hintereinander. Fristen als Datum oder ruhiger Countdown (ohne Sekunden, ohne Blinken).
- **Logo:** immer als Originaldatei aus `../branding/logo/` (im Kopf `calmpass-logo-kombi-hell.svg`, im Footer `calmpass-logo-kombi-dunkel.svg`), in Originalfarbe, Punkt vorn.
- **Preis:** erscheint ausschließlich auf `/angebot`.
- **Haupt-Button:** genau einer pro Ansicht, in Tiefem Aqua (auf Navy-Flächen in Maize). Weitere Aktionen sind sekundäre Buttons oder Links.

**Vermeiden** (typische KI-Standards): Verläufe, Glas-Effekte, leuchtende Ränder, weiche Schatten, Emojis als Icons, Postkarten-Strände, Hochglanz- und KI-Bilder.

### Mobile (Pflicht)

- Jede Seite funktioniert bei **375 px** Breite (Test: Browser → Untersuchen → Handy → iPhone SE).
- Text ab **16 px**, Formularfelder ab 16 px (sonst zoomt das iPhone).
- Tap-Flächen ab **44 × 44 px**, mit mindestens 8 px Abstand dazwischen.
- Inhalte passen in die Bildschirmbreite. Tabellen liegen in einem eigenen wischbaren Bereich.
- Text lässt sich auf 200 % vergrößern und bleibt vollständig sichtbar.

### Abschluss-Check (nach dem Bauen prüfen)

- [x] Alle Farben im Code kommen aus Punkt 2.
- [x] Die Schrift ist Lexend (statt Inter/Roboto/Arial/System).
- [x] Die Texte sind frei von Werbe-Floskeln wie „revolutionär“, „nahtlos“, „all-in-one“, „smarte Lösung“, „Reise deines Lebens“.
- [x] Es gibt genau 1 Haupt-Button pro Ansicht.
- [x] Die Seite funktioniert bei 375 px.

**Geprüft am 03.12.2026** für die Homepage (erstes Grid): bei 375, 768, 1024, 1280 und 1440 px nichts über den Rand, Text auf 200 % vergrößerbar. Die Unterseiten sind innen noch Wireframes.

---

## 7 · Entscheidungen

| Was | Entscheidung | Datum |
|---|---|---|
| Branding | v4, Schritt für Schritt geprüft (Markenkern, Voice und Stil aus v2; Farben, Schrift, Logo, Bildsprache neu) | 02.12.2026 |
| Farben | Palette 1 „Aqua Splash + Maize“: barrierefrei, Trend 2026/27, macht Spaß | 02.12.2026 |
| Schrift | Lexend für alles, Bricolage nur im Wortlogo (Atkinson verworfen wegen 0 mit Strich, DM Sans wegen I/l/1) | 02.12.2026 |
| Logo | „.calmpass“ einfarbig + Bildmarke Koffer-Sticker E1 | 02.12.2026 |
| Name | Calmpass bleibt fürs Capstone (keine gleichnamige Marke gefunden; Restrisiko Marke „Calm“, vor echtem Start prüfen) | 02.12.2026 |
| Abstände | ✅ Handy luftig, Computer Mischung (Sections 80 px, Titel→Inhalt 24 px), mit Testseite verglichen | 02.12.2026 |
| Raster und Formen | ✅ Raster wie vorgeschlagen; Formen dezenter (Ecken 16 px, Linie 1,5 px, Schatten 3/2 px); Button auf Navy in Maize | 02.12.2026 |
| Bewegung | ✅ weich federnd (Headspace), Buttons nur Farbwechsel, Karten heben sich (Gumroad), Handy-Vorführung zum Anklicken mit Vor der Reise · Während · Danach (Flighty) | 02.12.2026 |
| Gegenprüfung | ✅ Abstände, Formen und Bewegung gegen die Referenzen geprüft, passt | 02.12.2026 |
| Referenzen | ✅ fürs Aussehen nur noch Flighty, Gumroad und Monzo, Headspace raus | 03.12.2026 |
| Erstes Grid | ✅ Homepage gebaut und am Handy nachgeschärft: luftiger, kleinere Überschriften, Hero-Zeilenabstand 1,1 (Desktop 72 px), Farbe beim Antippen, Karten am Handy ruhig, Hamburger-Menü, im Hero nur der Button | 03.12.2026 |

**Referenzen (Kurs Schritt 2) ✅ gewählt am 02.12.2026, am 03.12.2026 verkleinert:** Fürs Aussehen gelten nur noch **Flighty, Gumroad und Monzo**. Was ich mag: clean und professionell, aber trotzdem spielerisch (Auswertung in `raster-detektive.md`).

| Website | Was ich mir abschaue | Für |
|---|---|---|
| [flighty.com](https://flighty.com) (Flug-Tracker-App) | Reise-App, die Stress nimmt: klare Infos auf einen Blick, ruhig, wirkt verlässlich | Design: Vertrauen, Aufbau der Infos |
| [gumroad.com/about](https://gumroad.com/about) | Sticker-Look mit harten Schatten und Linien, mutig; festes Raster (1120 px), Bento-Karten. Bei uns bewusst dezenter umgesetzt | Design: Formen, Karten, Sticker |
| [monzo.com](https://monzo.com) (Banking-App) | spricht junge Leute in einfacher Sprache an und wirkt trotzdem seriös; klares Raster mit 3 Spalten, runde Karten, dunkles Navy, Bilder kippen beim Drüberfahren | Sprache (Brand Voice) und Design: Raster, Karten, Ruhe mit einem spielerischen Detail |

Headspace ist seit 03.12.2026 kein Vorbild mehr fürs Aussehen.

Gleicher Seitentyp (App für Privatleute), kein direkter Wettbewerber.

**Erledigt 02.12.2026:** Brand Guidelines als Canva-Präsentation, 10 Folien (https://www.canva.com/design/DAHclsjVljQ/edit) · BRIEF.md Punkt 4 „Marke“ auf v4 nachgezogen · Website-Texte in `texte/` (BRIEF.md v1.2), Quellen-Section nutzt den Beweis-Block.

**Offen:** Menschen auf Fotos (Mara und Tim) oder nur Dinge und Orte, im Lauf des Projekts entscheiden.

---

## Anhang · Design-Tokens (CSS)

So steht es in der Astro-Website (`src/styles/tokens.css`, Stand 1.5):

```css
/* Design-Tokens aus DESIGN.md 1.4 (Anhang). Nur hier Farben, Schriftgrößen, Abstände ändern.
   Grundwerte = Tablet und Desktop wie in DESIGN.md. Handy-Anpassungen vom 03.12.2026 stehen unten im eigenen Block. */
@font-face{font-family:"Lexend";src:url("/fonts/lexend-latin.woff2") format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:"Lexend";src:url("/fonts/lexend-latin-ext.woff2") format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+20A0-20C0,U+2C60-2C7F,U+A720-A7FF}

:root{
  /* Farbe */
  --c-navy:#0E2F4E; --c-aqua-tief:#1F6B70; --c-aqua:#85CED1; --c-maize:#F2C14E;
  --c-creme:#F4F1E8; --c-weiss:#FFFFFF; --c-dringend:#B54A2A;
  /* Zustände der Buttons (DESIGN.md Punkt 5): Drüberfahren etwas dunkler, Klicken noch dunkler */
  --c-aqua-tief-hover:#185a5e; --c-aqua-tief-aktiv:#12474a;
  --c-maize-hover:#e6b23c; --c-maize-aktiv:#d9a52f;
  --c-druck-haupt:var(--c-aqua-tief-aktiv);
  --c-druck-zweit:var(--c-creme);
  --c-druck-navy:var(--c-maize-aktiv);
  /* Schrift */
  --font:"Lexend",system-ui,sans-serif;
  --fs-display:clamp(2.75rem,1.6rem + 4.9vw,5rem);
  --fs-h1:clamp(2.5rem,1.8rem + 3vw,4rem);
  --fs-h2:clamp(1.875rem,1.5rem + 1.6vw,2.75rem);
  --fs-h3:clamp(1.25rem,1.15rem + .45vw,1.5rem);
  --fs-gross:clamp(1.125rem,1.07rem + .22vw,1.25rem);
  --fs-text:clamp(1rem,.95rem + .22vw,1.125rem);
  --fs-klein:.875rem; --fs-label:.75rem;
  --lh-display:1.1; /* Hero-Überschrift: Zeilenabstand 1,1 statt 1,0 (03.12.2026, alle Größen) */
  /* Abstände */
  --s-1:4px; --s-2:8px; --s-3:16px; --s-4:24px; --s-5:32px; --s-6:48px; --s-7:64px; --s-8:80px; --s-9:96px; --s-10:128px;
  --section-y:clamp(64px,7vw,80px); --rand:clamp(20px,4vw,32px); --max:1120px;
  --titel-abstand:var(--s-4);
  --karte-innen:var(--s-4); --karten-abstand:var(--s-3);
  /* Form */
  --r-karte:16px; --r-feld:10px; --r-klein:8px; --r-rund:999px;
  --kontur:1.5px solid var(--c-navy);
  --schatten:3px 3px 0 var(--c-navy); --schatten-hover:5px 5px 0 var(--c-navy);
  --schatten-btn:2px 2px 0 var(--c-navy);
  --schatten-btn-navy:2px 2px 0 var(--c-creme); /* Maize-Button auf Navy */
  --fokus:3px solid var(--c-navy);
  /* Bewegung */
  --t-schnell:150ms; --t-normal:250ms; --ease:cubic-bezier(.32,.94,.6,1);
}
@media (min-width:768px){
  :root{ --karte-innen:var(--s-5); --karten-abstand:var(--s-4); }
}
/* Nur Desktop (ab 1024 px): Hero-Überschrift 72 statt 80 px (03.12.2026) */
@media (min-width:1024px){
  :root{ --fs-display:4.5rem; }
}

/* ---------- Nur Handy (unter 768 px), angepasst am 03.12.2026 ---------- */
@media (max-width:767px){
  :root{
    /* Überschriften etwas kleiner: Display 38, H1 34, H2 26 px */
    --fs-display:2.375rem; --fs-h1:2.125rem; --fs-h2:1.625rem;
    /* Luftiger: Sections 80 px, Rand 24 px, Titel → Inhalt 32 px, Karten 24 px auseinander */
    --section-y:80px; --rand:24px; --titel-abstand:var(--s-5); --karten-abstand:var(--s-4);
  }
}
/* Handy und Touch-Geräte: beim Antippen deutlicher Farbwechsel, nur Farben aus Punkt 2 */
@media (max-width:767px), (hover:none){
  :root{
    --c-druck-haupt:var(--c-navy);   /* Tiefes Aqua → Navy */
    --c-druck-zweit:var(--c-aqua);   /* Weiß → Aqua Splash */
    --c-druck-navy:var(--c-aqua);    /* Maize auf Navy → Aqua Splash */
  }
}

@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
```

Schriften liegen in `public/fonts/`, Logos in `public/logo/` (kopiert aus `../branding/`). Grundstil in `src/styles/global.css`, Kopf/Fuß und Menü in `src/layouts/Site.astro`, Sections in `src/components/home/`.
