# SEO-Texte · alle Seiten in Google

Stand 10.12.2026 (Titles und Metas für Home, Angebot, Über uns, Kontakt nach Kurs W3 Tag 4 Schritt 2 neu, Marke am Ende mit „|“; vorher 08.12.2026). Geschrieben nach dem Keywordmapping in `seo-keywordmapping.md` (Abschnitt 3). Hier stehen die Texte für alle Seiten, die Google zeigen soll, auch der für die Länderseite Thailand (Abschnitt 8). Doppelte Fragen, die schon in der FAQ einer Seite stehen, sind herausgenommen.

**So sind die Texte gebaut:**
- Je Seite: SEO-Titel, Meta-Beschreibung, H1, Fließtext mit H2, FAQ. Primärkeyword in Titel, H1, Meta und erstem Absatz, Sekundärkeywords in H2, FAQ und Text.
- Ton wie in `texte/home.md`: du, einfache Sprache, nichts versprechen (kein „stressfrei“, „garantiert“, „nie“), höchstens zwei Stellen Humor pro Seite.
- Nur Fakten, die es schon gibt: Länderangaben aus dem Auswärtigen Amt (`src/data/laender-angaben.mjs`), Preise aus `src/data/preise.mjs` (noch Spannen mit „ca.“), Faustregel 6 Wochen, Antwortzeit 2 Werktage.
- **Eingebaut seit 08.12.2026:** Die Website liest diese Datei beim Bauen (`src/data/seo-texte.mjs`) und zeigt den Text im Baustein **Ratgeber**, Titel und Meta kommen ebenfalls von hier (außer Über uns und Kontakt). Abschnitte, die schon auf der Seite stehen, sind dort ausgeblendet. Die Fragen hängen an der FAQ der Seite. **Format beim Ändern einhalten** (siehe Kommentar in `seo-texte.mjs`), dann `node veroeffentlichen.mjs`.

| Seite | Primärkeyword | Wörter (ab H1, nachgezählt) |
|---|---|---|
| Home `/` | einreisebestimmungen | 549 |
| So funktioniert's `/angebot` | reiseplanung | 480 |
| Länder-Check `/reiseziele` | einreisebestimmungen nach land | 416 |
| Welcher Typ bist du? `/welcher-typ` | fernreise vorbereiten | 438 |
| Gratis-Check `/gratis-check` | checkliste fernreise | 336 |
| Über uns `/ueber-uns` | calmpass | 329 |
| Kontakt `/kontakt` | calmpass kontakt | 322 |
| Länderseite Thailand `/reiseziele/thailand` | einreise thailand | 835 |

---

## 1 · Home `/`

**Primärkeyword:** einreisebestimmungen
**Sekundärkeywords:** einreisebestimmungen fernreise · einreisebestimmungen aktuell · einreisebestimmungen für deutsche · was brauche ich für eine fernreise · reisepass gültigkeit einreise

**SEO-Titel:** Einreisebestimmungen: 15 Fernziele mit Quelle | Calmpass
**Meta:** Was brauchst du für deine Fernreise? Einreisebestimmungen nach Frist sortiert, jede Regel mit offizieller Quelle. Länder-Check gratis ansehen.

### Einreisebestimmungen für deine Fernreise, nach Frist sortiert

Du planst eine Fernreise und fragst dich, welche Einreisebestimmungen für dich gelten? Calmpass zeigt dir für 15 Fernziele, was du brauchst: Reisepass, Visum oder Einreisegenehmigung, Impfungen und Formulare. Alles steht auf einer Zeitachse, sortiert danach, wann du es erledigen musst. Die Angaben gelten für Reisende mit deutschem Pass und kommen vom Auswärtigen Amt. Bei jedem Punkt siehst du die Quelle und das Datum, an dem wir sie geprüft haben.

### Was brauche ich für eine Fernreise?

Für die meisten Fernziele brauchst du drei Dinge im Blick:

