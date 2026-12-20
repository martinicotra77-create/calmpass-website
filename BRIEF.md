# BRIEF.md · Calmpass Website

**Version 1.12 · 16.12.2026** · Abschnitt „Netz und Kanäle“ am Ende (Kurs W4 Tag 1: Medienalltag, Ökosystem-Map, Kommunikationsmix, Fäden, Kanal-Duo, Instagram entlang der Journey, Linkziele mit UTM, Start bei null, Barrieren, Kampagnen-Landkarte, Startkampagne). Version 1.11 · 10.12.2026: Abschnitt „Sales-Page“ am Ende (Kurs W3 Tag 4: Last-Minute und Frühplaner, Headlines, Einwände, Beweise, CTA). Version 1.10 · 09.12.2026: Abschnitt „Conversion“ am Ende (Kurs W3 Tag 3: CTA-Map, Formulare, HubSpot-Pipeline, Danke-Seite, Termin). Version 1.9 · 04.12.2026: Kurs Tag 5: Keyword-Map (Schritt 1) und Sales-Page-Skizze am Ende angehängt, finale Texte für Home, Angebot, Über uns, Kontakt in `texte/` (Schritt 2, noch nicht eingebaut), Regeln für Texte in Punkt 4, Produktname Calmpass-Pass. Version 1.8: Keyword-Detektiv: Hauptkeyword „Einreisebestimmungen“ in der Subline des Hero, neue FAQ-Frage „Brauche ich ein Visum für Thailand?“ (Details in `keyword-detektiv.md`). Version 1.7 (03.12.2026): Abgleich mit DESIGN.md 2.3: Homepage-Storyline (Punkt 7) nach den Vorlagen (Agenten als Kartenstapel, Stimmen mit Video und Laufband, Auswahl für die Reiseziele, FAQ mit Suche am Schluss), Quellen-Leiste entfernt (Quellen jetzt im Footer). 1.6: Abgleich mit DESIGN.md 2.2: Punkt 4 „Marke“ auf Look 2.0, Adjektiv „verlässlich“ statt „verspielt“, Section „Stimmen“ als Platzhalter, Sitemap mit `/bausteine`, Technik-Anhang aktualisiert. 1.5: Angebotsseite (Punkt 8) gebaut, mit App-Einblick und Handy-Vorführung. 1.4: Homepage-Storyline (Punkt 7) auf Look 2.0 mit KI-Agenten umgestellt. 1.3: Homepage als erstes Grid gebaut (Kurs Schritt 4), Hero-CTA ist nur noch ein Button. 1.2: Texte der Angebotsseite (Punkt 8) und Über uns (Punkt 9), Beweise (Punkt 10), Kontakt und Danke (Punkt 11) in `texte/`. Enthält auch Punkt 4 „Marke“ (Branding v4, seit Version 1.1). Teil C zeigt nur noch Offenes. Ältere Versionen gelöscht, sie stehen in der Git-Historie.
Abschluss Phase 1 (Briefing), Weg B (eigene Sitemap).
Gliederung nach „BRIEF.md in 10 Minuten“ (Woche 2). Quellen: Cockpit Part 1 (`notizen/calmpass-cockpit/` im Second Brain), `fundament.md`, `website-job.md`, `sitemap.md`, `src/data/pages.mjs`, Wireframes in `src/pages/`, `../Calmpass_Core_Architecture.html` (Anhang C).

> **offen** = fehlt noch. **Vorschlag** = Idee, die ich noch bestätigen muss. ✅ = von mir geprüft und entschieden.

---

# TEIL 0 · BASISDATEN

## 0. Basisdaten

- **Name:** Calmpass (Wortmarke „calmpass.“)
- **Angebot:** persönlicher Reisebegleiter für stressfreie Fernreisen, als App und Website, mit eigenen KI-Agenten
- **Sprache der Website:** Deutsch
- **Ansprache:** du
- **Domain:** noch keine eigene. Seit 11.12.2026 live auf GitHub Pages: https://martinicotra77-create.github.io/calmpass-website/website/ (im Code steht `calmpass.de` als Platzhalter, `veroeffentlichen.mjs` ersetzt ihn beim Veröffentlichen)

---

# TEIL A · AUS DEM STRATEGISCHEN FUNDAMENT

## 1. Markt und Kategorie

- **Kategorie:** Persönlicher Reisebegleiter für stressfreie Fernreisen, mit eigenen KI-Agenten.
- **Marktrolle:** Kategorie-Gestalter mit Nischen-Fokus: „stressfrei reisen, egal wann du anfängst“.
- **Markt:** rund 5,8 Mio. Fernreisen der Deutschen pro Jahr, Anteil steigt (6,9 % → 8,6 %, Reiseanalyse 2026). TAM ≈ 104 Mio. €, SAM ≈ 10 Mio. €, SOM Jahr 3 ≈ 0,31 Mio. €.
- **Fernreise =** alles außerhalb Europas und der Mittelmeer-Länder (wie Reiseanalyse).
- **Alternativen:** Status quo (selbst googeln, Foren, KI-Chats, Excel-Liste) · Auswärtiges Amt „Sicher Reisen“ · iVisa · TripIt · Wanderlog · Polarsteps · gedruckte Reiseführer · Reiseversicherer/ADAC.
- **Abgrenzung (White Spot):** Behörden sind korrekt, aber unpersönlich. Planer sind persönlich, aber ohne Pflichtteil. Calmpass verbindet beides: persönliche To-dos mit Fristen aus offiziellen Quellen, vor, während und nach der Reise.
- **Partner statt Gegner:** Buchungsplattformen, eSIM, Reiseversicherung werden verlinkt, nicht nachgebaut.

## 2. Zielgruppe und Bedarf

Junge Berufstätige (25–35), die ihre Fernreise selbst organisieren. Unterschieden wird nach **Zeit bis Abflug beim Start**.

| | A · Frühplaner:innen | B · Last-Minute |
| --- | --- | --- |
| Persona | Mara, 31, Produktmanagerin, München, Japan in 9 Monaten | Tim, 30, Vertriebler, Berlin, Kenia in 3 Wochen |
| Start | mehr als 6 Wochen vor Abflug | 6 Wochen oder weniger |
| Problem | 30 Tabs, veraltete Excel-Liste, Angst, eine Regeländerung zu verpassen | googelt nachts panisch, widersprüchliche Foren, Angst, am Gate abgewiesen zu werden |
| Ziel | jede Woche nur das nächste To-do, Bescheid bei Regeländerungen, Vorfreude | sofort wissen, was zwingend ist und ob die Zeit reicht, ohne Panik am Gate |
| Einwände | „Hab doch Excel.“ · „Stimmen die Infos?“ · „Noch eine App?“ | „Googeln ist gratis.“ · „Keine Zeit, mich einzuarbeiten.“ |
| Typischer Satz | „Ich will mich ein Jahr lang darauf freuen, nicht ein Jahr lang Sorgen machen.“ | „Sag mir einfach, was ich heute tun muss.“ |
| Informiert sich | Instagram/TikTok, Reddit, Reiseblogs | Google, KI-Chats, Kolleg:innen |

Zusatz (nur kurz): C Erst-Fernreisende (Lisa, 28, Thailand), D Organisator:innen (Jonas, 34, Mexiko mit Freund:innen).
Bewusst nicht: Pauschalreisende, Geschäftsreisende, Kurztrips in Europa.

## 3. Wert und Botschaft

- **Nutzenversprechen:** Calmpass sagt jungen Berufstätigen aus offiziellen Quellen, was sie für ihre Fernreise wann tun müssen, egal ob sie 9 Monate oder 9 Tage vorher anfangen, damit sie ohne Stress und Angst reisen.
- **Positionierung A:** Für junge Berufstätige, die ihre Fernreise Monate im Voraus planen und keine Regeländerung verpassen wollen, ist Calmpass der persönliche Reisebegleiter für Fernreisen, der dir jede Woche nur das nächste To-do zeigt. Anders als Excel-Listen und Reiseplaner wie TripIt meldet sich Calmpass von selbst, wenn sich eine Einreiseregel ändert, mit Quelle und Stand-Datum bei jedem Punkt.
- **Positionierung B:** Für junge Berufstätige, die spontan eine Fernreise gebucht haben und in wenigen Wochen abfliegen, ist Calmpass der persönliche Reisebegleiter für Fernreisen, der dir sofort sagt, was zwingend ist und was die Zeit noch zulässt. Anders als Googeln und KI-Chats ordnet Calmpass alles nach Frist, mit Link zur offiziellen Quelle bei jedem Punkt.
- **Kernbotschaft / Claim:** Du sagst, wohin du fliegst. Calmpass sagt dir, was du brauchst.
- **Kurz:** Andere helfen dir zu planen, wohin du reist. Calmpass sorgt dafür, dass du entspannt ankommst.
- **Elevator Pitch:** Deutsche machen rund 5,8 Millionen Fernreisen im Jahr, und fast jede:r kennt den Stress: Visum? Impfungen? Bis wann? Zehn Websites, und trotzdem die Angst, etwas zu vergessen. Calmpass löst das. Reiseziel und Datum eingeben, und unsere KI-Agenten sagen dir aus offiziellen Quellen, was du wann brauchst, egal ob du 9 Monate oder 9 Tage vorher anfängst. Der Check ist gratis, 7 Tage kannst du alles testen, danach kostet ein Pass 11,99 € pro Reise, ohne Abo.

## 4. Marke ✅ (Branding v4, von mir Schritt für Schritt geprüft am 02.12.2026)

Alles mit Begründung, Barrierefreiheit und Beispielen: `../branding/calmpass-branding-v4-1.html` (Look 2.0, Logos als SVG/PNG zum Herunterladen) · Brand Guidelines (10 Folien, Canva): https://www.canva.com/design/DAHclsjVljQ/edit · Look der Website im Detail: `DESIGN.md`

- **Ansprache:** du
- **Tonalität in drei Adjektiven:** entspannt, smart, verlässlich ✅ (seit 03.12.2026, vorher „verspielt“; passt zum ruhigen Look 2.0). Wie eine Nachricht von einer Freundin, höchstens ein Emoji.
- **Regeln für Texte ✅ (04.12.2026):** wie eine Freundin, die trotzdem professionell bleibt · **nichts versprechen** („hilft“, „zeigt“ statt „sorgt dafür“, kein „stressfrei“, „nie“, „garantiert“; Calmpass ist ein Hilfsmittel, damit junge Leute ruhig bleiben und alles im Griff haben) · einfache Sprache, leicht zu verstehen · **Humor höchstens 2 Stellen pro Seite**, wo es passt, über die Situation (Tabs, Suchverlauf, Excel), nie über Ängste · höchstens 1 Ausrufezeichen pro Seite. Produktname **Calmpass-Pass** (statt „Reise-Pass“, damit man ihn nicht mit dem Reisepass verwechselt).
- **Logo:** Wortlogo „.calmpass“ (Punkt vorn, einfarbig: Navy auf hell, Off-White auf dunkel). Auf der Website als Kombi-Logo (`public/logo/`), die Bildmarke aus Branding v4 nur noch als App-Icon und Favicon. Dateien in `../branding/logo/`. Mindestgröße Wortlogo 80 px, Bildmarke 16 px.
- **Farben:**
  - Calm Navy `#0E2F4E`: Hauptfarbe, Text, Konturen
  - Petrol `#1F6B70` (in Branding v4 „Tiefes Aqua“): einziger Aktions-Akzent, Buttons, Links
  - Aqua Splash `#85CED1`: Fortschritt, „erledigt“ (Pantone 2027)
  - Maize `#F2C14E`: nur als helle Hinweis-Fläche `#FCF1D6` („Bald fällig“)
  - Off-White `#F7F7F5`, Papier `#FCFCFB` und Weiß `#FFFFFF`: Neutraltöne (seit Look 2.0 statt Cloud Creme)
  - Alle Text- und Button-Kombinationen WCAG 2.2 AA
- **Schriften:** Instrument Serif für große Überschriften (H1/H2), Lexend für alles andere, Bricolage Grotesque nur im Wortlogo. Lokal in `public/fonts/`.
- **Fotos / Bildsprache:** echte Reisefotos (Weite, weiches Licht, ruhiges Wasser), randlos mit 24 px Ecken, Text nur mit Navy-Verlauf, kein Text im Bild. Details und Moodboard: DESIGN.md Punkt 5. Der „Reise-Scrapbook“-Look aus Branding v4 gilt seit Look 2.0 nicht mehr. Menschen auf Fotos: keine im Vordergrund (Moodboard), ob überhaupt Menschen: offen.
- **Name:** Calmpass bleibt fürs Capstone. Keine gleichnamige Marke gefunden, Restrisiko Marke „Calm“ (Calm.com), vor echtem Start in TMview/DPMA prüfen.

