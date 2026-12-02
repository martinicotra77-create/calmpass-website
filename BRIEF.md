# BRIEF · Calmpass Website

Bauauftrag für die Capstone-Website. Fasst die ganze Projekt-Doku zusammen (Cockpit Part 1, MVP und Recht, Übung 1 und 2). Branding kommt später dazu.
Stand: 02.12.2026. Quellen: `../README.md`, `fundament.md`, `website-job.md`, `sitemap.md`, `src/data/pages.mjs`, `../Calmpass_Core_Architecture.html` (Anhang C), Second Brain `notizen/calmpass-cockpit/`.

> **Was mit ⚠️ markiert ist, ist noch nicht entschieden.** Dort steht ein Vorschlag, der vor dem Bauen bestätigt werden muss.

---

## 1. Das Projekt in 60 Sekunden

- **Was:** Calmpass, persönlicher Reisebegleiter für stressfreie Fernreisen (App und Website) mit eigenen KI-Agenten.
- **Kernbotschaft:** Du sagst, wohin du fliegst. Calmpass sagt dir, was du brauchst.
- **Value Proposition:** Calmpass sagt jungen Berufstätigen aus offiziellen Quellen, was sie für ihre Fernreise wann tun müssen, egal ob sie 9 Monate oder 9 Tage vorher anfangen, damit sie ohne Stress und Angst reisen.
- **Kurz-Positionierung:** Andere helfen dir zu planen, wohin du reist. Calmpass sorgt dafür, dass du entspannt ankommst.
- **Markt:** 5,8 Mio. Fernreisen der Deutschen pro Jahr, Anteil steigt. TAM ≈ 104 Mio. €, SAM ≈ 10 Mio. €, SOM Jahr 3 ≈ 0,31 Mio. €.
- **Lücke (White Spot):** Behörden sind korrekt, aber unpersönlich. Planer (TripIt, Wanderlog) sind persönlich, aber ohne Pflichtteil. Niemand bietet echte deutsche Seiten „Was brauche ich für [Land]?“ mit Visum, Impfung und Dokumenten auf einer Zeitachse.
- **Fernreise =** alles außerhalb Europas und der Mittelmeer-Länder (wie Reiseanalyse).

## 2. Zielgruppe

Junge Berufstätige (25–35), die ihre Fernreise selbst organisieren. Unterschieden wird nach **Zeit bis Abflug beim Start**.

| | A · Frühplaner:innen | B · Last-Minute |
| --- | --- | --- |
| Persona | Mara, 31, Produktmanagerin, München, Japan in 9 Monaten | Tim, 30, Vertriebler, Berlin, Kenia in 3 Wochen |
| Start | mehr als 6 Wochen vor Abflug | 6 Wochen oder weniger |
| Will | jede Woche nur das nächste To-do, Bescheid bei Regeländerungen | sofort wissen, was zwingend ist und ob die Zeit reicht |
| Typischer Satz | „Ich will mich ein Jahr lang darauf freuen, nicht ein Jahr lang Sorgen machen.“ | „Sag mir einfach, was ich heute tun muss.“ |
| Einwände | „Hab doch Excel.“ · „Stimmen die Infos?“ · „Noch eine App?“ | „Googeln ist gratis.“ · „Keine Zeit, mich einzuarbeiten.“ |
| Unsere Antwort | Änderungs-Alarm, Quelle + Stand-Datum bei jedem Punkt, Liste in 2 Minuten, 7 Tage testen | Express-Modus: nur das Zwingende nach Frist, Gratis-Check sofort, 10 € statt teurer Drittanbieter |
| Informiert sich | Instagram/TikTok, Reddit, Reiseblogs | Google, KI-Chats, Kolleg:innen |

Zusatz (nur kurz erwähnen): C Erst-Fernreisende (Lisa, 28, Thailand), D Organisator:innen (Jonas, 34, Mexiko mit Freund:innen → Gruppen-Pass).
Bewusst nicht: Pauschalreisende, Geschäftsreisende, Kurztrips in Europa.

**Positionierung A:** Für junge Berufstätige, die ihre Fernreise Monate im Voraus planen und keine Regeländerung verpassen wollen, ist Calmpass der persönliche Reisebegleiter für Fernreisen, der dir jede Woche nur das nächste To-do zeigt. Anders als Excel-Listen und Reiseplaner wie TripIt meldet sich Calmpass von selbst, wenn sich eine Einreiseregel ändert, mit Quelle und Stand-Datum bei jedem Punkt.

