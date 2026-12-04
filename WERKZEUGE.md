# WERKZEUGE.md · Calmpass Website

Nach dem Kurs-PDF „AI-Toolbox Part II: Website, Bild und Motion“ (Woche 2 und 3). Hier steht, welches Werkzeug bei welchem Schritt dran ist, was schon erledigt ist und wie ein Prompt aussieht. Eingerichtet am 04.12.2026.

## 1 · Was eingerichtet ist

| Werkzeug | Art | Aufrufen mit | Status |
|---|---|---|---|
| Marketing-Plugin | Plugin | `/seo-audit`, `/competitive-brief`, `/brand-review`, `/draft-content` | ✔ läuft |
| Design-Plugin | Plugin | `/design-critique`, `/accessibility-review`, `/ux-copy` | ✔ läuft |
| **Brand Voice** | Plugin (Anthropic) | „Nutze Brand Voice …“, prüft Texte gegen die Marke | ✔ neu |
| **Copywriting** | Skill (Corey Haines) | „Nutze den Skill copywriting …“ | ✔ neu |
| frontend-design | Skill | „Nutze frontend-design …“, immer mit DESIGN.md | ✔ läuft |
| **UI UX Pro Max** | Skill | „Nutze UI UX Pro Max …“, Stile, Kontraste, UX-Regeln | ✔ neu |
| **Taste** | Skill | „Nutze den Skill Taste …“, gegen den KI-Einheitslook, prüft im Browser | ✔ neu |
| Superpowers | Plugin | erst planen, dann bauen | ✔ läuft |
| **Firecrawl** | Plugin + Connector | „Nutze Firecrawl …“, Websites auslesen, Suche | ⚠️ einmal anmelden: `/mcp` → firecrawl |
| Canva | Connector | Brand Guidelines, Hintergrund entfernen, Clips bis 8 s | ✔ läuft |
| **Adobe** | Connector | Freistellen, Retusche, Licht | ⚠️ wieder eingeschaltet, einmal anmelden: `/mcp` → claude.ai Adobe |
| Figma | Connector | Designs lesen und schreiben | ✔ läuft |
| Playwright, Chrome DevTools | Plugin | Screenshots, Handy/Desktop, Lighthouse | ✔ läuft |
| Nano Banana | Website (Gemini-App) | Bilder, Claude schreibt den Prompt | im Browser |
| Kling | Website | Bild zu Video, Free mit Tageslimit | im Browser |

**Bewusst nicht eingerichtet:**
- Stitch-MCP, 21st-MCP, Nano-Banana-MCP: Das ist die Pro-Stufe und braucht jeweils einen eigenen Schlüssel.
- Runway, Higgsfield: Die Credits gehen über dein eigenes Konto.
- Claude SEO, Vercel: erst in Woche 3.

Einrichten, wenn du sie brauchst. Der Schlüssel kommt dann in `keys.md` in deinem Benutzerordner (außerhalb aller Projekte), nie in den Projektordner.

## 2 · Landkarte für Calmpass

| Wann | Schritt | Werkzeug (Intermediate) | Stand |
|---|---|---|---|
| W2 Di | Inhalt | BRIEF.md, Marketing-Plugin | ✅ BRIEF 1.8 |
| W2 Mi | Design-Richtung | Referenzen, Moodboard | ✅ DESIGN 2.3, Look 2.0 |
| W2 Do | Bausteine und Homepage | frontend-design | ✅ 16 Bausteine, Homepage |
| W2 Do | Keywords | Firecrawl (Pflicht), Marketing-Plugin | ✅ mit Claude-Websuche gemacht. Mit Firecrawl nachprüfen, sobald es angemeldet ist |
| **W2 Fr** | **Texte** | Copywriting, Brand Voice | ⏭ Über uns und Beweise mit den KI-Agenten, Länderseiten |
| **W2 Fr** | **Produktmotive, Bildset** | Nano Banana, Canva, Adobe | ⏭ Calmpass ist eine App: Screens im Handy-Rahmen statt Packshot. Leitbild = Hero-Foto Wat Arun |
| **W2 Fr** | **Hero-Clip** | Kling oder Canva „Video-Clip erstellen“ | ⏭ Shot-Board unten zuerst |
| **W2 Fr** | **Motion einbauen** | Taste, frontend-design, UI UX Pro Max | ⏭ nach DESIGN.md Punkt 5 |
| W2 Fr, W3 Di | Polieren | `/design-critique`, `/accessibility-review`, Playwright, Lighthouse | |
| W3 Di | Formular, CRM, Termine | HubSpot (Connector) | |
| W3 Do | SEO und GEO technisch | `/seo-audit`, Claude SEO | |
| W3 Fr | Live gehen | Netlify Drop oder Vercel | |