---

# TEIL B · DIE WEBSITE

## 5. Website-Job ✅

> Meine Website bringt junge Berufstätige, die vor einer Fernreise stehen, dazu, Calmpass als verlässliche Quelle zu sehen und den Länder-Check für ihr Ziel zu lesen, damit sie ihre Reise ohne Stress planen und alles unter Kontrolle haben.

- **Hauptaktion:** Länder-Check für das eigene Ziel lesen (`/reiseziele/[land]`), offene Seite, kein Formular.
- **Nächster Schritt:** Gratis-Check (`/gratis-check`), persönliche Liste per Mail.
- **Ausgeschlossen:** Blog-Startseite, Shop, App-Store-Buttons als Haupt-CTA.

## 6. Sitemap ✅ (Weg B, eigene Sitemap aus Übung 2)

Geprüft gegen das Default-Setup: Home, Angebot (`/angebot`), Über uns, Kontakt sind da, Impressum und Datenschutz im Footer. Keine Pflichtseite fehlt.

| Seite | URL | Platz | Aufgabe |
| --- | --- | --- | --- |
| Home | `/` | Hauptnavigation | Erklärt in Sekunden, was Calmpass ist, und führt zum Länder-Check. |
| So funktioniert's | `/angebot` | Hauptnavigation | Zeigt, wie die App beim Planen hilft, und was es kostet. |
| Welcher Typ bist du? | `/welcher-typ` | Hauptnavigation | Frühplaner und Last-Minute auf einer Seite: Faustregel 6 Wochen, je eine Karte zur Landingpage, Gratis-Check. |
| Über uns | `/ueber-uns` | Hauptnavigation | Schafft Vertrauen: wer dahintersteht und woher die Infos kommen. |
| Kontakt | `/kontakt` | Hauptnavigation | Macht Fragen leicht: Formular, Mail, Antwortzeit. |
| **Länder-Check** | `/reiseziele` | **Button oben rechts (Haupt-CTA)** | Reiseziel wählen und sehen, was du wann brauchst. |
| Länder-Check [Land] | `/reiseziele/[land]` | Unterseite, 15×, bei Google | Visum, Impfungen, Dokumente auf einer Zeitachse, mit Quelle und Stand-Datum. |
| Gratis-Check | `/gratis-check` | Unterseite | Persönliche Liste für dein Reisedatum per Mail. |
| Impressum | `/impressum` | Footer | Pflichtangaben nach § 5 DDG. |
| Datenschutz | `/datenschutz` | Footer | Datenschutzerklärung nach DSGVO, auch für die Formulare. |
| AGB | `/agb` | Footer | Regeln für Gratis-Check, Testwoche und Calmpass-Pass (Entwurf vom 07.12.2026, vor dem Livegang prüfen lassen). |
| Danke | `/danke` | versteckt, noindex | Bestätigt den Gratis-Check und nennt den nächsten Schritt. |
| LP Frühplaner | `/lp/fruehplaner` | versteckt, noindex, verlinkt von `/welcher-typ` | Für Mara aus Ads und Newsletter (Woche 3). |
| LP Last-Minute | `/lp/last-minute` | versteckt, noindex, verlinkt von `/welcher-typ` | Für Tim aus Ads (Woche 3). |
| Stil-Board | `/bausteine` | versteckt, noindex | Zeigt alle Bausteine (DESIGN.md Punkt 8), nur zum Arbeiten. |
| 404 | `/404` | versteckt | Führt zurück zu Home und Länder-Check. |

**Menü und Footer (seit 07.12.2026):** Home, So funktioniert's, Welcher Typ bist du?, Länder-Check, Gratis-Check, Über uns, Kontakt. Dazu der Button „Länder-Check starten“. Reihenfolge in `pages.mjs` (`menue`).

**Die 15 Länder:** Thailand, Japan, USA, Malediven, Mexiko, Kenia, Dominikanische Republik, Sri Lanka, Vietnam, Indonesien (Bali), Tansania (Sansibar), Südafrika, Australien, Indien, Peru. Einzige Datenquelle im Code: `src/data/pages.mjs`.

## 7. Homepage-Storyline ✅ (Look 2.0, umgebaut am 03.12.2026 nach Designkonzept v1)

Calmpass ist eine **App mit KI-Agenten** (bestätigt 03.12.2026). Die Homepage zeigt die Agenten, Einstieg bleibt der gratis Länder-Check.

1. **Hero** · Aufgabe: sagen, was Calmpass ist
   - Kicker: Dein KI-Reisebegleiter für Fernreisen
   - Headline: **Weit weg reisen. *Ganz entspannt* ankommen.**
   - Subline: Spezialisierte KI-Agenten klären Einreisebestimmungen, Visum und Impfungen für dich, mit Quelle und Prüfdatum. Route und Tagesplan passt du selbst an. (geschärft Kurs Tag 4, Hauptkeyword seit 04.12.2026)
   - Nur ein Button „Länder-Check starten“ → `/reiseziele` (Suchfeld, Foto-Ort, Agenten-Chips und Beispiel-Widget entfernt, 03.12.2026)
2. **Problem (Kurs Tag 4)** · Aufgabe: „Versteht ihr mein Problem?“ · H2 „Kommt dir das bekannt vor?“ · 30 Tabs offen · Nachts noch googeln · Angst vor dem Gate
3. **Agenten als Kartenstapel** · Aufgabe: „Was kann die App?“ · Visa-Agent mit Beispiel-Chat, dazu Gesundheit & Impfungen, Dokumenten-Tresor, Route, Tagesplan, Budget, Sicherheit, Wetter & Packliste, „Dein eigener Agent“ (bald). Route und Tagesplan frei anpassbar
4. **So funktioniert's in 3 Schritten** · Aufgabe: „Reicht die Zeit noch?“ · ① Ziel, Datum und Ticket ② Agenten prüfen alles ③ Entspannt bis zum Abflug
   - **Stimmen (Platzhalter, Kurs Tag 4)** · Aufgabe: „Hat das schon jemand genutzt?“ · Video, Ergebnis-Zahl, Zitat und Laufband als Platzhalter, echte Stimmen erst nach der Testphase
5. **Reiseziele** · keine Foto-Kacheln, Auswahl „Land wählen“ klappt die Liste auf, jedes Land führt zur Länderseite
6. **Foto-Band (Schluss-CTA)** · „Weniger Tabs. Mehr Vorfreude.“ · Button „Länder-Check starten“ → `/reiseziele` · Fakten: 15 Fernziele · Quelle und Prüfdatum · 1× pro Reise, kein Abo
7. **FAQ** (mit Suchfeld, alle Fragen zu) · Stimmen die Infos? · Googeln ist doch gratis? · Noch eine App? · Ich hab doch meine Excel-Liste. · Was passiert mit meinen Daten? · Ist das ein Abo? (Link zu `/angebot`) · Brauche ich ein Visum für Thailand? (Link zum Länder-Check Thailand, Keyword) · Gibt es mein Reiseziel?

Die Quellen (Auswärtiges Amt, RKI, STIKO, Botschaften, Visa-Portale) stehen seit 03.12.2026 im Footer statt in einer eigenen Leiste.

**Überschriften (H2), geschärft am 03.12.2026 (Kurs Tag 4, Schritt 3):** Problem „Kommt dir das *bekannt vor?*“ · Agenten „Ein Team, das *für dich mitdenkt.*“ · Ablauf „In drei Schritten *startklar.*“ · Reiseziele „Wohin geht deine *nächste Reise?*“ · FAQ „Was du vorher *wissen willst.*“ · Schluss „Weniger Tabs. *Mehr Vorfreude.*“ Stimmen „Stimmen aus der *Testphase.*“ (Inhalt Platzhalter). FAQ steht seit 03.12.2026 nur als „FAQ“ im Rahmen.

Kein Preis auf der Homepage, nur auf `/angebot`.

## 8. Angebotsseite (`/angebot`, „So funktioniert's“)

Gebaut am 03.12.2026 im Look 2.0 (`src/pages/angebot.astro`, Texte aus `texte/angebot.md`):

0. Kopf + **Einblick in die App** (Dashboard aus dem Designkonzept: Agenten-Status, Route auf der Karte, Tagesplan, Checkliste, Tresor, als Beispiel gekennzeichnet)
1. Für wen und welches Problem: Frühplaner:innen und Last-Minute
1b. **Handy-Vorführung Vor der Reise · Während · Danach** (zum Anklicken)
2. Was es bringt: Timeline, Änderungs-Alarm, Express-Modus
3. Dokumenten-Tresor: Pass, Visum, Impfpass, Buchungen an einem Ort (verschlüsselt, EU-Server)
4. Gruppenreisen: ein Konto für die ganze Gruppe, Status pro Person
5. Die 15 Startländer, Link zum Länder-Check
6. Wie es läuft und was es kostet
7. FAQ und CTA Länder-Check

**Preise (Stufen seit 07.12.2026, fest seit 20.12.2026):** Gratis-Check immer gratis · 7 Tage alles testen, jetzt oder zum Wunschtermin (endet spätestens 14 Tage vor Abflug) · Calmpass-Pass 11,99 € pro Reise · Pass Plus 19,99 € · Gruppen-Pass Plus 49,99 € (bis 6 Personen) · Partner-Pass 4,99 € als Zusatz · kein Abo. Auf `/angebot` und den Landingpages aus `src/data/preise.mjs`. Feste Preise seit 20.12.2026.
**Partner-Links:** immer als „Werbung“ gekennzeichnet.

Texte ✅ (02.12.2026): `texte/angebot.md`. Noch offen: Preise ohne „ca.“ (nach dem Pricing). Die Testphase endet von allein (AGB § 4). Seit 07.12.2026 auf `/angebot` der Abschnitt „Teste Calmpass, wann es dir passt“ (`#testwoche`): zwei Karten Sofort/Später als Schalter, Klick klappt den Ablauf 01–03 auf; die Buttons auf `/danke` führen dorthin.

## 9. Über uns

Aus meinem Wireframe `src/pages/ueber-uns.astro`:

- Mission: weniger Reisestress, mehr Vorfreude
- Woher die Infos kommen: Auswärtiges Amt, offizielle Antragsseiten, Prüfdatum
- Wer dahintersteht ✅: Martina, Geschichte von der Mauritius-Reise mit der besten Freundin (sie plant alles früh, Martina findet Organisieren stressig)
- CTA Länder-Check

Texte ✅ (02.12.2026): `texte/ueber-uns.md`.

## 10. Beweise

- Text ✅ (02.12.2026): `texte/beweise.md`, Block für die Startseite (Abschnitt 2 „Quellen-Leiste“), gekürzt auf der Angebotsseite. Nur, was es schon gibt.
- Kundenstimmen: erst nach den ersten echten Reisen, keine erfundenen. Bis dahin Section „Stimmen“ auf der Homepage als klar beschrifteter Platzhalter
- Zahlen zu Calmpass (Nutzer:innen, Länder-Checks): später · offen: Beispielkarte Thailand (6-Monats-Regel) vor Livegang beim Auswärtigen Amt prüfen
- Was es schon gibt: Quelle und Stand-Datum bei jedem Punkt (Arbeitsweise, kein Beweis von außen)

## 11. CTA und Kontakt

- **Haupt-CTA:** Länder-Check (`/reiseziele`), Button oben rechts in der Navigation ✅
- **Gratis-Check-Formular** ✅: Reiseziel (Auswahl 15), Abflugdatum, E-Mail, Einwilligung · Button „Meine Liste anfordern“ → `/danke`, Liste per Mail. Kein Konto, keine Gesundheitsdaten.
  - Aus dem Abflugdatum: > 6 Wochen = A (jede Woche ein To-do per Mail), ≤ 6 Wochen = B (sofort die dringendsten Punkte) ✅
  - Double-Opt-in ✅
