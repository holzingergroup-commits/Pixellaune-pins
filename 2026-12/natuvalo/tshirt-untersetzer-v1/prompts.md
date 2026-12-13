# Prompts und Jobs (Higgsfield, Konto pixellaune.media, 13.12.2026)

Gemeinsam: Draufsicht, heller Eichentisch, weiches Fensterlicht von links, salbeigrüner meliert-Jersey, schwarze Stoffschere, grüne Garnrolle, kein Text/Logo/Wasserzeichen, Hände mit fünf Fingern.

| Datei | Job-ID | Modell | Credits |
|---|---|---|---|
| s1_stitch.png (Referenz) | daf831b1-acdd-434e-95fd-e591fc8deeff | gpt_image_2_6 2K high | 2 |
| A_shirt.png | 4237aaab-af6f-4063-8372-37ed62ad8fa8 | gpt_image_2_6 | 2 |
| B_fertig.png | 99add28d-3eaf-4815-b81d-4454eebe60b8 | gpt_image_2_6 | 2 |
| C_streifen.png | 78050f93-2857-4924-bdad-cecec4ceb8cb | gpt_image_2_6 | 2 |
| D_diagonal.png | e465ed16-8180-43e0-a90a-d5a80d1f5362 | gpt_image_2_6 | 2 |
| F_flechten.png | 6d6488eb-9f43-4624-9da1-b0992c1f6a8e | gpt_image_2_6 | 2 |
| G_spirale.png | efa41343-9a3f-43bc-967a-087101db4963 | gpt_image_2_6 | 2 |
| H_unterseite.png | 77fe285e-658d-4821-800d-96818104a5ab | gpt_image_2_6 | 2 |
| I_seite.png | fd092648-6a8a-4baa-8285-19a5b52353b6 | gpt_image_2_6 | 2 |
| v_stitch.mp4 (Test) | 587c8ff7-ed89-4c0d-b964-1db5985b978e | kling3_0 pro 5 s, sound off | 8,75 |
| v_C_schneiden.mp4 | 857cea7f-c197-4e2d-b277-fd5edeb86556 | kling3_0 | 8,75 |
| v_D_diagonal.mp4 | 7edd347e-5849-4d92-b9de-b47100d47309 | kling3_0 | 8,75 |
| v_F_flechten.mp4 | c12d78ac-ea44-4702-90d2-92a153accca3 | kling3_0 | 8,75 |
| v_G_spirale.mp4 | bc50efc8-4100-4812-9ab1-444395bc08a3 | kling3_0 | 8,75 |

Summe 61,75 (Kontostand 1.092,25 → 1.030,50).

Segmente (Quelle 1080 × 1912 → 2:3):
```
prep(){ ffmpeg -i raw/$2 -vf "trim=start=$3:duration=$4,setpts=(PTS-STARTPTS)/$5,crop=1080:1620:0:$6,scale=1000:1500:flags=lanczos,fps=30" -an -c:v libx264 -crf 12 seg/$1.mp4; }
prep cut v_C_schneiden.mp4 1.4 2.8 1 150
prep diag v_D_diagonal.mp4 0 3.2 1 150
prep braid v_F_flechten.mp4 0 2.2 1 290
prep spiral v_G_spirale.mp4 0.5 4.3 1 150
# Stich: engerer Ausschnitt, 0,75-fach
ffmpeg -i raw/v_stitch.mp4 -vf "trim=start=0:duration=3.3,setpts=(PTS-STARTPTS)/0.75,crop=720:1080:300:380,scale=1000:1500:flags=lanczos,fps=30" -an -c:v libx264 -crf 12 seg/stitch.mp4
ffmpeg -sseof -0.1 -i seg/diag.mp4 -frames:v 1 seg/diag_last.png
```
Stich-Standbild-Prompt (Auszug): Nadel mit grünem Faden geht durch den Rand der äußeren Windung in die benachbarte innere Windung; linke Hand drückt die Spirale flach.
