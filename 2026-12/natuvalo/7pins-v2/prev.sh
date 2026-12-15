# prev.sh name video t bgscale
n=$1;v=$2;t=$3
node /tmp/n2/ov.js /tmp/n2/$n.html /tmp/n2/ov_$n.png $t
ffmpeg -v error -y -ss $t -i $v -frames:v 1 -vf "scale=1000:1500:force_original_aspect_ratio=increase,crop=1000:1500" /tmp/n2/bg_$n.png
python3 -c "
from PIL import Image
b=Image.open('/tmp/n2/bg_$n.png').convert('RGBA');o=Image.open('/tmp/n2/ov_$n.png').convert('RGBA')
b.alpha_composite(o);b=b.convert('RGB');b.save('/tmp/n2/prev_$n.jpg',quality=88);b.resize((300,450)).save('/tmp/n2/prev300_$n.jpg')"
