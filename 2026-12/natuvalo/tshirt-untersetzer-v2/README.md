# Natuvalo T-Shirt-Untersetzer – v2 (zwei Prüffassungen, 0 Credits)

Auftrag Christian 13.12.2026: aus v1 zwei Prüffassungen, diagonaler Zuschnitt bei ca. 8–15 s eindeutig (Endpunkte benachbarter Einschnitte am Steg, animierte Schnittlinie, Schema „So entsteht ein Streifen“). Status: zur Prüfung, nicht hochgeladen, nicht eingeplant.

- `compose2.py cfg_v2.json pin` → 1000×1500 (Pinterest-Abspann)
- `compose2.py cfg_v2.json yt` → 1000×1770 (volle Quellhöhe, Abspann nur NATUVALO), danach `scale=1080:1912,pad=1080:1920:0:4`
- Pfade sind absolute Pfade der Arbeitsumgebung; Rohmaterial = v1-Higgsfield-Ausgaben (Job-IDs in v1/prompts.md). YT-Segmente: wie v1, aber `crop=1080:1912:0:0` bzw. Nähclip `crop=720:1274:300:283`, `scale=1000:1770`.
- Export: 2-Pass libx264 1150 kbit/s.

| Datei | SHA-256 |
|---|---|
| T-Shirt-Untersetzer_v2_pinterest_1000x1500.mp4 | 9a4d28aaf63db3832c994bfa40124366dc20a0ddd0fefe4eef54d6c09f17eb0a |
| T-Shirt-Untersetzer_v2_youtube-shorts_1080x1920.mp4 | 5e61837ea6ebcb525b9e7c81cd9a98b7b79d4a73dfa586a84762fb917c54059c |
| T-Shirt-Untersetzer_v2_cover_1000x1500.jpg (ersetzt) | 65e85f5bcbb879ba6c64caf5e55c66557fa556b1ac7849cf3f02a285fd9f3981 |

Drive: Ordner 1ZfnTrbWPsIFtBAoLhMD5_-w48A5_jYsS (neben v1), Texte-Doc 1wPZljn-tDGpNjj9e6tbuXamOGkt8titEW7NQqpvLyCc, Natuvalo 02 Plan Zeilen 58/59.
| T-Shirt-Untersetzer_v2_cover-korrigiert_1000x1500.jpg (gültig: Untersetzer mit Glas + Shirt als „vorher“-Einsatz, aus Videobild 2,9 s) | e66a539d9bdcb7a0f3e91bb28d5cc6fd9bfa22a48b7680b0dbc0c81a1716c793 |

## Musikfassung (13.12., auf Wunsch Christian)
Ruhige Zupfmusik, **vollständig selbst synthetisiert** mit `musik.py` (numpy, Karplus-Strong + Sinusflächen, keine Samples, keine Fremdquellen) → keine Drittrechte. Mix: `lowpass 6k/9k, highpass 50, acompressor 2:1, loudnorm I=-20:TP=-2`. Gemessen −19,8 LUFS, Spitze −7,4 dBFS. Nur gemessen, nicht gehört. Videospur per `-c:v copy` bytegleich aus v2 übernommen; Ton AAC 80 kbit/s.

| Datei | SHA-256 |
|---|---|
| T-Shirt-Untersetzer_v2-musik_pinterest_1000x1500.mp4 | 1a1614a8e54fcbc14f31fd31a02582ae179a72365325af2446443bb4dfdf31d9 |
| T-Shirt-Untersetzer_v2-musik_youtube-shorts_1080x1920.mp4 | 0c526938346e0b5b3e2258f3f0e74181ff609712fe7ce9dcdd7fe72cc9e1ed7f |
