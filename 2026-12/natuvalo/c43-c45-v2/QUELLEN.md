# Natuvalo C43 v2 + C45 v2 – Quellen und Prüfnotiz (15.12.2026, Claude)

Auftrag: Christian 15.12.2026 (eigener Produktionsauftrag, Briefings Natuvalo 04 „Prüfungen“ Z. 26/27, Drive 01 `03.KERN`).
Alte Entwürfe C42–C48 bleiben gesperrt und unverändert. Nichts in Metricool, nichts eingeplant.

## Bildrechte
- Beide Motive sind **eigene, programmatisch gezeichnete Grafiken** (HTML/Canvas/SVG, Render mit Playwright/Chromium, Video mit ffmpeg). Keine Fotos, keine Fremdbilder, **keine KI-Generierung**, 0 Credits.
- Schriften: DM Serif Display (SIL OFL, Google Fonts), Inter (SIL OFL, Systempaket fonts-inter).
- Die „Fotos“ im Leporello sind gezeichnete Platzhalter-Szenen, keine echten Bilder.

## C43 Foto-Leporello – Maße (abgeleitet, nicht gemessen)
- A4 = 210 × 297 mm (ISO 216). Längs halbiert → Streifen 297 × 105 mm.
- 4 Felder: 297 / 4 = 74,25 mm → Feld 74,25 × 105 mm = A7 (74 × 105 mm, ISO 216).
- Fotofeld 60 × 90 mm: Rand je Seite 7,1 mm bzw. 7,5 mm. Ein 10 × 15-cm-Abzug lässt sich auf 6 × 9 cm zuschneiden (beide Seiten kleiner).
- Zusammengelegt 74 × 105 mm; C6-Umschlag 114 × 162 mm (ISO 269) → 40 bzw. 57 mm Reserve. **Dicke (4 Lagen Karton) nicht gemessen.**
- Falzfolge Tal–Berg–Tal (von der Fotoseite): ergibt ein stehendes Zickzack mit allen Fotos zur selben Seite. In der Animation geometrisch korrekt modelliert (Knick 1 und 3 hinten, Knick 2 vorn).
- Nicht geprüft: echtes Muster (Kartonstärke, Stand, Kleber), echter Umschlag.

## C45 Weihnachtstisch – Maße (Beispiel, abgeleitet, nicht gemessen)
- Richtwert Platz pro Person 60 cm breit × 40 cm tief: https://bau.net/text/220807-esstisch-planung (Abruf 15.12.2026; Seite nennt keine Norm).
- Beispiel 90 cm Tischtiefe = 40 + 10 + 40 cm Mitte: https://www.hausjournal.net/esstisch-platz-pro-person (Abruf 15.12.2026).
- Annahmen Claude: Speiseteller Ø 27 cm, ca. 2 cm Abstand zur Kante → kompaktes Gedeck ≈ 30 cm tief, wenn Glas neben dem Messer steht und der Brotteller entfällt. Glas Ø 8 cm passt in die 60 cm Gedeckbreite (Teller 27 + Besteck + Glas, Rand 3 cm).
- 90 − 2 × 30 = 30 cm Mitte; Platte 35 × 25 cm längs (25 < 30), Schüsseln Ø 18 cm.
- Draufsichten maßstäblich (Vorher 3,3 px/cm, Nachher 4,9 px/cm). Tisch 160 × 90 cm, 4 Gedecke, Stirnseiten je 20 cm.
- Nicht geprüft: echter gedeckter Tisch, echtes Geschirr. Die Grafik ist kein Messnachweis; der Pin fordert zum Nachmessen auf.

## Dateien (SHA-256)
- C43-v2_foto-leporello_falten_1000x1500.mp4 — a677a13f595aada2b4469ef56f8af70fc3e6e4067d3522c6deddb51eedeaaa87 (10 s, 30 fps, H.264, stumm)
- C43-v2_foto-leporello_cover_1000x1500.jpg — 66fa96baef16f2d192d25138a190edb47b619de6aa99964bf5df2f743248d23f (Bild bei 6,5 s)
- C45-v2_weihnachtstisch_draufsicht_1000x1500.jpg — 7e10d3cc70b9fe60dc494d7d6294ba2164fdc67f4c32798c0deb5eb7f7d523a7

## Rendern
`node shot.js <abs. Pfad c45-weihnachtstisch.html> out.png` · `node frames.js <abs. Pfad c43-leporello.html> frames/ 10 30` dann
`ffmpeg -framerate 30 -i frames/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 20 -preset slow -movflags +faststart -an out.mp4`

