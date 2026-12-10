"""Convert generated brand imagery into web-ready files in docs/assets/img/scenes/.

Usage: python3 scripts/ingest_scenes.py <name>=<path> [<name>=<path> ...]

Names:
  glass-cold-coco, glass-coffee-frappe, glass-vanilla-frappe, glass-hot-chocolate
      transparent cut-outs -> <name>-480.webp, <name>-900.webp
  hero-splash, step-1, step-2, step-3, cafe, macro, lineup, chocolate-pieces
      photos -> <name>-800.webp, <name>-1600.webp
  hero-loop
      video -> hero-loop.mp4 (H.264, 1280w, muted)
Then run: node scripts/build.mjs
"""
import subprocess
import sys
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / 'docs' / 'assets' / 'img' / 'scenes'
OUT.mkdir(parents=True, exist_ok=True)


def save(im, name, width):
    h = round(im.height * width / im.width)
    im.resize((width, h), Image.LANCZOS).save(OUT / f'{name}-{width}.webp', quality=84, method=6)


for arg in sys.argv[1:]:
    name, src = arg.split('=', 1)
    if name == 'hero-loop':
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-an', '-vf', 'scale=1280:-2', '-c:v', 'libx264',
                        '-crf', '25', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
                        str(OUT / 'hero-loop.mp4')], check=True)
        print('video ok')
        continue
    im = Image.open(src)
    if name.startswith('glass-') or name == 'chocolate-pieces':
        im = im.convert('RGBA')
        im = im.crop(im.getbbox())
        for w in (480, 900):
            save(im, name, w)
    else:
        im = im.convert('RGB')
        for w in (800, 1600):
            save(im, name, w)
    print(name, 'ok')
