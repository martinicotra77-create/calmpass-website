# DESIGN.md · Calmpass Website

**Version 2.13 · 10.12.2026** · Phase 2 (Design). **2.13: Sales-Pages und Tempo** (Kurs W3 Tag 4: Bausteine **Kopf schlicht** und **Fuß schlicht** für Seiten ohne Menü, über `schlicht` in `Site.astro`; Fotos als **WebP**, Originale in `bilder-roh/jpg-original/`; Instrument Serif als **WOFF2**; Vorschaubild beim Teilen `public/og/calmpass.jpg`). **2.12: KI-Bilder** (Welle 1 und 2 aus `moodboard/bildset-prompts.md` in Hero, Foto-Band, Schluss-Band und allen Seitenköpfen, Tabelle „KI-Bilder“ in Punkt 5). **2.11: Ratgeber** (neuer Baustein für die SEO-Texte aus `seo-texte.md` auf 8 Seiten, FAQ mit Auszeichnung für Google). **2.10: Länder-Clips** (echte Videos von Pexels in allen 15 Länderköpfen, Schleife ohne Stocken über zwei Video-Ebenen, Foto-Kopf mit Clip, KI-Bilder erlaubt, Prompts in `moodboard/bildset-prompts.md`). **2.9: alle Seiten im Design:** Impressum, Datenschutz und 404 aus Bausteinen (neuer Baustein **Rechtstext**, auch für die AGB), das Wireframe-Layout `Base.astro` ist gelöscht. Footer-Nummern brechen nicht mehr um. **15 Länderseiten mit echten Angaben** aus dem Auswärtigen Amt; die Zeitachse kann jetzt einen Link zur offiziellen Antragsseite und eine verlinkte Quelle zeigen. Barrierefreiheit geprüft (axe auf 17 Seiten, Handy/Desktop, mit und ohne Bewegung: keine Fehler; Lighthouse 100). **Version 2.8 · 07.12.2026:** **2.8: Preiskarten mit vier Stufen** (2 × 2, ab 1280 px nebeneinander), Partner-Pass als Zeile darunter; auf `/angebot` Testwoche als **zwei Schalter-Karten** (Klick: Rahmen Petrol, Ablauf 01–03 klappt auf und gleitet nacheinander herein, Seite scrollt mit; bei „weniger Bewegung“ nur Einblenden); neue Seiten `/welcher-typ` und `/agb` aus Bausteinen; Menü: Home, So funktioniert's, Welcher Typ bist du?, Länder-Check, Gratis-Check, Über uns, Kontakt. **Version 2.7 · 04.12.2026:** **2.7: Header und Footer überall gleich:** Logo (oben und im Footer) als Link zur Startseite + ein runder Menü-Button nur mit Icon (Dropdown ab 1024 px, sonst Vollbild); „Für wen“-Karten verlinken zu den Landingpages. **2.6: Gratis-Check, Reiseziele mit 15 Länderseiten und beide Landingpages aus Bausteinen** (neu: Gratis-Check-Formular, Zeitachse, Beweis; Kopf und Footer „schlicht“ für Landingpages; Preise in `src/data/preise.mjs`). **2.5: Über uns, Kontakt und Danke aus Bausteinen** mit den finalen Texten (Formularfeld neu auch als Häkchen, Schluss-Band mit Satz davor). **2.4: /angebot fertig und aus Bausteinen** (neue Bausteine Foto-Kopf, Checkliste, Chip-Karte, Preiskarten, Schluss-Band), keine Pfeil-Icons mehr, neuer Button-Effekt (Farbe + heben, Klick drückt ein). **2.3: Bausteine als Komponenten** (Kurs Tag 4, Leitfaden Schritt 1, Stufe Pro): aus der fertigen Homepage gewonnen, liegen in `src/components/bausteine/`, Punkt 8 neu, Homepage-Tabelle in Punkt 5 auf den Stand gebracht. **2.2: Abgleich mit Code und BRIEF.md** (veraltete Stellen aus Look 1.x und vom Hero-Suchfeld korrigiert, Referenzen = die vier Bilder in `referenzen/`, Section „Stimmen“ als Platzhalter, alle Farben als Tokens). **2.1: Punkt 8 „Bausteine“ angehängt** (Kurs Tag 4). **2.0: neuer Look nach Designkonzept v1** (`konzept/designkonzept-v1.html`): hochwertig und ruhig wie ein internationales SaaS-Startup, neutral mit **Off-White statt Creme**, Instrument Serif für große Überschriften, echte Reisefotos, weiche Schatten. Der verspielte Sticker-Look aus 1.x ist abgelöst (zu „Duolingo“). Intro mit Wortlogo bleibt.
Ältere Stände (1.0–1.5, Sticker-Look) stehen in der Git-Historie.

**BRIEF.md** sagt, *was* auf die Website kommt. **DESIGN.md** sagt, *wie es aussieht*. Claude hält sich bei allem, was gebaut wird, an beide Dateien, besonders an Punkt 6 „So gestalten wir“ (nach dem Bauen den Abschluss-Check abhaken). Wenn etwas fehlt oder sich widerspricht: zuerst fragen.

**Grundlage:** Designkonzept `konzept/designkonzept-v1.html` (Startseite + Dashboard, Doppelklick) · Referenzbilder in `referenzen/` · Logos aus `../branding/logo/` · Farben aus Branding v4.

---

## 1 · Marke

- **Drei Adjektive:** entspannt · smart · verlässlich
- **Zielgruppe:** junge Berufstätige (25–35), die eine Fernreise selbst planen. A Frühplaner:innen (Mara, > 6 Wochen vor Abflug), B Last-Minute (Tim, ≤ 6 Wochen). Sie lesen die Website zuerst auf dem Handy.
- **Gewünschte Wirkung:** „Das sieht aus wie ein Produkt, dem ich meinen Pass anvertraue, und ich freu mich trotzdem auf die Reise.“ Ruhig, hochwertig, mit Vorfreude durch die Fotos. Nie Panik, nie Behörde, nie Reisebüro-Prospekt.
- **Ansprache:** du. Klar, ruhig, kurze Sätze. Höchstens ein Emoji pro Textblock (nur im Text, nie als Icon).
- **Leitsatz:** Weit weg reisen. Ganz entspannt ankommen.
- **Produktbild:** ein persönlicher Reisebegleiter mit spezialisierten **Agenten** (Visum, Gesundheit & Impfungen, Dokumenten-Tresor, Route, Tagesplan, Budget, Sicherheit, Wetter & Packliste; bald „Dein eigener Agent“). Jede Antwort mit Quelle und Prüfdatum. Einstieg bleibt der gratis **Länder-Check**.

---

## 2 · Farbe

**Neutral:** Off-White und Weiß tragen die Seite, Navy ist die Schriftfarbe, Petrol der einzige Aktions-Akzent. Linien sind ein transparentes Navy (wirkt grau, passt zu allem).

