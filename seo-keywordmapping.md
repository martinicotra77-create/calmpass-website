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

**Warum Thailand:** stärkstes gemessenes Länder-Keyword nach der USA, viele konkrete Fragen in den Suchvorschlägen (Bargeld, Formular, 30 statt 60 Tage), und die Regeln haben sich gerade geändert. Fakten aus dem Auswärtigen Amt (Stand 26.10.2026, abgerufen 08.12.2026), wie auf der Länderseite.

**Primärkeyword:** einreise thailand
**Sekundärkeywords:** einreise thailand für deutsche · thailand visum · einreise thailand formular / TDAC · einreise thailand bargeld · impfungen thailand · einreise thailand aktuell

**SEO-Titel (max. ca. 60 Zeichen):** Einreise Thailand 2026: Visum, TDAC, Bargeld & Impfungen
**Meta-Beschreibung (max. ca. 155 Zeichen):** Einreise Thailand für Deutsche: seit 15.09.2026 nur 30 Tage visumfrei, TDAC online, 20.000 Baht Bargeld. Alles mit Quelle und Prüfdatum.
**URL:** `/reiseziele/thailand`
**Umfang:** 833 Wörter

---

### Einreise Thailand: Was du 2026 wirklich brauchst

Du fliegst nach Thailand und willst wissen, was du für die Einreise brauchst? Hier steht alles auf einer Seite: Reisepass, Visum, das Online-Formular TDAC, Bargeld und Impfungen, sortiert danach, wann du es erledigen musst. Die Angaben gelten für die **Einreise nach Thailand für Deutsche** mit deutschem Reisepass. Jeder Punkt kommt aus dem Auswärtigen Amt, mit Stand und Abrufdatum. Verbindlich ist immer die offizielle Stelle. Calmpass ist keine Behörde, wir sortieren für dich und zeigen dir, woher jede Angabe kommt.

### Was hat sich geändert? Einreise Thailand aktuell

Die wichtigste Neuerung zuerst: **Seit dem 15. September 2026 darfst du ohne Visum nur noch höchstens 30 Tage in Thailand bleiben.** Falls du noch von 60 Tagen gelesen hast: Diese Regel gilt nicht mehr. Viele Blogs und Foren sind hier noch nicht auf dem neuen Stand. Planst du eine längere Reise, brauchst du ein Visum, das du vor der Abreise beantragst.

### Jetzt: Reisepass prüfen

Dein **Reisepass muss bei der Einreise noch mindestens sechs Monate gültig sein.** Der Personalausweis reicht für Thailand nicht. Schau am besten heute nach, bis wann dein Pass gilt. Ein neuer Reisepass dauert in Deutschland oft mehrere Wochen, und ein Express-Pass kostet extra. Wer das früh prüft, spart sich Stress kurz vor dem Abflug.

### Beim Buchen: Brauche ich ein Thailand-Visum?

Für einen Urlaub bis 30 Tage brauchst du **kein Visum**. Wichtig ist das Ticket: **Ohne Rück- oder Weiterreiseticket brauchst du ein Visum**, auch wenn du nur zwei Wochen bleibst. Buche also den Rückflug oder einen Weiterflug gleich mit, zum Beispiel nach Vietnam oder Bali.

Bleibst du länger als 30 Tage, beantragst du ein **Thailand-Visum** vor der Reise. Achte darauf, ob du auf einer offiziellen Seite bist oder bei einer Agentur. Agenturen verlangen oft eine Servicegebühr zusätzlich zur offiziellen Gebühr, und das steht nicht immer deutlich da. Der Link zur offiziellen Stelle steht auf dieser Seite in der Zeitachse.

### Etwa 6–8 Wochen vorher: Impfungen für Thailand

Fliegst du direkt aus Deutschland nach Thailand, sind **keine Impfungen vorgeschrieben**. Es gibt eine Ausnahme: Kommst du aus einem Gelbfiebergebiet oder warst du dort mehr als 12 Stunden im Transit, brauchst du einen Nachweis über die Gelbfieberimpfung. Das gilt ab einem Alter von neun Monaten. Wichtig wird das, wenn du vorher zum Beispiel in Südamerika oder Teilen Afrikas unterwegs bist.

