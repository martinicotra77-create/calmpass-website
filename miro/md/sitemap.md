# Übung 2 · Sitemap

**Website-Job:** Meine Website bringt junge Berufstätige, die vor einer Fernreise stehen, dazu, Calmpass als verlässliche Quelle zu sehen und den Länder-Check für ihr Ziel zu lesen, damit sie ihre Reise ohne Stress planen und alles unter Kontrolle haben. (siehe [website-job.md](website-job.md))

## 1. Die 10 wichtigsten Fragen vor dem Länder-Check

| # | Frage der Zielgruppe | Wer | Variante A (Section) | Variante B (Seite) |
| --- | --- | --- | --- | --- |
| 1 | Was ist Calmpass, in einem Satz? | alle | Hero | Home · Hero |
| 2 | Betrifft mich das, ich reise doch nur? | alle | Problem | Home · Problem |
| 3 | Gibt es den Check für mein Reiseziel? | alle | Länder-Check | Länder-Check (Übersicht) |
| 4 | Stimmen die Infos, woher kommen sie? | Mara | Quellen | Länder-Check [Land], Home · Beweise, Über uns |
| 5 | Wie aktuell ist das, wann wurde es geprüft? | Mara | Quellen | Länder-Check [Land] · Stand-Datum |
| 6 | Warum nicht einfach googeln oder ChatGPT fragen? | Tim | Lösung | Home · Lösung |
| 7 | Reicht die Zeit noch, wenn ich in 3 Wochen fliege? | Tim | So geht's | Länder-Check [Land] · Zeitachse, LP Last-Minute |
| 8 | Wie hilft mir die App beim Planen, damit ich alles im Griff habe, auch mit Dokumenten und in der Gruppe? | Mara | Planen ohne Stress | Home · Planen ohne Stress, So funktioniert's |
| 9 | Was kostet das, ist das ein Abo? | alle | Preis | So funktioniert's · Preis |
| 10 | Was passiert mit meinen Daten und Dokumenten im Tresor? | alle | FAQ | Gratis-Check · Hinweis, Datenschutz |

## 2. Zwei Varianten

### Variante A · One-Pager

Eine Seite `/` mit Sprungmarken: Hero `#start` · Problem `#problem` · Lösung `#loesung` · Länder-Check `#laender-check` · Quellen `#quellen` · Planen ohne Stress (Erinnerungen, Dokumenten-Tresor, Gruppenreisen) `#planen` · Preis `#preis` · Über uns `#ueber-uns` · FAQ `#faq` · Gratis-Check `#gratis-check` · Footer.
Schwäche: Die 15 Länder passen nur als Kurzliste darauf, keine eigene Seite pro Land.

### Variante B · vier Hauptseiten + Länder-Check (empfohlen)

| Seite | URL | Platz | Job |
| --- | --- | --- | --- |
| Home | `/` | Navigation | Erklärt in Sekunden, was Calmpass ist, und führt zum Länder-Check. |
| So funktioniert's | `/angebot` | Navigation | Zeigt, wie die App beim Planen hilft: Timeline, Erinnerungen, Änderungs-Alarm, Dokumenten-Tresor, Gruppenreisen, Preis. |
| Über uns | `/ueber-uns` | Navigation | Schafft Vertrauen: wer dahintersteht und woher die Infos kommen. |
| Kontakt | `/kontakt` | Navigation | Macht Fragen leicht: Formular, Mail, Antwortzeit. |
| Länder-Check | `/reiseziele` | Button in der Navigation (Haupt-CTA) | Reiseziel wählen und sehen, was du wann brauchst. |
| Länder-Check [Land] | `/reiseziele/[land]` | Unterseite (15×, verlinkt, bei Google) | Visum, Impfungen, Dokumente auf einer Zeitachse, mit Quelle und Stand-Datum. |
| Gratis-Check | `/gratis-check` | Unterseite (verlinkt aus jeder Länderseite) | Nächster Schritt: persönliche Liste für dein Reisedatum per Mail. |
| Impressum | `/impressum` | Footer | Pflichtangaben nach § 5 DDG. |
| Datenschutz | `/datenschutz` | Footer | Datenschutzerklärung nach DSGVO, auch für das Formular. |
| AGB | `/agb` | Footer | Regeln für Testwoche und Reise-Pass (nötig, sobald verkauft wird). |
| Danke | `/danke` | versteckt, noindex | Bestätigt den Gratis-Check und nennt den nächsten Schritt. |
| Landingpage Frühplaner | `/lp/fruehplaner` | versteckt, noindex | Für Mara aus Ads und Newsletter: jede Woche nur das nächste To-do. |
| Landingpage Last-Minute | `/lp/last-minute` | versteckt, noindex | Für Tim aus Ads: sofort wissen, was zwingend ist und ob die Zeit reicht. |
| 404 | `/404` | versteckt | Fängt tote Links ab und führt zurück zu Home und Länder-Check. |