| Rolle | Name | Hex | Einsatz |
|---|---|---|---|
| Hauptfarbe | Navy | `#0E2F4E` | Text, Überschriften, Agenten-Icons, dunkle Karten, Verlauf über Fotos |
| Navy 2 | Navy hell | `#173D60` | Status „Info“ |
| **Akzent Aktion** | Petrol | `#1F6B70` | Haupt-Button, Links, kursive Wörter in Überschriften, Status „OK“. Drüber `#185A5E`, Klick `#12474A` |
| Akzent auf Dunkel | Aqua | `#85CED1` | kursive Wörter und Kicker **auf Fotos und Navy**, Icons in Navy-Kacheln |
| Hinweis | Maize | `#F2C14E` | nur als helle Fläche `#FCF1D6` für „Bald fällig“ (Schrift `#6E4C03`) |
| Hintergrund | **Off-White** | `#F7F7F5` | Seiten-Hintergrund, Menü, Fuß |
| Papier | Papier | `#FCFCFB` | Agenten-Karten, Ablauf-Section, FAQ |
| Karte | Weiß | `#FFFFFF` | Karten, geöffnete FAQ |
| Linien | Navy 10 % / 18 % | `rgba(14,47,78,.10)` / `.18` | Konturen, Trennlinien |
| Signal | Dringend | `#B54A2A` | nur echte Dringend-Hinweise, sehr sparsam |

Helle Status-Flächen: Petrol `#E4F1F1` · Maize `#FCF1D6` · Navy `#ECEFF2` · Rot `#F6E4DE`.

**Kontrast (WCAG 2.2, nachgerechnet 03.12.2026):**

| Kombination | Verhältnis | Ergebnis |
|---|---|---|
| Navy auf Off-White / Weiß | 12,75 : 1 / 13,68 : 1 | ✓ AAA |
| Text 2 (Navy 70 %) auf Off-White | 5,16 : 1 | ✓ AA |
| Text 3 (Navy 68 %, kleine Labels) auf Off-White | 4,86 : 1 | ✓ AA |
| Weiß auf Petrol (Button) | 6,19 : 1 | ✓ AA |
| Petrol auf Off-White (Links) | 5,77 : 1 | ✓ AA |
| Petrol auf heller Petrol-Fläche (Chip) | 5,35 : 1 | ✓ AA |
| `#6E4C03` auf heller Maize-Fläche (Chip) | 6,93 : 1 | ✓ AA |
| Off-White auf Navy / Aqua auf Navy | 12,75 : 1 / 7,65 : 1 | ✓ AAA |
| Maize oder Aqua als Schrift auf hellem Grund | < 2 : 1 | ✕ **verboten** |

**Text auf Fotos:** nur mit Navy-Verlauf darunter (Desktop von links, Handy von unten), sodass der Text auf mindestens 85 % Navy steht.

**Status:** nie nur über Farbe, immer Punkt oder Chip **mit Wort**: `● Dabei` · `Geprüft` (Petrol) · `Bald fällig` (Maize-Fläche) · `4 im Tresor` (Navy-Fläche) · `● Bald` (Info).

---

## 3 · Schrift

- **Instrument Serif** (Google Fonts, OFL) für **H1 und H2**, Zahlen in Schritten und Fakten, große Karten-Titel. Gerade und *kursiv*: ein Teil der Überschrift kursiv in Petrol (auf Fotos in Aqua), z. B. „Weit weg reisen. *Ganz entspannt* ankommen.“
- **Lexend** für alles andere: Text, H3, Buttons, Navigation, Labels.
- Beide **lokal** eingebunden (`public/fonts/`), **kein Abruf bei Google** (DSGVO). Lizenz `InstrumentSerif-OFL.txt` liegt daneben.
- Instrument Serif seit 10.12.2026 als **WOFF2** (je ca. 28 KB statt 70 KB als TTF, TTF bleibt als Ersatz). Vorgeladen: Lexend und Serif gerade auf allen Seiten, Serif kursiv auf Startseite und Sales-Pages (kursiver Teil der H1, sonst springt der Text).
- Bricolage Grotesque steckt nur im Wortlogo-SVG.

**Größen** (fließend, CSS `clamp()`):

| Stufe | Handy → Desktop | Schrift | Zeilenhöhe | Einsatz |
|---|---|---|---|---|
| Display | 48 → 88 px | Serif 400 | 0,98 | nur Hero-Headline |
| H1 | 44 → 68 px | Serif 400 | 1,0 | Seitentitel |
| H2 | 38 → 60 px | Serif 400 | 1,02 | Section-Titel |
| H3 | 18 → 20 px | Lexend 600 | 1,3 | Karten, Zwischentitel |
| Groß | 17 → 19 px | Lexend 400 | 1,6 | Einleitungen |
| Text | 16 px | Lexend 400 | 1,6 | Fließtext |
| Klein | 14 px | Lexend 400 | 1,5 | Quellen, Hinweise |
| Label / Kicker | 12 px | Lexend 600, Großbuchstaben, Abstand 0,16 em | 1,4 | über Section-Titeln, in Petrol (auf Fotos Aqua) |
| Button | 15 px | Lexend 600 | 1 | Buttons |

- Überschriften links bündig, Buchstabenabstand −0,015 bis −0,02 em, `text-wrap: balance`.
- Text nie unter 16 px (Ausnahme Klein, Label, Chips). Zeilenlänge max. 68 Zeichen.
- **Keine einzelnen Wörter allein in der letzten Zeile:** Absätze mit `text-wrap: pretty`, Einleitungen mit `text-wrap: balance` (03.12.2026).

---

## 4 · Abstände, Raster, Formen

**Abstands-System:** 4 · 8 · 16 · 24 · 32 · 48 · 64 · 80 · 96 · 128 px

| Wo | Handy | Desktop |
|---|---|---|
| Zwischen Sections | 80 px | 120 px |
| Section-Kopf → Inhalt | 32 px | 56 px |
| Zwischen Karten | 16 px | 16–24 px |
| Innenabstand Karten | 24 px | 26–32 px |
| Seitenrand | 24 px | 40 px |

**Abstands-Regeln (09.12.2026, auf allen Seiten nachgemessen):** Folgen zwei Sections ohne eigene Fläche (kein Papier, keine Linie) direkt aufeinander, zählt der Abstand nur **einmal** (sonst 240 px). Steht der Section-Kopf allein, hat er unten keinen Abstand. In zweispaltigen Rastern (Gratis-Check-Formular, „Wie alles anfing“, Landingpages) kommt der Abstand Kopf → Inhalt vom Raster und ist am Handy auch 32 px. Ratgeber und Beweis halten dieselben 32 / 56 px. Einzige Ausnahme mit Absicht: der App-Einblick auf `/angebot` sitzt 48 px unter dem Foto-Kopf.

**Raster:** Inhalt max. **1200 px**. Mobile first (Basis 375 px, eine Spalte), ab 640 px zwei Spalten, ab 1024 px bis zu vier. **Section-Kopf:** am Desktop links Kicker + H2, rechts Einleitung + Pfeil-Link, unten bündig. Am Handy untereinander.