---

# Fünf weitere neue Pins (Auftrag 7 neue Pins, 15.12.2026)

Alle Entwürfe, nicht in Metricool, nicht eingeplant. Prüfbefund und Texte je Pin in Natuvalo 02 Plan, Zeilen 68–72.

| Pin | Quelle (HTML) | Bild | SHA-256 | 02-Zeile |
|---|---|---|---|---|
| NAT-BAUM v1 | nat-baum.html | NAT-BAUM-v1_christbaum-wasser_1000x1500.jpg | 91c788c1d4ef17f412226676145dae841871282526dd5c8e7d070c8f25755304 | 68 |
| NAT-PAPIER v1 | nat-papier.html | NAT-PAPIER-v1_geschenkpapier-zuschneiden_1000x1500.jpg | 1d2ea8681d25b2f6299dbeb40011e22e82b7a87da378e9e2cb3a3a32f03539c6 | 69 |
| NAT-SONNE v1 | nat-sonne.html (+ sun.json, bg_sonnenwende.png) | NAT-SONNE-v1_kuerzester-tag_1000x1500.jpg | 938516c7d76f51afdbbaa08f4df24f53a16fd4ad2b48f5771c2476123eafd1cc | 70 |
| NAT-STERN v1 | nat-stern.html (+ stern_sim.py) | NAT-STERN-v1_papierstern-falten-schneiden_1000x1500.jpg | 7d8f93c2ff4f8ed4505283308f21f0fac6270e126774dfc527c3068f1e5bf8c5 | 71 |
| NAT-KEKSE v1 | nat-kekse.html | NAT-KEKSE-v1_plaetzchen-lagern_1000x1500.jpg | aef45e09995f10b6c233b883034ce3d41cfb7ff2e4a8564384f0965304714376 | 72 |

## Rechte und KI
- BAUM, PAPIER, STERN, KEKSE: eigene programmatische Grafiken, keine Fotos, keine KI, 0 Credits.
- SONNE: Hintergrund KI-generiert (Higgsfield gpt_image_2_6, Job 42093cb4-c3c0-4730-96f3-0fa2d0a5c422, Original-SHA-256 8acdb58599519d3e49e78e6b61f7066df6a2889d0eb8bb1b214b70ba9a861599, Datei bg_sonnenwende.png), 2 Credits (1 Variante verworfen: c6c3eb2a-d032-4369-99a1-e0448a9a30ba). Hinweis „Hintergrund: KI-Bild“ im Motiv; Pinterest isAiGenerated=true. Diagramm eigene Grafik.

## Fachquellen und Herleitungen
- BAUM: Penn State Extension https://extension.psu.edu/caring-for-your-cut-christmas-tree · MSU Extension https://canr.msu.edu/news/water_is_the_essential_ingredient_in_keeping_your_farm_grown_christmas_tree. 1 Quart (0,946 L) je Zoll (2,54 cm) = 0,37 L/cm → 6/8/10/12 cm = 2,2/3,0/3,7/4,5 L.
- PAPIER: eigene Geometrie. Umfang 2 × (B + H) + 3 cm Überlappung (Erfahrungswert), Länge L + H (je Ende H/2).
- SONNE: `python3 sun_calc.py` (astral 3.2, NOAA) erzeugt sun.json für Kassel 51,3127 N 9,4797 E; reproduziert byte-gleich.
- STERN: `python3 stern_sim.py` faltet ein 20 × 20-Quadrat dreimal, schneidet laut Markierung (5 cm Faltkante, 5 cm Diagonale, Spitze 4,1 cm = tan 22,5° × 10 cm) und prüft per Punkt-in-Polygon: 8 Spitzen bei 22,5° + k · 45°.
- KEKSE: Öko-Test https://www.oekotest.de/essen-trinken/Weihnachtsplaetzchen-lagern-Wie-Sie-Butterplaetzchen-Lebkuchen-Co-am-besten-aufbewahren_13373_1.html · ZDFheute https://www.zdfheute.de/ratgeber/plaetzchen-aufbewahren-weihnachten-weihnachtsplaetzchen-100.html (Abruf 15.12.2026). Haltbarkeiten als „ca.“.
- Verworfen: Orangenscheiben trocknen (Quellen zu dünn, Ergebnis nicht belegbar).

Rendern: `node shot.js <abs. Pfad nat-xxx.html> out.jpg` (common.css + fonts/ im selben Ordner).
