#!/bin/bash
# Build the hero scroll film frames from four Higgsfield clips (c0..c3.mp4 in <workdir>).
# Higgsfield sources (Seedance 2.5, 1080p, 16:9): burst 26935bf9, ribbon 9193b488, splash 8e6bed1b, settle fd048f2a;
# keyframes 2f16479d (mound), 30369fae (cloud), 1686e91a (ribbon), efba8a76 (splash) by GPT Image 2.6.
# The real Cold Coco pouch is layered on top in HTML, so the label is never AI-generated.
# usage: scripts/hero_frames.sh <workdir> <repo>
set -e
W=$1; R=$2
cd "$W"
rm -rf raw && mkdir -p raw
: > list.txt
for i in 0 1 2 3; do echo "file 'c$i.mp4'" >> list.txt; done
ffmpeg -v error -y -f concat -safe 0 -i list.txt -vf "fps=9,scale=1920:-2:flags=lanczos" raw/%04d.png
OUT=$R/docs/assets/img/hero
rm -rf "$OUT" && mkdir -p "$OUT/d" "$OUT/m"
python3 -I - "$W/raw" "$OUT" <<'EOF'
import sys, os
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
files = sorted(os.listdir(src))
for i, f in enumerate(files):
    im = Image.open(os.path.join(src, f)).convert('RGB')
    W, H = im.size
    im.resize((1280, round(H * 1280 / W)), Image.LANCZOS).save(os.path.join(out, 'd', f'{i+1:04d}.webp'), quality=70, method=6)
    cw = round(H * 0.6); cx = round(W * 0.6)  # portrait crop around the pack
    crop = im.crop((cx - cw // 2, 0, cx + cw // 2, H))
    crop.resize((540, 900), Image.LANCZOS).save(os.path.join(out, 'm', f'{i+1:04d}.webp'), quality=68, method=6)
first = Image.open(os.path.join(src, files[0])).convert('RGB')
first.resize((1600, round(first.height * 1600 / first.width)), Image.LANCZOS).save(os.path.join(out, 'poster.webp'), quality=78, method=6)
print('done', len(files))
EOF
du -sh "$OUT/d" "$OUT/m"