- **Einen gültigen Reisepass.** Der Personalausweis reicht außerhalb Europas fast nie. Viele Länder verlangen, dass der Pass bei der Einreise noch sechs Monate gültig ist.
- **Ein Visum oder eine Einreisegenehmigung.** Manche Länder lassen dich ohne Visum einreisen, etwa Japan bis 90 Tage. Andere wollen vorher eine Online-Genehmigung, zum Beispiel die ESTA für die USA oder die eTA für Kenia. Für Indien brauchst du ein Visum schon vor der Reise.
- **Impfungen und Gesundheitsnachweise.** Bei direkter Einreise aus Deutschland ist oft nichts vorgeschrieben. Empfohlen sein kann trotzdem einiges, das klärst du in einer reisemedizinischen Beratung.

Dazu kommen Dinge, an die kaum jemand denkt: die digitale Einreisekarte TDAC für Thailand, Bargeld, das du bei der Einreise zeigen musst, oder eine Pflichtversicherung für Sansibar. Genau diese Punkte stehen bei Calmpass als „Besonderheit“ auf der Länderseite.

### Reisepass: wie lange muss er gültig sein?

Das legt jedes Land selbst fest. Oft sind es sechs Monate über das Einreisedatum hinaus, manchmal reicht die Dauer des Aufenthalts. Weil ein neuer Reisepass in Deutschland mehrere Wochen dauern kann, steht die Passprüfung bei Calmpass immer ganz oben auf der Zeitachse: „Jetzt“.

### Einreisebestimmungen aktuell halten

Einreisebestimmungen ändern sich, manchmal kurzfristig. [Thailand](/reiseziele/thailand) zum Beispiel erlaubt seit dem 15. September 2026 nur noch 30 Tage ohne Visum. In Foren und älteren Blogartikeln steht oft noch der alte Stand. Calmpass schreibt deshalb bei jedem Punkt dazu, aus welcher Quelle er stammt und wann wir ihn geprüft haben. Mit dem Calmpass-Pass bekommst du außerdem eine Nachricht, wenn sich eine Regel für dein Ziel ändert. Verbindlich ist immer die zuständige Stelle, und den Link dorthin findest du direkt beim Punkt.

### So hilft dir Calmpass

Spezialisierte KI-Agenten lesen offizielle Quellen und fassen sie für dich zusammen. Der eine kümmert sich um Visum und Einreise, ein anderer um Gesundheit und Impfungen, ein dritter um Fristen. Wir prüfen, was sie finden. Du siehst immer das nächste To-do und nicht zwanzig Dinge auf einmal. Den [Länder-Check](/reiseziele) für dein Ziel liest du gratis und ohne Konto. Mit dem [Gratis-Check](/gratis-check) bekommst du für dein Abflugdatum eine Liste per Mail.

### 15 Fernziele zum Start

Thailand, Japan, USA, Malediven, Mexiko, Kenia, Dominikanische Republik, Sri Lanka, Vietnam, Bali (Indonesien), Sansibar (Tansania), Südafrika, Australien, Indien und Peru. Weitere Länder kommen dazu, sobald wir sie genauso sorgfältig geprüft haben.

### Häufige Fragen zu Einreisebestimmungen

**Wann sollte ich mich um die Einreise kümmern?**
Den Reisepass prüfst du am besten gleich beim Buchen. Für Impfungen planst du etwa sechs bis acht Wochen vor dem Abflug ein. Online-Formulare gehen oft erst wenige Tage vorher.

**Ist Calmpass eine Behörde?**
Nein. Calmpass sortiert die offiziellen Angaben für dich. Anträge stellst du immer auf der offiziellen Seite, die wir verlinken.

**Was kostet Calmpass?**
Der [Länder-Check](/reiseziele) und der [Gratis-Check](/gratis-check) kosten nichts. Den Calmpass-Pass zahlst du einmal pro Reise, ohne Abo.

---

