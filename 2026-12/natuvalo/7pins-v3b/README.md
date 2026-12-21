# NAT2 v3: Sonne, Stern, Baum, Geschenk, Meise (21.12.2026)

Founder-Entscheidung 21.12. (Karte „NAT2-Pins als Wochenpaket“): die übrigen fünf NAT2-Pins auf den Stand von GLAS v3 bringen, 0 Credits, keine neue KI-Generierung.
Werkzeug = `7pins-v3` (Branch claude/project-thread-5j510t); hier ergänzt um `pins3` in `build.js` und angepasste Vorderseiten-Overlays.

Geändert gegenüber v2 (je Pin):
- KI-Kennzeichnung vorne 26 px auf dunkler Pille („KI-generiert“, Sonne „Bild KI-generiert“), vorher 14–15 px.
- Kleine Vorderseiten-Texte vergrößert (Zeitmarken, Liste, Hinweise 25–31 px); Stern: Fließtext gekürzt, verweist auf die Rückseite.
- Rückseite: Schritte 46 px, kürzer, alle nach ca. 1 s sichtbar, Rückseite 8 s (Anleitung vollständig lesbar ca. 6,9–13,7 s), Kennzeichnung „Zeichnung · Vorderseite KI-generiert“.
- Baum: Rückseite ohne „verschließt sich“ (nicht durch Penn State belegt), Pin-Text ebenso angepasst.

Rendern: Kling-Rohclips (Higgsfield-Jobs 3e119699… Sonne, 8da94546… Stern, e7c1a998… Baum, 15378bd3… Geschenk, f62e51dc… Meise) per job_display rawUrl laden nach `raw/<name>.mp4`;
`ln -s ../7pins-v2/fonts fonts` (Schriften aus Branch claude/project-thread-ubwowb), `../c43-c45-v2/sun.json` wird von build.js gelesen; `node build.js`; `bash make_v3.sh <name> raw/<name>.mp4 <ausgabe>`.

Ablage: Drive 1fC7OZfQeUq1s-lkExw1pablP6IFiHn59, Natuvalo 02 Plan Zeilen 89–93.