**Formen:**
- Eckenradien: kleine Elemente 10 px · Felder, FAQ, Demo-Zeilen 16 px · Karten und Fotos **24 px** · Hero-Unterkante und Foto-Band 24 px am Handy, 32 px ab 1024 px · Buttons und Chips **ganz rund**.
- Konturen: **1 px**, Navy 10 %.
- Schatten: **weich und leise**. Karten `0 1px 2px / 0 4px 16px` (5 %), schwebend (Handy im Hero, App-Einblick, Karte beim Drüberfahren) `0 2px 6px / 0 18px 48px` (6–12 %).
- Tap-Flächen mindestens **44 × 44 px**. Fokus-Rahmen **2 px Petrol**, 3 px Abstand (auf Navy und Fotos: Aqua). Immer sichtbar.

**Icons:** Lucide-Linien, **1,75 px** Strich, runde Enden, 16–24 px, Farbe = Textfarbe. In Agenten-Karten auf Navy-Kachel (56 px, Radius 16 px) in Aqua. Keine Emojis als Icons.

**Kopf** (Baustein `Kopf.astro`, umgebaut 04.12.2026): auf **allen Seiten und Bildschirmgrößen gleich**: links das Logo (immer Link zur Startseite), rechts **ein** runder Menü-Button, **nur das Hamburger-Icon** (48 px, hebt sich beim Drüberfahren, drückt sich beim Klick ein). Alle Navigationspunkte (seit 07.12.2026: Home, So funktioniert's, Welcher Typ bist du?, Länder-Check, Gratis-Check, Über uns, Kontakt) und der Button „Länder-Check starten“ stehen im Menü. **Ab 1024 px** klappt das Menü als weiße Liste oben rechts auf (400 px, Ecken 24 px, Schatten, Hintergrund leicht abgedunkelt, große Serif-Links). **Darunter** öffnet es bildschirmfüllend in Off-White. Esc, „Schließen“ oder Klick daneben schließen. Ohne JavaScript stehen die Links als Pillen unter dem Logo. Startseite: Kopf durchsichtig über dem Hero-Foto, Logo `calmpass-logo-kombi-dunkel.svg`, Button auf Navy-Glas. Alle anderen Seiten: Off-White mit Linie unten, Logo `…-hell.svg`, Button weiß mit Kontur. **Fuß** (Baustein `Fuss.astro`): Navy-Karte mit drei Spalten: Logo, Satz und Quellen (Auswärtiges Amt · RKI · STIKO · Botschaften · Visa-Portale) · große nummerierte Hauptlinks 01–06 (wie das Menü, ohne Home) · Rechtliches in Großbuchstaben, Hinweis „Maßgeblich ist immer die offizielle Stelle“, „Schreib uns“. Darunter „© Jahr Calmpass“. **Auf jeder Seite gleich** (auch Landingpages), das Logo im Footer führt zur Startseite.

---

## 5 · Rhythmus, Bilder, Bewegung

**Homepage** (Reihenfolge wie im Designkonzept):

| # | Section | Hintergrund | Form (Bausteine aus Punkt 8) |
|---|---|---|---|
| 1 | Hero | Foto Wat Arun + Navy-Verlauf | Kicker, Serif-Headline, Subline (Agenten + „Route und Tagesplan passt du selbst an“), **ein Button** „Länder-Check starten“ ohne Pfeil. Kein Suchfeld, kein Foto-Ort, keine Agenten-Chips, kein Handy. Ab 1024 px Text links, Verlauf von links, rechts zeigt sich das Foto. Kurs Tag 5: Hero ohne Foto getestet, entschieden: echtes Foto bleibt |
| 2 | Problem | Off-White | Section-Kopf + **Drei Karten** (gestapelt): 30 Tabs offen · Nachts noch googeln · Angst vor dem Gate (aus BRIEF Zielgruppe A/B). Am Handy stapeln sich die Karten beim Scrollen, die oberste wird Navy. Am Desktop wird die Karte beim Drüberfahren Navy |
| 3 | Agenten | Off-White | Section-Kopf + **Kartenstapel**: Visa-Agent (Navy, Beispiel-Chat) + 8 Agenten in wechselnden Farben. Tippen, Klicken oder Wischen, keine Pfeile, kein Zähler. Darunter immer sichtbar „So funktioniert's“ (Button sekundär, ohne Pfeil). Ab 1024 px daneben das Handy mit Beispiel-App (Raster 7 + 5, `HandyBeispiel.astro`) |
| 4 | So funktioniert's | Papier, Linien oben/unten | Section-Kopf + **Nummerierte Schritte** 01 Ziel, Datum und Ticket · 02 Agenten prüfen alles · 03 Entspannt bis zum Abflug, je Beispielzeilen mit Chip |
| 5 | Stimmen | Off-White | Testimonial Stufe Premium nach Vorlage: Rahmen mit Etikett „Testphase“, Video, Ergebnis-Zahl, Zitat-Karte und **Laufband** mit kurzen Stimmen. Alles **Platzhalter** (graue Balken), nur echte Stimmen einsetzen, erst nach der Testphase |
| 6 | Reiseziele | Off-White | Section-Kopf zentriert + **Auswahl** „Land wählen · 15 Fernziele“, klappt die Liste aller Länder auf (Icon + Link zur Länderseite, ab 768 px drei Spalten) |
| 7 | Foto-Band | Foto Strand + Navy-Verlauf, gerundet | **CTA-Band mit Foto**: „Weniger Tabs. *Mehr Vorfreude.*“ + heller Button + 3 Fakten (15 Fernziele · Quelle und Prüfdatum · 1× pro Reise, kein Abo) |
| 8 | FAQ | Off-White | **Akkordeon mit Rahmen und Suche**: Navy-Rahmen, Titel „FAQ“ und Suchfeld, 7 Fragen als weiße Zeilen, alle zu |

Die Quellen-Leiste nach dem Hero ist seit 03.12.2026 weg, die Quellen stehen im Fuß.

**Bildsprache:** hochwertige Reisefotografie (Orte, Licht, Weite), keine gestellten Stockfoto-Menschen. **Seit 08.12.2026 auch KI-Bilder und KI-Clips**, wenn sie wie echte Fotos wirken und zum Look passen: gleicher Stil-Block für alle (`moodboard/bildset-prompts.md`), hohe Auflösung (mind. 2560 px breit für Köpfe, Web-Fassung komprimiert), kein Text, keine Logos, keine erkennbaren Menschen. Fotos randlos mit 24 px Ecken. Text auf Fotos nur mit Navy-Verlauf (Punkt 2). Jedes inhaltliche Foto mit Alt-Text, Hintergrundfotos mit `alt=""`. Quelle: **KI-Bilder** aus Nano Banana für Hero, Foto-Band, Schluss-Band und Seitenköpfe (Tabelle „KI-Bilder“), **Pexels-Clips** für die Länderköpfe, **Unsplash** (freie Lizenz) nur noch für kleine Bilder in der App-Vorschau und im Stil-Board. Dateien in `public/bilder/`, Rohfassungen in `bilder-roh/`. Vor dem Launch die Fotografen im Impressum oder unter den Bildern nennen (freiwillig, aber fair). **Moodboard** (Kurs Tag 4): `moodboard/moodboard.html` mit 5 eigenen Fotos in `moodboard/bilder/`, nicht auf der Website (Fuji im Morgenlicht, Teefelder im Nebel in Sri Lanka, Halong-Bucht, Machu Picchu in Wolken, Steg auf den Malediven): Weite, goldene Stunde, ruhiges Wasser, keine Menschen im Vordergrund. Leitbild-Prompt fürs Hero-Bild: `moodboard/leitbild-prompt.md`.

**Bewegung: ruhig.**
- **Intro** (nur Startseite, einmal pro Besuch): Navy-Fläche, Wortlogo, Off-White-Karte zieht auf und wird zur Seite, ca. 2,1 s. Klick oder Taste überspringt. `?intro` erzwingt es zum Testen.
- Dauer 200–300 ms, Kurve `cubic-bezier(.32,.94,.6,1)`.
- Buttons: die Farbe ändert sich + neuer Effekt (04.12.2026): Maus drüber = Button hebt sich 2 px mit weichem Schatten. Klick/Antippen = drückt sich leicht ein (97 %). Drüberfahren nur mit Maus.
- Kartenstapel: oberste Karte fliegt nach links weg (380 ms), die anderen rücken mit Tiefe nach. Karten mit Link (`.karte-link`) heben sich beim Drüberfahren 4 px (nur mit Maus).
- Sections blenden beim Hineinscrollen einmal ein (16 px, 600 ms).
- **`prefers-reduced-motion`:** alles aus, auch das Intro.
- **Clips im Foto-Kopf** (Länderseiten, seit 08.12.2026): stumm, in Schleife, nur Desktop, mit Knopf „Video anhalten“, siehe „Länder-Clips“.
- Kein Parallax. Endlos-Animationen: das Laufband bei den Stimmen, langsam (40 s), mit Knopf „Laufband anhalten“ (WCAG 2.2.2) und Halt beim Drüberfahren.

### KI-Bilder (08.12.2026)

Welle 1 und 2 aus `moodboard/bildset-prompts.md`, generiert in Nano Banana (Gemini). Rohfassung PNG in `bilder-roh/`, Web-Fassung JPEG (mozjpeg, Qualität 80, 66–144 KB) in `public/bilder/`. Die Bilder kommen mit 1536 px Breite aus dem Tool (Ziel war 2560 px); dank Korn und weichem Licht wirkt das auch auf großen Bildschirmen ruhig. Für das Leitbild gab es drei Fassungen, genommen ist `hero-bangkok` (ruhigste linke Hälfte).

| Datei | Größe | Wo |
|---|---|---|
| `hero-bangkok.jpg` | 1536 × 864 | Hero Startseite (`bildPos 72% 50%`, am Handy bleibt der Tempel rechts im Bild), Preload |
| `fotoband-malediven.jpg` | 1792 × 768 | Foto-Band Startseite, Schluss-Band (Standard für alle Seiten), 404 |
| `kopf-phuket.jpg` | 1536 × 864 | Kopf `/angebot`, Landingpage Last-Minute |
| `app-hintergrund.jpg` | 960 × 1280 | Dokumenten-Tresor auf `/angebot`, „Tresor offline“ im App-Einblick |
| `kopf-fuji.jpg` | 1536 × 864 | Kopf `/reiseziele`, Landingpage Frühplaner |
| `kopf-teefelder.jpg` | 1536 × 864 | Kopf `/gratis-check` |
| `kopf-halong.jpg` | 1536 × 864 | Kopf `/kontakt` |
| `kopf-reisterrassen.jpg` | 1536 × 864 | Kopf `/danke` |
| `kopf-mauritius.jpg` | 1536 × 864 | Kopf `/ueber-uns` |
| `kopf-gate.jpg` | 1536 × 864 | Kopf `/welcher-typ` |

- Die Länderseiten behalten ihre Pexels-Clips (Standbild aus dem Clip am Handy). Welle 3 (Länderbilder) ist damit nicht nötig.
- Kein Hero-Clip (Entscheidung 08.12.2026): der Hero bleibt ein Standbild. Noch offen: Vorschaubild beim Teilen (`og:image`, braucht die echte Domain).
- Impressum nennt die KI-Herkunft unter „Fotos, Videos, Icons und Schriften“.

### Länder-Clips (08.12.2026)

Alle 15 Länderseiten zeigen im Kopf einen **echten, stummen Clip in Schleife** statt eines Fotos. Quelle: **Pexels** (frei nutzbar, kein Wasserzeichen), Urheber:innen stehen im Impressum. Dateien: `public/clips/<land>.mp4` (1600 × 900, 7–21 s, ohne Ton, höchstens 3,3 MB) und `<land>.jpg` (Standbild). Australien zeigt seit dem 08.12.2026 den Uluru (vorher kurz die Zwölf Apostel).

**Zum Anschauen:** „Seite“ öffnet die Länderseite online (Clip läuft am Desktop), „Original“ das Video bei Pexels. Lokal liegen alle Clips in `public/clips/`.

| Land | Was zu sehen ist | Urheber:in | Größe | Länge | Seite | Original |
|---|---|---|---|---|---|---|
| Japan | Fuji bei Sonnenuntergang über dem Yamanaka-See, Lichtstreifen auf dem Wasser | Hide | 3,3 MB | 20 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/japan/) | [Pexels](https://www.pexels.com/video/sunrise-over-mount-fuji-with-calm-lake-view-29215689/) |
| Thailand | Phang-Nga-Bucht bei Phuket von oben, Kalksteininseln im Dunst | Maksim Romashkin | 0,7 MB | 14 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/thailand/) | [Pexels](https://www.pexels.com/video/drone-video-of-islets-in-phang-nga-bay-thailand-12762054/) |
| USA | Felsküste von Big Sur am späten Nachmittag, Brandung | Clément Proust | 2,2 MB | 14 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/usa/) | [Pexels](https://www.pexels.com/video/stunning-coastal-cliffside-waves-captured-at-dusk-36377927/) |
| Malediven | Holzsteg mit Strohdach über türkisem Wasser, warmes Licht | Taryn Elliott | 2,0 MB | 12 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/malediven/) | [Pexels](https://www.pexels.com/video/video-of-a-jetty-on-beach-resort-6073576/) |
| Mexiko | Maya-Ruinen von Tulum (El Castillo) über dem Karibikmeer, von oben | Coverr | 1,7 MB | 11 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/mexiko/) | [Pexels](https://www.pexels.com/video/aerial-shot-of-sea-coast-853857/) |
| Kenia | Sonnenuntergang über der Savanne, Gräser im Gegenlicht, Akazien am Horizont | Matthias Groeneveld | 2,3 MB | 21 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/kenia/) | [Pexels](https://www.pexels.com/video/wide-angle-shot-of-sunset-5830788/) |
| Dominikanische Republik | Leerer Karibikstrand mit Palmenwald, von oben | Michal Marek | 3,2 MB | 20 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/dominikanische-republik/) | [Pexels](https://www.pexels.com/video/drone-footage-of-a-tropical-beach-in-the-dominican-republic-3223480/) |
| Sri Lanka | Teehügel mit ziehendem Nebel, von oben | Eslam Mohammed Abdelmaksoud | 1,1 MB | 13 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/sri-lanka/) | [Pexels](https://www.pexels.com/video/misty-aerial-view-of-sri-lankan-tea-plantations-32702835/) |
| Vietnam | Halong-Bucht im Dunst, jadegrünes Wasser, von oben | Taryn Elliott | 1,4 MB | 18 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/vietnam/) | [Pexels](https://www.pexels.com/video/aerial-footage-of-the-islands-3783927/) |
| Indonesien (Bali) | Reisterrassen von Jatiluwih mit Palmen und Nebel | Tom Shutkin | 1,2 MB | 8 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/indonesien/) | [Pexels](https://www.pexels.com/video/serene-view-of-bali-rice-terraces-41438933/) |
| Tansania (Sansibar) | Zwei Dhaus mit Segel bei Sonnenuntergang | ROMAN ODINTSOV | 2,8 MB | 20 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/tansania/) | [Pexels](https://www.pexels.com/video/sailboats-sailing-in-sea-at-sunset-11025496/) |
| Südafrika | Tafelberg im rosa Morgenlicht, vorne Felsen und Wellen | Jean van der Meulen | 3,2 MB | 20 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/suedafrika/) | [Pexels](https://www.pexels.com/video/view-of-table-mountain-from-a-rocky-beach-at-sunrise-11254215/) |
| Indien | Taj Mahal als Silhouette im orangen Morgendunst | Sahil Singh Raahee | 0,2 MB | 10 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/indien/) | [Pexels](https://www.pexels.com/video/taj-mahal-silhouette-at-sunrise-38264084/) |
| Peru | Machu Picchu von oben, Wolken um den Huayna Picchu | Lost Souls NV | 1,2 MB | 7 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/peru/) | [Pexels](https://www.pexels.com/video/aerial-view-of-machu-picchu-in-cloudy-weather-29604765/) |
| Australien | Uluru in der roten Wüste, davor die Straße mit einem kleinen Campervan, von oben | Tim Probst | 2,6 MB | 16 s | [Seite](https://martinicotra77-create.github.io/calmpass-website/website/reiseziele/australien/) | [Pexels](https://www.pexels.com/video/aerial-view-of-uluru-with-van-journeying-40452575/) |

**Zu beachten:** Bei Malediven, Kenia und Tansania nennt Pexels den Ort nicht sicher (Malediven nur „beach resort“). USA und Südafrika zeigen Brandung, also etwas mehr Bewegung als „ruhiges Wasser“. Sri Lanka, Vietnam und Indonesien sind bedeckt statt goldener Stunde.

**Was wir dafür geändert haben (08.12.2026):**
- **Regel Bilder (oben):** KI-Bilder und Clips sind erlaubt, wenn sie wie echte Fotos wirken und zum Look passen. Für die Länder haben wir echte Videos genommen, weil echt besser wirkt und gratis ist. Prompts für KI-Bilder der übrigen Seiten: `moodboard/bildset-prompts.md`.
- **Baustein Foto-Kopf** (`FotoKopf.astro`): neues Feld `clip`. Der Clip lädt und läuft **nur ab 1024 px und ohne „Bewegung reduzieren“**, sonst bleibt das Standbild (am Handy wird kein Video geladen). Er blendet weich ein (1,5 s). Unten rechts Knopf **„Video anhalten“ / „Video abspielen“** (WCAG 2.2.2).
- **Länderseite** (`reiseziele/[land].astro`): nimmt automatisch `public/clips/<land>.mp4`, wenn es ihn gibt, sonst das bisherige Foto.
- **Schleifen ohne Stocken (2. Fassung, 08.12.2026):** Vorher hing das Video am Ende kurz und sprang sichtbar an den Anfang. Jetzt liegen **zwei Video-Ebenen** mit derselben Datei übereinander: 1,5 s vor dem Ende startet die zweite von vorn und blendet weich darüber, dann wechseln sie sich ab. Alle Clips laufen nur noch **vorwärts** (kein Rückwärtslauf, keine eingebrannte Überblendung mehr) und sind länger (bis 21 s, 1600 × 900), damit der Wechsel seltener kommt.
- **Bildnachweis:** neue Liste `src/data/bildnachweis.mjs`, das Impressum zeigt daraus „Videos auf den Länderseiten“ mit Urheber:in und Link.
- **Online-Version:** `veroeffentlichen.mjs` schreibt jetzt auch die Clip-Adressen (`data-clip`) auf den Online-Pfad um.
- **Ordner `bilder-roh/`** für KI-Rohbilder, nicht auf GitHub (zu groß).

---

## 6 · So gestalten wir

### Eigenständiger Stil

- **Premium und ruhig:** viel Off-White, große Serif-Überschriften mit einem kursiven Wort, wenige starke Fotos. Spannung entsteht durch Größenkontrast (Serif groß, Lexend klein) und durch echte Produkt-Details (Chips, Status, Beispiel-Chat), nicht durch Deko.
- **Produkt zeigen:** wo möglich kleine echte UI-Stücke (Widget, Demo-Zeilen, Chat) statt Illustrationen. Beispiele sind als „Beispiel“ gekennzeichnet.
- **Hierarchie:** Hero-Headline und der Button „Länder-Check starten“ tragen das meiste Gewicht. Pro Section ein Kicker, eine H2, eine Einleitung.

### Calmpass-Regeln

- **Farben:** nur Punkt 2. Petrol ist der einzige Aktions-Akzent, Maize nur als helle Hinweis-Fläche.
- **Haupt-Button:** genau einer pro Ansicht (Petrol, auf Fotos hell). Weitere Aktionen sind Pfeil-Links oder Nebenbuttons.
- **Ehrlich:** keine erfundenen Zahlen, Bewertungen oder Kundenstimmen. Fakten nur, wenn sie stimmen (15 Länder, Quelle + Prüfdatum, einmal pro Reise zahlen). Länder-Beispiele (Thailand) vor dem Launch an der offiziellen Quelle prüfen.
- **Preis:** erscheint ausschließlich auf `/angebot`.
- **Logo:** immer als Originaldatei, in Originalfarbe.
- **Tonalität:** ruhig. Fristen als Datum oder ruhiger Countdown, nie blinkend.

**Vermeiden:** bunte Verläufe (erlaubt ist nur der Navy-Verlauf über Fotos), leuchtende Ränder, harte Comic-Schatten, Sticker, schräge Elemente, Emojis als Icons, KI-Bilder mit KI-Look (Plastik, Glühen, verbogene Gebäude), Reisebüro-Look (Preisschilder, Sterne, „Traumurlaub“).

### Mobile (Pflicht)

- Jede Seite funktioniert bei **375 px** Breite, nichts ragt über den Rand.
- Text ab **16 px**, Formularfelder ab 16 px.
- Tap-Flächen ab **44 × 44 px**.
- Hero am Handy: Text unten auf dem Foto, Button in voller Breite.

### Abschluss-Check (nach dem Bauen prüfen)

- [x] Alle Farben im Code kommen aus Punkt 2 (`src/styles/tokens.css`), auch die dunklen Schriftfarben für Status-Chips (seit 2.2 als Tokens).
- [x] Schriften: Instrument Serif (H1/H2) und Lexend, beide lokal.
- [x] Keine Werbe-Floskeln wie „revolutionär“, „nahtlos“, „all-in-one“, „Reise deines Lebens“.
- [x] Genau 1 Haupt-Button pro Ansicht.
- [x] Die Seite funktioniert bei 375 px.

**Geprüft am 03.12.2026** für die Homepage 2.0: bei 375 und 1440 px nichts über den Rand, Intro, Kartenstapel (auch per Tastatur), Länder-Auswahl, FAQ-Suche, Laufband anhalten, Menü. Nach dem Umbau auf die Bausteine (2.3) pixelgleich zur Homepage davor. Die Unterseiten sind innen noch Wireframes (Kopf und Fuß im neuen Look). `/angebot` am selben Tag bei 375 und 1440 px geprüft (Tagesplan, Checkliste, Vorführung per Klick). **04.12.2026:** Nach dem Umbau auf Bausteine Homepage pixelgleich, `/angebot` gleich bis auf „Was es bringt“ (jetzt Baustein Drei Karten wie auf der Homepage).

---

## 7 · Entscheidungen

| Was | Entscheidung | Datum |
|---|---|---|
| Branding | v4 (Farben Navy, Petrol, Aqua, Maize; Logo „.calmpass“) | 02.12.2026 |
| Name | Calmpass bleibt fürs Capstone (Restrisiko Marke „Calm“, vor echtem Start prüfen) | 02.12.2026 |
| Intro | ✅ Wortlogo-Intro beim Öffnen der Startseite, Idee wie bei Revolut, nur die Animation am Anfang | 03.12.2026 |
| Look 1.x | ✗ Sticker-Look wirkte zu kindlich („wie Duolingo“), abgelöst | 03.12.2026 |
| Referenzen | ✅ Es gelten nur die **vier Bilder in `referenzen/`** (eigene Uploads, keine Links): `ref-4-reise-website.png` Startseite und Dashboard eines KI-Reiseplaners: Serif-Headline auf Reisefoto, Agenten als Karten, Grundlage für Look 2.0 · `ref-1-checkliste.jpg` ruhiges Visa-Dashboard: viel Weiß, klare Checkliste mit Status-Chips · `ref-2-reiseplan-karte.jpg` KI-Chat, Tagesplan und Karte nebeneinander: Vorbild für den App-Einblick · `ref-3-reise-dashboard.jpg` Reise-Dashboard mit großem Foto und Kacheln: Stimmung und Widgets. Flighty, Gumroad, Monzo (Raster-Detektive) sind Vorgeschichte | 03.12.2026 |
| Designkonzept | ✅ Startseite + KI-Reiseplaner-Dashboard als `konzept/designkonzept-v1.html`, Serif von Google Fonts (Instrument Serif) | 03.12.2026 |
| Look 2.0 | ✅ Konzept auf die Website übernommen, **neutral, Off-White `#F7F7F5` statt Creme** | 03.12.2026 |
| Produkt | ✅ Calmpass ist eine App mit KI-Agenten, Einstieg bleibt der gratis Länder-Check | 03.12.2026 |
| KI-Bilder | ✅ KI-Bilder und Clips erlaubt, im Foto-Look des Moodboards und in hoher Auflösung; Prompts von Claude, generiert in Nano Banana (Bilder) und Kling/Runway (Clips); Bildset für alle Seiten | 08.12.2026 |
| /angebot | ✅ Dashboard aus dem Konzept als „Einblick in die App“ (Beispiel, Tage und Häkchen bedienbar) + Handy-Vorführung Vor · Während · Danach im Look 2.0 | 03.12.2026 |

**Offen:**
- Brand Guidelines in Canva (seit 03.12.2026 Version 4.1, Texte und Farben auf Look 2.0): Logos (PNG Off-White), Hintergrund Folie 5 und Fotos (Folien 4, 8, 9) am 03.12.2026 erledigt; noch von Hand: Titel auf Instrument Serif.
- Echte Stimmen, Video und Ergebnis-Zahl statt Platzhalter in der Section „Stimmen“ (nach der Testphase).
- Übrige Texte in `texte/` (Über uns, Beweise) erwähnen die KI-Agenten noch nicht.

---

## 8 · Bausteine

**Neu 03.12.2026** (Kurs Woche 2, Tag 4, Leitfaden Schritt 1, Stufe Pro; Element-Galerie aus „Homepage-Fahrplan und Element-Galerie“). Homepage und alle Unterseiten werden **nur aus diesen Bausteinen** gebaut. Seit Version 2.3 sind es echte Komponenten, gewonnen aus der fertigen Homepage: **`src/components/bausteine/`**. **04.12.2026:** Homepage und `/angebot` sind vollständig aus Bausteinen gebaut, ebenso `/ueber-uns`, `/kontakt`, `/danke`, `/gratis-check`, `/reiseziele` mit allen Länderseiten und beide Landingpages (Kopf und Footer wie überall); was sich auf beiden Seiten wiederholt, ist ein Baustein (neu: Foto-Kopf, Checkliste, Chip-Karte, Preiskarten, Schluss-Band). Nur App-Einblick, Handy-Vorführung, Tresor und Gruppe sind eigene Teile von `/angebot`. Grundstile (Buttons, Karte, Akkordeon, Feld, Zitat, Pop-up, CTA-Band, Raster) in `src/styles/global.css`, Tokens in `src/styles/tokens.css`. **Stil-Board:** Seite `/bausteine` (versteckt, noindex) zeigt alle Bausteine.

**Raster:** 12 Spalten am Desktop (ab 1024 px, Abstand 24 px), 4 Spalten am Handy (Abstand 16 px), Inhalt max. **1200 px**, Rand 24 → 40 px. Klasse `.raster`, Kinder mit `.sp-4`, `.sp-6` usw. Am Handy liegt jedes Kind über alle 4 Spalten.

| Baustein · Datei | Aussehen (Farben, Schriften) | Hover · Mobile |
|---|---|---|
| **Header** · `Kopf.astro` | Logo links (Link zur Startseite), rechts ein runder Menü-Button (nur Hamburger-Icon), überall gleich. Im Menü alle Seiten und „Länder-Check starten“. Startseite: durchsichtig über dem Foto, Button auf Navy-Glas. | Button hebt sich 2 px, Klick drückt ein. Ab 1024 px Dropdown-Liste oben rechts, darunter Vollbild-Menü. Esc, Schließen, Klick daneben. |
| **Footer** · `Fuss.astro` | Navy-Karte, Ecken 32 px, drei Spalten: Logo (Link zur Startseite) + Quellen in Aqua · nummerierte Hauptlinks groß · Rechtliches in Großbuchstaben, Hinweis, „Schreib uns“. | Links werden Aqua. Am Handy untereinander, Tap-Flächen 44 px. |
| **Foto-Kopf** · `FotoKopf.astro` | Reisefoto mit Navy-Verlauf, Kicker in Aqua, H1 Instrument Serif mit kursivem Wort in Aqua, Unterzeile, Buttons. `art`: start (Hero der Startseite, bildschirmhoch) · seite (Karte mit runden Ecken unter dem Kopf, z. B. `/angebot` mit Phuket-Foto). Jede Seite ein eigenes Foto. | Kein Hover. Am Handy Verlauf von unten, am Desktop von links (rechts zeigt sich das Foto). |
| **Section-Kopf** · `SektionKopf.astro` | Kicker in Petrol, H2 Instrument Serif mit kursivem Wort (`betont`, Text danach mit `danach`), Einleitung Lexend 17–19 px, Slot `aktion` für einen Button darunter. `art`: stapel (Text unter der H2, Standard) · mitte (zentriert) · seite (Text rechts). | Kein Hover. Blendet einmal ein. Am Handy immer untereinander. |
| **Button** · `Knopf.astro` | Pille 48 px, Lexend 600 15 px. `haupt` Petrol (genau einer pro Ansicht) · `zweit` weiß mit Kontur · `hell` auf Foto/Navy · `glas` durchsichtig auf Navy. **Keine Pfeil-Icons**, kein Text-Link-Button „Mehr erfahren“ (04.12.2026). | Farbe ändert sich + Button hebt sich 2 px mit Schatten, Klick drückt ihn leicht ein. Text-Link wird unterstrichen. Am Handy im Hero volle Breite. |
| **Karte** · `Karte.astro` | Weiß, Kontur Navy 10 %, Ecken 24 px, leiser Schatten, Icon-Kachel 48 px, H3 Lexend 600, Text Navy 70 %. Mit `href`: ganze Karte ist Link mit „Mehr“. `hervor`: wird Navy mit heller Schrift. | Link-Karte hebt sich 4 px, `hervor` am Desktop 6 px und Navy. Am Handy untereinander. |
| **Drei Karten** · `DreiKarten.astro` | Section-Typ: 3 × 4 Spalten `Karte`. `stapeln`: Problem-Look. Auch „Was es bringt“ auf `/angebot`. | Am Handy untereinander, mit `stapeln` bleiben sie beim Scrollen oben stehen, die oberste wird Navy. |
| **Chip-Karte** · `ChipKarte.astro` | Weiße Karte, Status-Chip mit Icon, H3 Instrument Serif 30 px, Checkliste, unten abgetrennt „Dein Plus:“. Zwei nebeneinander („Für wen?“). Mit `href` ist die ganze Karte ein Link mit „Mehr …“ unten (auf `/angebot` zu den Landingpages). | Mit Link: hebt sich 4 px mit Schatten. Ohne Link kein Hover. Am Handy untereinander. |
| **Checkliste** · `Checkliste.astro` | Liste mit Icon vor jeder Zeile, Standard Haken in Petrol, `hell`: Icons in Aqua auf Navy/Foto. Text darf **fett** enthalten. | Kein Hover. |
| **Preiskarten** · `PreisKarten.astro` | Vier weiße Karten (seit 07.12.2026, 2 × 2, ab 1280 px nebeneinander): Chip, H3, Betrag Instrument Serif 56 px, Checkliste. In Ruhe ganz weiß ohne Rand. Nur auf `/angebot`. | Maus drüber/antippen: Rand Petrol mit Aura, hebt sich 6 px. Link mit `data-zu-preisen` scrollt hin, Ränder leuchten nacheinander kurz auf und gehen wieder weg. Am Handy untereinander. |
| **Kartenstapel** · `Kartenstapel.astro` | Karten übereinander, hintere schauen oben heraus (kleiner, nur Farbkante). Aussehen der Karten legt die Section fest (Agenten: Nummer in Serif, Pille, Farbwechsel Navy/Petrol/Aqua/Navy-2). Keine Pfeile, kein Zähler. | Mit Maus kippt die oberste leicht. Tippen/Wischen: Karte fliegt weg. Tastatur: Knopf „Nächster …“, Ansage für Screenreader. Ohne JS untereinander. |
| **Nummerierte Schritte** · `Schritte.astro` | Weiße Karten, Nummer 01–03 in Serif Petrol, H3, ein Satz, Beispielzeilen mit Status-Chip auf Off-White. | Kein Hover. Am Handy untereinander. |
| **Auswahl (Dropdown)** · `Auswahl.astro` | Feld 60 px, Kontur Petrol 2 px, Text + kleiner Zusatz, Chevron. Offen: weiße Liste mit Schatten, Zeilen mit Icon. | Schatten wird stärker, Zeile hell Petrol. Esc und Klick daneben schließen. Ab 768 px drei Spalten, am Handy eine. |
| **Akkordeon** · `Akkordeon.astro` | Auf der Website immer **mit Rahmen**, die **Suche nur auf `/faq`** (seit 09.12.2026, vorher auf jeder FAQ). Neu: `themen` (Gruppen mit Zwischentitel) und `mehr` (Link „Alle Fragen ansehen“). Die schlichte Variante ist nicht mehr im Stil-Board (04.12.2026). Grundform `<details>`: Papier-Fläche, Kontur, Ecken 16 px, Frage Lexend 600, Chevron Petrol. Mit `rahmen`: Navy-Rahmen 2 px, Titel, Fragen als weiße Zeilen mit Schatten. Mit `suche`: Suchfeld als Pille. Alle Fragen zu. | Geschlossene Zeile wird weiß, Chevron dreht sich. Suche filtert und klappt Treffer auf, sonst Hinweis auf Kontakt. Zeilen 60 px. |
| **Testimonial** · `Zitat.astro` | Weiße Karte, Zitat Instrument Serif 24 → 32 px, Foto/Initiale 44 px, Name fett, Rolle Navy 70 %. **Nur echte Stimmen**, ohne Zitat ein gekennzeichneter Platzhalter. | Kein Hover. Am Handy volle Breite. |
| **Laufband** · `Laufband.astro` | Kurze Karten laufen langsam nach links (40 s), Ränder blenden weich aus. Stufe Premium der Element-Galerie „Testimonials“. | Hält beim Drüberfahren und per Knopf „Laufband anhalten“. Bei „weniger Bewegung“ steht es und lässt sich seitlich scrollen. |
| **Formularfeld** · `Feld.astro` | Label oben (14 px, fett), Feld weiß 52 px, Kontur Navy 55 % (3,43 : 1), Ecken 16 px, Schrift 16 px. Hilfetext darunter. Fehler: rote Kontur + Satz in `#B54A2A`, `aria-invalid`, nie nur Farbe. Auch als Auswahl- oder Textfeld, oder als **Häkchen** (`art="haken"`, 22 px, Petrol, Text daneben darf einen Link haben, z. B. Einwilligung Datenschutz). | Kontur wird Navy, Fokus Petrol mit heller Aura. Am Handy volle Breite, kein Zoom am iPhone. |
| **Mini-Pop-up** · `Toast.astro` | Navy, Off-White-Schrift, Haken in Aqua, Ecken 16 px: „Danke, gesendet!“, `role="status"`. Erscheint nach dem Absenden eines Formulars mit `data-toast-form`. | Gleitet 12 px hoch, nach 4 s weg. Am Handy unten volle Breite, Desktop unten mittig. |

**Section-Typen:**

| Typ · Datei | Aufbau | Mobile |
|---|---|---|
| **Text und Bild** · `TextBild.astro` | 6 + 6 Spalten: links Kicker, H2, Text, Text-Link; rechts Foto 24 px Ecken (`umgedreht`: Foto links) | Foto unter dem Text |
| **Drei Karten** · `DreiKarten.astro` | 3 × 4 Spalten, Section-Kopf darüber | untereinander, optional gestapelt |
| **Zitat** · `Zitat.astro` | ein Zitat über 8 Spalten, mittig | volle Breite |
| **CTA-Band** · `CtaBand.astro` | Navy-Fläche, Ecken 32 px, H2 mit kursivem Wort in Aqua, ein Satz, genau ein heller Button. Mit `bild`: Foto-Band mit Navy-Verlauf und bis zu drei Fakten (optional `breite`/`hoehe` fürs Foto, damit nichts springt) | Button und Fakten unter dem Text |
| **Schluss-Band** · `Schluss.astro` | Foto mit Navy-Verlauf, „Wohin geht's *bei dir?*“ und ein heller Button „Länder-Check starten“. Optional ein Satz davor (`vorher`, Über uns). Auf `/angebot` und `/ueber-uns` vor dem FAQ | volle Breite, Ecken 24 px |
| **Gratis-Check-Formular** · `GratisCheck.astro` | Weiße Karte: Reiseziel (15, Platzhalter „Land wählen“, auf Länderseiten vorausgewählt), Abflugdatum, E-Mail, Häkchen Einwilligung, Button „Meine Liste anfordern“ → `/danke`. Felder ohne name: bis zum Mail-Tool wird nichts übertragen. Auf `/gratis-check`, Länderseiten und Landingpages | Formular in Spalte 7 von 12 neben dem Section-Kopf, am Handy darunter |
| **Zeitachse** · `Zeitachse.astro` | Was bis wann: Punkte an einer Linie in Petrol, Zeit als Kicker, weiße Karte mit H3, Satz, Status-Chip, optional Quelle. Auf Länderseiten und Landingpages | Desktop: Zeit links (200 px), Linie, Karten rechts. Handy: Linie links, Zeit über der Karte |
| **Beweis** · `Beweis.astro` | Section-Kopf „Woran du siehst, dass die Infos *stimmen*“ (Text als Slot) + Beispielkarte Thailand · Reisepass mit Chip „Geprüft“, Quelle und Prüfdatum. Auf `/angebot`, `/reiseziele`, Landingpages | ab 900 px zwei Spalten |
| **Rechtstext** · `Rechtstext.astro` | Inhaltsverzeichnis in weißer Karte + Abschnitte mit Nummer (§ 1, 1. oder ohne), H2 in Instrument Serif, Linie zwischen den Abschnitten, Stand und Mail am Ende. Platzhalter vor dem Livegang gestrichelt umrandet. Für AGB, Impressum, Datenschutz | ab 1024 px 4 + 8 Spalten, Inhalt bleibt beim Scrollen stehen |
| **FAQ-Seite und Kurz-FAQ** (09.12.2026) | Alle Fragen liegen in `src/data/faq.mjs`. `/faq` zeigt sie nach 5 Themen (Akkordeon mit `themen`, Suche über alles, leere Themen werden bei der Suche ausgeblendet). Auf den Seiten steht nur noch eine **Kurz-FAQ mit 3 Fragen** (`kurz.*`) und darunter „Alle Fragen ansehen“ (`mehr="/faq"`), ohne Suche. Landingpages behalten ihre eigene FAQ. Im Footer steht „FAQ“ unter „Schreib uns“ | Eine Änderung in `faq.mjs` wirkt auf der Seite und auf `/faq` |
| **App laden** · `AppLaden.astro` (09.12.2026) | Zwei Buttons „App Store“ und „Google Play“ mit Apple- und Play-Zeichen, Ecken 14 px, eigener Calmpass-Look (keine offiziellen Store-Badges). `art="hell"`: Navy-Fläche auf hellem Grund (unter dem App-Einblick auf `/angebot`). `art="dunkel"`: Kontur auf Navy (Footer, unter den Quellen, Titel „App herunterladen“). Links in `src/data/app.mjs`: solange leer, steht „Bald im App Store / Bald bei Google Play“, Ziel ist der Gratis-Check, darunter ein ehrlicher Satz dazu | Hover hebt an (Navy-2 bzw. Aqua-Kontur), Fokus 2 px Petrol bzw. Aqua |
| **Ratgeber** · `Ratgeber.astro` | Langer SEO-Text einer Seite aus `seo-texte.md`: Section-Kopf mit Kicker „Ratgeber“, darunter ein **vertikales Karussell**: eine weiße Karte pro Abschnitt („Worum es geht“ zuerst), immer eine groß im Blick, die nächste lugt unten blass hervor. Pfeile hoch/runter mit Zähler „2 / 9“, Pfeiltasten, Klick auf die nächste Karte: die Karten gleiten in 0,6 s nach oben. Kein Autoplay, bei „Bewegung reduzieren“ ohne Gleiten, ohne JavaScript stehen alle Karten untereinander. Abschnitte, die schon auf der Seite stehen, blendet `ohne` aus. Fragen hängen an der FAQ der Seite (Akkordeon mit `schema` = FAQ-Auszeichnung für Google). **Regel (08.12.2026): Ratgeber und FAQ nie direkt hintereinander**, immer eine andere Section dazwischen (Foto-Band, Schluss-Band, Gratis-Check, „Woanders hin?“ usw.). Seit 08.12.2026 auf Home, So funktioniert's, Länder-Check, Welcher Typ, Gratis-Check, Über uns, Kontakt und Länderseite Thailand | Nur Karten + Pfeile, mittig mit max. 880 px Breite (Titelliste links am 08.12.2026 entfernt), Kopf mittig. Das Fenster ist fest so hoch wie die längste Karte, die Seite springt beim Blättern nicht; die Karten behalten ihre eigene Höhe (kein Weißraum in der Karte), unter kürzeren Karten lugt mehr von der nächsten hervor. Sehr lange Abschnitte werden automatisch in „Titel“ + „Titel (Fortsetzung)“ geteilt, Listen ab 4 Punkten stehen ab Tablet zweispaltig. Abstand zu normalen Sections oben und unten je einmal `--section-y` (120 px) statt doppelt |
| **Kopf schlicht / Fuß schlicht** · `KopfSchlicht.astro`, `FussSchlicht.astro` (10.12.2026) | Für Sales-Pages (`<Site schlicht>`): oben nur das Logo, ohne Menü; unten eine Navy-Karte mit demselben Logo; beide als Baustein **Logo-Link** (`LogoLink.astro`, führt zur Startseite, `aria-label` „Zurück zur Startseite“, blendet beim Laden ein, hebt und vergrößert sich beim Drüberfahren um 4 %, drückt sich beim Klick ein; bei „weniger Bewegung“ nur Ausblassen), Hinweis „Maßgeblich ist immer die offizielle Stelle“, Impressum und Datenschutz | gleich, Logo 80 px hoch |

Dazu bleiben die Calmpass-Teile: Status-Punkt und Chips (Punkt 2), Handy mit Beispiel-App (`home/HandyBeispiel.astro`), Handy-Vorführung und App-Einblick auf `/angebot`. **Noch nicht gebaut** (Element-Galerie, bei Bedarf für Unterseiten): Tabs, Bento-Karten.

---

## Anhang · Design-Tokens

Stehen vollständig in **`src/styles/tokens.css`** (Farben, Schriften, Größen, Abstände, Radien, Schatten, Bewegung). Nur dort ändern, nicht hier abschreiben.
