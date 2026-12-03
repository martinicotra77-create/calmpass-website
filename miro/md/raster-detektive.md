# Raster-Detektive · meine Referenzen zerlegt

> **Vorgeschichte (Stand 03.12.2026):** Mit Look 2.0 gelten als Referenzen nur noch die vier Bilder in `referenzen/` (DESIGN.md Punkt 7). Flighty, Gumroad und Monzo unten sind die Auswertung aus dem Breakout, keine gültigen Referenzen mehr.

Breakout 1 (Leitfaden, Schritt 1), 03.12.2026. Gemessen im Browser bei **375 px (Handy)**, **768 px (Tablet)** und **1440 px (Desktop)**. Referenzen: [flighty.com](https://flighty.com/), [gumroad.com/about](https://gumroad.com/about), [monzo.com](https://monzo.com/) (Headspace habe ich weggelassen).

Pro Referenz drei Schritte: **1. Raster finden** (Spalten, Linien, Rand) · **2. Elemente sammeln** (Header, Sections, Karten, Footer, Hover) · **3. Mobile vergleichen** (was passiert bei 375 px?).

## Was ich an den drei mag

**Clean und professionell, aber trotzdem spielerisch.** So machen es die drei:

| | Clean | Professionell | Spielerisch |
| --- | --- | --- | --- |
| **Flighty** | viel Weiß, eine Mittelachse, fast nur Schwarz und Weiß | genaue Daten, Auszeichnungen (Apple Design Award), ruhige Systemschrift | Handy-Bild mit Benachrichtigungs-Karten drumherum, Emojis in den Karten (✈️ ☀️), Reiter zum Durchklicken |
| **Gumroad** | festes Raster (1120 px), klare dünne Konturen, heller Hintergrund | große Zahl als Beweis, Stimmen von Kund:innen | pinke 3D-Münzen im Hero, Illustrationen, Farbsprung zu Pink beim Drüberfahren |
| **Monzo** | 3 Spalten, viel Rand (64 px), runde Karten | dunkles Navy, Sicherheit und Pflichtangaben sichtbar, ruhige Buttons | lockere Sprache, Bilder in Karten kippen beim Drüberfahren |

**Das Rezept dahinter:** Raster, Schrift und Farben bleiben streng und ruhig. Das macht es clean und professionell. Spielerisch wird es durch **ein** auffälliges Element pro Ansicht (Münzen, Benachrichtigungs-Karten, kippende Bilder) und durch kleine Überraschungen beim Drüberfahren, nie durch alles gleichzeitig.

**Entschieden 03.12.2026:** Fürs Aussehen bleiben **Flighty, Gumroad und Monzo** als Referenzen (DESIGN.md Punkt 7). Headspace ist raus.

**Für Calmpass heißt das:** Navy, Lexend, Konturen und das 1120-px-Raster sind der ruhige Teil. Die Sticker, die Collage im Hero und die Handy-Vorführung sind der spielerische Teil. Pro Ansicht nur eins davon in den Vordergrund.

---

## 1 · Flighty (flighty.com)

### Schritt 1: Raster finden

| | Handy 375 | Tablet 768 | Desktop 1440 |
| --- | --- | --- | --- |
| Inhaltsbreite | 312 px | 705 px | **1000 px**, mittig (einzelne Bilder bis 1400) |
| Seitenrand | 24 px | 24 px | 212 px (ergibt sich aus der Mitte) |
| Spalten | 1 | 1 | **2** (je 484 px, Abstand 32) |
| Hero | 1 Spalte, mittig | 1 Spalte, mittig | 1 Spalte, mittig; Handy-Bild in der Mitte, Benachrichtigungs-Karten links und rechts daneben |
| Footer | 2 Spalten | 4 Spalten | 4 Spalten |

**Linien:** Eine Mittelachse für den Hero, danach ein schmales 2-Spalten-Raster (Text | Bild, abwechselnd links und rechts). Bewertungen in 4 schmalen Spalten (je 241 px). Flughafen-Liste als Laufband mit 7 Spalten.

### Schritt 2: Elemente sammeln

- **Header:** oben ein schmaler blauer Ankündigungsbalken („NEW! Flighty Airports“). Darunter Logo links, am Desktop 5 Links in der Mitte, „Get the app“ rechts. Nicht fixiert (scrollt mit).
- **Sections:** sehr lang (Desktop 14.000 px). Jede Section: große Überschrift (Desktop 56 px, Handy 32 px) + Handy-Bild. Hero-Headline 65 px.
- **Karten:** weiße Benachrichtigungs-Karten (Rundung 16 px, keine Kontur) als Deko um das Handy. **Reiter unter dem Handy: „Preflight · At the airport · After landing · Download“.**
- **Buttons:** ganz rund (Pille), 44 px hoch, weiß oder schwarz.
- **Footer:** schlicht, 4 Linklisten.
- **Hover:** nur Farbe. Weiß → hellgrau, Schwarz → 80 % Schwarz, Blau → dunkleres Blau. Nichts bewegt sich.
- **Schrift:** Systemschrift (SF Pro), fett.

### Schritt 3: Mobile vergleichen

- Ab Tablet: Menü wird zum **Hamburger** (nur Icon, ohne Wort), „Get the app“ bleibt sichtbar.
- Die Hero-Headline bleibt **65 px** wie am Desktop und bricht am Handy auf 4 Zeilen um. Wirkt groß, aber gewollt.
- Die Deko-Karten um das Handy fallen am Handy weg, alles wird eine Spalte.
- Seite am Handy 25 % länger (17.700 px).

---

## 2 · Gumroad (gumroad.com/about)

Die Seite `/about` ist dieselbe wie die Startseite (ohne Login). Seitenlänge am Desktop: ca. 7.900 px.

**Aufbau von oben nach unten:** Header → Hero „Go from 0 to $1“ mit pinken Münzen, Button + Suche → Bento-Karten (Sell anything · Make your own road · Sell to anyone mit 3 Häkchen · Sell anywhere) → zwei Bild-Karten „Instead of building a company… / …start selling a side project!“ → gelbe Rennbahn „The Gumroad Way → Start Small → Learn Quickly → Get Better Together“ mit Figur → „We want you to try them…“ + Button → **riesige Zahl** $2.492.567 + Satz darunter → 4 Stimmen in 2 Spalten (Karten mit Kontur) → Tag-Laufbänder → „Don’t take risks / Place small bets“ (Bild + Text abwechselnd) → Schluss-CTA „Share your work…“ → Newsletter + Footer.

### Schritt 1: Raster finden

| | Handy 375 | Tablet 768 | Desktop 1440 |
| --- | --- | --- | --- |
| Inhaltsbreite | 299–331 px | 724 px | **1120–1152 px**, mittig |
| Seitenrand | 16–32 px | 16 px | ca. 150 px |
| Hero | 1 Spalte, mittig; Button volle Breite, Suche darunter | 1 Spalte; Button + Suche nebeneinander | 1 Spalte, mittig |
| Karten | 1 Spalte | 1 Spalte | **Bento-Raster: 3 Spalten**, eine Karte über 2 Spalten (725 + 363 px, Abstand 32), abwechselnd links/rechts |
| Stimmen | 1 Spalte | 1 Spalte | 2 Spalten (je 544 px) |
| Footer | 2 Spalten | 2 Spalten | mehrere Spalten |

**Linien:** klare Kanten. Header mit Linie unten, Login- und Start-Button als Blöcke mit Trennlinie bis an den Rand. Karten mit dünner schwarzer Kontur.

### Schritt 2: Elemente sammeln

- **Header:** Logo + GitHub-Zähler links, Links rechts, „About“ als schwarze Pille, „Log in“ und „Start selling“ als volle Header-Höhe. Linie unten.
- **Sections:** Hero mit schwebenden pinken 3D-Münzen (Sticker-Gefühl), dann Bento-Karten mit Illustrationen, große Zahl ($2.492.567), Stimmen, Tag-Laufbänder (3 Reihen), Schluss-CTA.
- **Karten:** Rundung 24 px, Kontur 0,8 px schwarz, keine weichen Schatten. Illustrationen mit harter Kontur.
- **Buttons:** eckig (Rundung 4 px), schwarz.
- **Hover:** starker Farbsprung: Schwarz → **Pink mit schwarzer Schrift**, Weiß → Pink. Nichts bewegt sich.
- **Schrift:** ABC Favorit. Headline 60 → 72 → 96 px.

### Schritt 3: Mobile vergleichen

- Hamburger schon bei 768 px.
- Bento-Raster wird eine Spalte, die Karten gehen fast bis an den Rand (16 px).
- Hero-Button wird am Handy volle Breite, die Suche rutscht darunter.
- Münzen bleiben, werden nur angeschnitten.
- Gumroad scrollt in einem eigenen Bereich (nicht die ganze Seite).
- Schwachstelle: bei ca. 1080 px Breite bricht die riesige Zahl ($2.492.56|7) mitten in der Zahl um. Für Calmpass: große Zahlen immer so groß wählen, dass sie in eine Zeile passen.

---

## 3 · Monzo (monzo.com)

### Schritt 1: Raster finden

| | Handy 375 | Tablet 768 | Desktop 1440 |
| --- | --- | --- | --- |
| Inhaltsbreite | 328 px | 689 px | 1297 px |
| Seitenrand | 16 px | 32 px | 64 px |
| Hero | Video-Fläche, Text darüber | gleich | große abgerundete Video-Fläche (24 px Abstand zum Rand), Text links unten |
| Produktkarten | Wischleiste (Karten 320 px) | Wischleiste | **3 Spalten** (je 416 px, Abstand 24) |
| Karten-Leisten | Wischleiste | Wischleiste | Wischleiste, auch am Desktop |
| Footer | gestapelt (2.600 px lang!) | 2 Spalten | 4 Spalten (je 276 px, Abstand 48) |

**Linien:** breiter Rahmen mit 64 px Rand. Überschriften mal links, mal mittig.

### Schritt 2: Elemente sammeln

- **Header:** **fixiert (bleibt oben beim Scrollen)**. Logo, Umschalter „Personal | Business“ als Pillen, Land und „Sign up“ rechts.
- **Sections:** viele (14 Überschriften): Produkte, Reisen, Sparen, Sicherheit, Bewertungen, Pflichtangaben.
- **Karten:** Rundung 16–32 px, ohne Kontur, mit Fotos oder Farbflächen.
- **Buttons:** Pille, 48 px hoch, dunkles Navy.
- **Footer:** dunkles Navy, sehr lang.
- **Hover:** Button nur Farbe: Navy wird heller (0,3 s). Bei den Produktkarten **kippt das Bild in der Karte** (−10° bis −30°), die Karte selbst bleibt.
- **Schrift:** eigene Schrift (Monzo Sans). Größen wachsen fließend: H1 40 → 45 → 49 px, H2 33 → 37 → 39 px.

### Schritt 3: Mobile vergleichen

- Hamburger ab 768 px, „Sign up“ bleibt sichtbar.
- Fast alles wird zur Wischleiste statt zu einer Spalte.
- Rand schrumpft von 64 auf 16 px.
- Footer wird am Handy extrem lang.

---

## Vergleich und was ich für Calmpass mitnehme

| | Flighty | Gumroad | Monzo | **Calmpass jetzt** |
| --- | --- | --- | --- | --- |
| Inhaltsbreite Desktop | 1000 | 1120 | 1297 | **1120** |
| Rand Handy | 24 | 16 | 16 | **24** |
| Spalten Desktop | 2 | 3 (Bento) | 3 | **bis 3** |
| Hamburger ab | 768 | 768 | 768 | **unter 1024** |
| Header fixiert | nein | nein | ja | nein |
| Button-Hover | nur Farbe | nur Farbe (Pink) | nur Farbe | **nur Farbe** ✓ |
| Karten-Hover | – | – | Bild kippt | **Karte hebt sich, Sticker kippt** |
| Handy | 1 Spalte | 1 Spalte | Wischleisten | **1 Spalte** |

**Bestätigt (so lassen):**
- Buttons wechseln bei allen drei nur die Farbe, nichts bewegt sich. Genau unsere Regel aus DESIGN.md.
- Alle drei nutzen am Handy und Tablet einen Hamburger, den Haupt-Button lassen sie aber sichtbar im Header (Flighty „Get the app“, Monzo „Sign up“).
- Flighty zeigt seine App mit Reitern **Preflight · At the airport · After landing**. Das ist fast unsere Handy-Vorführung **Vor der Reise · Während · Danach**.
- Inhaltsbreite 1120 px wie Gumroad, Rand am Handy 24 px wie Flighty: passt.
- Monzo kippt Bilder in Karten beim Drüberfahren, ähnlich unserem Sticker-Kippen.

**Ideen zum Prüfen (noch nicht entschieden):**
1. **Haupt-Button auch am Handy im Header lassen** (wie Flighty und Monzo). Bei uns verschwindet „Länder-Check“ unter 1024 px im Menü.
2. **Wischleiste** am Handy für lange Reihen (z. B. Stimmen oder Länder), wie Monzo. Passt aber nur, wenn es ruhig bleibt.
3. **Bento-Raster** wie Gumroad (eine Karte über 2 Spalten) für Abschnitt „Planen ohne Stress“ oder „Quellen“.
4. Header **fixiert** wie Monzo: eher nein, nimmt am Handy Platz weg.

**Nicht übernehmen:** Ankündigungsbalken (Flighty), extrem langer Footer (Monzo), Pink-Hover (Gumroad, nicht unsere Palette).