Vorgeschrieben ist also wenig. **Empfohlen** kann trotzdem einiges sein, je nachdem, wohin du in Thailand reist, wie lange und wie du unterwegs bist. Das klärst du in einer reisemedizinischen Beratung, bei deiner Hausarztpraxis oder einem Tropeninstitut. Plane dafür etwa **sechs bis acht Wochen vor dem Abflug** ein, weil manche Impfungen mehrere Termine brauchen.

### Frühestens 3 Tage vorher: Formular TDAC ausfüllen

Für die Einreise nach Thailand füllst du online die **Thailand Digital Arrival Card (TDAC)** aus. Die Einreisekarte aus Papier gibt es nicht mehr. Das Formular ist **kostenlos** und geht frühestens drei Tage vor der Ankunft. Früher klappt es nicht, deshalb lohnt sich eine Erinnerung im Kalender.

Vorsicht bei Seiten, die für die TDAC Geld verlangen. Die offizielle Seite der thailändischen Einwanderungsbehörde ist kostenlos. Den direkten Link findest du in der Zeitachse oben auf dieser Seite.

### Bei der Einreise: Bargeld und Rückflug zeigen

Bei der Einreise nach Thailand kann man dich nach zwei Dingen fragen:

- **Bargeld:** mindestens **20.000 Baht** pro Person, das sind etwa 550 Euro. Als Familie sind es 40.000 Baht. Du kannst das Geld auch in Euro oder US-Dollar dabeihaben.
- **Rück- oder Weiterreiseticket:** am besten ausgedruckt oder offline auf dem Handy.

Nicht jede Person wird kontrolliert. Wenn doch, und das Geld oder das Ticket fehlt, kann die Einreise verweigert werden. Plane das Bargeld deshalb fest ein, auch wenn du sonst nur mit Karte zahlst.

### Deine Checkliste für die Einreise nach Thailand

1. **Jetzt:** Reisepass mindestens sechs Monate über das Einreisedatum hinaus gültig? Wenn nicht, neuen Pass beantragen.
2. **Beim Buchen:** Rück- oder Weiterflug buchen. Länger als 30 Tage? Visum beantragen.
3. **6–8 Wochen vorher:** Termin für die reisemedizinische Beratung.
4. **Frühestens 3 Tage vorher:** TDAC auf der offiziellen Seite ausfüllen, kostenlos.
5. **Vor dem Abflug:** 20.000 Baht oder den Gegenwert in bar einpacken, Ticket griffbereit.

### Häufige Fragen zur Einreise nach Thailand

**Wie lange darf ich ohne Visum in Thailand bleiben?**
Seit dem 15. September 2026 höchstens 30 Tage, wenn du ein Rück- oder Weiterreiseticket hast.

**Reicht der Personalausweis für Thailand?**
Nein. Du brauchst einen Reisepass, der bei der Einreise noch mindestens sechs Monate gültig ist.

**Kostet die TDAC etwas?**
Nein, auf der offiziellen Seite ist sie kostenlos. Ausfüllen kannst du sie frühestens drei Tage vor der Ankunft.

**Muss ich mich für Thailand impfen lassen?**
Bei direkter Einreise aus Deutschland ist keine Impfung vorgeschrieben. Welche Impfungen für dich sinnvoll sind, klärst du in einer reisemedizinischen Beratung.

### Woher die Angaben stammen

Alle Punkte stammen aus den Reise- und Sicherheitshinweisen des **Auswärtigen Amts** zu Thailand (Stand 26.10.2026, von uns abgerufen am 08.12.2026). Regeln können sich kurzfristig ändern. Prüfe deshalb kurz vor der Reise noch einmal die offizielle Seite. Mit dem **Gratis-Check** bekommst du für dein Abflugdatum eine Liste, was du bis wann erledigen musst.

---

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

**Nächster Schritt:** Text auf der Länderseite Thailand unter der Zeitachse einbauen (als eigener Abschnitt „Einreise Thailand im Detail“ plus FAQ mit Schema-Auszeichnung) und danach das Schema auf die anderen 14 Länder übertragen.
