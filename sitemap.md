# Übung 2 · Sitemap

**Website-Job:** Meine Website bringt junge Berufstätige, die eine Fernreise planen, dazu, den Gratis-Check für ihr Reiseziel zu starten. (siehe [website-job.md](website-job.md))

## 1. Die 10 wichtigsten Fragen vor dem Gratis-Check

| # | Frage der Zielgruppe | Wer fragt | Variante A (Section) | Variante B (Seite) |
| --- | --- | --- | --- | --- |
| 1 | Was ist Calmpass, in einem Satz? | alle | Hero | Home · Hero |
| 2 | Betrifft mich das, ich reise doch nur? | alle | Problem | Home · Problem |
| 3 | Warum nicht einfach googeln oder ChatGPT fragen? | Tim | Lösung | Home · Lösung |
| 4 | Gibt es das für mein Reiseziel? | alle | Reiseziele | Angebot · Startländer |
| 5 | Reicht die Zeit noch, wenn ich in 3 Wochen fliege? | Tim | So geht's | Home · So geht's, LP Last-Minute |
| 6 | Bekomme ich Bescheid, wenn sich Regeln ändern? | Mara | So geht's | Angebot · Was es bringt, LP Frühplaner |
| 7 | Stimmen die Infos, woher kommen sie? | Mara | Quellen | Home · Beweise, Über uns |
| 8 | Was kostet das, ist das ein Abo? | alle | Preis | Angebot · Preis |
| 9 | Was muss ich eingeben, brauche ich ein Konto? | Tim | Gratis-Check | Gratis-Check |
| 10 | Was passiert mit meinen Daten? | alle | FAQ | Gratis-Check · Hinweis, Datenschutz |

## 2. Zwei Varianten

### Variante A · One-Pager

Eine Seite `/` mit Sprungmarken: Hero `#start` · Problem `#problem` · Lösung `#loesung` · So geht's `#so-gehts` · Reiseziele `#reiseziele` · Quellen `#quellen` · Preis `#preis` · Über uns `#ueber-uns` · FAQ `#faq` · Gratis-Check `#gratis-check` · Footer.
Navigation: So geht's, Preis, FAQ, Button Gratis-Check. Footer und versteckte Seiten wie in Variante B.

### Variante B · vier Hauptseiten + Gratis-Check (empfohlen)

| Seite | URL | Platz | Job |
| --- | --- | --- | --- |
| Home | `/` | Navigation | Erklärt in Sekunden, was Calmpass ist, und führt zum Gratis-Check. |
| So funktioniert's | `/angebot` | Navigation | Verkauft das Angebot: was du bekommst, wie es läuft, was es kostet. |
| Über uns | `/ueber-uns` | Navigation | Schafft Vertrauen: wer dahintersteht und woher die Infos kommen. |
| Kontakt | `/kontakt` | Navigation | Macht Fragen leicht: Formular, Mail, Antwortzeit. |
| Gratis-Check | `/gratis-check` | Button in der Navigation | Haupt-CTA: Reiseziel und Datum eingeben, Liste „Das brauchst du“ erhalten. |
| Impressum | `/impressum` | Footer | Pflichtangaben nach § 5 DDG. |
| Datenschutz | `/datenschutz` | Footer | Datenschutzerklärung nach DSGVO, auch für das Formular. |
| AGB | `/agb` | Footer | Regeln für Testwoche und Reise-Pass (nötig, sobald verkauft wird). |
| Danke | `/danke` | versteckt, noindex | Bestätigt den Gratis-Check und nennt den nächsten Schritt. |
| Landingpage Frühplaner | `/lp/fruehplaner` | versteckt, noindex | Für Mara aus Ads und Newsletter: jede Woche nur das nächste To-do. |
| Landingpage Last-Minute | `/lp/last-minute` | versteckt, noindex | Für Tim aus Ads: sofort wissen, was zwingend ist und ob die Zeit reicht. |
| 404 | `/404` | versteckt | Fängt tote Links ab und führt zurück zu Home und Gratis-Check. |

Versteckte Seiten sind nirgends verlinkt und stehen nicht in der `sitemap.xml`.

## 3. Empfehlung: Variante B

Calmpass hat ein Angebot mit Preislogik (Check, Testwoche, Pass) und zwei Zielgruppen mit unterschiedlichen Fragen, das passt auf einem One-Pager nur gedrängt. Eigene Seiten für Angebot und Über uns beantworten die Vertrauensfrage („Stimmen die Infos?“) ausführlicher und zahlen in Woche 3 auf SEO ein (eine Seite, ein Job, eine Suchabsicht). Der Gratis-Check bleibt trotzdem von jeder Seite mit einem Klick erreichbar.

## 4. Diagramm

```mermaid
flowchart TB
  subgraph NAV[Hauptnavigation]
    home["Home<br/>/"]
    angebot["So funktioniert's<br/>/angebot"]
    ueber["Über uns<br/>/ueber-uns"]
    kontakt["Kontakt<br/>/kontakt"]
    check(["Gratis-Check · Haupt-CTA<br/>/gratis-check"])
  end
  subgraph FOOT[Footer]
    impressum["Impressum<br/>/impressum"]
    datenschutz["Datenschutz<br/>/datenschutz"]
    agb["AGB<br/>/agb"]
  end
  subgraph HIDDEN[Versteckt · noindex]
    danke["Danke<br/>/danke"]
    lpa["LP Frühplaner<br/>/lp/fruehplaner"]
    lpb["LP Last-Minute<br/>/lp/last-minute"]
    e404["404<br/>/404"]
  end
  home --> angebot & ueber & kontakt & check
  angebot --> check
  check -.-> danke
  lpa -.-> check
  lpb -.-> check
  NAV --- FOOT
  classDef versteckt stroke-dasharray: 5 5;
  class danke,lpa,lpb,e404 versteckt;
```

## 5. Checkliste

- [x] Es gibt ein klares Hauptziel (Übung 1): Gratis-Check starten
- [x] Jede Seite hat einen eigenen Job
- [x] Haupt-CTA in höchstens zwei Klicks erreichbar: 1 Klick von jeder Seite (Button oben)
- [x] Hauptnavigation hat höchstens 5–7 Punkte: 5 (4 Seiten + Button)
- [x] Jede Seite beantwortet eine echte Frage der Zielgruppe (Pflicht- und Technikseiten ausgenommen)
- [x] Pflichtseiten und versteckte Seiten sind eingezeichnet

## Offen für später

- Echte Domain statt Platzhalter `calmpass.de`
- Impressum, Datenschutz, AGB per Generator seriöser Anbieter (keine Rechtsberatung)
- Idee aus dem Wettbewerber-Check: Länderseiten `/reiseziele/[land]` für die 15 Startländer (SEO, Woche 3)
