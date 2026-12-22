#!/usr/bin/env python3
"""Bright 'Blockman Go' style texture pack generator.

Reads block keys + base colours from blockman/index.html and writes 32x32 PNGs
into blockman/textures/. Natural blocks get vivid noise/patterns, crafted and
gem blocks get the chunky inset-panel bevel seen in the reference sheet.
"""
import colorsys, os, random, re
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HTML = os.path.join(ROOT, 'blockman', 'index.html')
OUT = os.path.join(ROOT, 'blockman', 'textures')
S = 32
random.seed(7)

src = open(HTML).read()
blocks = {}
for m in re.finditer(r"(\w+):\s*\{id:(\d+),\s*name:'[^']*',\s*color:0x([0-9a-fA-F]{6})", src):
    blocks[m.group(1)] = (int(m.group(3), 16), int(m.group(2)))


def vivid(hexv, s_mul=1.05, v_mul=0.95):
    r, g, b = (hexv >> 16 & 255) / 255, (hexv >> 8 & 255) / 255, (hexv & 255) / 255
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    s = min(1.0, s * s_mul)
    v = min(1.0, v * v_mul)
    r, g, b = colorsys.hsv_to_rgb(h, s, v)
    return (int(r * 255), int(g * 255), int(b * 255))


def shade(c, f):
    return tuple(max(0, min(255, int(x * f))) for x in c)


def noise(im, c, n=260, spread=0.20, alpha=150):
    d = ImageDraw.Draw(im)
    for _ in range(n):
        x, y = random.randrange(S), random.randrange(S)
        f = 1 - spread / 2 + random.random() * spread
        col = shade(c, f) + (random.randint(40, alpha),)
        d.point((x, y), fill=col)


def bevel(im, c, border=3, inset=1):
    """Chunky inset panel: dark outer frame, light top-left lip, dark bottom-right lip."""
    d = ImageDraw.Draw(im)
    im.paste(shade(c, 0.72) + (255,), (0, 0, S, S))
    im.paste(c + (255,), (border, border, S - border, S - border))
    # inner recessed face
    im.paste(shade(c, 1.10) + (255,), (border + inset, border + inset, S - border - inset, S - border - inset))
    lip = 2
    d.rectangle((border, border, S - border - 1, border + lip - 1), fill=shade(c, 1.45) + (255,))
    d.rectangle((border, border, border + lip - 1, S - border - 1), fill=shade(c, 1.35) + (255,))
    d.rectangle((border, S - border - lip, S - border - 1, S - border - 1), fill=shade(c, 0.80) + (255,))
    d.rectangle((S - border - lip, border, S - border - 1, S - border - 1), fill=shade(c, 0.72) + (255,))


def base_img(c):
    return Image.new('RGBA', (S, S), c + (255,))


def grass(im, c):
    d = ImageDraw.Draw(im)
    noise(im, c, 110, 0.14, 60)
    for _ in range(16):
        x = random.randrange(S)
        y = random.randrange(S)
        d.line((x, y, x + random.randint(-2, 2), y - random.randint(3, 7)),
               fill=shade(c, random.choice([0.75, 0.85, 1.25])), width=1)


def leaves(im, c):
    d = ImageDraw.Draw(im)
    im.paste(shade(c, 0.58) + (255,), (0, 0, S, S))
    for _ in range(40):
        x, y = random.randrange(-2, S), random.randrange(-2, S)
        r = random.randint(2, 5)
        d.ellipse((x, y, x + r, y + r), fill=shade(c, random.choice([0.85, 1.0, 1.2, 1.35])) + (255,))
    noise(im, c, 120, 0.35, 90)


def dirt(im, c):
    noise(im, c, 220, 0.26, 110)


def stone(im, c):
    noise(im, c, 300, 0.35, 150)
    d = ImageDraw.Draw(im)
    for _ in range(6):
        x, y = random.randrange(S), random.randrange(S)
        d.line((x, y, x + random.randint(-7, 7), y + random.randint(-5, 5)), fill=shade(c, 0.7) + (200,))
    for _ in range(5):
        x, y = random.randrange(S), random.randrange(S)
        d.line((x, y, x + random.randint(-7, 7), y + random.randint(-5, 5)), fill=shade(c, 1.2) + (160,))


