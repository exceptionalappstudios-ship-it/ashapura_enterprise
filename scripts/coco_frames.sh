#!/bin/bash
# usage: frames.sh <workdir> <repo>  ; expects c0.mp4..c3.mp4 in workdir
# Higgsfield sources (Seedance 2.5, 1080p, 3:4): clips 4757ece4 (ice), 3efa6790 (milk), eeb58d72 (premix), 35e0a8be (blend);
# keyframes 054569df, 4de230ee, 9c5a3671, 7a5ee37c, 7c7389fd (GPT Image 2.6).
set -e
W=$1; R=$2
cd "$W"
rm -rf raw && mkdir -p raw
# concat the 4 clips, 9 fps each (45 frames per 5s clip => 180 total)
: > list.txt
for i in 0 1 2 3; do echo "file 'c$i.mp4'" >> list.txt; done
ffmpeg -v error -y -f concat -safe 0 -i list.txt -vf "fps=9,scale=1080:-2:flags=lanczos" raw/%04d.png
N=$(ls raw | wc -l); echo "frames: $N"
OUT=$R/docs/assets/img/coco
mkdir -p "$OUT/d" "$OUT/m"
python3 -I - "$W/raw" "$OUT" <<'EOF'
import sys, os
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
files = sorted(os.listdir(src))
for i, f in enumerate(files):
    im = Image.open(os.path.join(src, f)).convert('RGB')
    for d, w, q in (('d', 720, 72), ('m', 480, 68)):
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(os.path.join(out, d, f'{i+1:04d}.webp'), quality=q, method=6)
last = Image.open(os.path.join(src, files[-1])).convert('RGB')
last.resize((720, round(last.height * 720 / last.width)), Image.LANCZOS).save(os.path.join(out, 'poster.webp'), quality=80, method=6)
print('done', len(files))
EOF
du -sh "$OUT/d" "$OUT/m"