Länderseiten (15): thailand, japan, usa, malediven, mexiko, kenia, dominikanische-republik, sri-lanka, vietnam, indonesien, tansania, suedafrika, australien, indien, peru.
Versteckte Seiten sind nirgends verlinkt und stehen nicht in der `sitemap.xml`.

## 3. Empfehlung: Variante B

Der Website-Job ist Vertrauen über den Länder-Check, und das braucht eine eigene Seite pro Land mit Quelle und Stand-Datum, die passt nicht auf einen One-Pager. Jede Länderseite beantwortet genau die Suchfrage „Was brauche ich für [Land]?“, das ist die Lücke aus dem Wettbewerber-Check und stark für SEO in Woche 3. Der Länder-Check bleibt trotzdem von jeder Seite mit einem Klick erreichbar, das eigene Land mit zwei.

## 4. Diagramm

```mermaid
flowchart TB
  subgraph NAV[Hauptnavigation]
    home["Home<br/>/"]
    angebot["So funktioniert's<br/>/angebot"]
    ueber["Über uns<br/>/ueber-uns"]
    kontakt["Kontakt<br/>/kontakt"]
    check(["Länder-Check · Haupt-CTA<br/>/reiseziele"])
  end
  subgraph SUB[Unterseiten]
    land["Länder-Check [Land] · 15×<br/>/reiseziele/japan …"]
    gratis["Gratis-Check<br/>/gratis-check"]
  end
  subgraph HIDDEN[Versteckt · noindex]
    danke["Danke<br/>/danke"]
    lpa["LP Frühplaner<br/>/lp/fruehplaner"]
    lpb["LP Last-Minute<br/>/lp/last-minute"]
    e404["404<br/>/404"]
  end
  subgraph FOOT[Footer]
    impressum["Impressum<br/>/impressum"]
    datenschutz["Datenschutz<br/>/datenschutz"]
    agb["AGB<br/>/agb"]
  end
  home --> angebot & ueber & kontakt & check
  check --> land --> gratis
  gratis -.-> danke
  lpa -.-> check
  lpb -.-> check
  classDef versteckt stroke-dasharray: 5 5;
  class danke,lpa,lpb,e404 versteckt;
```

## 5. Checkliste

- [x] Es gibt ein klares Hauptziel (Übung 1): Länder-Check lesen
- [x] Jede Seite hat einen eigenen Job
- [x] Haupt-CTA in höchstens zwei Klicks erreichbar: Button oben (1 Klick), eigenes Land (2 Klicks)
- [x] Hauptnavigation hat höchstens 5–7 Punkte: 5 (4 Seiten + Button)
- [x] Jede Seite beantwortet eine echte Frage der Zielgruppe (Pflicht- und Technikseiten ausgenommen)
- [x] Pflichtseiten und versteckte Seiten sind eingezeichnet

## Offen für später

- Echte Domain statt Platzhalter `calmpass.de`
- Impressum, Datenschutz, AGB per Generator seriöser Anbieter (keine Rechtsberatung)
- Angaben der 15 Länderseiten gegenlesen (seit 08.12.2026 aus dem Auswärtigen Amt in `src/data/laender-angaben.mjs`, mit Quelle und Abrufdatum)
- `/ratgeber` (z. B. „Neue Einreiseregeln“) als Idee für SEO in Woche 3