### Vorher entscheiden (Konflikte mit DESIGN.md)

1. **KI-Bilder:** In DESIGN.md Punkt 5 steht „keine KI-Bilder“. Ein Hero-Clip aus dem echten Wat-Arun-Foto wäre KI-Bewegtbild. Du kannst den Clip nur als Test machen, oder du änderst die Regel und kennzeichnest den Clip.
2. **Parallax:** In DESIGN.md steht „Kein Parallax“. Laut Kurs reichen 2 bis 3 Bewegungsarten pro Seite. Calmpass hat schon das Intro, das Einblenden beim Scrollen, den Kartenstapel und das Laufband. Ein Hero-Loop wäre die nächste Bewegungsart, dann besser eine andere weglassen.

## 3 · Prompt-Vorlage in Phasen (mit STOPP)

```
Lies BRIEF.md, DESIGN.md und WERKZEUGE.md.

Phase 1 · [Werkzeug, z. B. Skill copywriting]: [Aufgabe].
STOPP. Zeig mir das Ergebnis und warte.

Phase 2 · [Werkzeug, z. B. Brand Voice]: Prüf das Ergebnis gegen unsere Marke.
STOPP. Warte auf mein Okay.

Phase 3 · [Werkzeug, z. B. frontend-design]: Bau es in [Datei/Section] ein, nur aus den Bausteinen.
STOPP. Screenshot Handy (375 px) und Desktop (1280 px).

Schlägt ein Werkzeug etwas Neues vor, frag: „Sollen wir die DESIGN.md anpassen?“
```

**Feedback mit Screenshot:** Nenn die Section, häng den Screenshot an und sag konkret, was sich ändern soll.

## 4 · Shot-Board Hero-Clip (Vorlage)

| Feld | Calmpass |
|---|---|
| Startbild | Hero-Foto Wat Arun (`public/bilder/`) |
| Bewegung | genau eine, z. B. die Kamera schiebt sich langsam nach vorn. Oder das Wasser glitzert und das Boot treibt |
| Licht | wie im Leitbild: goldene Stunde, leichter Dunst |
| Dauer | 6 bis 8 Sekunden, Ende gleich Anfang (nahtlose Schleife) |
| Ohne | Text, Logo, Personen, schnelle Schnitte |
| Einbau | stumm, Standbild als Vorschau (`poster`), unter 3 MB (HandBrake). Am Handy nur das Standbild. Bei „Bewegung reduzieren“ nur das Standbild |

## 5 · Kosten und Rechte

- **Ohne Zusatz-Abo möglich:** Claude Pro, Marketing-Plugin, Firecrawl Free (1.000 Credits im Monat), Canva Pro, Adobe, Nano Banana in der Gemini-App, Kling mit Free-Credits.
- **Runway und Higgsfield:** Die Credits gehen über dein eigenes Konto. Vorher ein Ausgabenlimit setzen.
- **Schlüssel:** nie in den Chat und nie in den Projektordner. Wurde einer geteilt, beim Anbieter löschen und neu erzeugen.
- **Rechte:** keine echten Personen ohne Einverständnis, keine fremden Marken im Bild. Keine Rechtsberatung.