- **Kontaktformular:** Vorname, E-Mail, Anliegen (Auswahl), Nachricht, Datenschutz-Einwilligung → HubSpot → `/danke?quelle=kontakt` (seit 09.12.2026). Antwortzeit 2 Werktage, Mail hallocalmpass@gmail.com (Projekt-Gmail, seit 11.12.2026) ✅ · Text: `texte/kontakt.md`
- **Terminbuchung:** HubSpot Meetings „Calmpass Testwoche-Start“, 15 Min. (seit 09.12.2026, Details im Abschnitt „Conversion“ am Ende; Link `meetings-eu1.hubspot.com/martina-nicotra`, eingebunden auf `/danke` und `/kontakt`)
- **Danke-Seite:** `/danke`, bestätigt den Gratis-Check und nennt den nächsten Schritt. Text ✅ 1.1: `texte/danke.md`, Testwoche „jetzt“ oder „Wunschtermin“ („Jetzt starten“ → `/angebot#testwoche`, „Testwoche planen“ → Terminbuchung, sobald der Link steht). Seit 09.12.2026 eigene Variante nach dem Kontaktformular
- **CRM/Mail-Tool:** HubSpot Free (seit 09.12.2026, Abschnitt „Conversion“ am Ende). Mail-Strecken und Double-Opt-in in Woche 7. Muss können: Double-Opt-in, zwei Mail-Strecken A und B, Felder E-Mail, Reiseziel, Abflugdatum, Cluster A/B, Quelle (Seite/LP).

---

# TEIL C · OFFENE PUNKTE

## 12. Offene Punkte

Hier steht nur, was noch offen ist. Erledigtes ist oben in den Abschnitten mit ✅ markiert.

| Punkt | Status | Wann |
| --- | --- | --- |
| Impressum, Datenschutz und 404 im Design (AGB steht seit 07.12.2026) (alle anderen Seiten stehen seit 04.12.2026, aus Bausteinen) | offen | vor dem Livegang |
| Text Beweise um die KI-Agenten ergänzen | offen | bald |
| Echte Stimmen statt Platzhalter (Section „Stimmen“) | offen | nach der Testphase |
| Brand Guidelines in Canva (Version 4.1): Titel auf Instrument Serif, von Hand (Konnektor kann keine Schriftart wechseln) | offen | bald |
| Seite `/reiseziele` mit Länder-Auswahl bauen (Ziel des Hero-Buttons) | offen | nächster Schritt |
| Echte Fotos auf den Unterseiten | offen | im Lauf des Projekts |
| Menschen auf Fotos ja/nein | offen | im Lauf des Projekts |
| Name „Calmpass“ in TMview/DPMA prüfen (Marke „Calm“) | offen | vor einem echten Start |
| Angebotsseite: prüfen, ob die 7-Tage-Testphase von allein endet (`texte/angebot.md`) | offen | vor Livegang |
| Beweise: Thailand-Beispiel (6-Monats-Regel) beim Auswärtigen Amt prüfen; Stimmen und Zahlen (`texte/beweise.md`) | offen | vor Livegang, Stimmen später |
| Angaben der 15 Länderseiten gegenlesen (eingetragen am 08.12.2026 aus dem Auswärtigen Amt, `src/data/laender-angaben.mjs`) | von Martina prüfen | vor dem Livegang, danach regelmäßig neu abrufen |
| Terminbuchung ja/nein | ja: HubSpot Meetings, 15 Min. (09.12.2026) | Woche 3 |
| CRM/Mail-Tool | offen | Woche 3 |
| Preise final | offen | Woche 3 |
| Landingpages Frühplaner und Last-Minute | offen | Woche 3 |
| Domain | offen | vor dem Livegang |
| Impressum, Datenschutz per Generator, AGB-Entwurf prüfen lassen, Einwilligung Gesundheitsdaten (Impfpass im Tresor) | offen | vor dem Livegang |

---

# ANHANG

## A1 · Rechtliche Pflichten auf der Website (keine Rechtsberatung)

- Bei jeder Regel: **Quelle, Link, Stand-Datum**, „maßgeblich ist die offizielle Stelle“.
- Impf-Infos nur nach Ziel, Datum, Reiseart, **nie** nach Gesundheitsdaten.
- Versicherung nur neutral verlinken (kein Vergleich, kein „empfohlen“).
- Jeder Partner-Link mit „Werbung“. Kein behördenähnlicher Auftritt bei Visa, immer offizielle Antragsseite.
- KI-Inhalte als KI kennzeichnen.
- Tresor mit Impfpass = Gesundheitsdaten: eigene ausdrückliche Einwilligung (widerrufbar).

**Fertige Hinweistexte** (aus Anhang C des Gesamtdokuments):

- **Allgemein:** „Calmpass fasst offizielle Quellen für dich zusammen. Jede Info zeigt Quelle und Prüfdatum. Regeln können sich kurzfristig ändern, maßgeblich ist immer die zuständige Stelle. Prüf deshalb kurz vor der Reise den verlinkten Originaltext.“
- **Impfungen:** „Das sind die allgemeinen Empfehlungen von STIKO, DTG und Auswärtigem Amt für dein Reiseziel, keine persönliche medizinische Beratung. Welche Impfungen du wirklich brauchst, klärst du in der reisemedizinischen Beratung. Plan dafür 6–8 Wochen vor Abreise ein.“
- **Visum:** „Calmpass ist keine Behörde und keine Rechtsberatung. Einreisegenehmigungen beantragst du nur auf der offiziellen Seite, die wir verlinken, mit der dort genannten Gebühr. Bei Sonderfällen, etwa einem früher abgelehnten Antrag oder einer zweiten Staatsangehörigkeit, frag direkt bei der Botschaft nach.“
- **KI:** „Diese Zusammenfassung hat eine KI erstellt und unser Team hat sie geprüft. KI kann Fehler machen. Die Originalquelle ist verlinkt und hat Vorrang.“
- **Werbung:** „Werbung: Wenn du über diesen Link buchst, bekommen wir eine Provision. Für dich ändert sich der Preis nicht, und unsere To-dos hängen nicht davon ab.“
- **Datenschutz:** „Deine Dokumente liegen verschlüsselt auf Servern in der EU, und nur du entscheidest, wer sie sieht. Impfdaten speichern wir nur mit deiner ausdrücklichen Einwilligung, die du jederzeit widerrufen kannst. An Werbepartner oder die KI geben wir sie nie weiter.“

## A2 · Technik

