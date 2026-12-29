# Natuvalo-Wochenpins 29.12.2026–04.01.2027 (Version v1)

Kein KI-Bildgenerator, 0 Credits. Fotos: iNaturalist, Lizenz CC0 je Foto, abgerufen am 27.12.2026 über die iNaturalist-API (`license_code: cc0`).

| Pin | Datei | Quelle |
|---|---|---|
| NAT-ATEM | NAT-ATEM-v1.mp4 (10 s, Schleife, ohne Ton) | eigene, im Code gezeichnete Szene (`atem/atem.html`) |
| NAT-NEUJAHR | NAT-NEUJAHR-v1.jpg | Löwinnen, Tansania: https://www.inaturalist.org/observations/387544869 (Foto 709668716) |
| NAT-SPUREN 1 | NAT-SPUREN-v1.jpg | Amsel, Niedersachsen: https://www.inaturalist.org/observations/69635190 (Foto 113030756) |
| NAT-SPUREN 2 | | Feldhase: https://www.inaturalist.org/observations/256647154 (Foto 460207019) |
| NAT-SPUREN 3 | | Eichhörnchen: https://www.inaturalist.org/observations/338911906 (Foto 616417549) |
| NAT-SPUREN 4 | | Reh, Immendingen: https://www.inaturalist.org/observations/104575267 (Foto 175256704) |

Artbestimmung: Hase, Eichhörnchen und Reh sind bei iNaturalist „research grade“ (mindestens zwei Bestimmungen). Die Amsel beruht nur auf der Angabe der beobachtenden Person („created by blackbirds taking off in flight“).
Bearbeitung: Zuschnitt, Kontrast und einheitliche Blautonung (`bilder.py`); beim Löwenfoto nur Zuschnitt und Verlauf nach unten.
Atemablauf (durch die Nase ein, durch den Mund aus, bis 5 zählen, nur so tief wie angenehm): https://nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress. Der NHS nennt mindestens 5 Minuten; der Pin verspricht nur eine Minute Pause, keine Wirkung.
Schriften: Fraunces, Inter (SIL OFL).

Rendern: `python3 bilder.py .`, `node shot.js spuren neujahr`, `node atem/film.js 0 250 <ordner>`, dann ffmpeg mit 25 fps.

Korrektur v2 (28.12.2026): NAT-SPUREN nennt bei Nr. 1 nur noch „Vogel (Flügelabdruck)“ statt „Amsel beim Abflug“, weil die Art nur auf der Angabe der beobachtenden Person beruht. Sonst unverändert. v1 bleibt als Datei erhalten.

Korrektur NAT-ATEM v2 (29.12.2026, nach James-Befund 04 Zeile 51): 60 s statt 10 s, sechs volle Atemzüge im Film, dazu sechs kleine Sonnen als Fortschritt und „6 Atemzüge = 1 Minute Pause“. Gleiche Szene, 0 Credits, ohne Ton. SHA-256 567c36198aeb20be4d327b778ef76b3032e3efbe426cf0b013e6ca09744a2099. Rendern: `node atem/film.js 0 1500 <ordner>` (teilbar), dann ffmpeg 25 fps, libx264, zwei Durchgänge, 890 kbit/s. v1 bleibt als Datei erhalten, ihr Quellstand liegt in der Git-Historie.
