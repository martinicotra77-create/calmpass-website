# Bildset · KI-Bilder und Clips für die Calmpass-Website

Kurs Woche 3, Tag 2, Schritt 3 „Bildwelt“ (08.12.2026). Regel in DESIGN.md Punkt 5: KI-Bilder und Clips sind erlaubt, wenn sie wie echte Fotos wirken und zum Look passen.

> **Stand 08.12.2026:** Welle 1 und 2 sind generiert und eingebaut (Liste in DESIGN.md Punkt 5 „KI-Bilder“). Welle 3 entfällt, die Länderseiten haben Pexels-Clips. Kein Hero-Clip, der Hero bleibt Standbild.

**So gehst du vor:**

1. **Bilder in Nano Banana** (Gemini-App, „Bild erstellen“). Prompt auf Englisch einfügen = **Stil-Block + Motiv** + Negativ-Block. Format wie angegeben, **höchste Auflösung, die das Tool anbietet** (Ziel mind. 2560 px breit).
2. **Erst das Leitbild (Nr. 1)**. Gefällt es dir, hängst du es bei allen weiteren Bildern als Referenzbild an und schreibst dazu: *„Match the light, colors and mood of the attached image.“* So sieht alles aus einem Guss aus.
3. **Check nach jedem Bild:** Wirkt es wie ein echtes Foto? Ist links Platz für Text? Kein Text, kein Logo, keine Gesichter? Keine verbogenen Gebäude? Wenn nicht, einfach neu generieren.
4. **Speichern** mit genau dem Dateinamen aus der Tabelle in `capstone-website/bilder-roh/` (Ordner liegt schon da). Ich prüfe, schneide zu, komprimiere fürs Web und baue sie ein.
5. **Clip in Kling** (oder Runway): Bild-zu-Video mit dem fertigen Bild, Prompt unten.

## Stil-Block (bei jedem Bild vorne einfügen)

```
Cinematic travel photograph that looks completely real, shot on a full-frame
camera with a 35 mm lens at eye level. Soft golden-hour or early-morning light,
a little haze in the air, calm and spacious mood: the feeling of having
arrived, relaxed, not rushed. True-to-life colors with deep navy and petrol-blue
shadows, soft aqua tones in water and sky, and one warm golden accent in the
light. Fine natural film grain, gentle contrast, not oversaturated.
Composition: the main subject sits in the right third, the left half stays calm
and empty (sky, water, mist) so white text can be placed there.
No people in the foreground.
```

## Negativ-Block (bei jedem Bild hinten einfügen)

```
Avoid: stock-photo look, AI look, plastic textures, glowing edges, HDR,
oversaturated colors, text, letters, signs, logos, watermarks, brand names,
recognizable faces, crowds, tourists, selfies, distorted architecture,
warped horizons, fantasy elements, extra objects floating in the sky.
```

## Welle 1 · Leitbild, Clip und die großen Flächen

| Nr. | Datei                    | Format     | Wo auf der Website                                                                     | Motiv (nach dem Stil-Block einfügen)                                                                                                                                                                                                                                                                                              |
| --- | ------------------------ | ---------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `hero-bangkok.png`       | 16:9       | **Leitbild.** Hero Startseite, Vorschaubild beim Teilen                                | `A calm river at golden hour in Bangkok, the silhouette of a temple spire in Wat Arun style on the far bank, small and placed in the right third. Still water with soft reflections, one empty traditional long-tail boat drifting near the bank. Sky fading from warm orange and rosé at the horizon into deep blue at the top.` |
| 2   | `fotoband-malediven.png` | 21:9       | Foto-Band Startseite („Weniger Tabs. Mehr Vorfreude.“), Schluss-Band aller Seiten, 404 | `A long wooden jetty leading out over perfectly still turquoise lagoon water in the Maldives at sunrise, the jetty starts at the bottom right and runs toward the horizon. Pale golden sky, soft mist on the water, vast empty space on the left.`                                                                                |
| 3   | `kopf-phuket.png`        | 16:9       | Kopf „So funktioniert's“ (/angebot), Landingpage Last-Minute, Länderseite Thailand     | `A quiet bay near Phuket in the early morning, two empty long-tail boats anchored in calm emerald water in the right third, limestone karst islands softly fading into the haze behind them. Soft warm morning light.`                                                                                                            |
| 4   | `app-hintergrund.png`    | 3:4 (hoch) | Hintergrund im Handy-Einblick auf /angebot                                             | `Vertical view of the same Bangkok river scene at golden hour: temple spire silhouette in the upper third, still water with long reflections below, a lot of calm sky. Simple and quiet, works as a phone wallpaper.`                                                                                                             |

### Clip zum Hero (Kling oder Runway, Bild-zu-Video)

**Erst entscheiden:** Clip oder Standbild? Meine Empfehlung: **Clip**. Das Wasser und das Licht im Leitbild leben von leiser Bewegung, und der Text bleibt auf dem Navy-Verlauf gut lesbar. Am Handy und bei „Bewegung reduzieren“ zeigen wir sowieso das Standbild.

