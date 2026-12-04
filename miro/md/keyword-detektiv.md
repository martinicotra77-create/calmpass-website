# Keyword-Detektiv · Calmpass Homepage

Breakout 1, Leitfaden Schritt 1, Phase 1 · Stand 04.12.2026 · Recherche mit Claude-Websuche (ohne Firecrawl), Volumen mit Google Trends (DE, letzte 12 Monate).

## 1 · Finden: drei Wettbewerber, die bei Google oben stehen

Suchen: „Fernreise Checkliste“, „Einreisebestimmungen Fernreise“, „Reiseplanung Checkliste Einreise“.

- **ADAC** · Reise-Checkliste für den Urlaub 2026 · adac.de/reise-freizeit/ratgeber/reisetipps/reisecheckliste/
- **CHECK24 Reisewelt** · Urlaubsvorbereitung · urlaub.check24.de/reisewelt/checkliste-urlaubsvorbereitung
- **Nix-wie-weg** · Checkliste für eure Fernreise · nix-wie-weg.de/inspiration/checkliste-fuer-deine-fernreise-abenteuer-perfekt-planen/
- weg.de (Einreisebestimmungen-Hub) rankt ebenfalls, ließ sich aber nicht auslesen.

## 2 · Auslesen: Tabelle und Gap

| | ADAC | CHECK24 | Nix-wie-weg |
| --- | --- | --- | --- |
| Format | Ratgeber + PDF | Ratgeber + PDF | Ratgeber + Checklisten-Widgets |
| Umfang | ca. 1.300 Wörter | ca. 1.900 Wörter | ca. 1.300 Wörter |
| Top-Keywords | Reisecheckliste, Visum, Impfungen, Auslandskrankenversicherung | Urlaubsvorbereitung, Visum/ESTA/eTA, Impfungen, EHIC | Fernreise, Checkliste, Reisevorbereitung, Visum |
| Nach Zeit sortiert | ja (8 bis 6, 6 bis 4, 4 bis 2 Wochen, Abreisetag) | ja (Phasen) | nein |
| Personalisiert (Ziel, Datum) | nein | nein (nur Buchungsformular) | nein |
| Quelle und Stand-Datum pro Regel | nein | nein (Haftungsausschluss, teils KI-erstellt) | nein |
| Haupt-CTA | PDF drucken | PDF, Reise buchen | Urlaub buchen |

**Gap**

- Keine Seite ist pro Reiseziel und Datum personalisiert.
- Keine nennt Quelle und Stand-Datum pro Regel. Das trifft den Einwand „Stimmen die Infos?“.
- Last-Minute (unter 2 Wochen) fehlt. ADAC startet bei 8 Wochen, zu „Fernreise last minute“ ranken nur Impf-Artikel.
- Achtung: Die App „Sicher Reisen“ des Auswärtigen Amts schickt schon Push-Nachrichten bei geänderten Reise- und Sicherheitshinweisen. Der Änderungs-Alarm allein ist kein Alleinstellungsmerkmal. Das Alleinstellungsmerkmal sind persönliche To-dos nach Frist, mit Quelle.

## 3 · Wählen: Hauptkeyword, fünf Long-Tails, Google-Check

**Google Trends** (DE, 12 Monate, umgerechnet auf „urlaub checkliste“ = 1; relatives Interesse, kein absolutes Volumen):

| Keyword | Interesse |
| --- | --- |
| einreisebestimmungen | ≈ 7,1 |
| einreise thailand | ≈ 4,1 |
| visum thailand | ≈ 3,9 |
| fernreise | ≈ 3,3 |
| impfungen thailand | ≈ 2,2 |
| urlaub checkliste | 1 |
| reise checkliste | ≈ 0,06 |
| packliste fernreise | ≈ 0,02 |
| fernreise checkliste | 0 (zu wenig Volumen) |

Erkenntnis: Kaum jemand sucht „Fernreise Checkliste“. Gesucht wird **pro Land**. Das bestätigt den Website-Job: Den SEO-Traffic bringen die Länder-Check-Seiten.

**Hauptkeyword (Homepage): `Einreisebestimmungen`**, realistisches Ziel ist Seite 1 für Varianten wie „Einreisebestimmungen Fernreise“. Platz 1 hält das Auswärtige Amt.

**Fünf Long-Tails (Länder-Check `/reiseziele/[land]`):**

| # | Long-Tail | Gemessen |
| --- | --- | --- |
| 1 | einreise thailand | ✅ ≈ 4,1 |
| 2 | visum thailand | ✅ ≈ 3,9 |
| 3 | impfungen thailand | ✅ ≈ 2,2 |
| 4 | esta usa | ❌ offen |
| 5 | visum japan | ❌ offen |

Muster für alle 15 MVP-Länder: `einreise [land]` · `visum [land]` · `impfungen [land]`.

**Google-Check:** Zu „Fernreise Checkliste“ ranken nur statische Artikel ohne Tool. Bei „Einreisebestimmungen [Land]“ dominieren Auswärtiges Amt, EDA und weg.de. Gegen sie hilft der Zusatz Visum, Impfungen und Fristen auf einer Seite.

## Umgesetzt (04.12.2026)

- **Homepage** (`src/pages/index.astro`): Title `Einreisebestimmungen für deine Fernreise · Calmpass`, neue Meta-Description mit Einreise, Visum und Impfungen.
- **Länderseiten** (`src/pages/reiseziele/[land].astro`): Title `Einreise [Land]: Visum, Impfungen & Fristen · Calmpass` plus Meta-Description. Die H1 „Länder-Check [Land]“ bleibt.
- **Hero:** Claim „Weit weg reisen.“ bleibt. Die Unterzeile beginnt jetzt mit „Spezialisierte KI-Agenten klären Einreisebestimmungen, Visum und Impfungen für dich“.
- **FAQ:** neue Frage „Brauche ich ein Visum für Thailand?“ mit Link zum Länder-Check Thailand. Keine festen Visa-Regeln im Text, weil sie sich ändern.
- Technik: neue Eigenschaft `seoTitel` in `Site.astro`, durchgereicht über `Base.astro`.

## Offen

- Absolute Suchvolumen über den Google Keyword Planner (braucht ein Ads-Konto mit Zahlungsmethode; Entwurf 998-710-2697 ist angelegt, aber nicht abgeschlossen).
- Long-Tails 4 und 5 in Google Trends messen: „esta usa“, „visum japan“.