## 2 · So funktioniert's `/angebot`

**Primärkeyword:** reiseplanung
**Sekundärkeywords:** reiseplanung mit ki · reiseplanung app · reise to do liste · reisedokumente digital speichern · gruppenreise planen

**SEO-Titel:** Reiseplanung mit KI-Agenten, ohne Abo | Calmpass
**Meta:** Reiseplanung für Fernreisen mit KI-Agenten: Einreise, Fristen und Dokumente in einer App. Gratis-Check, 7 Tage testen, dann einmal pro Reise zahlen.

### Reiseplanung für Fernreisen, mit KI-Agenten

Bei der Reiseplanung für eine Fernreise geht es um mehr als Flug und Hotel. Visum, Impfungen, Formulare und Fristen haben jeweils ihren eigenen Zeitpunkt, und wer sie verpasst, steht im schlimmsten Fall am Gate und kommt nicht weiter. Calmpass ist eine App für genau diesen Teil der Reiseplanung. KI-Agenten sammeln die Einreisebestimmungen für dein Ziel aus offiziellen Quellen, rechnen die Fristen ab deinem Abflugdatum zurück und zeigen dir, was als Nächstes dran ist.

### So läuft die Reiseplanung mit Calmpass

1. **Ziel, Datum und Ticket:** Du wählst eins von 15 Fernzielen, gibst dein Abflugdatum ein und lädst dein Flugticket hoch.
2. **Die Agenten prüfen:** Visum, Gesundheit, Dokumente und Route, jeweils mit Quelle und Prüfdatum.
3. **Immer das nächste To-do:** Du siehst, was jetzt fällig ist, und bekommst eine Erinnerung, bevor eine Frist abläuft.

### Reiseplanung mit KI: was die Agenten machen

Jeder Agent kennt ein Thema. Der **Recherche-Agent** liest die Einreiseregeln beim Auswärtigen Amt und bei den offiziellen Visa-Stellen. Der **Fristen-Agent** macht daraus eine Reise-To-do-Liste mit Countdown. Der **Änderungs-Alarm** meldet sich, wenn sich für dein Ziel etwas ändert. Unterwegs hilft dir der **Reise-Assistent**, nach der Reise gibt es einen **Rückblick**. Eine KI kann sich irren. Deshalb prüfen wir die Ergebnisse, kennzeichnen KI-Texte und verlinken bei jedem Punkt die Originalquelle.

### Reise-To-do-Liste statt 30 Tabs

Die meisten planen eine Fernreise mit vielen offenen Tabs, einer Notiz-App und einer Excel-Liste. Das geht, solange sich nichts ändert. Calmpass sortiert alles nach Frist. Du siehst nur das, was jetzt dran ist. Den Rest hast du im Blick, ohne ständig daran denken zu müssen.

### Reisedokumente digital speichern

Mit Pass Plus bekommst du den **Dokumenten-Tresor**: Reisepass, Impfpass, Tickets und Buchungen an einem Ort, verschlüsselt auf Servern in der EU und auch offline am Gate dabei. Impfdaten speichern wir nur mit deiner ausdrücklichen Einwilligung, die du jederzeit widerrufen kannst.

### Gruppenreise planen

Reist ihr zu mehreren, zahlt mit dem Gruppen-Pass Plus eine Person für bis zu sechs. Jede:r bekommt trotzdem eine eigene Liste, denn wer zum Beispiel einen anderen Pass hat, braucht eventuell andere Dokumente. Zu zweit reicht der Partner-Pass als kleiner Zusatz zu deinem Pass.

### Was kostet Calmpass?

- **Gratis-Check und 7 Tage testen:** 0 €. Die Testwoche endet von allein, du musst nichts kündigen.
- **Calmpass-Pass:** ca. 10–12 € pro Reise. Recherche-Agent, Fristen-Agent, Änderungs-Alarm.
- **Pass Plus:** ca. 19–24 € pro Reise. Dazu Dokumenten-Tresor, Reise-Assistent, Rückblick.
- **Gruppen-Pass Plus:** ca. 39–49 € für bis zu 6 Personen.

