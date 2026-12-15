n=$1;i=$2;out=$3
rm -rf /tmp/n2/fr_$n; node /tmp/n2/frames.js /tmp/n2/$n.html /tmp/n2/fr_$n 5 30 >/dev/null
ffmpeg -v error -y -i /tmp/n2/v/v$i.mp4 -framerate 30 -i /tmp/n2/fr_$n/o%04d.png -filter_complex "[0:v]fps=30,scale=1000:1500:force_original_aspect_ratio=increase:flags=lanczos,crop=1000:1500,setsar=1[b];[b][1:v]overlay=0:0:shortest=1,format=yuv420p[o]" -map "[o]" -an -c:v libx264 -preset slow -crf 19 -movflags +faststart -t 5 $out.mp4
ffmpeg -v error -y -ss 4.85 -i $out.mp4 -frames:v 1 -q:v 2 ${out}_cover.jpg
echo "$n $(ffprobe -v error -show_entries format=duration -of csv=p=0 $out.mp4) $(stat -c %s $out.mp4)"