def planks(im, c):
    d = ImageDraw.Draw(im)
    im.paste(c + (255,), (0, 0, S, S))
    for row in range(4):
        y0 = row * 8
        im.paste(shade(c, 0.88 if row % 2 else 1.0) + (255,), (0, y0, S, y0 + 8))
        d.line((0, y0, S, y0), fill=shade(c, 0.6) + (255,))
        d.line((0, y0 + 1, S, y0 + 1), fill=shade(c, 1.25) + (255,))
        joint = random.randrange(6, S - 6)
        d.line((joint, y0, joint, y0 + 8), fill=shade(c, 0.65) + (255,))
    noise(im, c, 160, 0.22, 80)


def log(im, c):
    d = ImageDraw.Draw(im)
    for x in range(S):
        f = 1.0 + 0.07 * ((x % 6) / 5.0) - 0.035
        d.line((x, 0, x, S), fill=shade(c, f) + (255,))
    for _ in range(10):
        x = random.randrange(S)
        d.line((x, random.randrange(S), x, min(S, random.randrange(8, 20))), fill=shade(c, 0.7) + (200,))
    noise(im, c, 120, 0.25, 90)


def gem(im, c):
    """Sheet-style chunky gem: bevel panel + hexagonal crystal."""
    bevel(im, c, border=4, inset=2)
    d = ImageDraw.Draw(im)
    cx = cy = S // 2
    pts = [(cx, cy - 8), (cx + 8, cy - 3), (cx + 8, cy + 4), (cx, cy + 9), (cx - 8, cy + 4), (cx - 8, cy - 3)]
    d.polygon(pts, fill=shade(c, 0.88) + (255,), outline=shade(c, 0.55) + (255,))
    d.line((cx, cy - 7, cx + 4, cy - 1), fill=shade(c, 1.7) + (255,), width=2)
    d.line((cx + 1, cy + 1, cx + 3, cy + 5), fill=shade(c, 1.25) + (255,))
    d.polygon([(cx - 5, cy - 3), (cx - 2, cy - 5), (cx - 3, cy - 1)], fill=shade(c, 1.6) + (255,))


def ore(im, c, rock, gemcol):
    stone(im, rock)
    d = ImageDraw.Draw(im)
    for _ in range(5):
        x, y = random.randrange(4, S - 8), random.randrange(4, S - 8)
        r = random.randint(2, 4)
        d.ellipse((x, y, x + r * 2, y + r * 2), fill=gemcol + (255,))
        d.ellipse((x + 1, y + 1, x + r, y + r), fill=shade(gemcol, 1.35) + (255,))


def wool(im, c):
    bevel(im, c, border=4, inset=3)
    noise(im, c, 260, 0.14, 60)


def brick(im, c):
    d = ImageDraw.Draw(im)
    im.paste(shade(c, 0.55) + (255,), (0, 0, S, S))
    for row in range(4):
        y = row * 8
        off = 0 if row % 2 == 0 else 8
        for x in range(-16, S, 16):
            d.rectangle((x + off + 1, y + 1, x + off + 14, y + 6), fill=shade(c, 1.0 + random.random() * 0.15) + (255,))
            d.line((x + off + 2, y + 2, x + off + 13, y + 2), fill=shade(c, 1.3) + (255,))


def sand(im, c):
    noise(im, c, 380, 0.22, 120)


def liquid(im, c, dark=0.7):
    d = ImageDraw.Draw(im)
    for y in range(S):
        f = 0.9 + 0.2 * abs((y % 12) - 6) / 6.0
        d.line((0, y, S, y), fill=shade(c, f) + (255,))
    for _ in range(10):
        x, y = random.randrange(S), random.randrange(S)
        d.line((x, y, x + random.randint(3, 8), y), fill=shade(c, 1.35) + (200,))