**Positionierung B:** Für junge Berufstätige, die spontan eine Fernreise gebucht haben und in wenigen Wochen abfliegen, ist Calmpass der persönliche Reisebegleiter für Fernreisen, der dir sofort sagt, was zwingend ist und was die Zeit noch zulässt. Anders als Googeln und KI-Chats ordnet Calmpass alles nach Frist, mit Link zur offiziellen Quelle bei jedem Punkt.

## 3. Angebot und Preis

- **Gratis-Check** (immer gratis): Liste „Das brauchst du“ für Reiseziel und Datum, per Mail.
- **7 Tage alles testen**: endet nach 7 Tagen, spätestens 14 Tage vor Abflug.
- **Reise-Pass ca. 10 € pro Reise, kein Abo**: Erinnerungen, Fristen, Änderungs-Alarm, Dokumenten-Tresor, KI-Agenten.
- **Gruppen-Pass ca. 20 €**: ein Konto für die ganze Reisegruppe, Status pro Person.
- **Partner-Links** (Versicherung, eSIM, Unterkunft, Mietwagen, Aktivitäten), immer als „Werbung“ gekennzeichnet.
- Kein Jahres-Pass (nur Idee für Part 2). Calmpass-Kit erst später.

## 4. Website-Job (Übung 1, entschieden)

> Meine Website bringt junge Berufstätige, die vor einer Fernreise stehen, dazu, Calmpass als verlässliche Quelle zu sehen und den Länder-Check für ihr Ziel zu lesen, damit sie ihre Reise ohne Stress planen und alles unter Kontrolle haben.

- **Hauptaktion:** Länder-Check für das eigene Ziel lesen (`/reiseziele/[land]`), offene Seite, kein Formular.
- **Nächster Schritt:** Gratis-Check (`/gratis-check`), persönliche Liste per Mail.
- **Ausgeschlossen:** Blog-Startseite, Shop, App-Store-Buttons als Haupt-CTA. Alles führt zum Länder-Check.

## 5. Sitemap (Übung 2, Variante B)

| Seite | URL | Platz | Job |
| --- | --- | --- | --- |
| Home | `/` | Nav | Erklärt in Sekunden, was Calmpass ist, führt zum Länder-Check |
| So funktioniert's | `/angebot` | Nav | Timeline, Erinnerungen, Änderungs-Alarm, Tresor, Gruppenreisen, Preis |
| Über uns | `/ueber-uns` | Nav | Vertrauen: wer dahintersteht, woher die Infos kommen |
| Kontakt | `/kontakt` | Nav | Formular, Mail, Antwortzeit |
| **Länder-Check** | `/reiseziele` | **Button oben rechts (Haupt-CTA)** | Reiseziel wählen |
| Länder-Check [Land] | `/reiseziele/[land]` | Unterseite, 15×, bei Google | Visum, Impfungen, Dokumente auf einer Zeitachse, Quelle + Stand-Datum |
| Gratis-Check | `/gratis-check` | Unterseite | Persönliche Liste fürs Reisedatum per Mail |
| Impressum / Datenschutz / AGB | `/impressum` `/datenschutz` `/agb` | Footer | Pflichtseiten |
| Danke | `/danke` | versteckt, noindex | Bestätigt Gratis-Check, nächster Schritt |
| LP Frühplaner | `/lp/fruehplaner` | versteckt, noindex | Für Mara aus Ads/Newsletter |
| LP Last-Minute | `/lp/last-minute` | versteckt, noindex | Für Tim aus Ads |
| 404 | `/404` | versteckt | Zurück zu Home und Länder-Check |

**Die 15 Länder (Slugs):** thailand, japan, usa, malediven, mexiko, kenia, dominikanische-republik, sri-lanka, vietnam, indonesien (Bali), tansania (Sansibar), suedafrika, australien, indien, peru.
Einzige Datenquelle für Seiten und Länder: `src/data/pages.mjs`.

## 6. Homepage-Storyline (Bereich 2) · ✅ von mir geprüft am 02.12.2026

> Grundlage: Wireframe `src/pages/index.astro` und Kernbotschaft/Pitch aus 1.3. Abschnitt für Abschnitt durchgegangen und entschieden. Kein Preis auf der Homepage (nur auf `/angebot`).

Reihenfolge der Sections, jede beantwortet eine Frage der Zielgruppe:

1. **Hero** · „Was ist das?“ ✅ geprüft 02.12.
   - H1: **Du sagst, wohin du fliegst. Calmpass sagt dir, was du brauchst.**
   - Unterzeile: Egal ob 9 Monate oder 9 Tage vorher: Calmpass sagt dir aus offiziellen Quellen, was jetzt wichtig ist.
   - CTA: Länder-Auswahl im Hero: Feld „Wohin fliegst du?“ mit den 15 Ländern, führt direkt auf die Länderseite
