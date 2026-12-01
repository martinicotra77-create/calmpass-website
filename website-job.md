# Übung 1 · Der eine Job der Website

Grundlage: [fundament.md](fundament.md). Claude schlägt vor, ich entscheide.

## Drei mögliche Hauptziele

| # | Job | Satz | Warum es passt |
| --- | --- | --- | --- |
| 1 | Leads sammeln | Meine Website bringt junge Berufstätige, die eine Fernreise planen, dazu, den Gratis-Check für ihr Reiseziel zu starten. | Der Gratis-Check ist der Einstieg in die Preislogik (Check → Testwoche → Pass) und liefert eine E-Mail-Adresse für den nächsten Schritt. |
| 2 | Warteliste füllen | Meine Website bringt junge Berufstätige, die in den nächsten 12 Monaten eine Fernreise planen, dazu, sich auf die Warteliste für den Start von Calmpass einzutragen. | Ehrlich, solange es die App noch nicht gibt, und messbar mit einem einfachen Formular. |
| 3 | **Vertrauen aufbauen** (gewählt) | Meine Website bringt junge Berufstätige, die vor einer Fernreise stehen, dazu, Calmpass als verlässliche Quelle zu sehen und den Länder-Check für ihr Ziel zu lesen. | Der größte Einwand ist „Stimmen die Infos?“, und Länderseiten zahlen auf SEO in Woche 3 ein. |

## Meine Entscheidung (01.12.2026)

Vorschlag 3, ergänzt um das Planen: Die App nimmt den Stress beim Organisieren ab, und man hat alles unter Kontrolle.

> **Meine Website bringt junge Berufstätige, die vor einer Fernreise stehen, dazu, Calmpass als verlässliche Quelle zu sehen und den Länder-Check für ihr Ziel zu lesen, damit sie ihre Reise ohne Stress planen und alles unter Kontrolle haben.**

- **Job:** Vertrauen aufbauen
- **Aktion:** den Länder-Check für das eigene Reiseziel lesen (`/reiseziele/[land]`)
- **Warum:** Wer sieht, dass die Infos stimmen und die App das Planen abnimmt, startet danach den Gratis-Check.
- **Länder-Check vs. Gratis-Check:** Der Länder-Check ist eine offene Seite pro Land, ohne Formular. Der Gratis-Check ist der nächste Schritt: eine persönliche Liste für dein Reisedatum per Mail.
- **Was das ausschließt:** keine Blog-Startseite, kein Shop, keine App-Store-Buttons als Haupt-CTA. Alles auf der Website führt zum Länder-Check.

_Ändern: anderen Satz hier eintragen und in `src/data/pages.mjs` (`websiteJob`) übernehmen._