def glass(im, c):
    im.paste((0, 0, 0, 0), (0, 0, S, S))
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, S - 1, S - 1), outline=shade(c, 1.1) + (230,), width=2)
    d.line((4, S - 8, S - 10, 6), fill=(255, 255, 255, 150), width=2)
    d.line((10, S - 6, S - 6, 12), fill=(255, 255, 255, 90), width=1)


def flat_panel(im, c):
    bevel(im, c, border=2, inset=1)


OVERRIDE = {
    'grass': 0x4a6b14, 'leaves': 0x2d5a0e, 'dirt': 0x6b4a24, 'sand': 0xe3dbaa,
    'stone': 0x9aa0a8, 'cobble': 0x8b9098, 'wood': 0x7a5228, 'planks': 0xb08954,
    'spruce': 0x5a3a1a, 'birch': 0xd8c89a, 'water': 0x698579, 'water2': 0x698579,
    'brick': 0xc85a3a, 'gold': 0xffcf2e, 'diamond': 0x36e2e2, 'snow': 0xf6fbff,
    'redsand': 0xc97038, 'gravel': 0x8a8a80, 'clay': 0xa8a8b8,
}


def build(key, hexv, bid):
    c = vivid(OVERRIDE.get(key, hexv))
    im = base_img(c)
    natural = key in ('grass', 'dirt', 'sand', 'redsand', 'leaves', 'stone', 'cobble', 'gravel', 'snow',
                      'clay', 'farmland', 'podzol', 'mycelium', 'soulsand', 'endstone', 'netherrack', 'bone')
    if key == 'grass':
        grass(im, c)
    elif key == 'leaves':
        leaves(im, c)
    elif key in ('dirt', 'podzol', 'farmland', 'mycelium', 'soulsand'):
        dirt(im, c)
    elif key in ('sand', 'redsand'):
        sand(im, c)
    elif key in ('stone', 'cobble', 'gravel', 'endstone', 'netherrack', 'bone', 'clay'):
        stone(im, c)
    elif key in ('wood', 'spruce', 'birch', 'acacia', 'jungle', 'darkoak', 'hay', 'cactus', 'melon',
                 'pumpkin', 'jackolantern', 'sponge'):
        log(im, c)
    elif key in ('planks', 'craft', 'chest', 'ladder', 'bed', 'torch'):
        planks(im, c)
    elif key == 'brick' or key == 'netherbrick':
        brick(im, c)
    elif key == 'glass':
        glass(im, c)
    elif key in ('water', 'water2', 'ice', 'packedice', 'sealantern'):
        liquid(im, c)
    elif key == 'lava' or key == 'magma':
        liquid(im, c)
    elif key == 'diamond' or key == 'prismarine' or key == 'darkprism' or key == 'purpur' or key == 'slime':
        gem(im, c)
    elif key == 'gold' or key == 'glowstone' or key == 'quartz':
        gem(im, c)
    elif key == 'coal':
        ore(im, c, (125, 125, 130), (35, 35, 40))
    elif key == 'iron':
        ore(im, c, (140, 140, 145), (235, 225, 210))
    elif key.startswith('wool'):
        wool(im, c)
    elif natural:
        noise(im, c, 320, 0.30, 140)
    elif key == 'obsidian':
        noise(im, c, 260, 0.35, 120)
    else:
        flat_panel(im, c)
    if key != 'glass':
        # soft top-light / bottom-shadow gradient: gives every block the chunky bevel look
        px = im.load()
        for y in range(S):
            f = 1.09 - 0.20 * (y / (S - 1))
            for x in range(S):
                r, g, b, a = px[x, y]
                px[x, y] = (min(255, int(r * f)), min(255, int(g * f)), min(255, int(b * f)), a)
    if key == 'glass':
        im.save(os.path.join(OUT, key + '.png'))
    else:
        im.convert('RGB').save(os.path.join(OUT, key + '.png'))


os.makedirs(OUT, exist_ok=True)
for key, (hexv, bid) in blocks.items():
    if key in ('bucket', 'waterbucket', 'air'):
        continue
    build(key, hexv, bid)
print('wrote', len(blocks) - 3, 'textures')