Du zahlst einmal pro Reise, es gibt kein Abo. Die endgültigen Preise legen wir noch fest.

### Fragen zur Reiseplanung mit Calmpass

**Ist Calmpass eine Reiseplanung-App wie viele andere?**
Calmpass kümmert sich vor allem um Einreise, Fristen und Dokumente. Route und Tagesplan gibt es auch, die passt du selbst an.

**Brauche ich die App, wenn ich schon eine Liste habe?**
Deine Liste merkt nicht, wenn sich eine Einreiseregel ändert. Calmpass meldet sich dann, mit Quelle und Prüfdatum. 😄

---

## 3 · Länder-Check `/reiseziele`

**Primärkeyword:** einreisebestimmungen nach land
**Sekundärkeywords:** einreisebestimmungen länder übersicht · visum für deutsche welche länder · fernreiseziele einreise

**SEO-Titel:** Einreisebestimmungen nach Land: 15 Fernziele im Überblick
**Meta:** Einreisebestimmungen nach Land für Deutsche: Wo du ein Visum brauchst, wo eine Online-Genehmigung reicht und wo nichts. 15 Fernziele mit Quelle und Prüfdatum.

### Einreisebestimmungen nach Land: 15 Fernziele im Überblick

Jedes Land hat seine eigenen Einreisebestimmungen. Hier findest du sie nach Land sortiert, für 15 beliebte Fernziele und für Reisende mit deutschem Pass. Jede Länderseite zeigt eine Zeitachse: was du jetzt erledigst, was beim Buchen, was einige Wochen vorher und was bei der Einreise. Die Angaben stammen aus den Reise- und Sicherheitshinweisen des Auswärtigen Amts, abgerufen am 08.12.2026.

### Wo brauchen Deutsche ein Visum?

Die Übersicht zeigt, wie unterschiedlich die Regeln sind. Für einen Urlaub gilt laut Auswärtigem Amt (Stand Dezember 2026):

**Ohne Visum, mit Höchstdauer:**
- **Japan:** bis 90 Tage ohne Visum
- **Peru:** bis 90 Tage pro Halbjahr, die genaue Dauer legt die Grenzkontrolle fest
- **Südafrika:** bis 90 Tage mit gültigem Rückflugticket
- **Vietnam:** bis 45 Tage, Ein- und Ausreisetag zählen mit
- **Thailand:** seit dem 15. September 2026 nur noch bis 30 Tage
- **Dominikanische Republik:** bis 30 Tage
- **Mexiko:** ohne Visum, die Aufenthaltsdauer legt die Grenzkontrolle bei der Einreise fest

**Online-Genehmigung vor der Reise:**
- **USA:** ESTA, kostet eine Gebühr und gilt zwei Jahre
- **Kenia:** eTA, mit kostenpflichtiger Versicherung beim Antrag
- **Australien:** eVisitor, kostenlos online, gilt zwölf Monate
- **Sri Lanka:** Visum online über das ETA-Portal, 30 Tage

**Visum vor oder bei der Einreise:**
- **Indien:** Visum vor der Reise, am einfachsten als E-Visum. Ein Visum bei Ankunft gibt es nicht.
- **Sansibar (Tansania):** Visum, am besten vorab als E-Visum
- **Bali (Indonesien):** Visum bei Einreise für bis zu 30 Tage, auch vorab online als e-VoA
- **Malediven:** Touristenvisum für bis zu 30 Tage kostenlos bei der Ankunft

Verbindlich sind immer die offiziellen Stellen. Den Link zur offiziellen Antragsseite findest du auf jeder Länderseite direkt beim Punkt.

### Mehr als nur das Visum

