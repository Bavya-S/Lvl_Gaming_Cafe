#!/usr/bin/env python3
"""Create the optimised images the site expects from your ORIGINAL game artwork.

Usage (from the project root, with Pillow installed:  pip install pillow):
    python3 tools/optimize_images.py "assets/games/My New Game.jpg"
    python3 tools/optimize_images.py "assets/games/My New Game.jpg" --poster 0.55   # focal point x (0..1) for the 2:3 poster crop

Outputs
  assets/games/web/<slug>-640.webp, -1280.webp   used by the Games page cards and the game modal
  assets/games/poster/<slug>-360.webp, -540.webp  (only with --poster)  used by the home page Most Played rail
<slug> = lowercase file name, non-letters/digits → "-"   (e.g. "My New Game.jpg" → my-new-game)
"""
import os, re, sys
from PIL import Image

def slug(p): return re.sub(r'[^a-z0-9]+', '-', os.path.splitext(os.path.basename(p))[0].lower()).strip('-')

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args: print(__doc__); return
    fx = None
    if '--poster' in sys.argv:
        i = sys.argv.index('--poster'); fx = float(sys.argv[i + 1]); args = [a for a in args if a != sys.argv[i + 1]]
    os.makedirs('assets/games/web', exist_ok=True); os.makedirs('assets/games/poster', exist_ok=True)
    for src in args:
        im = Image.open(src).convert('RGB'); s = slug(src)
        for w in (640, 1280):
            t = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            t.save(f'assets/games/web/{s}-{w}.webp', 'WEBP', quality=76, method=5)
        if fx is not None:
            W, H = im.size; pw = round(H * 2 / 3); x = min(max(round(fx * W - pw / 2), 0), W - pw)
            c = im.crop((x, 0, x + pw, H))
            for w in (360, 540): c.resize((w, round(w * 1.5)), Image.LANCZOS).save(f'assets/games/poster/{s}-{w}.webp', 'WEBP', quality=72, method=6)
        print('done:', src, '→', s)

if __name__ == '__main__': main()
