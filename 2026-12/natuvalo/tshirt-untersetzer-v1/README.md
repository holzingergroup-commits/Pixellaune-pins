# Natuvalo · T-Shirt-Untersetzer · v1 (NAT-VID-TSU)

Video-Pin 2:3 (1000 × 1500, 44 s, ohne Ton), **KI-Visualisierung**, zur Prüfung, nicht eingeplant.
Fachliche Ablage und Übergabe: Drive Natuvalo › Fotogeschenke & DIY-Pins › Medien › [T-Shirt-Untersetzer – v1](https://drive.google.com/drive/folders/1ZfnTrbWPsIFtBAoLhMD5_-w48A5_jYsS) (Übergabenotiz dort). Hier liegen nur die Produktionsquellen.

## Ablauf
1. Standbilder (Higgsfield GPT Image 2.6, 9:16, 2K, high) mit dem Stich-Standbild `daf831b1…` als Referenz für Tisch, Stoff und Werkzeug. Job-IDs und Prompts: `prompts.md`.
2. Clips (Kling 3.0 pro, 5 s, ohne Ton) aus den Standbildern als Startbild.
3. Segmente zuschneiden (ffmpeg, Befehle in `prompts.md`), dann `python3 compose.py cfg_v1.json` (erwartet `raw/`, `seg/`, `fonts/DMSerifDisplay-Regular.ttf`, Inter aus dem System).
4. Drive-Master: Zwei-Pass-Kodierung 1,15 Mbit/s, weil der Drive-Connector nur ca. 7 MB annimmt.

## Erkenntnisse
- KI-Handbewegungen bei Feinmotorik (Flechtwechsel, Nadel durchziehen) brechen nach 2–3 s weg. Nur den plausiblen Anfang nutzen und den Rest als gezeichnete Erklärung zeigen.
- Ein gemeinsames Referenzbild hält Stofffarbe, Tisch und Werkzeug über alle Einstellungen konstant.
- 61,75 Credits für 44 s (9 Standbilder, 5 Clips).