Bei vielen Fernzielen steckt die Hürde woanders: in einem Online-Formular, das erst wenige Tage vor der Ankunft geht, in Bargeld, das du bei der Einreise zeigen musst, oder in einer Pflichtversicherung. Jede Länderseite hat dafür den Punkt „Besonderheiten“. Dazu kommen die Impfungen: Was vorgeschrieben ist, steht auf der Länderseite. Was für dich persönlich sinnvoll ist, klärst du in einer reisemedizinischen Beratung, etwa sechs bis acht Wochen vor dem Abflug.

### So nutzt du den Länder-Check

1. Wähle dein Fernziel.
2. Lies die Zeitachse von oben nach unten.
3. Willst du die Liste passend zu deinem Abflugdatum, starte den [Gratis-Check](/gratis-check). Das Land ist dort schon ausgewählt.

### Fragen zum Länder-Check

**Gelten die Angaben auch mit einem anderen Pass?**
Nein, sie gelten für den deutschen Reisepass. Mit einem anderen Pass können andere Regeln gelten.

---

## 4 · Welcher Typ bist du? `/welcher-typ`

**Primärkeyword:** fernreise vorbereiten
**Sekundärkeywords:** wann visum beantragen vor reise · wann impfen vor fernreise · fernreise kurzfristig

**SEO-Titel:** Fernreise vorbereiten: früh planen oder Last-Minute?
**Meta:** Fernreise vorbereiten mit der 6-Wochen-Regel: Wann du Visum, Impfungen und Formulare erledigst, ob du Monate vorher startest oder kurzfristig fliegst.

### Fernreise vorbereiten: Wie viel Zeit hast du noch?

Wie du deine Fernreise vorbereitest, hängt vor allem von einer Zahl ab: den Wochen bis zum Abflug. Die einen buchen neun Monate vorher und wollen alles in Ruhe erledigen. Die anderen sehen ein gutes Angebot und sitzen neun Tage später im Flieger. Beides ist in Ordnung. Die Einreisebestimmungen sind für beide dieselben, nur das Tempo ist anders.

### Die Faustregel: 6 Wochen

**Mehr als 6 Wochen bis zum Abflug?** Dann bist du Frühplaner:in. Du hast Zeit für alles, auch für Impfungen, die mehrere Termine brauchen. Die Gefahr ist eher, dass du Dinge zu früh erledigst oder sie bis kurz vorher vergisst.

**6 Wochen oder weniger?** Dann bist du Last-Minute. Jetzt zählt die Reihenfolge: zuerst das, was am längsten dauert, und das, ohne das du nicht einreisen darfst.

### Wann Visum beantragen vor der Reise?

Das hängt vom Land ab. Eine Online-Genehmigung wie die ESTA für die USA oder den eVisitor für Australien beantragst du am besten, sobald der Flug gebucht ist. Die Bearbeitung geht oft schnell, aber nicht immer. Bei einem E-Visum, etwa für Indien, solltest du mehr Zeit einplanen. Manche Formulare gehen erst kurz vorher, die TDAC für Thailand zum Beispiel frühestens drei Tage vor der Ankunft. Den passenden Zeitpunkt für dein Ziel findest du im [Länder-Check](/reiseziele).

### Wann impfen vor einer Fernreise?

Plane die reisemedizinische Beratung etwa sechs bis acht Wochen vor dem Abflug ein. Manche Impfungen brauchen mehrere Termine oder wirken erst nach einiger Zeit. Fliegst du kurzfristig, lohnt sich die Beratung trotzdem: Oft gibt es auch dann noch sinnvolle Möglichkeiten. Was vorgeschrieben ist, steht auf der Länderseite. Was du persönlich brauchst, klärt die Ärztin oder der Arzt.

### Fernreise kurzfristig: die Reihenfolge

1. **Reisepass prüfen:** lange genug gültig? Ein Express-Pass kostet extra, dauert aber deutlich kürzer.
2. **Visum oder Online-Genehmigung beantragen:** sofort, auf der offiziellen Seite.
3. **Reisemedizinische Beratung:** Termin so früh wie möglich.
4. **Formulare und Besonderheiten:** Online-Einreisekarte, Bargeld, Versicherung, je nach Land.

