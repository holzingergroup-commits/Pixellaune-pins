#!/bin/bash
# make.sh <name> <NAME>
n=$1;N=$2;V=/home/user/nat2/NAT2-$N.mp4;W=/tmp/n3/w_$n;mkdir -p $W
node /tmp/n3/backframes.js $n 6 30
ffmpeg -loglevel error -y -sseof -0.04 -i $V -frames:v 1 -update 1 $W/last.png
ffmpeg -loglevel error -y -i $V -frames:v 1 $W/first.png
node /tmp/n3/flipframes.js $W/last.png /tmp/n3/bf_$n/b0000.png $W/fin 0 21
node /tmp/n3/flipframes.js $W/first.png /tmp/n3/bf_$n/b0179.png $W/fout 180 21
# flip out: front face = back image at 180..360 -> face a shows back (ang 180 shows b side)... handled by order
ffmpeg -loglevel error -y -i $V -framerate 30 -i $W/fin/f%04d.png -framerate 30 -i /tmp/n3/bf_$n/b%04d.png -framerate 30 -i $W/fout/f%04d.png \
 -filter_complex "[0:v]fps=30,setsar=1,format=yuv420p[a];[1:v]setsar=1,format=yuv420p[b];[2:v]setsar=1,format=yuv420p[c];[3:v]setsar=1,format=yuv420p[d];[a][b][c][d]concat=n=4:v=1[o]" \
 -map "[o]" -an -c:v libx264 -preset slow -crf 20 -movflags +faststart /tmp/n3/out/NAT2-$N-v2.mp4
