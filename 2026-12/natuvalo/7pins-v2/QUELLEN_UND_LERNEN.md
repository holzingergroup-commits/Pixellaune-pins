# Natuvalo – 7 neue Pins v2 (Neuer Lauf 15.12.2026, Christian)

Entwürfe, nicht in Metricool, nicht eingeplant. Pro Pin eine Zeile in Natuvalo 02 Plan, Zeilen 73–79 (Kern, Erstprüfung, Texte, Quellen, KI-Kennzeichnung, Nicht-Geprüftes).
Videos (5 s, 1000×1500, 30 fps, stumm) liegen in Drive „7 neue Pins v2 …“ (11rqhCiwIOeYG3J4g7F4J3UDoBzfyRlWO) bzw. im Projektordner natuvalo-7pins-v2; hier nur Cover, Quellen und Kontaktbogen.

## Vorgehen (gut und deutlich anders als Lauf 1)
1. Pro Pin eigene Farbwelt und Schrift statt einheitlicher Beige-Vorlage: Abendrot/Indigo (Cormorant), Nachtblau/Gold (Playfair + Great Vibes), Smaragd/Gold (Fraunces), Samtgrün/Rot (Playfair kursiv), Schiefer/Bordeaux (Playfair), Blaue Stunde/Bernstein (Josefin Sans), Schneegrün/Weiß (Fraunces auf weißer Karte).
2. Heldenbild mit Higgsfield gpt_image_2_6 (1 Credit, 2:3): echte Fotostimmung, Szene trägt, Text nur Titel + max. 3 Fakten.
3. Bewegung mit Kling 4.0 Flash Bild-zu-Video (7,5 Credits je 5 s, `aspect_ratio: auto` behält 2:3): langsame Fahrt, Flamme, Lichter, Vogel. Seedance 2.5 hätte 35 Credits gekostet, Kling 4.0 (1080p) 18,75.
4. Eigene Animationsebene darüber (HTML/Canvas → transparente PNG-Frames mit Playwright `omitBackground`, ffmpeg overlay): Lichtblitz in den ersten 0,5 s als Wow-Moment, Funkeln, Text gestaffelt einblenden, bei Anleitungen die Erklärung (Wasserlinie, Schnittskizze) gezeichnet statt generiert.
5. Erstprüfung am Export mit Zeitstempel-Kontaktbogen (0/0,5/1,2/2,2/3,4/4,9 s) und 300-px-Handyansicht; letztes Bild = Cover.
Kosten: 60,5 von 140 Credits (8 Bilder, 7 Clips), keine Retakes nötig.

Rendern: `bash render.sh <name> <clipnr> <ausgabe>` (erwartet Clip /tmp/n2/v/v<nr>.mp4 aus dem Higgsfield-Job in 02 Spalte K).

## Fachquellen
- BAUM: Penn State Extension https://extension.psu.edu/caring-for-your-cut-christmas-tree (1 Quart/Zoll = 0,37 L/cm, mind. 1 Gallone, Wasser über der Stammbasis, erste Woche täglich).
- MEISE: NABU https://www.nabu.de/aktiv-werden/tieren-helfen/vogelfuetterung/meisenknoedel-und-futterglocken-selber-machen (≈1:1 Fett/Körner, Talg oder Kokosfett, schattig, keine Plastiknetze). Zapfen als Träger ist Übertragung.
- SONNE: Zeiten aus sun.json (astral/NOAA, Kassel) aus Lauf 1 (…/c43-c45-v2/sun_calc.py).
- STERN: Schnittgeometrie aus Lauf 1 (…/c43-c45-v2/stern_sim.py).
- KERZE, GESCHENK, GLAS: Inspiration, keine Fachaussage außer Kerzen-/LED-Sicherheit.

## Regeln, die in diesem Lauf ausgesetzt oder gedehnt wurden (zur Anpassung, keine Entscheidung)
1. **Natuvalo-Bildquellen „CC0 zuerst“ (Drive 01, 15.12.)**: ausgesetzt. Ein stimmiges, animierbares Heldenbild mit eigener Farbwelt ließ sich mit CC0-Fotos nicht in der nötigen Qualität und Bewegung bauen. Vorschlag: „CC0 zuerst“ nur für statische Bild-Pins; bei Bewegtbild-Pins KI-Bild zulässig, wenn Kennzeichnung und Nicht-Geprüftes in 02 stehen.
2. **NATUVALO-PINS „mit Bild-Pins statt Videos“ (Drive 01, 01.12.)**: ausgesetzt, alle 7 sind kurze Video-Pins, weil Christian ausdrücklich Wow-Effekt und hochwertige Animation wollte. Vorschlag: Format pro Pin frei (Bild oder 5-s-Video), Cover = letztes Bild.
3. **03.KERN „Verlangt die Aussage Echtheit … Simulation klar kennzeichnen“**: eingehalten, aber Grenze sichtbar. Bei Inspiration (Kerze, Glas, Geschenk) ist ein KI-Bild der Kern; bei Anleitungen (Stern, Baum) trägt die gezeichnete Ebene die Aussage und das KI-Bild nur die Stimmung. Vorschlag: diese Trennung als Regel aufnehmen („Aussage zeichnen, Stimmung generieren“).
4. **Fehlende Regel**: nichts in 01/03 verhindert die einheitliche Merkblatt-Optik. Vorschlag für 03.KERN-Prüfung (a): „Würde man das Motiv ohne Text speichern?“ und pro Lauf keine zwei Pins mit gleicher Farbwelt/Vorlage.
5. Monatsrahmen 60 Credits Natuvalo: durch Christians Sonderbudget 140 für diesen Lauf überlagert.