### Welcher Weg passt zu dir?

Für Frühplaner:innen schickt der Gratis-Check jede Woche ein To-do per Mail, damit nichts liegen bleibt und du trotzdem nicht alles auf einmal machen musst. Für Last-Minute-Reisende kommen sofort die wichtigsten Punkte, sortiert nach Frist. In beiden Fällen stehen bei jedem Punkt die Quelle und der Link zur offiziellen Stelle.

### Fragen zur Vorbereitung

**Ab wann sollte ich mit der Vorbereitung anfangen?**
Am besten beim Buchen, mit dem Blick in den Reisepass. Alles Weitere hängt vom Land und von deinem Abflugdatum ab.

**Schaffe ich das noch in zwei Wochen?**
Bei vielen Ländern ja, wenn du die Reihenfolge einhältst. Bei Ländern mit Visumpflicht vor der Reise wird es eng. Prüfe dein Ziel im Länder-Check.

---

## 5 · Gratis-Check `/gratis-check`

**Primärkeyword:** checkliste fernreise
**Sekundärkeywords:** reise checkliste dokumente · einreise checkliste · was bis wann vor abflug

**SEO-Titel:** Checkliste Fernreise: deine Liste für dein Reisedatum
**Meta:** Gratis-Checkliste für deine Fernreise: Ziel und Abflugdatum eingeben, Liste per Mail bekommen. Was du bis wann erledigst, mit Link zur offiziellen Stelle.

### Checkliste für deine Fernreise, passend zu deinem Reisedatum

Eine Checkliste für die Fernreise findest du überall. Die meisten haben aber zwei Schwächen: Sie gelten für alle Länder gleichzeitig, und sie sagen dir nicht, wann du was erledigen solltest. Der Gratis-Check von Calmpass macht dir eine Liste für **dein** Reiseziel und **dein** Abflugdatum. Darin steht, was du wann erledigst, mit Link zur offiziellen Stelle.

### So funktioniert der Gratis-Check

Du gibst drei Dinge ein: dein Reiseziel, dein Abflugdatum und deine Mail-Adresse. Du bekommst eine Mail zum Bestätigen, danach kommt deine Liste. Ein Konto brauchst du nicht, und nach deiner Gesundheit fragen wir nicht.

- **Mehr als 6 Wochen bis zum Abflug:** Du bekommst jede Woche ein To-do per Mail. So verteilst du die Vorbereitung und vergisst nichts.
- **6 Wochen oder weniger:** Du bekommst sofort die wichtigsten Punkte, sortiert nach Frist.

### Was auf deiner Einreise-Checkliste steht

Je nach Land sind das zum Beispiel:

- **Reisepass:** Wie lange muss er bei der Einreise noch gültig sein?
- **Visum oder Online-Genehmigung:** Brauchst du eins, wo beantragst du es offiziell, und bis wann?
- **Impfungen:** Was ist vorgeschrieben, und wann ist der richtige Zeitpunkt für die reisemedizinische Beratung?
- **Formulare:** Online-Einreisekarten, die oft erst wenige Tage vorher gehen.
- **Besonderheiten:** Bargeld bei der Einreise, Pflichtversicherung oder Regeln für Medikamente.

### Reise-Checkliste für Dokumente

Packe neben dem Reisepass auch Kopien ein, digital und auf Papier: Pass, Visum oder Genehmigung, Flugtickets, Versicherung und Impfnachweise. Wenn du unterwegs etwas verlierst, hilft dir eine Kopie bei der Botschaft weiter.

### Fragen zum Gratis-Check

**Kann ich mich wieder abmelden?**
Ja, mit einem Klick in jeder Mail.

