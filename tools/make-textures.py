#!/usr/bin/env python3
"""Draw the board's textures (cork and paper grain) as small tiling PNGs. Made here, so CC0.

  python3 tools/make-textures.py
"""
import os, random
from PIL import Image, ImageDraw, ImageFilter

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
rnd = random.Random(7)


def wrap_blur(im, r):
    """Blur a tile as if it repeated on every side, so the result still tiles."""
    w, h = im.size
    big = Image.new(im.mode, (w * 3, h * 3))
    for i in range(3):
        for j in range(3): big.paste(im, (i * w, j * h))
    return big.filter(ImageFilter.GaussianBlur(r)).crop((w, h, 2 * w, 2 * h))


def cork(size=512):
    im = Image.new('RGB', (size, size), (176, 128, 80))
    d = ImageDraw.Draw(im)
    # broad mottling
    for _ in range(260):
        x, y, r = rnd.uniform(0, size), rnd.uniform(0, size), rnd.uniform(18, 60)
        c = rnd.choice([(160, 112, 66), (190, 142, 92), (168, 120, 72), (184, 136, 84)])
        for ox in (-size, 0, size):
            for oy in (-size, 0, size):
                d.ellipse((x + ox - r, y + oy - r, x + ox + r, y + oy + r), fill=c)
    im = wrap_blur(im, 14)
    d = ImageDraw.Draw(im)
    # granules: the little crumbs cork is pressed from
    for _ in range(9000):
        x, y = rnd.uniform(0, size), rnd.uniform(0, size)
        rx, ry = rnd.uniform(0.6, 2.6), rnd.uniform(0.6, 2.2)
        t = rnd.random()
        if t < 0.42: c = (rnd.randint(96, 124), rnd.randint(60, 80), rnd.randint(32, 46))
        elif t < 0.8: c = (rnd.randint(196, 222), rnd.randint(150, 172), rnd.randint(98, 118))
        else: c = (rnd.randint(138, 150), rnd.randint(92, 104), rnd.randint(54, 64))
        for ox in (-size, 0, size):
            for oy in (-size, 0, size):
                if -4 < x + ox < size + 4 and -4 < y + oy < size + 4:
                    d.ellipse((x + ox - rx, y + oy - ry, x + ox + rx, y + oy + ry), fill=c)
    im = wrap_blur(im, 0.6)
    # a few dark pits
    d = ImageDraw.Draw(im)
    for _ in range(500):
        x, y, r = rnd.uniform(0, size), rnd.uniform(0, size), rnd.uniform(0.6, 1.6)
        d.ellipse((x - r, y - r, x + r, y + r), fill=(70, 44, 24))
    im.save(os.path.join(OUT, 'cork.jpg'), quality=82)


def grain(size=256):
    """Paper fibre: a translucent brown speckle to lay over any paper colour."""
    im = Image.effect_noise((size, size), 40).convert('L')
    im = wrap_blur(im, 0.8)
    a = im.point(lambda v: max(0, min(255, int((v - 128) * 1.6 + 20))))
    out = Image.new('RGBA', (size, size), (90, 64, 30, 0))
    out.putalpha(a.point(lambda v: v // 5))
    d = ImageDraw.Draw(out)
    for _ in range(40):  # fibres
        x, y = rnd.uniform(0, size), rnd.uniform(0, size)
        L, ang = rnd.uniform(4, 14), rnd.uniform(0, 6.28)
        import math
        d.line((x, y, x + L * math.cos(ang), y + L * math.sin(ang)), fill=(90, 64, 30, 26), width=1)
    out.save(os.path.join(OUT, 'grain.png'), optimize=True)


cork()
grain()
print('ok')
