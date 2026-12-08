# SEO · Websitestruktur, Keywordrecherche, Keywordmapping und SEO-Text

Stand 08.12.2026. Baut auf `sitemap.md`, `keyword-detektiv.md` und der Keyword-Map in `BRIEF.md` (04.12.2026) auf. Neu: Primär- und Sekundärkeywords für **jede** Seite, auch die 15 Länderseiten, dazu ein SEO-Text für die Länderseite Thailand.

**Quellen der Keywords, nichts erfunden:**
- **Google Trends** (Deutschland, 12 Monate, 04.12.2026): relative Werte, umgerechnet auf „urlaub checkliste“ = 1 (≈). Absolute Suchvolumen haben wir nicht, dafür bräuchte es Ahrefs, Sistrix oder den Google Keyword Planner.
- **Google-Suchvorschläge** (Autocomplete, Deutschland, abgefragt am 08.12.2026): zeigen, was Menschen wirklich eintippen. Sie sagen nichts über die Menge, aber viel über die Fragen.
- **Wettbewerber** (TUI, weg.de, buch-dein-visum.de, iVisa), mit Firecrawl gelesen, siehe `BRIEF.md`.

---

## 1 · Websitestruktur

Calmpass hat eine flache Struktur: Jede wichtige Seite ist von der Startseite mit einem Klick erreichbar, jede Länderseite mit zwei.

```
/                         Home (Startseite)
├── /angebot              So funktioniert's (Preise, Testwoche)
├── /welcher-typ          Welcher Typ bist du? (Frühplaner oder Last-Minute)
├── /reiseziele           Länder-Check (Übersicht der 15 Länder)
│   └── /reiseziele/[land]   15 Länderseiten: thailand, japan, usa, malediven, mexiko, kenia,
│                            dominikanische-republik, sri-lanka, vietnam, indonesien (Bali),
│                            tansania (Sansibar), suedafrika, australien, indien, peru
├── /gratis-check         Gratis-Check (Formular: Ziel, Abflugdatum, Mail)
├── /ueber-uns            Über uns
├── /kontakt              Kontakt
└── Footer: /impressum · /datenschutz · /agb

Nicht in Google (noindex): /danke · /lp/fruehplaner · /lp/last-minute · /404 · /bausteine
```

**Was die Struktur für SEO leistet:**
- **Die Länderseiten sind die Landingpages für Google.** Gesucht wird pro Land („einreise thailand“), nicht nach „Reiseplanung“. Deshalb trägt jede Länderseite ihr eigenes Keyword und hat eine eigene URL.
- **Die Startseite** fängt die allgemeine Suche „Einreisebestimmungen“ und verteilt auf die Länder.
- **Interne Links:** Home → Länder-Check → Länderseite → Gratis-Check mit vorausgewähltem Land. Jede Länderseite verlinkt zurück zur Übersicht und zum Gratis-Check.
- **Die zwei Sales-Pages** (`/lp/…`) sind bewusst noindex. Sie bekommen Besuch über Anzeigen, Newsletter und `/welcher-typ`, nicht über Google. So nehmen sie den Länderseiten kein Keyword weg.

---

## 2 · Keywordrecherche

### Was die Daten zeigen

| Keyword | Signal | Quelle | Was es bedeutet |
|---|---|---|---|
| einreisebestimmungen | ≈ 7,1 | Trends | Das Wort, das Menschen benutzen. „Reisebestimmungen“ = 0. |
| esta usa | 46,5* | Trends | Stärkstes Länder-Keyword. Gehört zur Länderseite USA. |
| visum japan | 7,0* | Trends | Japan ist gefragt, passt zum Funken Japan aus dem Lauffeuer. |
| einreise thailand | ≈ 4,1 | Trends | Stärkstes gemessenes „einreise [land]“. |
| visum thailand | ≈ 3,9 | Trends | Fast so stark wie einreise thailand, gehört auf dieselbe Seite. |
| impfungen thailand | ≈ 2,2 | Trends | Dritte Säule jeder Länderseite. |
| reiseplanung app, fernreise planen, fernreise last minute | 0 | Trends | Kaum gesucht. Nicht als Google-Keyword verwenden, nur als Botschaft. |

\* eigener Vergleich (0–100), nicht auf die ≈-Skala umgerechnet.

### Muster aus den Google-Suchvorschlägen