2. **Problem** · „Betrifft mich das?“ ✅ geprüft 02.12. · 30 Tabs, widersprüchliche Foren, Angst etwas zu vergessen, teure Drittanbieter-Visa-Seiten. Kein Beleg, nur die Schmerzpunkte.
3. **Lösung** · „Warum nicht einfach googeln?“ ✅ geprüft 02.12. · Aufbau Vorher / Nachher: links das Chaos (30 Tabs, Forum sagt ja, Forum sagt nein, veraltete Excel-Liste), rechts eine Calmpass-Liste (z. B. „Noch 21 Tage bis Kenia“, To-dos nach Frist, Quelle + Stand-Datum). Zeigt die drei Unterschiede: nach Frist sortiert, offizielle Quelle bei jedem Punkt, meldet sich bei Änderungen.
4. **So geht's in 3 Schritten** · „Reicht die Zeit noch?“ ✅ geprüft 02.12. · ① Ziel + Datum eingeben ② Deine Liste, nach Frist sortiert ③ Erinnerungen bis zum Abflug. Ohne Mara/Tim-Beispiele (Früh/Last-Minute nur auf den Landingpages).
5. **Quellen** · „Stimmen die Infos?“ ✅ geprüft 02.12. · Nur offizielle Quellen, bei jedem Punkt mit Link zur offiziellen Stelle (Auswärtiges Amt, offizielle Antragsseiten) und Stand-Datum, „maßgeblich ist die offizielle Stelle“. Dazu der Änderungs-Alarm: Ändert sich etwas an einer offiziellen Quelle, meldet sich Calmpass und sagt, was sich geändert hat. Kein Vergleich mit anderen Apps.
6. **Planen ohne Stress** · „Wie behalte ich alles im Griff?“ ✅ geprüft 02.12. · Erinnerungen, Änderungs-Alarm (hier als Funktion der App, in 5 als Vertrauensbeweis), Dokumenten-Tresor (verschlüsselt, EU-Server), ein Konto für Gruppenreisen.
7. **FAQ kurz** ✅ geprüft 02.12. · Stimmen die Infos? · Googeln ist doch gratis? · Noch eine App? · Ich hab doch meine Excel-Liste. · Was passiert mit meinen Daten? (Tresor, EU-Server, keine Weitergabe) · Ist das ein Abo? (Gratis-Check, danach ca. 10 € pro Reise, kein Abo, Link zu /angebot) · Gibt es mein Reiseziel? (15 Fernreiseziele zum Start, Link zum Länder-Check)
8. **Schluss-CTA** ✅ geprüft 02.12. · Button „Länder-Check starten“, führt zur Übersicht /reiseziele.

**Elevator Pitch** (für Über uns oder Video): Deutsche machen rund 5,8 Millionen Fernreisen im Jahr, und fast jede:r kennt den Stress: Visum? Impfungen? Bis wann? Zehn Websites, und trotzdem die Angst, etwas zu vergessen. Calmpass löst das. Reiseziel und Datum eingeben, und unsere KI-Agenten sagen dir aus offiziellen Quellen, was du wann brauchst, egal ob du 9 Monate oder 9 Tage vorher anfängst. Der Check ist gratis, 7 Tage kannst du alles testen, danach kostet ein Pass ca. 10 € pro Reise, ohne Abo.

**Landingpages:** `/lp/fruehplaner` Hero „Freu dich auf Japan, nicht auf die To-do-Liste“ (Basis: Positionierung A). `/lp/last-minute` Hero „Abflug in 3 Wochen? Das musst du heute erledigen“ (Basis: Positionierung B).

**Länderseite (Vorlage für alle 15):** Kurz: Was du für [Land] brauchst → Zeitachse (Visum, Einreiseformular, Impfungen, Dokumente) → Quelle + Stand-Datum bei jedem Punkt → So hilft dir die App → CTA Gratis-Check. Inhalte vom Auswärtigen Amt, Kurzinfos stehen in `secondbrain/notizen/calmpass-mvp-und-recht.md` (z. B. Thailand TDAC ≤ 3 Tage vorher, USA ESTA ≥ 72 Std., Kenia eTA + Gelbfieber empfohlen).

## 7. Formulare & CRM (Bereich 3) · ✅ von mir geprüft am 02.12.2026 (CRM-Tool noch offen)

> Felder aus den Wireframes `gratis-check.astro` und `kontakt.astro`. Mails A/B und Double-Opt-in entschieden, CRM-Tool kommt später.