**Was bis wann vor dem Abflug?**
Als grobe Orientierung: den Reisepass gleich beim Buchen prüfen, Visum oder Online-Genehmigung bald danach beantragen, etwa sechs bis acht Wochen vorher zur reisemedizinischen Beratung, Online-Formulare in den letzten Tagen vor der Ankunft. Die genauen Zeitpunkte für dein Ziel stehen in deiner Liste.

**Gilt die Liste für mehrere Personen?**
Die Angaben gelten für den deutschen Reisepass. Reist jemand mit einem anderen Pass mit, können andere Regeln gelten.

---

## 6 · Über uns `/ueber-uns`

**Primärkeyword:** calmpass
**Sekundärkeywords:** calmpass erfahrungen · einreiseinfos offizielle quellen · ki reiseplaner seriös

**SEO-Titel:** Calmpass: auf einer Reise nach Mauritius entstanden
**Meta:** Calmpass ist ein Reisebegleiter für Fernreisen, entstanden auf einer Reise nach Mauritius. Lies, wer dahintersteckt und wie wir Quellen prüfen.

### Calmpass ist auf einer Reise nach Mauritius entstanden

Hi, ich bin Martina. Meine beste Freundin und ich reisen ständig zusammen, mal kurz, mal weit weg. Bei unserer Reise nach Mauritius ist mir klar geworden, wie unterschiedlich wir planen. Sie fängt Monate vorher an und kümmert sich um alles: Dokumente, Tickets, Impfungen. Dafür hat sie tausend Tabs, Listen und Folien. Ich helfe mit, aber nicht so, wie ich gern würde, weil mich das ganze Organisieren stresst und ich es vor mir herschiebe.

Da kam mir die Frage: Warum gibt es nichts, das uns beiden hilft? Ihr, damit sie nicht alles allein recherchieren muss, und mir, damit ich entspannt mitplanen kann. Daraus ist Calmpass geworden.

### Einreiseinfos aus offiziellen Quellen

Calmpass nimmt seine Infos von offiziellen Stellen: vom Auswärtigen Amt, von RKI und STIKO, von offiziellen Visa-Stellen und Botschaften. Foren und Erfahrungsberichte nutzen wir nicht als Quelle, weil sie schnell veralten. Bei jedem Punkt stehen der Link zur Quelle und das Datum, an dem wir sie geprüft haben. Ändert sich eine Quelle, prüfen wir den Punkt neu.

### Ist ein KI-Reiseplaner seriös?

Die Frage ist berechtigt. Bei Calmpass arbeiten KI-Agenten, jeder mit einem Thema: Visum, Impfungen, Fristen, Sicherheit. Sie lesen nur offizielle Quellen und fassen sie zusammen. Wir prüfen das Ergebnis, bevor es auf der Website steht, und kennzeichnen Texte, bei denen eine KI geholfen hat. Eine KI kann sich irren, deshalb verlinken wir immer die Originalquelle. Verbindlich ist die zuständige Stelle, und das schreiben wir auch dazu.

### Wofür wir stehen

- **Offizielle Quellen statt Foren:** jede Angabe mit Link und Prüfdatum.
- **Ehrlich über KI:** Wir sagen, wo KI mitarbeitet, und prüfen, was sie schreibt.
- **Klar, was verbindlich ist:** Wir sagen dir, was zu tun ist und bis wann. Anträge stellst du auf der offiziellen Seite.

### Calmpass Erfahrungen

Calmpass ist neu. Echte Erfahrungen und Stimmen zeigen wir, sobald die Testphase läuft. Bis dahin kannst du dir selbst ein Bild machen: Der Länder-Check und der Gratis-Check kosten nichts und brauchen kein Konto.

---

## 7 · Kontakt `/kontakt`

**Primärkeyword:** calmpass kontakt
**Sekundärkeywords:** calmpass support · calmpass hilfe

