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