Bei allen 15 Ländern tauchen dieselben Fragen auf. Daraus folgt der Aufbau jeder Länderseite:

1. **„… für deutsche“** steht bei 14 von 15 Ländern ganz oben. → Jede Länderseite sagt im ersten Absatz, dass die Angaben für Reisende mit deutschem Pass gelten.
2. **„… formular / anmelden / arrival card / e-ticket / eta“**: Menschen suchen das Online-Formular vor der Reise (Thailand TDAC, Vietnam, Indien, Dominikanische Republik, Kenia, Sri Lanka, Südafrika). → Formular mit offiziellem Link als eigener Punkt der Zeitachse.
3. **„… aktuell / was beachten“** (Thailand, USA, Japan, Malediven, Australien): Angst, veraltete Infos zu lesen. → Prüfdatum und Quelle pro Punkt sichtbar, das hat sonst niemand.
4. **„impfungen … pflicht / empfohlen / wie lange vorher“**: Unterschied Pflicht und Empfehlung, und das Timing. → Zeitachse „etwa 6–8 Wochen vorher“.
5. **„… visum kosten / beantragen / online“**: offizielle Gebühr statt Agentur. → Link zur offiziellen Seite, Hinweis auf Servicegebühren von Agenturen.
6. **Landestypisches:** Thailand „bargeld“, Australien „medikamente“, Sansibar „pflichtversicherung“, Kenia „krankenversicherung“, Peru „gelbfieberimpfung“, Mexiko „touristenkarte“. → Diese Punkte stehen je als „Besonderheit“ auf der Länderseite.

### Gap gegenüber den Wettbewerbern

Pflicht und überall vorhanden: Visum ja/nein, Passgültigkeit. **Chance für Calmpass:** Zeitachse „was bis wann“, Quelle und Prüfdatum pro Regel, offizielle Gebühr statt Servicegebühr, Benachrichtigung bei Änderungen, Gruppenreise.

---

## 3 · Keywordmapping (pro Landingpage)

**Regeln:** Jedes Primärkeyword gehört genau einer Seite. Das Primärkeyword steht im SEO-Titel, in der H1 (oder sinngemäß), in der URL, in der Meta-Beschreibung und im ersten Absatz. Sekundärkeywords kommen in H2, FAQ und Fließtext, natürlich formuliert. `einreise / visum / impfungen [land]` gehören nur den Länderseiten.

### Hauptseiten

| Seite | Primärkeyword | Sekundärkeywords | Suchabsicht |
|---|---|---|---|
| **Home** `/` | einreisebestimmungen | einreisebestimmungen fernreise · einreisebestimmungen aktuell · einreisebestimmungen für deutsche · was brauche ich für eine fernreise · reisepass gültigkeit einreise | informieren |
| **Länder-Check** `/reiseziele` | einreisebestimmungen nach land | einreisebestimmungen länder übersicht · visum für deutsche welche länder · fernreiseziele einreise | informieren, auswählen |
| **So funktioniert's** `/angebot` | reiseplanung | reiseplanung mit ki · reiseplanung app · reise to do liste · reisedokumente digital speichern · gruppenreise planen | vergleichen |
| **Welcher Typ bist du?** `/welcher-typ` | fernreise vorbereiten | wann visum beantragen vor reise · wann impfen vor fernreise · fernreise kurzfristig | sich einordnen |
| **Gratis-Check** `/gratis-check` | checkliste fernreise | reise checkliste dokumente · einreise checkliste · was bis wann vor abflug | handeln |
| **Über uns** `/ueber-uns` | calmpass | calmpass erfahrungen · einreiseinfos offizielle quellen · ki reiseplaner seriös | vertrauen |
| **Kontakt** `/kontakt` | calmpass kontakt | calmpass support · calmpass hilfe | handeln |

### Länderseiten `/reiseziele/[land]`

Schema für alle: **Primär = „einreise [land]“**. SEO-Titel heute schon: „Einreise [Land]: Visum, Impfungen & Fristen · Calmpass“. Sekundärkeywords aus den Google-Suchvorschlägen vom 08.12.2026:

| Länderseite | Primärkeyword | Sekundärkeywords |
|---|---|---|
| Thailand | einreise thailand | einreise thailand für deutsche · thailand visum · einreise thailand formular (TDAC) · einreise thailand bargeld · impfungen thailand · einreise thailand aktuell |
| Japan | einreise japan | einreise japan für deutsche · japan visum · einreise japan formular / online (Visit Japan Web) · einreise japan was beachten · impfungen japan |
| USA | einreise usa | esta usa · einreise usa für deutsche · usa visum · einreise usa was beachten · impfungen usa |
| Malediven | einreise malediven | einreise malediven formular · malediven visum · einreise malediven medikamente · impfungen malediven |
| Mexiko | einreise mexiko | einreise mexiko für deutsche · einreise mexiko touristenkarte · mexiko visum · impfungen mexiko |
| Kenia | einreise kenia | einreise kenia eta · kenia visum kosten · einreise kenia für deutsche · impfungen kenia |
| Dominikanische Republik | einreise dominikanische republik | einreise dominikanische republik e-ticket · … formular · … medikamente · impfungen dominikanische republik |
| Sri Lanka | einreise sri lanka | einreise sri lanka eta · sri lanka visum offizielle seite · sri lanka visum kosten · impfungen sri lanka wie lange vorher |
| Vietnam | einreise vietnam | einreise vietnam arrival card · vietnam visum für deutsche · einreise vietnam formular · impfungen vietnam |
| Indonesien (Bali) | einreise bali | einreise bali für deutsche · bali visum on arrival · bali visum kosten · einreise bali dokumente · impfungen bali |
| Tansania (Sansibar) | einreise sansibar | einreise sansibar pflichtversicherung · sansibar visum online · einreise sansibar für deutsche · impfungen sansibar |
| Südafrika | einreise südafrika | einreise südafrika online formular · südafrika visum für deutsche · impfungen südafrika |
| Australien | einreise australien | einreise australien für deutsche · australien visum (eVisitor / ETA) · einreise australien medikamente · einreise australien was beachten · impfungen australien |
| Indien | einreise indien | indien visum beantragen (e-Visum) · einreise indien arrival card · indien visum kosten · impfungen indien |
| Peru | einreise peru | einreise peru für deutsche · einreise peru reisepass gültigkeit · einreise peru gelbfieberimpfung · impfungen peru |

**Hinweis Bali und Sansibar:** Gesucht wird nach der Insel, nicht nach dem Land. Die URL bleibt `/indonesien` bzw. `/tansania`, aber Titel und H1 sollten „Einreise Bali (Indonesien)“ und „Einreise Sansibar (Tansania)“ lauten.

---

## 4 · SEO-Text · Länderseite Thailand

**Warum Thailand:** stärkstes gemessenes Länder-Keyword nach der USA, viele konkrete Fragen in den Suchvorschlägen (Bargeld, Formular, 30 statt 60 Tage), und die Regeln haben sich gerade geändert. Fakten aus dem Auswärtigen Amt (Stand 26.10.2026, abgerufen 08.12.2026).

Der Text selbst steht in `seo-texte.md` (Abschnitt 8), zusammen mit den Texten aller anderen Seiten. Von dort liest ihn die Website.

### SEO-Check des Textes

| Prüfpunkt | Erfüllt |
|---|---|
| Primärkeyword „einreise thailand“ in Titel, H1, Meta, erstem Absatz und mehreren H2 | ja (H1, mehrere H2, 7× im Text, natürlich formuliert) |
| Sekundärkeywords | für Deutsche, Thailand-Visum, Formular/TDAC, Bargeld, Impfungen, aktuell: alle in H2 oder Fließtext |
| Länge 300–1200 Wörter | 833 Wörter |
| Suchabsicht „informieren“ beantwortet | ja, die sechs häufigsten Fragen aus den Suchvorschlägen |
| Gliederung | eine H1, H2 nach Zeitpunkt (passt zur Zeitachse der Seite), Liste, FAQ |
| Vertrauen (E-E-A-T) | Quelle, Stand und Abrufdatum, Hinweis „keine Behörde“, nichts versprochen |
| Interne Links | Gratis-Check, Zeitachse mit offiziellen Links |
| GEO (Antworten für KI-Suche) | FAQ mit kurzen, direkten Antworten im ersten Satz |

**Texte für die übrigen Seiten:** `seo-texte.md`.

**Eingebaut (08.12.2026):** auf der Länderseite Thailand als „Einreise Thailand im Detail“ mit FAQ-Auszeichnung. **Nächster Schritt:** Texte für die anderen 14 Länder in `seo-texte.md` ergänzen (Abschnitt „## N · Länderseite X `/reiseziele/slug`“), dann erscheinen sie automatisch.