- **Startbild:** `hero-bangkok.png`. Falls Kling ein **End-Bild** anbietet, dasselbe Bild nehmen, dann ist das Ende gleich dem Anfang und der Clip läuft ohne Sprung in Schleife.
- **Länge:** 6–8 Sekunden (in Kling 5 oder 10 s, dann nehmen wir 10 s und kürzen). Auflösung 1080p.
- **Speichern als:** `hero-bangkok-clip.mp4` in `bilder-roh/`. Ich verkleinere ihn auf unter 3 MB, ohne Ton.

```
Static camera, locked-off tripod shot, no zoom, no pan. Only one gentle motion:
the river water shimmers and flows slowly, soft reflections ripple, the empty
long-tail boat rocks very slightly. Light haze drifts slowly. The temple
silhouette, sky and horizon stay completely still. Golden-hour light stays
constant, calm and realistic. The last frame matches the first frame for a
seamless loop. No people, no text, no logo, no camera shake.
```

Optional zweiter Clip für das Foto-Band: Startbild `fotoband-malediven.png`, gleicher Prompt, aber *„the lagoon water ripples gently, mist drifts slowly over the water, the jetty stays still“*. Speichern als `fotoband-malediven-clip.mp4`.

## Welle 2 · Köpfe der Unterseiten

| Nr. | Datei | Format | Wo | Motiv |
|---|---|---|---|---|
| 5 | `kopf-fuji.png` | 16:9 | Länder-Check-Übersicht, Landingpage Frühplaner, Länderseite Japan | `Mount Fuji at dawn seen across a perfectly still lake, the snow-capped cone in the right third, pale pink and blue sky, light mist over the water, a few bare branches in the far right corner.` |
| 6 | `kopf-teefelder.png` | 16:9 | Gratis-Check, Länderseite Sri Lanka | `Rolling green tea plantation hills in Sri Lanka at sunrise, soft mist lying in the valleys, rows of tea bushes leading into the right third, a single shade tree on a hill, warm light touching the hilltops.` |
| 7 | `kopf-halong.png` | 16:9 | Kontakt, Länderseite Vietnam | `Ha Long Bay in Vietnam in the early morning, limestone islands rising from calm jade water in the right third, one traditional junk boat with folded sails far away, layers of soft haze.` |
| 8 | `kopf-reisterrassen.png` | 16:9 | Danke-Seite, Länderseite Indonesien (Bali) | `Bali rice terraces at sunrise, curved green terraces filled with still water reflecting the sky, palm trees in the right third, soft morning mist in the valley.` |
| 9 | `kopf-mauritius.png` | 16:9 | Über uns (Calmpass ist auf einer Reise nach Mauritius entstanden) | `The Le Morne mountain in Mauritius seen across a calm turquoise lagoon at golden hour, the mountain in the right third, white sand edge at the bottom, gentle clouds.` |
| 10 | `kopf-gate.png` | 16:9 | Welcher Typ bist du? | `View through a large airport window at dawn, an airplane parked on the apron in the right third, soft orange sunrise on the horizon, empty quiet gate area, clean modern architecture softly out of focus in the foreground.` |

## Welle 3 · Länderseiten (je 16:9)

Thailand, Japan, Sri Lanka, Vietnam, Indonesien und Malediven haben schon ein Bild aus Welle 1 oder 2.

| Nr. | Datei | Land | Motiv |
|---|---|---|---|
| 11 | `land-usa.png` | USA | `The Pacific coastline at Big Sur, California, at golden hour, a winding coastal road and cliffs in the right third, calm ocean and soft sea fog.` |
| 12 | `land-mexiko.png` | Mexiko | `Ancient Maya ruins of Tulum on a cliff above a calm turquoise Caribbean sea at sunrise, ruins in the right third, empty beach below.` |
| 13 | `land-kenia.png` | Kenia | `The Maasai Mara savanna at golden hour, a single acacia tree in the right third, a few elephants far in the distance, warm grass and wide sky.` |
| 14 | `land-dominikanische-republik.png` | Dominikanische Republik | `A quiet Caribbean beach in the Dominican Republic in the early morning, leaning coconut palms in the right third, calm turquoise water, soft light.` |
| 15 | `land-tansania.png` | Tansania (Sansibar) | `A traditional wooden dhow sailing boat on calm water off Zanzibar at sunset, the boat in the right third, warm sky reflected on the sea.` |
| 16 | `land-suedafrika.png` | Südafrika | `Table Mountain in Cape Town seen from Bloubergstrand across calm water at dawn, flat-topped mountain in the right third, soft pink sky.` |
| 17 | `land-australien.png` | Australien | `Uluru in the Australian outback at dusk, the red rock in the right third, wide desert plain with low shrubs, deep blue evening sky.` |
| 18 | `land-indien.png` | Indien | `The Taj Mahal at dawn seen from across the Yamuna river, soft mist over the water, the monument small in the right third, pale golden light.` |
| 19 | `land-peru.png` | Peru | `Machu Picchu in the early morning with clouds drifting around the mountain peaks, the ruins and Huayna Picchu in the right third, soft light.` |

## Nach dem Generieren

- Alles in `capstone-website/bilder-roh/` legen und mir sagen, welche Welle fertig ist.
- Ich prüfe jedes Bild gegen Leitbild und DESIGN.md, schneide auf die Formate zu, mache Web-Fassungen (WebP + JPEG, Köpfe 2560 px, Handy-Fassung 1200 px) und baue sie ein.

- Credits im Tool prüfen und ein Ausgabenlimit setzen.