**SEO-Titel:** Calmpass Kontakt: Antwort in 2 Werktagen
**Meta:** Calmpass Kontakt: Fragen zu Reise, Preisen, Gruppenreisen oder Partnerschaft? Schreib uns, Antwort innerhalb von 2 Werktagen. Jetzt Nachricht senden.

### Kontakt zu Calmpass

Du hast eine Frage zu deiner Reise, zur App oder zum Preis? Schreib uns über das Kontaktformular oder per Mail an hallocalmpass@gmail.com. Wir antworten innerhalb von zwei Werktagen. Auch kleine Fragen sind willkommen, zum Beispiel „Brauche ich für Japan wirklich einen Adapter?“ 😄

### Calmpass Support: wobei wir helfen

- **Fragen zur App:** Anmeldung, Testwoche, Pass, Dokumenten-Tresor.
- **Fragen zum Gratis-Check:** Die Liste ist nicht angekommen, oder du willst ein anderes Datum.
- **Hinweise auf Fehler:** Dir ist aufgefallen, dass sich eine Regel geändert hat oder ein Link nicht mehr stimmt? Sag uns Bescheid. Wir prüfen den Punkt und setzen ein neues Prüfdatum.
- **Zusammenarbeit:** Anfragen von Partnern, zum Beispiel für eSIM oder Reiseversicherung.

### Was wir nicht können

Calmpass ist keine Behörde und keine Rechtsberatung. Einen Visumantrag stellen oder eine Einreise zusagen können wir nicht. Dafür verlinken wir dir die zuständige Stelle. Bei Fragen zu deiner Gesundheit hilft dir die reisemedizinische Beratung.

### So läuft es ab

1. Du schreibst uns über das Formular oder per Mail.
2. Wir antworten innerhalb von zwei Werktagen per Mail.
3. Geht es um eine Regel in einem Land, schicken wir dir den Link zur offiziellen Quelle mit.

### Calmpass Hilfe: häufige Fragen

**Kann ich euch anrufen?**
Am schnellsten erreichst du uns über das Formular oder per Mail.

**Was passiert mit meiner Nachricht?**
Wir nutzen deine Angaben nur, um dir zu antworten. Gesundheitsdaten brauchen wir dafür nicht, schreib sie bitte auch nicht ins Formular. Mehr dazu steht im [Datenschutz](/datenschutz).

**Ich habe eine Regel gefunden, die bei euch anders steht. Was jetzt?**
Danke, dass du Bescheid sagst. Schick uns am besten den Link zur offiziellen Seite mit. Wir prüfen den Punkt, korrigieren ihn wenn nötig und setzen ein neues Prüfdatum. Bis dahin gilt: Verbindlich ist immer die zuständige Stelle.

**Ich will Calmpass kündigen. Wie geht das?**
Ein Abo gibt es nicht. Du zahlst einmal pro Reise, und die Testwoche endet von allein. Kündigen musst du also nichts.

---

## 8 · Länderseite Thailand `/reiseziele/thailand`

**Primärkeyword:** einreise thailand
**Sekundärkeywords:** einreise thailand für deutsche · thailand visum · einreise thailand formular / TDAC · einreise thailand bargeld · impfungen thailand · einreise thailand aktuell

**SEO-Titel:** Einreise Thailand 2026: Visum, TDAC, Bargeld & Impfungen
**Meta:** Einreise Thailand für Deutsche: seit 15.09.2026 nur 30 Tage visumfrei, TDAC online, 20.000 Baht Bargeld. Alles mit Quelle und Prüfdatum.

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

Alle Punkte stammen aus den Reise- und Sicherheitshinweisen des **Auswärtigen Amts** zu Thailand (Stand 26.10.2026, von uns abgerufen am 08.12.2026). Regeln können sich kurzfristig ändern. Prüfe deshalb kurz vor der Reise noch einmal die offizielle Seite. Mit dem **[Gratis-Check](/gratis-check)** bekommst du für dein Abflugdatum eine Liste, was du bis wann erledigen musst.