| Formular | Felder | Ziel |
| --- | --- | --- |
| Gratis-Check | Reiseziel (Auswahl 15), Abflugdatum, E-Mail, Einwilligung · Button „Meine Liste anfordern“ | → `/danke`, Liste per Mail |
| Kontakt | Name, E-Mail, Nachricht, Datenschutz-Einwilligung | Antwortzeit nennen |

- Kein Konto nötig, **keine Gesundheitsdaten** im Gratis-Check.
- ✅ Aus dem Abflugdatum ergibt sich das Cluster: > 6 Wochen = A (Mara), ≤ 6 Wochen = B (Tim). A bekommt jede Woche ein To-do per Mail, B sofort die dringendsten Punkte (Express).
- ✅ Double-Opt-in: E-Mail erst per Klick in der Bestätigungsmail bestätigen, dann kommen Liste und weitere Mails.
- ⚠️ **CRM/Mail-Tool: später entscheiden.** Muss können: Double-Opt-in, zwei Mail-Strecken (A und B), Felder E-Mail, Reiseziel, Abflugdatum, Cluster A/B, Quelle (Seite/LP). Wegen DSGVO am besten mit EU-Servern.
- ⚠️ **Tresor mit Impfpass = Gesundheitsdaten:** eigene ausdrückliche Einwilligung (widerrufbar) in Datenschutz und im späteren App-Formular einplanen.

## 8. Rechtliche Pflichten auf der Website (keine Rechtsberatung)

- Bei jeder Regel: **Quelle, Link, Stand-Datum**, „maßgeblich ist die offizielle Stelle“.
- Impf-Infos nur nach Ziel, Datum, Reiseart, **nie** nach Gesundheitsdaten.
- Versicherung nur neutral verlinken (kein Vergleich, kein „empfohlen“).
- Jeder Partner-Link mit „Werbung“. Kein behördenähnlicher Auftritt bei Visa, immer offizielle Antragsseite.
- KI-Inhalte als KI kennzeichnen.

**Fertige Hinweistexte** (aus Anhang C):

- **Allgemein:** „Calmpass fasst offizielle Quellen für dich zusammen. Jede Info zeigt Quelle und Prüfdatum. Regeln können sich kurzfristig ändern, maßgeblich ist immer die zuständige Stelle. Prüf deshalb kurz vor der Reise den verlinkten Originaltext.“
- **Impfungen:** „Das sind die allgemeinen Empfehlungen von STIKO, DTG und Auswärtigem Amt für dein Reiseziel, keine persönliche medizinische Beratung. Welche Impfungen du wirklich brauchst, klärst du in der reisemedizinischen Beratung. Plan dafür 6–8 Wochen vor Abreise ein.“
- **Visum:** „Calmpass ist keine Behörde und keine Rechtsberatung. Einreisegenehmigungen beantragst du nur auf der offiziellen Seite, die wir verlinken, mit der dort genannten Gebühr. Bei Sonderfällen, etwa einem früher abgelehnten Antrag oder einer zweiten Staatsangehörigkeit, frag direkt bei der Botschaft nach.“
- **KI:** „Diese Zusammenfassung hat eine KI erstellt und unser Team hat sie geprüft. KI kann Fehler machen. Die Originalquelle ist verlinkt und hat Vorrang.“
- **Werbung:** „Werbung: Wenn du über diesen Link buchst, bekommen wir eine Provision. Für dich ändert sich der Preis nicht, und unsere To-dos hängen nicht davon ab.“
- **Datenschutz:** „Deine Dokumente liegen verschlüsselt auf Servern in der EU, und nur du entscheidest, wer sie sieht. Impfdaten speichern wir nur mit deiner ausdrücklichen Einwilligung, die du jederzeit widerrufen kannst. An Werbepartner oder die KI geben wir sie nie weiter.“

Impressum, Datenschutz, AGB per Generator eines seriösen Anbieters.

## 9. Technik

- **Astro 7** + `@astrojs/sitemap`, Gerüst steht in `src/` (graue Wireframes, `npm run dev` → http://localhost:4321).
- Versteckte Seiten: `noindex`, nicht in `sitemap.xml`.
- Domain: Platzhalter `calmpass.de` ⚠️ echte Domain offen.
- Online (nur Übungen): https://martinicotra77-create.github.io/calmpass-website/

## 10. Offen vor dem Bauen

1. ⚠️ CRM/Mail-Tool festlegen (Anforderungen in Abschnitt 7)
2. ⚠️ Inhalte der 15 Länderseiten (Auswärtiges Amt, Prüfdatum)
3. ⚠️ Echte Domain
4. Rechtstexte per Generator, Einwilligung Gesundheitsdaten
5. Später: `/ratgeber` „Neue Einreiseregeln“ (SEO, Woche 3), `llms.txt`
