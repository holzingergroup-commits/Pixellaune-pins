# Rückseiten „Anleitung“ für NAT2 (16.12.2026, Christians Auftrag)

Jeder Pin: v1-Video (0–5 s) → 3D-Umdrehen (0,7 s) → gezeichnete Rückseite (6 s, Elemente erscheinen nacheinander) → Rückdrehen auf das erste Bild (0,7 s, nahtlose Schleife). 12,4 s, 1000×1500, 30 fps, stumm. 0 Credits, Rückseite ist Zeichnung (SVG/HTML), keine KI.

- `build.js` erzeugt `back_<name>.html` (Inhalt, Farben, Zeichnungen je Pin), `shot.js` Standbild.
- `make.sh <name> <NAME>`: Rückseiten-Frames (backframes.js), Umdreh-Frames (flip.html + flipframes.js), ffmpeg-Concat mit `/home/user/nat2/NAT2-<NAME>.mp4`.
- Fonts: `/tmp/n3/fonts.css` = fonts.css aus 7pins-v2 mit absoluten Pfaden.

Quellen: Sonne sun.json (c43-c45-v2), Stern stern_sim.py, Baum Penn State Extension (¼-Zoll-Scheibe ≈ 6 mm, täglich prüfen, Abruf 16.12.), Meise NABU. Ablage: Drive „v2 mit Rückseite (Anleitung) – 16.12.2026“ (1fC7OZfQeUq1s-lkExw1pablP6IFiHn59), Natuvalo 02 Plan Zeilen 80–86.
