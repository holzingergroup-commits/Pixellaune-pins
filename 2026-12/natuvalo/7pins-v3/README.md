# NAT2-GLAS v3 und NAT2-KERZE v3 (18.12.2026, Christians Auftrag)

Gezielte Korrekturen an den v2-Fassungen, keine neuen Motive, 0 Credits, keine neue KI-Generierung.
Die rohen Kling-Clips aus v1 (Higgsfield-Jobs c1c9a5b0… Glas, 473cc3d1… Kerze) wurden nur heruntergeladen.
Reproduktion geprüft: v1-Render aus dem Roh-Clip ist bitgleich mit dem v1-Export (PSNR inf).

Aufbau 14,4 s, 1000×1500, 30 fps, stumm: Vorderseite 5 s → Umdrehen 0,7 s → Rückseite 8 s (alle 4 Schritte ab 1,2 s sichtbar) → Rückdrehen 0,7 s auf Bild 0.

- `glas.html`, `kerze.html`: Vorderseiten-Overlay (größere Liste/Chips, KI-Kennzeichnung „KI-generiert“ 26 px auf dunkler Pille).
- `build.js`: erzeugt `back_glas.html`, `back_kerze.html` (Schritte 46 px, kürzer; Glas ohne Kabel/Akku außen, Batteriefach im Glas wie im Bild).
- `make_v3.sh <name> <rohclip.mp4> <ausgabe>`: rendert alles; `shot.js` Standbild der Rückseite.
- Schriften: `fonts/` und `fonts.css` aus `../7pins-v2` (vor dem Rendern `ln -s ../7pins-v2/fonts fonts`).

Ablage: Drive „v2 mit Rückseite (Anleitung)“ (1fC7OZfQeUq1s-lkExw1pablP6IFiHn59), Natuvalo 02 Plan Zeilen 87 (GLAS v3) und 88 (KERZE v3).
KERZE v3 ist „zur Prüfung, nicht veröffentlichungsreif“: Aufbau mit offener Flamme nicht praktisch geprüft.
