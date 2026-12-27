#!/bin/bash
# bash make_v3.sh <name> <roher_kling_clip.mp4> <ausgabe_ohne_endung> [rueckseite_s=8]
# 1) Vorderseite: Kling-Clip + Overlay <name>.html (5 s)  2) Umdrehen 0,7 s  3) Rückseite back_<name>.html  4) Rückdrehen auf Bild 0
set -e
n=$1;RAW=$2;OUT=$3;BS=${4:-8};W=/tmp/v3/w_$n;mkdir -p $W
node frames.js $PWD/$n.html $W/ov 5 30 >/dev/null
ffmpeg -v error -y -i $RAW -framerate 30 -i $W/ov/o%04d.png -filter_complex "[0:v]fps=30,scale=1000:1500:force_original_aspect_ratio=increase:flags=lanczos,crop=1000:1500,setsar=1[b];[b][1:v]overlay=0:0:shortest=1,format=yuv420p[o]" -map "[o]" -an -c:v libx264 -preset slow -crf 19 -movflags +faststart -t 5 $W/front.mp4
ffmpeg -v error -y -ss 4.85 -i $W/front.mp4 -frames:v 1 -q:v 2 ${OUT}_cover.jpg
node backframes.js $n $BS 30 $W/bf
ffmpeg -v error -y -sseof -0.04 -i $W/front.mp4 -frames:v 1 -update 1 $W/last.png
ffmpeg -v error -y -i $W/front.mp4 -frames:v 1 $W/first.png
L=$(ls $W/bf | tail -1)
node flipframes.js $W/last.png $W/bf/b0000.png $W/fin 0 21
node flipframes.js $W/first.png $W/bf/$L $W/fout 180 21
ffmpeg -v error -y -i $W/front.mp4 -framerate 30 -i $W/fin/f%04d.png -framerate 30 -i $W/bf/b%04d.png -framerate 30 -i $W/fout/f%04d.png \
 -filter_complex "[0:v]fps=30,setsar=1,format=yuv420p[a];[1:v]setsar=1,format=yuv420p[b];[2:v]setsar=1,format=yuv420p[c];[3:v]setsar=1,format=yuv420p[d];[a][b][c][d]concat=n=4:v=1[o]" \
 -map "[o]" -an -c:v libx264 -preset slow -crf 20 -movflags +faststart $OUT.mp4
echo "$n $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT.mp4) $(stat -c %s $OUT.mp4) $(sha256sum $OUT.mp4|cut -c1-64)"