- **Astro 7** + `@astrojs/sitemap`, Code in `src/` (alle Seiten im Look 2.0 aus Bausteinen, nur Rechtliches und 404 noch Wireframes; `npm run dev` → http://localhost:4321).
- Versteckte Seiten: `noindex`, nicht in `sitemap.xml`.
- Online: Website https://martinicotra77-create.github.io/calmpass-website/website/ · Übungen https://martinicotra77-create.github.io/calmpass-website/

## A3 · Vorlagen für später

- **Länderseite (für alle 15):** Kurz: Was du für [Land] brauchst → Zeitachse (Visum, Einreiseformular, Impfungen, Dokumente) → Quelle + Stand-Datum bei jedem Punkt → So hilft dir die App → CTA Gratis-Check.
- **Landingpages (Woche 3):** `/lp/fruehplaner` Hero „Freu dich auf Japan, nicht auf die To-do-Liste“ (Positionierung A) · `/lp/last-minute` Hero „Abflug in 3 Wochen? Das musst du heute erledigen“ (Positionierung B). Beide Hero-Texte stehen so in meinen Wireframes.

---

## Keyword-Map (Kurs Woche 2, Tag 5, Schritt 1 · 04.12.2026)

> **Neuer Stand (08.12.2026):** Keywordmapping für alle Seiten und 15 Länder in `seo-keywordmapping.md`, SEO-Texte in `seo-texte.md`.

Recherche wie mit Ahrefs/Sistrix, erst mit Websuche, dann mit **Firecrawl** gegengelesen (Pflicht-Werkzeug, Gratis-Konto). Volumen nur aus **Google Trends** (Deutschland, 12 Monate), keine erfundenen Suchvolumen. Zahlen mit ≈ sind umgerechnet auf „urlaub checkliste“ = 1 (aus dem Breakout, `keyword-detektiv.md`). Werte ohne ≈ stammen aus einem eigenen Vergleich (0–100) und sind nicht auf diese Skala umgerechnet.

### Wettbewerbs-Check

Gelesen: Startseite und eine Angebots-/Länderseite von **A · TUI** (tui.com, Einreisebestimmungen), **B · buch-dein-visum.de** (Visa-Agentur), **C · iVisa** (Visa-Dienst mit App). Dazu **D · weg.de** (Startseite und Einreise-Seite, mit Firecrawl gelesen).

- **A · TUI:** Einreise-Seite ist nur eine Länderliste (Thailand als PDF), Sie-Ansprache, Ziel ist Urlaub buchen. Keine Quelle, kein Stand.
- **B · buch-dein-visum:** viel Tiefe (21 FAQ-Fragen zu Thailand), Sie-Ansprache, werblich („GÜNSTIG“), Preise widersprüchlich (ab 65 € / ab 109 €), ein Stand-Datum pro Seite (Juni 2026).
- **D · weg.de:** Title „Einreisebestimmungen weltweit 2026 – Reiseziele im Überblick“, Meta „… direkt vom Auswärtigen Amt. Jetzt informieren & entspannt reisen!“. Die Seite ist eine Linkliste zum Auswärtigen Amt plus Ratgeber (Reisepass oder Personalausweis, ESTA/eTA, EES/ETIAS) und 8 FAQ-Fragen. Keine eigenen Länderinhalte, keine Zeitachse, Ziel ist Urlaub buchen. **Achtung:** auch weg.de verspricht „entspannt reisen“. Abheben muss sich Calmpass über Frist, Quelle pro Regel und das persönliche To-do, nicht über das Wort „entspannt“.
- **C · iVisa:** du-Ansprache, 3 Schritte, „privates Unternehmen, keine Behörde“ (nur auf der Startseite), Vertrauen über „99 % Genehmigungsquote“ und Bewertungen. Visum Thailand 129,95 €, Ankunftskarte (TDAC) 69,95 € inkl. Servicegebühr, nicht aufgeschlüsselt.

**Gap**

| Frage der Zielgruppe | Status |
| --- | --- |
| Brauche ich ein Visum? Wie lange muss der Pass gültig sein? Was kostet das Visum? | Pflicht (alle haben es) |
| Stimmen die Infos, wie aktuell? (Quelle und Prüfdatum **pro Regel**) | prüfen (B nur Datum pro Seite, C ohne Datum, D verlinkt nur das Auswärtige Amt) |
| Visum, Impfungen, Dokumente auf einer Seite | prüfen (nur B, Impfungen am Rand) |
| Ist das eine Behörde? | prüfen (nur C) |
| Was muss ich bis wann erledigen? (Zeitachse ab Abflugdatum) | **Chance** |
| Reicht die Zeit noch? (Last-Minute) | **Chance** |
| Bekomme ich Bescheid, wenn sich eine Regel ändert? | **Chance** (Achtung: App „Sicher Reisen“ des Auswärtigen Amts kann Push) |
| Offizielle Gebühr oder Servicegebühr? | **Chance** |
| Wie organisieren wir das als Gruppe? | **Chance** |

**Google Trends (04.12.2026):** „Reisebestimmungen“ 0, „Einreisebestimmungen“ ≈ 7,1, die Leute sagen also **Ein**reisebestimmungen. „reise-apps“ 0, TripIt 0: Nach Planungs-Apps sucht kaum jemand. „esta usa“ 46,5 und „visum japan“ 7,0 im selben Vergleich, „reiseplanung app“, „fernreise planen“, „fernreise last minute“ je 0. Verwandte Themen bei esta usa und visum japan: Reisepass. Bei „Im Trend“ (Reisen) tauchte am 04.12. „reisepass“ auf.

### Map

| Seite | Hauptkeyword | Suchabsicht | Long-Tails |
| --- | --- | --- | --- |
| **Home** `/` | **Einreisebestimmungen** (≈ 7,1) | informieren | einreisebestimmungen fernreise · was brauche ich für eine fernreise · einreisebestimmungen aktuell · einreisebestimmungen für deutsche · reisepass gültigkeit einreise |
| **Angebot** `/angebot` | **Reiseplanung** (Signal, etwa halb so stark wie „fernreise“) | vergleichen | reiseplanung app · reise to do liste · reisedokumente digital speichern · änderung einreisebestimmungen benachrichtigung · gruppenreise planen |
| **Über uns** `/ueber-uns` | **Calmpass** (Marke) | vertrauen | calmpass erfahrungen · einreiseinfos offizielle quellen · ki reiseplaner seriös |
| **Kontakt** `/kontakt` | **Calmpass Kontakt** | vertrauen, handeln | calmpass support · calmpass hilfe app · calmpass e-mail |
| **Sales-Page A** `/lp/fruehplaner` (versteckt) | **Fernreise planen** (kein messbares Volumen) | informieren, planen | fernreise vorbereitung wochen vorher · wann visum beantragen vor reise · wann impfen vor fernreise · japan reise vorbereiten |
| **Sales-Page B** `/lp/last-minute` (versteckt) | **Fernreise last minute was beachten** (kein messbares Volumen) | handeln | visum kurzfristig beantragen · abflug in 2 wochen was erledigen · impfungen last minute fernreise · reisepass schnell beantragen |
| *Länderseiten* `/reiseziele/[land]` | *einreise [land]* (Thailand ≈ 4,1) | informieren | visum [land] (Thailand ≈ 3,9, Japan 7,0*) · impfungen [land] (Thailand ≈ 2,2) · esta usa (46,5*) · digital arrival card thailand · einreise australien |

\* eigener Vergleich, nicht umgerechnet.

Regeln: Kein Keyword doppelt. `einreise / visum / impfungen [land]` gehören nur den Länderseiten. Die Sales-Pages sind noindex, ihre Keywords sind die Botschaft der Anzeige bzw. des Newsletters, die H1 wiederholt das Versprechen.

### GEO-Fragen (werden FAQ und Antwort-Absätze)

Ton: wie eine Freundin, die sich auskennt. Nichts versprechen, keine festen Visa-Regeln, verbindlich ist immer die zuständige Stelle.

**Home**
1. *Wo finde ich die aktuellen Einreisebestimmungen für meine Fernreise?* Beim Auswärtigen Amt und den Botschaften. Calmpass fasst sie pro Land zusammen, nach Frist sortiert, mit Link zur Quelle und Prüfdatum.
2. *Was brauche ich für eine Fernreise?* Meist einen Reisepass, je nach Land ein Visum oder eine Einreisegenehmigung und manchmal Impfungen. Was für dein Ziel gilt, zeigt dir der Länder-Check.
3. *Wie lange muss mein Reisepass noch gültig sein?* Das legt jedes Land selbst fest, oft sind es mehrere Monate über die Rückreise hinaus. Den Wert für dein Ziel findest du mit Quelle im Länder-Check.

**Angebot**
1. *Gibt es eine App, die mir sagt, was ich vor der Fernreise wann erledigen muss?* Ja, Calmpass sortiert Visum, Impfungen und Dokumente nach Frist und zeigt dir immer das nächste To-do.
2. *Was kostet Calmpass?* Der Länder-Check ist gratis, 7 Tage kannst du alles testen, danach kostet ein Calmpass-Pass 11,99 € pro Reise, ohne Abo
3. *Bekomme ich Bescheid, wenn sich Einreisebestimmungen ändern?* Mit dem Calmpass-Pass meldet sich Calmpass, wenn sich eine Regel für dein Ziel ändert, mit Link zur Quelle.

**Über uns**
1. *Wer steckt hinter Calmpass?* Martina, die selbst erlebt hat, wie stressig das Organisieren einer Fernreise sein kann, und Calmpass als Hilfe dafür gebaut hat.
2. *Woher hat Calmpass seine Informationen?* Aus offiziellen Quellen wie Auswärtigem Amt, RKI/STIKO und Botschaften, jede Info mit Link und Prüfdatum.
3. *Ist Calmpass eine Behörde?* Nein. Calmpass ist keine Behörde und keine Rechtsberatung, Anträge stellst du immer auf der offiziellen Seite, die wir verlinken.

**Kontakt**
1. *Wie erreiche ich Calmpass?* Über das Kontaktformular oder per Mail an hallocalmpass@gmail.com.
2. *Wie schnell antwortet Calmpass?* Innerhalb von 2 Werktagen.
3. *Kann Calmpass meine Visa-Frage verbindlich beantworten?* Nein, verbindlich ist nur die zuständige Botschaft oder Behörde. Wir helfen dir, die richtige Stelle und Quelle zu finden.

**Sales-Page A · Frühplaner**
1. *Wann sollte ich mit der Planung einer Fernreise anfangen?* Je früher, desto ruhiger, weil manche Visa und Impfungen Wochen Vorlauf brauchen. Calmpass zeigt dir ab heute jede Woche nur das nächste To-do.
2. *Wann muss ich ein Visum beantragen?* Das hängt vom Land ab, manche Anträge gehen erst wenige Monate vor Abflug. Die Frist für dein Ziel steht im Länder-Check.
3. *Wann sollte ich mich vor einer Fernreise impfen lassen?* Plan die reisemedizinische Beratung etwa 6–8 Wochen vor Abreise ein, dort klärst du, was du persönlich brauchst.

**Sales-Page B · Last-Minute**
1. *Meine Fernreise ist in 2 Wochen, was muss ich jetzt noch erledigen?* Zuerst Pass, Einreisegenehmigung und Pflicht-Impfungen prüfen. Calmpass sortiert das für dein Ziel nach Dringlichkeit.
2. *Kann ich ein Visum kurzfristig beantragen?* Für manche Länder geht das online in wenigen Tagen, für andere nicht. Im Länder-Check siehst du, ob die Zeit für dein Ziel reicht.
3. *Wie bekomme ich schnell einen Reisepass?* Beim Bürgeramt gibt es gegen Aufpreis den Expressreisepass, der meist in wenigen Werktagen fertig ist.

**Noch offen:** „esta usa“ und „visum japan“ auf die Breakout-Skala umrechnen (Vergleich mit „urlaub checkliste“) · Gebühr der Thailand Digital Arrival Card beim offiziellen Portal prüfen, bevor sie auf die Länderseite kommt.

---

## Sales-Page-Skizze (Kurs Woche 2, Tag 5, Schritt 2 · 04.12.2026)

Nach Seiten-Fahrplan Teil 4. Beide versteckt (noindex, ohne Menü), Besucher:innen kommen über Anzeigen oder Newsletter. **Ein CTA**, nach jedem zweiten Abschnitt wiederholt: **„Meine Liste anfordern“** (Gratis-Check). Gebaut wird am Mittwoch in Woche 3. Keine erfundenen Zahlen, Preise oder Stimmen.

### B · Last-Minute `/lp/last-minute` (Tim, Abflug in 6 Wochen oder weniger)

Angebot: Gratis-Check im Express-Modus, danach 7 Tage testen · Keyword: fernreise last minute was beachten

1. **Hero:** H1 „Abflug in 3 Wochen? Das musst du heute erledigen.“, ein Satz zum Express-Modus, Button, Vertrauenssignal „Quelle und Prüfdatum bei jedem Punkt“.
2. **Kennst du das?** Spontan gebucht, 30 Tabs offen, und niemand sagt dir, was zuerst kommt.
3. **Was es kostet, nichts zu tun:** Manche Einreisegenehmigungen und Impfungen brauchen Vorlauf, ohne Plan wird es am Ende hektisch (ruhig, ohne Angstmache).
4. **Die Lösung:** Calmpass sortiert Pass, Einreise, Visum und Impfungen nach Dringlichkeit und zeigt, ob die Zeit noch reicht.
5. **Was du bekommst:** Liste nach Frist, Express-Modus, Link zur offiziellen Antragsseite, Erinnerungen bis zum Abflug.
6. **Beweise:** Quelle und Prüfdatum, Beispielkarte. Stimmen **offen** (nach der Testphase).
7. **Für wen, für wen nicht:** Für dich, wenn du in 6 Wochen oder weniger fliegst. Nicht für Pauschal- und Geschäftsreisen.
8. **Das Angebot:** Gratis-Check sofort per Mail, 7 Tage alles testen, Calmpass-Pass 11,99 € pro Reise
9. **Einwände:** Googeln ist gratis? · Reicht die Zeit überhaupt noch? · Kann ich ein Visum kurzfristig beantragen? · Wie bekomme ich schnell einen Reisepass? · Ist das ein Abo?
10. **Abschluss:** „Heute eine Sache erledigen, den Rest im Blick haben.“ Letzter Button, Mini-Footer mit Impressum und Datenschutz.

### A · Frühplaner `/lp/fruehplaner` (Mara, Abflug in mehr als 6 Wochen)

Angebot: Gratis-Check mit einem To-do pro Woche per Mail · Keyword: fernreise planen

1. **Hero:** H1 „Freu dich auf Japan, nicht auf die To-do-Liste.“, Button, Vertrauenssignal offizielle Quellen.
2. **Kennst du das?** Excel-Liste von vor 3 Monaten, und du weißt nicht, ob sich seitdem eine Regel geändert hat.
3. **Was es kostet, nichts zu tun:** Wer früh plant, aber nicht nachprüft, merkt Änderungen manchmal erst kurz vor dem Abflug.
4. **Die Lösung:** Jede Woche nur das nächste To-do, und Calmpass meldet sich, wenn sich eine Regel für dein Ziel ändert.
5. **Was du bekommst:** Wochen-To-do per Mail, Änderungs-Alarm, Dokumenten-Tresor, Gruppen-Funktion.
6. **Beweise:** wie bei B, Stimmen **offen**.
7. **Für wen, für wen nicht:** Für dich, wenn du mehr als 6 Wochen vorher anfängst. Nicht für Kurztrips in Europa.
8. **Das Angebot:** Gratis-Check, 7 Tage testen, Calmpass-Pass 11,99 €.
9. **Einwände:** Hab doch Excel. · Stimmen die Infos? · Noch eine App? · Wann muss ich das Visum beantragen? · Ist das ein Abo?
10. **Abschluss:** „Ein To-do pro Woche. Der Rest ist Vorfreude.“ Button, Mini-Footer.

---

## Teil B · Angebot und Kommerz-Map (Kurs Woche 3, Tag 1 · 07.12.2026)

Aus Strategy Day Kommerzialisierung, Teil 1. Preise sind Spannen, gerechnet wird am Mittwoch (Pricing). Ausführlich im Cockpit Part 2. Die Stufen stehen seit 07.12.2026 mit Spannen auf der Website (`src/data/preise.mjs`), nach dem Pricing nur dort die festen Preise eintragen.

### Commercial Motion

**App zuerst:** Man nutzt Calmpass erst selbst (Gratis-Check, dann Testwoche) und kauft den Pass, wenn man den Nutzen erlebt hat. **Später:** Partner (Travel-Creator, Reisebüros, Airlines) empfehlen Calmpass direkt nach der Buchung.

### Signature Offer

**Der Calmpass-Pass:** Wer selbst eine Fernreise plant, bekommt für genau diese Reise in der App zwei KI-Agenten. Sie recherchieren die Einreiseregeln mit offizieller Quelle und behalten alle Fristen im Blick, dazu kommt der Änderungs-Alarm. **11,99 € pro Reise, kein Abo.** Wer auch Dokumente und Begleitung unterwegs will, nimmt den **Pass Plus für 19,99 €** (zusätzlich Dokumenten-Agent und Tresor, Reise-Assistent unterwegs, Rückblick).

### Product Ladder v1

| Stufe | Angebot | Preis / Spanne | Status |
| --- | --- | --- | --- |
| Freebie | Gratis-Check (= Übergabepunkt) | 0 € | jetzt |
| Tripwire | keine, die Testwoche übernimmt diese Rolle | – | nicht nötig |
| Door Opener | Testwoche mit Startzeitpunkt nach Wahl | 0 € | jetzt |
| Signature | Calmpass-Pass | 11,99 € pro Reise | jetzt |
| Order Bump | Partner-Pass für die Begleitung | 4,99 € | jetzt |
| Upsell | Pass Plus | 19,99 € | jetzt |
| Flagship | Gruppen-Pass Plus, bis 6 Personen | 49,99 € | jetzt |
| Cross-Sell | 5 Partner-Links, jeweils am passenden To-do: eSIM (Airalo) 1 Woche vor Abflug · Auslandskrankenversicherung (HanseMerkur) beim To-do „Versicherung prüfen“, neutral, ohne „empfohlen“ · Unterkunft (Booking.com), wenn ein Einreiseformular eine Adresse verlangt (z. B. TDAC, Visit Japan Web) · Mietwagen (CHECK24) beim To-do „Internationaler Führerschein“ · Aktivitäten (GetYourGuide) im Countdown und unterwegs. Höchstens ein Partner-Link pro To-do, nie im Pflicht-Teil, immer als „Werbung“ markiert | Provision 4–12 % (Booking 4 %, CHECK24 5,5 %, GetYourGuide 8 %, Airalo 10 %, HanseMerkur 12 %) | jetzt |
| später | Instagram-DM per Stichwort, Jahres-Pass (ca. 49–69 € pro Jahr), Freunde werben, Empfehlungen durch Partner | – | später |

### Door Opener

**Testwoche mit Startzeitpunkt nach Wahl:** 7 Tage alles testen (Pass Plus), direkt oder zu einem Wunschtermin. Die App schlägt zum Beispiel 8 Wochen vor Abflug vor. Die Testwoche endet spätestens 14 Tage vor Abflug, bis zum Start bleibt der Gratis-Check. Nächster Schritt: `/danke` zeigt seit 07.12.2026 zwei Karten „Jetzt starten“ und „Wunschtermin wählen“ (Text 1.1), die Mail nach dem Gratis-Check folgt mit dem CRM.

### Übergabepunkt

Aus Besucher:in wird Kontakt, wenn sie im Gratis-Check Reiseziel, Reisedatum und E-Mail eingibt und ihre Liste per Mail bekommt.

### Kommerz-Map

| Phase | Frage im Kopf (Mara · Tim) | Angebot (Ladder) | Touchpoint / Seite | Nächster Schritt | Funnel-KPI |
| --- | --- | --- | --- | --- | --- |
| Awareness | „Stimmt meine Liste überhaupt noch?“ · „Visum? Impfungen? Reicht die Zeit?“ | Länder-Check (offen, gratis) · Instagram-Posts mit Quelle · später Keyword-DM | Google → `/reiseziele/[land]` (Hauptweg für Mara und Tim), Home-Hero · Instagram @hallocalmpass mit Bio-Link „Gratisliste“ (seit 20.12.2026) · später Partner | Länder-Check lesen | Besuche der Länderseiten |
| Consideration | „Stimmen eure Infos? Noch eine App?“ · „Googeln ist gratis.“ | Gratis-Check (Freebie, Übergabepunkt) | `/gratis-check`, `/lp/fruehplaner`, `/lp/last-minute`, `/angebot`, FAQ, Über uns | Liste anfordern | Leads (Gratis-Checks) |
| Decision | „Lohnen sich 12 € für eine Reise in 9 Monaten?“ · „Reicht nicht die Gratis-Liste?“ | Testwoche nach Wahl → Pass, Partner-Pass, Pass Plus, Gruppen-Pass Plus | `/danke`, Mail-Strecke A/B, Preise auf `/angebot`, Kasse in der App | Testwoche starten → Pass kaufen | Anteil Check → Testwoche · Testwoche → Pass (Engpass) |
| Retention | „Was, wenn sich bis April etwas ändert?“ · „Hab ich am Gate wirklich alles?“ | Pass im Einsatz · Upsell Pass Plus (14 Tage vor Abflug) · Cross-Sell über 5 Partner (eSIM, Versicherung, Unterkunft, Mietwagen, Aktivitäten) | Push und Mail aus der App, Dokumenten-Tresor | Erstes To-do erledigt, Upgrade auf Plus | Aktivierung (erstes To-do in den ersten 7 Tagen), Anteil Upgrades |
| Advocacy | „Die, die alles im Griff hat.“ · „Ohne Panik am Gate ✓“ | später: Freunde werben, Story-Vorlage, Jahres-Pass, Empfehlungen durch Partner | Rückblick-Mail, Story-Vorlage, Bewertung | Empfehlen, Pass für die nächste Reise | Empfehlungen, Wiederkäufe |

**Sales Cycle:** Mara überlegter Kauf (Tage bis Wochen), Tim fast Impulskauf (eine Nacht, zahlt spätestens nach 7 Tagen). Mitentscheider:innen: Maras Partner entscheidet mit und kann blockieren (Antwort: Partner-Pass), Tim entscheidet allein, bei Gruppen zahlt eine Person, die anderen müssen mitmachen. **Engpass:** vom Gratis-Check zum bezahlten Pass. **Kanäle (07.12.2026):** Hauptweg Google → Länderseite für beide, Instagram Zweitweg (Part 3), Partner später, Sticker gestrichen. **Seit 14.12.2026 (W4):** Google bleibt Hauptkanal 1, Instagram ist Hauptkanal 2 und Kurs-Hauptkanal für W4/W5, siehe „Netz und Kanäle“.

### Lauffeuer (Kurs Woche 3, Tag 1 · 08.12.2026)

Ausführlich in `kommerzialisierung.md`, Schritt 5.

- **Nische:** Calmpass hilft Menschen aus Deutschland, die eine Fernreise gebucht haben, wenn sie nicht mehr sicher wissen, welche Einreiseregeln, Fristen und Dokumente für ihr Reiseziel gelten.
- **Aha-Moment:** Nach 2 Minuten sehe ich meine Liste für mein Land und mein Datum, jeder Punkt mit Frist und offizieller Quelle (Gratis-Check).
- **Harte Seite:** die geprüften Länderangaben. Calmpass prüft selbst, dazu Meldungen von Reisenden („So war es bei der Einreise“).
- **Funke:** Japan zuerst, deutsche Japan-Reisende in Reddit-, Facebook- und Discord-Gruppen. Google bleibt Hauptweg für die Reichweite.
- **Weitersagen im Produkt:** Begleitung einladen (Partner- und Gruppen-Pass), Story „Ohne Panik am Gate ✓“, Fortschritt „Reisebereit 7 von 9“, Meldung vom Gate. Einladung = eigene Gratis-Liste per Link teilen, ohne Rabatt.
- **Gewohnheit:** mehr als 6 Wochen vor Abflug ein To-do pro Woche, darunter täglich, immer der Änderungs-Alarm.
- **Kennzahlen:** erstes To-do nach 7 Tagen, aktiv oder gereist nach 30 Tagen, Anteil der Neuen über Einladungen.

## Conversion (Kurs Woche 3, Tag 3 · 09.12.2026)

Aus dem Leitfaden „Vom Schaufenster zur Kasse“, Schritt 1, Phase für Phase von mir geprüft. Weg: **Intermediate (HubSpot Free)**. Capstone-Typ: App (B2C), angepasst an die Kommerz-Map.

### Die Conversion

- **Hauptweg = Gratis-Check:** Reiseziel, Abflugdatum, E-Mail → Liste per Mail. Aus Besuch wird **Lead** im CRM (Übergabepunkt der Kommerz-Map).
- **Dahinter der Door Opener „Testwoche nach Wahl“:** Auf `/danke` sofort starten oder per HubSpot Meetings einen Wunschtermin buchen („Testwoche-Start“). Wer bucht, bekommt einen **Deal** in der Pipeline.
- **Nebenspur = Kontaktformular:** Fragen, Gruppenreisen, Partner. Legt ebenfalls einen Kontakt an (Quelle Kontakt).

### CTA-Map

| Seite | Button-Text | Ziel | Warum |
| --- | --- | --- | --- |
| Home `/` | Länder-Check starten | `/reiseziele` | Hero entschieden, Google-Besucher wollen zuerst ihr Land sehen |
| Länder-Check `/reiseziele` | Land wählen | `/reiseziele/[land]` | Auswahl statt Button |
| Länderseite `/reiseziele/[land]` | Liste für mein Datum | Gratis-Check auf der Seite → `/danke` | Hauptweg Google, hier entsteht die meiste Conversion |
| So funktioniert's `/angebot` | Gratis-Check starten | `/gratis-check` | Consideration: wer Preise liest, ist bereit für den Lead (**neu**, vorher Länder-Check) |
| Welcher Typ `/welcher-typ` | Meinen Typ finden | Karten → `/lp/fruehplaner` · `/lp/last-minute` | bleibt |
| Gratis-Check `/gratis-check` | Meine Liste anfordern | HubSpot → `/danke` | Hauptformular |
| Über uns `/ueber-uns` | Gratis-Check starten | `/gratis-check` | Vertrauen ist da, nächster Schritt ist der Lead (**neu**, vorher Länder-Check) |
| Kontakt `/kontakt` | Nachricht senden | HubSpot → `/danke?quelle=kontakt` | statt Pop-up jetzt Danke-Seite (**neu**); zweite Option „Lieber direkt die Testwoche planen?“ mit Terminbuchung |
| Danke `/danke` | Testwoche planen | HubSpot-Terminbuchung auf der Seite | statt Link auf `/angebot#testwoche` (**neu**), daneben bleibt „Jetzt starten“ |
| Sales-Pages `/lp/fruehplaner`, `/lp/last-minute` | Meine Liste anfordern | Gratis-Check → `/danke` | einziger CTA, Kopf ohne Menü |

Menü-Button oben rechts bleibt „Länder-Check starten“. Baustein `Schluss` bekommt Button-Text und Ziel als Einstellung (Homepage unverändert).

### Formulare

**Gratis-Check:** Vorname (Pflicht, **neu**) · E-Mail (Pflicht) · Reiseziel (Auswahl 15, Pflicht) · Abflugdatum (Pflicht) · Reisetyp (versteckt, rechnet die Seite: > 6 Wochen = Frühplaner, sonst Last-Minute). Button „Meine Liste anfordern“. Häkchen für die Einwilligung (Double-Opt-in) bleibt. Hinweis: „Wir nutzen deine Angaben nur, um dir deine Liste zu schicken. Mehr in der Datenschutzerklärung.“

**Kontakt:** Vorname · E-Mail · Anliegen (Frage zu meiner Reise · Calmpass und Preise · Gruppenreise · Partner oder Kooperation) · Nachricht. Button „Nachricht senden“. Hinweis wie oben, mit „um dir zu antworten“.

### Eigenschaften im CRM (Kontakt)

- **Reiseziel:** Dropdown, die 15 Startländer (Schreibweise wie `src/data/laender-angaben.mjs`)
- **Abflugdatum:** Datumsauswahl
- dazu **Reisetyp** (Frühplaner / Last-Minute) und **Anliegen** (Werte wie im Kontaktformular), für die Mail-Strecken A/B in Woche 7

### Pipeline „Calmpass“

Ein Deal entsteht erst mit der gebuchten Testwoche. Gratis-Check allein = Lead ohne Deal.

1. Testwoche geplant (Termin gebucht)
2. Testwoche läuft
3. Testwoche vorbei, Entscheidung offen
4. Gewonnen: Pass gekauft (Pass, Pass Plus oder Gruppen-Pass Plus)
5. Verloren: nicht gekauft

✅ In HubSpot angelegt am 09.12.2026: Die Standard-Pipeline heißt jetzt „Calmpass“ (Free erlaubt nur eine) mit den Phasen Testwoche geplant (20 %), Testwoche läuft (40 %), Entscheidung offen (60 %), Pass gekauft, Nicht gekauft. Die Kontakt-Eigenschaften `reiseziel`, `abflugdatum`, `reisetyp` und `anliegen` stehen; ihre Optionswerte sind genau der Text wie auf der Website.

Deal-Wert: Preis der gekauften Stufe (Pass 11,99 €, Pass Plus 19,99 €, Gruppen-Pass Plus 49,99 €, Partner-Pass +4,99 €).

### Danke-Seite

- **Nach dem Gratis-Check:** Text 1.1 bleibt (`texte/danke.md`: Postfach prüfen, Adresse bestätigen, dann kommt die Liste). Darunter „Testwoche planen“ mit eingebetteter Terminbuchung, daneben „Jetzt starten“.
- **Nach dem Kontaktformular:** „Danke, deine Nachricht ist bei uns.“ Wir antworten innerhalb von 2 Werktagen. Wer sein Reisedatum schon kennt, plant die Testwoche gleich hier. Darunter dieselbe Terminbuchung.

### Termin

**Calmpass Testwoche-Start** · 15 Min. · online (Video-Link) · „Wir zeigen dir die App und starten deine Testwoche zu deinem Wunschdatum.“ · Mo–Fr, mindestens 24 Std. Vorlauf, 10 Min. Puffer · Fragen: Vorname, Nachname, E-Mail, „Wohin geht deine Reise?“ (Reiseziel)

### Offen

- Deal-Wert (Pricing)
- Double-Opt-in und Mail-Strecken A/B (Woche 7)
- HubSpot-Tracking und Analytics mit Consent-Banner (Freitag)
- Formular-, CRM- und Termin-Tool in der Datenschutzerklärung nennen (Freitag)

---

## Sales-Page (Kurs Woche 3, Tag 4 · 10.12.2026)

Aus dem Leitfaden „Gefunden werden und verkaufen“, Schritt 1, Phase 1. ✅ Von mir bestätigt am 10.12.2026. Es gibt **zwei** Sales-Pages, eine pro Persona, beide mit demselben Angebot. Grundlage ist die Sales-Page-Skizze oben.

### Gemeinsam für beide

- **Angebot:** Gratis-Check (Liste für Ziel und Datum per Mail), danach die Testwoche (7 Tage alles testen, Start nach Wahl)
- **Traffic später:** Instagram (Reel, Post, DM per Stichwort), Social Ads, Newsletter, QR-Code. Nicht über Google, darum noindex, kein Menü, nirgends verlinkt (Ausnahme: `/welcher-typ`)
- **Preisrahmen:** Calmpass-Pass 11,99 € pro Reise, kein Abo. Kommt aus `src/data/preise.mjs`, feste Preise nach dem Pricing
- **CTA:** **„Meine Liste anfordern“** (3 Wörter), Ziel ist das HubSpot-Formular „Gratis-Check“ unten auf der Seite → `/danke`. Variante A (gleiches Formular, die Seite der Einsendung steht in HubSpot unter Aktivitäten). Der Reisetyp wird aus dem Abflugdatum berechnet
- **Beweise, die es wirklich gibt:** offizielle Quellen (Auswärtiges Amt, Visa-Stellen, Botschaften) mit Link und Prüfdatum bei jedem Punkt · 15 Startländer · echte Beispiel-Zeitachse (Kenia bzw. Japan) · Link zur offiziellen Antragsseite mit der offiziellen Gebühr · Gründungsgeschichte (Mauritius). **Offen:** Kundenstimmen, Zahlen zu Nutzer:innen (erst nach der Testphase). Keine Bewertungen, Logos oder erfundenen Zahlen
- **Deal in HubSpot:** „Sales-Page · Last-Minute“ und „Sales-Page · Frühplaner“, erste Phase der Pipeline („Testwoche geplant“)

### B · Last-Minute `/lp/last-minute` (Tim, Abflug in 6 Wochen oder weniger)

- **Message-Match-Headline (H1):** „Abflug in 3 Wochen? Das musst du heute erledigen.“
- **Für wen:** Fernreise spontan gebucht, Abflug in 6 Wochen oder weniger. Nicht für Pauschal- und Geschäftsreisen
- **Drei Einwände mit ehrlicher Antwort:**
  1. *Googeln ist doch gratis?* Stimmt. Aber du musst selbst herausfinden, welche Seite offiziell ist und was zuerst kommt. Calmpass sortiert das mit Link zur Quelle, und der Gratis-Check kostet auch nichts.
  2. *Reicht die Zeit überhaupt noch?* Kommt aufs Ziel an. Im Gratis-Check siehst du für dein Datum, was dringend ist und wo es eng wird. Wir versprechen nicht, dass es immer reicht.
  3. *Ist das ein Abo?* Nein. Der Gratis-Check kostet nichts, den Pass zahlst du einmal pro Reise.

### A · Frühplaner `/lp/fruehplaner` (Mara, Abflug in mehr als 6 Wochen)

- **Message-Match-Headline (H1):** „Freu dich auf Japan, nicht auf die To-do-Liste.“
- **Für wen:** Fernreise, mehr als 6 Wochen vorher, gern mit Gruppe oder Partner. Nicht für Kurztrips in Europa
- **Drei Einwände mit ehrlicher Antwort:**
  1. *Ich hab doch schon eine Liste.* Behalt sie gern. Calmpass prüft dazu, ob sich etwas geändert hat, und sagt dir, was diese Woche dran ist.
  2. *Stimmen die Infos?* Sie kommen aus offiziellen Quellen wie Auswärtigem Amt, RKI/STIKO und Botschaften, jede mit Link und Prüfdatum. Maßgeblich ist immer die zuständige Stelle.
  3. *Ist das ein Abo?* Nein. Der Gratis-Check kostet nichts, den Pass zahlst du einmal pro Reise.

### Umgesetzt (10.12.2026)

Logo oben und im Mini-Footer führt zur Startseite, mit derselben Hover-Animation wie im normalen Kopf (Baustein LogoLink, Wunsch Martina, 10.12.2026), sonst weiterhin kein Menü.

✅ Beide Seiten nach Leitfaden gebaut (10 Sections, Kopf ohne Menü, Mini-Footer, CTA im Hero, nach „So läuft es ab“ und als Formular am Ende), Texte in `texte/lp-last-minute.md` und `texte/lp-fruehplaner.md` (1.1). Test-Anfrage über `/lp/last-minute` kam in HubSpot an (Formular „Gratis-Check“, Seite im Konversionsnamen), Deal „Sales-Page · Last-Minute“ in „Testwoche geplant“ angelegt (Test). Polieren: kursive Instrument Serif auf Sales-Pages vorgeladen (CLS Last-Minute 0,088 → 0), axe ohne Fehler, CTA am Handy ohne Scrollen sichtbar.

Ohne Portrait (entschieden 11.12.2026). „Endet von allein, du musst nichts kündigen“ bestätigt (11.12.2026).

## Kampagne (Kurs Woche 3, Tag 4, Fallbeispiel Coach Mia · 11.12.2026)

Logik von Coach Mia auf Calmpass übertragen. Capstone-Typ: **App (B2C)**. Grundlage: Conversion, Kommerz-Map, Product Ladder und Sales Cycle oben. Keine erfundenen Zahlen, Lücken stehen als „offen“. Keine künstliche Verknappung. Entwurf von Claude, **von Martina zu prüfen**.

### Phase 1 · Kampagnen-Landkarte

**„Masterclass“-Moment von Calmpass:** die **Testwoche mit Startzeitpunkt nach Wahl**. Bei Mia macht die Live-Masterclass aus Followern Interessent:innen, bei Calmpass macht die Testwoche aus einer Gratis-Liste das Erlebnis „Die App nimmt mir die Fristen ab“. Bei der App-Zeile im Fallbeispiel heißt das „Live-Demo, Beta-Launch“, bei uns ist es der Termin „Calmpass Testwoche-Start“ (15 Min., HubSpot Meetings) oder der sofortige Start auf `/danke`.

| # | Phase | Was Calmpass tut | Seite oder Werkzeug | Funnel-Stufe |
| --- | --- | --- | --- | --- |
| 0 | Gefunden werden (laufend) | Länderseiten mit Einreiseregeln und Quelle, Instagram (Reels, Carousels, später DM per Stichwort), Funke Japan-Gruppen | Google → `/reiseziele/[land]`, Home, Instagram @hallocalmpass | Awareness |
| 1 | Liste holen | Gratis-Check: Ziel, Datum, E-Mail → Liste per Mail | Länderseite, `/gratis-check`, Sales-Pages `/lp/last-minute`, `/lp/fruehplaner` (für Instagram, Ads, Newsletter, QR) | Consideration (Lead) |
| 2 | Testwoche planen | Sofort starten oder Wunschtermin buchen | `/danke` mit HubSpot-Terminbuchung | Decision (Deal „Testwoche geplant“) |
| 3 | Testwoche erleben | 7 Tage alles testen (Pass Plus), App schlägt ca. 8 Wochen vor Abflug vor | App, Push und Mail | Decision (Deal „Testwoche läuft“) |
| 4 | Pass kaufen | Einmal pro Reise zahlen, Partner-Pass als Order Bump | Kasse in der App, Preise auf `/angebot` | Decision (Deal „Pass gekauft“) |
| 5 | Begleiten und Upgrade | Änderungs-Alarm, Upsell Pass Plus 14 Tage vor Abflug, Cross-Sell über 5 Partner (eSIM, Versicherung, Unterkunft, Mietwagen, Aktivitäten) | App, Mail | Retention |
| 6 | Weitersagen | Story „Ohne Panik am Gate ✓“, Begleitung einladen, Rückblick | App, Rückblick-Mail | Advocacy |

### Phase 2 · Seiten

| Seite | Ziel | CTA | Stand |
| --- | --- | --- | --- |
| Website (Home, Länderseiten, Angebot, FAQ, Über uns) | gefunden werden, Vertrauen | Länder-Check starten / Gratis-Check starten | ✅ live |
| Sales-Page 1 (Anmeldung) = Gratis-Check-Sales-Pages | aus Kampagnen-Traffic einen Lead machen | „Meine Liste anfordern“ | ✅ `/lp/last-minute`, `/lp/fruehplaner` |
| Danke-Seite | aus dem Lead eine geplante Testwoche machen | „Testwoche planen“ / „Jetzt starten“ | ✅ `/danke` |
| Sales-Page 2 (Verkauf) = Pass-Seite | nach der Testwoche den Pass verkaufen | „Pass kaufen“ | **offen**: heute übernehmen `/angebot` (Preise) und die Kasse in der App. Eigene Seite erst, wenn es echte Preise und einen Kauf gibt (nach dem Pricing, in der App) |

### Phase 3 · Signale in HubSpot

| Signal | Woher | Folge in der Pipeline „Calmpass“ | Geht mit HubSpot Free? |
| --- | --- | --- | --- |
| Gratis-Check abgeschickt (Reiseziel, Abflugdatum, Reisetyp) | Formular „Gratis-Check“, Seite im Konversionsnamen | Kontakt = Lead, noch kein Deal | ✅ |
| Kontaktformular (Anliegen) | Formular „Kontakt“ | Kontakt, bei „Gruppenreise“ oder „Partner“ von Hand nachfassen | ✅ |
| Termin „Testwoche-Start“ gebucht | HubSpot Meetings | Deal → „Testwoche geplant“ | ✅ (Deal von Hand oder per Formular-Regel) |
| Testwoche gestartet / beendet | App | „Testwoche läuft“ → „Entscheidung offen“ | **offen**: braucht eine Verbindung App → HubSpot (später) |
| Pass gekauft | App-Kasse | „Pass gekauft“ / „Nicht gekauft“, Deal-Wert = Pass-Preis | **offen**: Preise nach dem Pricing, Verbindung App → HubSpot |
| `generate_lead`, `book_appointment` | GA4 (nur mit Einwilligung) | Auswertung Kanal → Lead, keine Pipeline-Phase | ✅ (GA4, nicht HubSpot) |
| Mail-Strecken A/B nach Reisetyp | HubSpot Marketing-Mails | Nachfassen zwischen Lead und Testwoche | **später** (Woche 7, Double-Opt-in) |

**Offen:** Deal-Wert, Verbindung App → HubSpot, Mail-Strecken, Zahlen zu Leads und Testwochen (erst mit echten Besuchen).

## SEO-Technik (Kurs Woche 3, Tag 4 · 10.12.2026)

### Schritt 2 · Snippets und OnPage-Check

✅ Titles und Metas gewählt (Empfehlung, nach Snippet-Check der Konkurrenz mit Firecrawl: Behörden und Airlines, alle Sie-Form, ohne Frist und Prüfdatum), eine Quelle: `seo-texte.md`.

| Seite | Title | Meta |
| --- | --- | --- |
| Home | Einreisebestimmungen: 15 Fernziele mit Quelle \| Calmpass (56) | Was brauchst du für deine Fernreise? Einreisebestimmungen nach Frist sortiert, jede Regel mit offizieller Quelle. Länder-Check gratis ansehen. (142) |
| Angebot | Reiseplanung mit KI-Agenten, ohne Abo \| Calmpass (48) | Reiseplanung für Fernreisen mit KI-Agenten: Einreise, Fristen und Dokumente in einer App. Gratis-Check, 7 Tage testen, dann einmal pro Reise zahlen. (148) |
| Über uns | Calmpass: auf einer Reise nach Mauritius entstanden (51) | Calmpass ist ein Reisebegleiter für Fernreisen, entstanden auf einer Reise nach Mauritius. Lies, wer dahintersteckt und wie wir Quellen prüfen. (143) |
| Kontakt | Calmpass Kontakt: Antwort in 2 Werktagen (40) | Calmpass Kontakt: Fragen zu Reise, Preisen, Gruppenreisen oder Partnerschaft? Schreib uns, Antwort innerhalb von 2 Werktagen. Jetzt Nachricht senden. (149) |

OnPage-Check (6 Punkte, am gebauten HTML) nach den Fixes überall ok: Home-Subline mit „Einreisebestimmungen“, Angebot-Subline beginnt mit „Reiseplanung mit Calmpass:“, Kontakt verlinkt „So funktioniert Calmpass“ (`/angebot#testwoche`), **alle Fotos als WebP** (unter 200 KB, Kopfbilder unter 300 KB, größtes vorher 837 KB; JPG-Originale in `bilder-roh/jpg-original`, nicht im Repo). Alt-Texte: alle Fotos auf den Hauptseiten sind dekorativ (Hintergründe, App-Vorschau mit Namen daneben) und bleiben leer. Keine URLs geändert.

### Schritt 3 · Technik und Tempo

✅ **Dateien und Regeln:** sitemap.xml (27 Adressen, automatisch aus `pages.mjs`, ohne Sales-Pages, Danke, Bausteine, 404), robots.txt (alles erlaubt, Verweis auf die Sitemap, nichts gesperrt), noindex auf Sales-Pages und Danke, **canonical auf jeder Seite neu** (zeigt auf sich selbst, 404 ohne), 404-Seite, `lang="de"` und Viewport. **Livegang 11.12.2026 ohne eigene Domain:** `veroeffentlichen.mjs` ersetzt `calmpass.de` in Seiten, sitemap.xml, robots.txt und llms.txt durch die GitHub-Pages-Adresse, kein „noindex“ mehr auf der Live-Version (außer auf den versteckten Seiten). Hinweis: robots.txt wirkt bei GitHub Pages nur an der Wurzel der Domain, die Sitemap darum in der Search Console einreichen.

✅ **Tempo Homepage, Mobile** (Lighthouse 13 lokal am Build, Mittel aus 3 Läufen; offizieller PageSpeed-Wert morgen mit Live-URL):

| | Score | LCP | TBT | CLS | FCP | Gewicht |
| --- | --- | --- | --- | --- | --- | --- |
| Vorher | 96 | 2,4 s | 140 ms | 0 | 1,1 s | 268 KB |
| Nachher | 97–98 | 2,0 s | 110–160 ms | 0 | 1,1 s | 182 KB |

Umgesetzt: Kartenstapel-Skript (DreiKarten) und Ratgeber-Karussell messen erst und schreiben dann (kein erzwungenes Layout mehr), Instrument Serif als WOFF2 (je 70 → 28 KB, TTF bleibt als Ersatz), kursive Serif auf Startseite und Sales-Pages vorgeladen, Foto-Band mit Bildmaßen. **Verworfen:** CSS ins HTML einbetten (`inlineStylesheets: 'always'`) hat LCP verbessert, aber TBT auf ca. 350 ms verschlechtert (Score 90–92), darum zurückgenommen. Bewegung aus DESIGN.md unverändert.

✅ **Browser-Check (Phase 3):** Home, Angebot und Last-Minute bei 390 und 1440 px ohne seitliches Überlaufen, CTA am Handy ohne Scrollen sichtbar; ohne JavaScript sind H1, Texte, FAQ und Links lesbar. **Neu: Vorschau beim Teilen** auf allen Seiten (`og:title`, `og:description`, `og:url`, `og:image`, `twitter:card`), Bild `public/og/calmpass.jpg` (1200 × 630, Bangkok-Hero mit Logo, 53 KB).

### Schritt 4 · Strukturierte Daten, Entität und GEO

✅ **Strukturierte Daten (10.12.2026):** `Organization` auf jeder Seite (Name „Calmpass“ wie im Impressum, Logo als PNG, Mail, Beschreibung, `@id`), `WebSite` auf der Startseite, `SoftwareApplication` auf `/angebot` (iOS und Android wie die Store-Buttons, **ohne Preis** bis zum finalen Pricing, ohne Bewertungen), `FAQPage` aus den Akkordeons (9 Seiten). Alle 31 Seiten: JSON-LD gültig. **Offen:** `sameAs` mit Social-Profilen, sobald es sie gibt; nach dem Livegang Rich Results Test mit der echten URL.
✅ **Entität:** Name überall „Calmpass“ (Website, Impressum, Schema, HubSpot-Portal). Social-Profile gibt es noch keine.
✅ **GEO-Startwert (10.12.2026):** `geo-protokoll.md`, 5 Fragen × ChatGPT, Perplexity, Google. Calmpass 0 von 15 genannt (noch nicht online). Hauptkonkurrent in KI-Antworten: App „Sicher Reisen“ (Auswärtiges Amt, mit Checklisten). Zitiert werden fast nur offizielle Stellen. Nächster Test nach dem Livegang, dann monatlich.
✅ **Zitierbar (Phase 3, 10.12.2026):** Satz „Calmpass ist …“ jetzt ganz oben auf Home („dein Reisebegleiter für Fernreisen ab Deutschland“) und Angebot („eine App für die Reiseplanung von Fernreisen ab Deutschland“), Quellen auf Home konkret (Auswärtiges Amt, RKI, Botschaften), neue FAQ auf Angebot „Unterschied zur App Sicher Reisen“ (aus dem GEO-Test). **Morgen nach dem Livegang:** Phase 4, Home und Angebot mit Firecrawl als Bot lesen.

---

## Netz und Kanäle (Kurs Woche 4, Tag 1 · 14.12.2026, erarbeitet am 16.12.2026)

Aus dem Leitfaden „Das Netz“, Schritt 1 bis 5. Capstone-Typ: **App (B2C)**. Kennzeichnung: **[F]** steht im Fundament, **[Q]** mit Quelle belegt, **[A]** Annahme. Keine erfundenen Zahlen. Entwurf von Claude, **von Martina zu prüfen**. Ausführlich mit Instagram-Teil: `../social-media/INSTAGRAM.md`. Mindmap: `../social-media/oekosystem-map.svg`.

### 1A · Medienalltag von Mara und Tim

| Frage | Mara (A · Frühplanerin) | Tim (B · Last-Minute) | Beleg |
| --- | --- | --- | --- |
| Wo sucht sie/er nach Lösungen? | Google pro Land („einreise japan“), Reiseblogs | Google und KI-Chat, nachts („kenia visum“) | [F] Persona, Keyword-Map · [Q] KI-Tools 37 % wöchentlich (Vorjahr 22 %), ARD/ZDF-Medienstudie 2026 |
| Wo lässt sie/er sich inspirieren? | Instagram und TikTok (Travel-Creators) | kaum, Ziel steht schon fest | [F] Persona · [Q] Instagram 40 % wöchentlich, 28 % täglich; 14–29 Jahre: 91 % nutzen Social Media wöchentlich (ARD/ZDF 2026) |
| Wem vertraut sie/er? | Auswärtiges Amt, Freundeskreis, Reddit, Japan-Gruppen | Kolleg:innen, Auswärtiges Amt | [F] Persona, Lauffeuer · [Q] GEO-Test: KI-Antworten zitieren fast nur offizielle Stellen und die App „Sicher Reisen“ |
| Was hört oder liest sie/er? | Reiseblogs, Reise-Podcasts | Newsletter der Airline, Buchungsmails | [F] Reiseblogs · [Q] Podcasts 25 % wöchentlich (ARD/ZDF 2026) · [A] Podcasts und Mails |
| Wo ist sie/er vor Ort? | Reisemedizinische Beratung, Hausarztpraxis | Flughafen, Bürgeramt (Pass) | [A] |
| Wie spricht sie/er mit Anbietern? | E-Mail (Gratis-Check), Instagram-DM | E-Mail, WhatsApp mit Reisebegleitung | [F] Gratis-Check per Mail · [A] DM, WhatsApp |

**Ehrlich:** Wo Mara und Tim **zuerst** nach Einreise-Infos suchen, wird bewusst nicht befragt (Capstone-Rahmen, keine Interviews). Google gilt als Hauptweg aus der Keyword-Recherche, Instagram seit Part 3 als Hauptkanal 2.

### 1B · Ökosystem-Map (Mindmap: `../social-media/oekosystem-map.svg`)

Mitte: Mara und Tim. Point of Sale in Owned: Website für den Kontakt, App als Kasse. Relevanz für die Persona: hoch · mittel · gering.

| | Upper | Mid | Lower | Loyalty |
| --- | --- | --- | --- | --- |
| **Paid** | Social Ads (mittel, W6) · Creator-Kooperation (mittel, später) | Search Ads „einreise [land]“ (gering, später) | Retargeting (gering, W6) | – |
| **Owned** | Länderseiten `/reiseziele/[land]` (hoch) · Home | **Website: Gratis-Check, Sales-Pages, FAQ** (hoch, Point of Sale für den Kontakt) | `/danke` mit Termin Testwoche (hoch) · Kasse in der App | App-Push, Änderungs-Alarm, Mail aus HubSpot (hoch) |
| **Shared** | **Instagram Reels** (hoch) · TikTok (mittel, später) | Instagram Carousels, Stories, DM (hoch) · Reddit-, Facebook- und Discord-Gruppen Japan (mittel) | Story mit Link-Sticker (mittel) | Story „Ohne Panik am Gate ✓“, Liste per Link teilen, WhatsApp (hoch) |
| **Earned** | Google organisch / SEO (hoch) · KI-Antworten / GEO (mittel) · Presse (gering, später) | Erwähnung in Reiseblogs und Foren (mittel) | – | Empfehlung Freundeskreis, Partner-Pass, App-Bewertungen (hoch, später) |

### 1C · Kommunikationsmix

| Kanal | P/O/S/E | Aufgabe im Netz (ein Satz) | Funnel | Wichtigstes Mittel | Gewicht | Begründung aus der Persona |
| --- | --- | --- | --- | --- | --- | --- |
| Google → Länderseiten | Owned + Earned | Wer „einreise [land]“ sucht, landet auf der Länderseite mit Quelle und Frist. | Upper, Mid | Länderseite, Ratgeber, FAQ | **Hauptkanal 1** | Beide suchen pro Land, Tim nachts [F] |
| Instagram | Shared | Mara und Tim sehen, bevor sie suchen, was bei ihrem Ziel wirklich zählt, und kommen per Link zur passenden Seite. | Upper, Loyalty, dazu Mid | Reel (Serie), Carousel, Story | **Hauptkanal 2** (Kurs-Hauptkanal W4/W5) | Mara folgt Travel-Creators [F], 14–29 fast alle wöchentlich auf Social Media [Q] |
| Website + Sales-Pages | Owned | Point of Sale für den Kontakt: macht aus Besuch einen Lead (Gratis-Check). Die Kasse ist die App. | Mid, Lower | Gratis-Check, `/lp/*`, `/danke` | Point of Sale | live seit 11.12. |
| E-Mail + HubSpot | Owned | Liste schicken, zur Testwoche begleiten. | Mid, Lower | Mail mit Liste, Termin | unterstützend | Gratis-Check läuft per Mail [F] |
| KI-Assistenten (GEO) | Earned | Calmpass wird in Antworten genannt. | Upper, Mid | „Calmpass ist …“-Sätze, FAQ, llms.txt | unterstützend | KI-Tools 37 % wöchentlich [Q], Startwert 0 von 15 |
| Japan-Gruppen (Reddit, Facebook, Discord) | Shared | Der Funke: echte Fragen beantworten, Länderseite verlinken. | Mid | Antwort mit Quelle | unterstützend | Lauffeuer [F] |
| Empfehlung (Partner-/Gruppen-Pass, Liste teilen) | Shared + Earned | Wer plant, holt die Begleitung dazu. | Loyalty | Einladungslink | unterstützend | Maras Partner, Jonas' Gruppe [F] |
| App-Push | Owned | Änderungs-Alarm, nächstes To-do. | Loyalty | Push | später (App ist Prototyp) | Gewohnheit aus dem Lauffeuer [F] |
| TikTok | Shared | Dieselben Reels zweitverwerten. | Upper | Reel | später | Mara nutzt TikTok [F], erst wenn Reels funktionieren |
| Social Ads, Search Ads | Paid | Beschleunigen, was organisch läuft. | Upper, Lower | Ad Creative | später (W6) | Paid beschleunigt nur |
| Podcast (Gast) | Earned | Gründungsgeschichte in Reise-Podcasts. | Upper | Gastauftritt | später | [A] |
| Pinterest | Shared | – | – | – | **bewusst nicht** | Inspiration für Orte, nicht für Pflichten, 11 % [Q] |
| LinkedIn | Shared | – | – | – | **bewusst nicht** | beruflicher Kanal, Reiseplanung ist privat [A] |

**Wo steht Instagram?** Ehrlich auf **Platz 2 hinter Google**. Google bringt die Menschen, die schon suchen. Instagram erreicht sie früher: Mara direkt nach der Buchung, Tim, bevor er nachts googelt. Und es trägt die Bindung (Story „Ohne Panik am Gate ✓“). Für den Kurs ist Instagram in Woche 4 und 5 der Hauptkanal, an der Reihenfolge im Mix ändert das nichts.

### 1D · Fäden (von → nach)

| # | Von | Nach (Seite) | Über Instagram? | Stand |
| --- | --- | --- | --- | --- |
| 1 | Google „einreise japan“ (Earned, Upper) | `/reiseziele/japan` → Gratis-Check auf der Seite (Owned, Mid) → `/danke` (Lower) | nein | ✅ läuft |
| 2 | Reel-Serie „Einreise in 30 Sekunden“ (Shared, Upper) | Profil → Bio-Link `/gratis-check` (Owned, Mid) | **ja** | ab 20.12. |
| 3 | Story mit Link-Sticker (Shared, Lower) | `/lp/last-minute` oder `/lp/fruehplaner` (Owned, Mid) | **ja** | ab 18.12. |
| 4 | KI-Chat-Antwort (Earned, Upper) | Home oder `/angebot` (Owned, Mid) | nein | **führt ins Nichts:** Calmpass wird noch nicht genannt (0 von 15) |
| 5 | Beitrag in einer Japan-Gruppe (Shared, Mid) | `/reiseziele/japan` → Gratis-Check | nein | geplant (Lauffeuer) |
| 6 | Mail mit der Liste (Owned, Mid) | `/danke` mit Termin Testwoche (Owned, Lower) | nein | **führt teilweise ins Nichts:** Mail-Strecke kommt in W7 |
| 7 | Story „Ohne Panik am Gate ✓“ aus der App (Shared, Loyalty) | Instagram-Profil → neue Nutzer:innen (Upper) | **ja** | **führt ins Nichts:** App-Funktion nur Prototyp |

### 2 · Kanal-Duo: vom Ist zum Soll

| | Ist (bis 11.12.2026) | Soll (ab 14.12.2026) | Was sich verschoben hat | Warum |
| --- | --- | --- | --- | --- |
| **Website** | Macht alles: gefunden werden über Google, Vertrauen über den Länder-Check, Gratis-Check. | **Die Website ist der Point of Sale für den Kontakt: Sie macht aus Menschen, die ihr Land suchen oder von Instagram kommen, mit Länder-Check und Gratis-Check einen Kontakt. Gekauft wird in der App: Die App ist die Kasse (Testwoche, dann Pass).** | Bekommt jetzt auch Besuch von Instagram, mit eigenem Linkziel und UTM. | Social Media leiht Aufmerksamkeit, die Website macht daraus einen Kontakt, die App verkauft. |
| **Instagram** | Zweitweg, „kommt später“, irgendwann Reels und DM per Stichwort. | **Instagram zeigt Mara und Tim in 30 Sekunden, was bei ihrem Reiseziel wirklich zählt, bevor sie googeln, und schickt sie mit einem Link zum Gratis-Check.** | Von „später“ zum Upper-Funnel-Kanal mit festem Job. | Mara folgt Travel-Creators, Google erreicht nur, wer schon sucht. |

**Engster dritter Kanal:** E-Mail + HubSpot. Instagram bringt den Klick, die Website den Lead, die Mail mit der Liste und dem Termin macht daraus eine Testwoche. UTM und Konversionsname zeigen in HubSpot, welcher Faden den Lead gebracht hat.

### 2b · Instagram entlang der Customer Journey

**Warum Instagram?** Mara öffnet Instagram abends und in Pausen, folgt Travel-Creators und speichert Ideen für die Reise. Tim öffnet es im Problem-Moment kaum für die Recherche, aber er bekommt Reels von Freund:innen geschickt. Instagram kann besser als Google: Menschen erreichen, die noch nicht suchen, und Vertrauen über ein Gesicht und eine Stimme aufbauen. Nicht leisten kann es: Antworten pro Land für den Moment der Suche (→ Google, Länderseiten) und die Erinnerung an Fristen (→ App, Mail).

| Phase | Frage im Kopf | Was sie/er auf Instagram tut | Format | Nächster Schritt · Linkziel |
| --- | --- | --- | --- | --- |
| Awareness | „Brauche ich für Thailand ein Visum?“ | scrollt, bekommt ein Reel geschickt | Reel (Serie „Einreise in 30 Sekunden“), Trial Reel | folgen, Profil → Bio-Link Gratis-Check |
| Consideration | „Stimmen eure Infos? Noch eine App?“ | prüft das Profil, Highlights, speichert Carousels | Carousel, Highlights „Quellen“, „So geht's“ | Bio-Link `/gratis-check` · Story-Link `/lp/*` |
| Decision | „Reicht die Gratis-Liste nicht?“ | fragt per DM | DM, Story mit Link-Sticker | anderer Kanal: Mail + `/danke` (Testwoche) |
| Retention | „Was, wenn sich bis April etwas ändert?“ | – | – | **anderer Kanal:** App-Push, Mail |
| Advocacy | „Ohne Panik am Gate ✓“ | teilt die Story aus der App, markiert @hallocalmpass | Story-Repost, später Broadcast-Kanal | Repost mit Erlaubnis |

### Linkziele mit UTM

Basis: `https://martinicotra77-create.github.io/calmpass-website/website` (eigene Domain später). `utm_source=instagram`, `utm_campaign=start` (Woche 4), ab Woche 5 der Kampagnenname.

| Stelle | Linkziel | Warum | UTM |
| --- | --- | --- | --- |
| Bio, Link 1 (sichtbar) | `/gratis-check/` | ein Schritt bis zum Lead | `?utm_source=instagram&utm_medium=bio&utm_campaign=start` |
| Bio, Link 2 | `/reiseziele/` | wer erst sein Land sehen will | `?utm_source=instagram&utm_medium=bio&utm_campaign=start` |
| Bio, Link 3 | `/welcher-typ/` | sortiert in Frühplaner oder Last-Minute | `?utm_source=instagram&utm_medium=bio&utm_campaign=start` |
| Bio, Link 4 | `/impressum/` | Pflicht, zwei Klicks | ohne UTM |
| Story (Tim) | `/lp/last-minute/` | Sales-Page ohne Menü, ein CTA | `?utm_source=instagram&utm_medium=story&utm_campaign=start` |
| Story (Mara) | `/lp/fruehplaner/` | dito | `?utm_source=instagram&utm_medium=story&utm_campaign=start` |
| DM (ab W5, Keyword) | `/gratis-check/` | Antwort auf „LISTE“ | `?utm_source=instagram&utm_medium=dm&utm_campaign=[kampagne]` |
| Post / Reel | kein Link möglich → „Link im Profil“ | – | über Bio-Link |
| Broadcast (später) | `/reiseziele/[land]/` | Änderungs-Hinweise | `?utm_source=instagram&utm_medium=broadcast` |

### Start bei null (4 Wochen, organisch)

1. **Profil vor dem ersten Post:** Name-Feld „Calmpass | Einreise & Visum“, Bio mit Gratis-Check-Link, Highlights „Start hier“, „Länder“, „So geht's“, „Quellen“ (Details in INSTAGRAM.md, Abschnitt 4).
2. **Erste 9 Posts (Themen):** Wer wir sind (Mauritius) · Was wir anbieten (Gratis-Check) · Warum wir (Quelle, Prüfdatum, Frist) · Thailand in 30 Sekunden · Reisepass prüfen · Flugticket unterm Baum · Japan in 30 Sekunden · Offizielle Gebühr oder Servicegebühr · POV Silvester.
3. **Drei Reels für Fremde:** „Thailand im Winter? Seit September gilt etwas Neues.“ · „Japan: Dieses Dokument musst du immer dabeihaben.“ · „USA: 72 Stunden vorher. Und das wissen viele nicht.“
4. **Drei Collab-Typen:** Travel-Creator:in mit Japan- oder Thailand-Fokus · Reise-Community (Japan-Gruppe, Backpacking-Community) · reisemedizinische Praxis oder Reisebüro mit Instagram (später, als Expert:in).
5. **Selbst aktiv:** täglich 15 Minuten unter Reels von Travel-Creators und Reise-Communities sinnvoll antworten, wenn jemand nach Visum, Pass oder Fristen fragt, mit Quelle, ohne Werbung.
6. **Eigenes Netz einladen:** Instagram-Link in den Footer der Website und in `sameAs` (Schema) · E-Mail-Signatur · Mail mit der Liste · persönliche Kontakte und Kursgruppe · QR-Code fürs Profil.
7. **Guter Start nach 4 Wochen:** Saves auf den Carousels, Sends auf den Reels, Profilbesuche, erste DMs, erste Link-Taps und erste Gratis-Checks mit `utm_source=instagram` in HubSpot. Keine Follower-Ziele.

### 3 · Top-3-Barrieren und Content-Antworten

| Barriere | Satz im Kopf | Content-Antwort | Funnel | Ehrlicher Beweis (in 2 Wochen zeigbar) |
| --- | --- | --- | --- | --- |
| **Brauche ich nicht (jetzt)** | „Googeln ist gratis.“ · „Ich hab doch meine Excel-Liste.“ | Reel-Serie „Einreise in 30 Sekunden“: echte Regeländerungen zeigen | Upper | Thailand seit 15.09.2026 nur 30 Tage visumfrei, USA Kongo-Erklärung seit 03.11.2026, Indien E-Arrival Card (Auswärtiges Amt, abgerufen 08.12.2026) |
| **Glaube ich nicht** | „Stimmen die Infos? KI erfindet doch was.“ | Carousel „So prüfen wir eine Einreiseregel“, „Offizielle Gebühr oder Servicegebühr?“ | Mid | Länderseiten mit Quelle, Stand des Auswärtigen Amts und Abrufdatum bei jedem Punkt; TDAC offiziell kostenlos, bei einem Vermittler 69,95 € (Keyword-Map, 04.12.2026) |
| **Verstehe ich nicht** | „Noch eine App? Was kann die, was Sicher Reisen nicht kann?“ | Screen-Demo-Reel „Ziel und Datum rein, Liste raus“, ehrlicher Vergleich mit Sicher Reisen | Mid, Lower | klickbarer App-Prototyp, echte Gratis-Check-Liste, Beispiel-Zeitachsen Japan und Kenia. **Offen:** Stimmen von Nutzer:innen |

### 4 · Kampagnen-Landkarte

| Stufe | Kampagne (Arbeitstitel) | von → nach | Angebot (Ladder) | Funnel | Hauptkanal | Mittel | Linkziel | Barriere |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Einstieg** | „Was brauche ich für …?“ | scrollt/sucht → holt die Liste | Gratis-Check (Freebie) | Upper → Mid | Instagram (+ Google) | Reel-Serie pro Land | `/gratis-check/`, `/lp/*` | Brauche ich nicht |
| **Vertrauen** | „Quelle statt Forum“ | hat die Liste → plant die Testwoche | Testwoche nach Wahl (Door Opener) | Mid → Lower | E-Mail + Instagram | Mail mit Liste, Carousels | `/danke` (Termin) | Glaube ich nicht |
| **Kern** | „Abflug in X Wochen“ | testet → kauft den Pass | Calmpass-Pass, Pass Plus | Lower | App + E-Mail | Erinnerung in der App | Kasse in der App · `/angebot` | Verstehe ich nicht, Zu teuer · **offen** (Kauf gibt es noch nicht) |
| **Bindung** | „Ohne Panik am Gate“ | reist → lädt Begleitung ein | Partner-Pass, Gruppen-Pass Plus, Empfehlung | Loyalty | App + Instagram | Story-Vorlage, Einladungslink | Liste teilen | – · **offen** (nur Prototyp) |

**Startkampagne Woche 5: Einstieg „Was brauche ich für …?“** Der Gratis-Check, die Sales-Pages und die Messung (HubSpot + UTM) stehen schon. Was fehlt, ist Reichweite im Upper Funnel. Die Serie beantwortet genau die Frage, die Mara und Tim bei Google stellen, und führt zum Gratis-Check.

### Für jeden neuen Chat ab jetzt

„Hier sind mein BRIEF.md (mit den Abschnitten „Conversion“, „Sales-Page“ und „Netz und Kanäle“) und meine Brand Guidelines. Mein Kommunikationsmix steht dort, mein Hauptkanal für die nächsten zwei Wochen ist Instagram, meine Startkampagne ist „Was brauche ich für …?“. Arbeite auf dieser Basis. Wenn etwas fehlt, widersprüchlich ist oder du etwas Neues vorschlägst: frag mich zuerst.“
