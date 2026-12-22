#!/usr/bin/env python3
"""Original hotbar art generator (frame redraw + 32x32 icon atlas + sprite sheets).

Everything here is drawn from code (Pillow primitives). No third-party art is copied.
Outputs -> blockman/hotbar/ (runtime) and artifacts/hotbar/ (contact sheets, master PNGs).

Usage: python3 tools/hotbar/gen_hotbar.py [frame|icons|all]
"""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'blockman', 'hotbar')
ART = os.path.join(ROOT, 'artifacts', 'hotbar')
os.makedirs(OUT, exist_ok=True)
os.makedirs(ART, exist_ok=True)

# ---------------------------------------------------------------- frame layout (design space 1672x420)
FW, FH = 1672, 420
SLOT_X0, SLOT_Y, SLOT_S, SLOT_STEP = 175, 190, 138, 148
HEART_X0, HEART_Y, HEART_S, HEART_STEP, HEART_N = 112, 124, 48, 56, 10
PIP_X0, PIP_Y, PIP_S, PIP_STEP, PIP_N = 1098, 122, 52, 64, 6
SEL_MARGIN = 24
# web export widths (real on-screen size for 1600x720 = 760, 2x for 2400x1080 = 1140)
EXPORT_W = [(1, 760), (2, 1140)]


def hx(h, a=255):
    h = h.lstrip('#')
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)


def shade(c, f):
    return tuple(max(0, min(255, int(v * f))) for v in c[:3]) + ((c[3] if len(c) > 3 else 255),)


def mix(a, b, t):
    return tuple(int(a[i] * (1 - t) + b[i] * t) for i in range(3)) + (255,)


# ================================================================ PIXEL ICON CANVAS
OUTLINE = (20, 10, 13, 255)
RIM = (255, 63, 54)


class Pix:
    def __init__(self):
        self.im = Image.new('RGBA', (32, 32), (0, 0, 0, 0))

    def poly(self, pts, col, shade3=True, clipx=None, alpha=255):
        base = hx(col, alpha) if isinstance(col, str) else tuple(col)
        if len(base) == 3:
            base = base + (alpha,)
        m = Image.new('L', (32, 32), 0)
        ImageDraw.Draw(m).polygon([(float(x), float(y)) for x, y in pts], fill=255)
        a = np.array(m) > 0
        ys, xs = np.nonzero(a)
        if len(xs) == 0:
            return
        arr = np.array(self.im)
        if not shade3:
            arr[a] = base
            self.im = Image.fromarray(arr)
            return
        cx, cy = xs.mean(), ys.mean()
        thr = max(1.4, (xs.max() - xs.min() + ys.max() - ys.min()) * 0.075)
        yy, xx = np.mgrid[0:32, 0:32]
        d = (xx - cx) * 0.7071 + (yy - cy) * 0.7071  # negative = lit side (top-left)
        light, dark = shade(base, 1.24), shade(base, 0.70)
        for x, y in zip(xs, ys):
            v = d[y, x]
            arr[y, x] = light if v < -thr else (dark if v > thr else base)
        if clipx is not None:
            arr[:, clipx:] = np.where(a[:, clipx:, None] & (arr[:, clipx:, 3] > 0), arr[:, clipx:], arr[:, clipx:])
        self.im = Image.fromarray(arr)

    def rect(self, x0, y0, x1, y1, col, shade3=True, **kw):
        self.poly([(x0, y0), (x1 + 1, y0), (x1 + 1, y1 + 1), (x0, y1 + 1)], col, shade3, **kw)

    def disc(self, cx, cy, r, col, shade3=True, ry=None, **kw):
        ry = r if ry is None else ry
        pts = [(cx + math.cos(t * math.pi / 10) * r, cy + math.sin(t * math.pi / 10) * ry) for t in range(20)]
        self.poly(pts, col, shade3, **kw)

    def line(self, x0, y0, x1, y1, col, w=1):
        ImageDraw.Draw(self.im).line([x0, y0, x1, y1], fill=hx(col) if isinstance(col, str) else col, width=w)

    def px(self, x, y, col):
        if 0 <= x < 32 and 0 <= y < 32:
            self.im.putpixel((int(x), int(y)), hx(col) if isinstance(col, str) else col)

    def clear(self, pts):
        m = Image.new('L', (32, 32), 0)
        ImageDraw.Draw(m).polygon([(float(x), float(y)) for x, y in pts], fill=255)
        arr = np.array(self.im)
        arr[np.array(m) > 0] = (0, 0, 0, 0)
        self.im = Image.fromarray(arr)

    def finish(self):
        arr = np.array(self.im).astype(np.int32)
        a = arr[:, :, 3] > 40
        if not a.any():
            return self.im
        # faint red rim light: filled pixels on the unlit (right / bottom) silhouette edge
        er = np.zeros_like(a)
        eb = np.zeros_like(a)
        er[:, :-1] = a[:, :-1] & ~a[:, 1:]
        eb[:-1, :] = a[:-1, :] & ~a[1:, :]
        e = (er | eb) & a
        for i in range(3):
            arr[e, i] = (arr[e, i] * 0.62 + RIM[i] * 0.38).astype(int)
        # 1 px near-black outline on transparent pixels touching the silhouette
        a = arr[:, :, 3] > 40
        nb = np.zeros_like(a)
        nb[1:, :] |= a[:-1, :]
        nb[:-1, :] |= a[1:, :]
        nb[:, 1:] |= a[:, :-1]
        nb[:, :-1] |= a[:, 1:]
        out = nb & ~a
        arr[out] = OUTLINE
        return Image.fromarray(arr.astype(np.uint8))


# palette
T_WOOD, T_STONE, T_IRON, T_CRYSTAL, T_CRIMSON = '#a9743f', '#9aa0a8', '#d9dee4', '#7fd9ff', '#c8202c'
TIERS = [('wood', T_WOOD), ('stone', T_STONE), ('iron', T_IRON), ('crystal', T_CRYSTAL)]
DARKM, GOLD = '#3a2a30', '#d9a840'
TEAMS = {'blue': '#3a6fe0', 'red': '#d93a3a', 'green': '#3fb35a', 'yellow': '#e6bf3a'}


# ---------------- weapons
def sword(p, blade, guard='#c9a24a', grip='#5a3a28', pommel='#c9a24a', blade2=None):
    blade2 = blade2 or blade
    # blade (diagonal, tip top-right)
    p.poly([(8, 21), (21, 8), (27, 3), (29, 5), (24, 11), (11, 24)], blade)
    # bright edge highlight along the upper-left side
    p.line(10, 20, 23, 7, shade(hx(blade), 1.45)[:3], 1)
    # cross guard (perpendicular bar)
    p.poly([(4, 20), (6, 18), (14, 26), (12, 28)], guard)
    p.px(5, 20, shade(hx(guard), 1.4)[:3])
    # grip
    p.poly([(3, 24), (7, 28), (5, 30), (1, 26)], grip, shade3=False)
    # pommel
    p.rect(2, 27, 4, 29, pommel, shade3=False)


def ic_sword(tier, col, special=None):
    def f(p):
        if special == 'crimson':
            sword(p, '#8f1620', guard='#2a1418', grip='#3a1014', pommel='#ff4034')
            p.line(12, 18, 23, 7, '#ff6a50', 1)
            p.rect(15, 11, 17, 13, '#ffd0b0', Shade3 := False)
            p.px(24, 6, '#ffe0c0')
        else:
            sword(p, col, guard=GOLD if tier != 'wood' else '#8f8f8f', grip='#5a3a28', pommel=GOLD if tier != 'wood' else '#7a6a5a')
        # small red gem on the guard
        p.px(8, 23, '#ff4034')
        p.px(9, 23, '#ff7a5a')
    return f


def ic_bow(p):
    # limbs: quadratic curve, wood
    pts = []
    for i in range(13):
        t = i / 12.0
        x = (1 - t) ** 2 * 26 + 2 * (1 - t) * t * 3 + t ** 2 * 26
        y = (1 - t) ** 2 * 3 + 2 * (1 - t) * t * 15.5 + t ** 2 * 28
        pts.append((x, y))
    for i, (x, y) in enumerate(pts):
        r = 1.6 if 2 < i < 10 else 1.2
        p.disc(x, y, r, '#a9743f', shade3=(i % 3 == 0))
    # grip wrap (sits on the belly of the bow)
    p.rect(12, 13, 16, 18, '#4a2a22', shade3=False)
    p.px(13, 14, '#8a5a3a')
    p.px(13, 17, '#8a5a3a')
    # string
    p.line(26, 3, 26, 28, '#e8e2d4', 1)
    # limb tips (red wraps)
    p.rect(24, 2, 27, 4, '#d93a3a', shade3=False)
    p.rect(24, 27, 27, 29, '#d93a3a', shade3=False)


def ic_arrow(p):
    # shaft
    p.line(8, 24, 22, 10, '#b98a52', 2)
    # head
    p.poly([(20, 6), (28, 4), (26, 12), (23, 9)], '#d9dee4')
    # fletching
    p.poly([(5, 27), (9, 20), (12, 23), (8, 29)], '#d93a3a')
    p.poly([(9, 29), (12, 23), (15, 26), (12, 30)], '#f0ece2')
    p.px(7, 27, '#ff8a70')


def ic_fireball(p):
    # flame tail (top-left)
    p.poly([(10, 12), (6, 3), (13, 7), (14, 1), (18, 8), (22, 5), (21, 12)], '#ff7a1a')
    p.poly([(12, 11), (10, 6), (14, 9), (16, 5), (18, 11)], '#ffd23f')
    # ball
    p.disc(18, 19, 9.0, '#e8551a')
    p.disc(18, 19, 6.2, '#ff9a1f')
    p.disc(17, 18, 3.4, '#ffe066', shade3=False)
    p.px(14, 15, '#fff6c8')
    p.px(15, 14, '#fff6c8')


def ic_shield(p):
    p.poly([(5, 4), (27, 4), (27, 16), (16, 29), (5, 16)], '#3a1418')          # dark rim
    p.poly([(7, 6), (25, 6), (25, 16), (16, 26), (7, 16)], '#c9d0d8')          # steel body
    p.poly([(14, 6), (18, 6), (18, 23), (16, 26), (14, 23)], '#c8202c')       # red cross vertical
    p.poly([(7, 13), (25, 13), (25, 17), (7, 17)], '#c8202c')                   # red cross horizontal
    p.disc(16, 15, 3.2, '#e8b84a')                                             # boss
    p.px(15, 13, '#fff0b0')
    for (x, y) in [(8, 7), (23, 7), (8, 15)]:
        p.px(x, y, '#f2f6fa')


# ---------------- tools
def ic_axe(tier, col):
    def f(p):
        p.line(8, 26, 21, 9, '#8a5a34', 2)  # handle
        p.rect(6, 26, 8, 28, '#4a2a22', shade3=False)
        metal = col
        p.poly([(14, 3), (26, 5), (28, 12), (24, 18), (18, 16), (20, 9)], metal)   # head
        p.line(25, 6, 26, 12, shade(hx(metal), 1.5)[:3], 1)                         # edge shine
        p.poly([(16, 7), (21, 7), (22, 14), (18, 15)], shade(hx(metal), 0.72)[:3], False)
        p.px(21, 9, '#ff4034')
    return f


def ic_pick(tier, col):
    def f(p):
        p.line(9, 26, 22, 11, '#8a5a34', 2)
        p.rect(7, 26, 9, 28, '#4a2a22', shade3=False)
        metal = col
        p.poly([(5, 11), (12, 5), (23, 5), (28, 11), (25, 13), (21, 9), (13, 9), (8, 14)], metal)
        p.line(10, 7, 21, 7, shade(hx(metal), 1.5)[:3], 1)
        p.poly([(13, 9), (20, 9), (19, 13), (14, 13)], shade(hx(metal), 0.72)[:3], False)
        p.px(22, 13, '#ff4034')
    return f


def ic_shears(tier, col):
    def f(p):
        p.poly([(7, 4), (11, 4), (22, 23), (18, 25)], col, False)
        p.poly([(25, 4), (21, 4), (10, 23), (14, 25)], shade(hx(col), 0.82)[:3], False)
        p.line(9, 6, 19, 23, shade(hx(col), 1.5)[:3], 1)
        p.line(22, 7, 13, 23, shade(hx(col), 1.25)[:3], 1)
        p.disc(16, 24, 2.2, '#3a2a30', False)           # pivot
        p.px(16, 24, '#c8202c')
        p.disc(10, 27, 2.4, '#a3402c', False)           # handle loops
        p.disc(22, 27, 2.4, '#a3402c', False)
        p.px(10, 27, '#3a1418')
        p.px(22, 27, '#3a1418')
    return f


# ---------------- blocks
def ic_wool(col):
    def f(p):
        c = hx(col)
        p.poly([(4, 4), (28, 4), (28, 28), (4, 28)], col)  # 3-tone body
        # stitch border (dashes) in darker tone
        dk = shade(c, 0.66)[:3]
        lt = shade(c, 1.45)[:3]
        for x in range(7, 25, 4):
            p.rect(x, 6, x + 1, 6, dk, False)
            p.rect(x, 25, x + 1, 25, dk, False)
        for y in range(9, 23, 4):
            p.rect(6, y, 6, y + 1, dk, False)
            p.rect(25, y, 25, y + 1, dk, False)
        # centre cross stitch
        p.rect(14, 14, 17, 17, dk, False)
        p.rect(15, 15, 16, 16, lt, False)
        for (x, y) in [(9, 10), (21, 11), (10, 20), (20, 20), (12, 15), (19, 16)]:
            p.px(x, y, lt)
        p.line(5, 5, 27, 5, lt, 1)
    return f


def ic_planks(p):
    p.rect(4, 4, 27, 27, '#b98a52', False)
    for (y0, y1, t) in [(4, 10, 1.14), (12, 18, 1.0), (20, 27, 0.88)]:
        p.rect(4, y0, 27, y1, shade(hx('#b98a52'), t), False)
    p.line(4, 11, 27, 11, '#5e3f22', 1)
    p.line(4, 19, 27, 19, '#5e3f22', 1)
    p.line(5, 4, 27, 4, '#e6c188', 1)
    for (x, y) in [(6, 7), (25, 7), (6, 15), (25, 15), (6, 23), (25, 23)]:
        p.px(x, y, '#4a3018')
    for (x0, x1, y) in [(10, 16, 8), (16, 22, 15), (9, 14, 23)]:
        p.line(x0, y, x1, y, '#8a6238', 1)


def ic_brick(p):
    p.rect(4, 4, 27, 27, '#8f939a', False)
    rows = [(4, 9), (11, 16), (18, 23), (25, 27)]
    for i, (y0, y1) in enumerate(rows):
        p.rect(4, y0, 27, y1, shade(hx('#8f939a'), 1.10 if i % 2 == 0 else 0.92), False)
    for y in (10, 17, 24):
        p.line(4, y, 27, y, '#3e3f46', 1)
    for i, y0 in enumerate([4, 11, 18, 25]):
        y1 = min(27, y0 + 5)
        off = 0 if i % 2 == 0 else 6
        for x in range(4 + off, 28, 12):
            if 4 < x < 27:
                p.line(x, y0, x, y1, '#3e3f46', 1)
    p.line(5, 4, 27, 4, '#c4c8ce', 1)


def ic_glass(p):
    p.rect(4, 4, 27, 27, '#bfe9ff', False, alpha=150)
    p.rect(5, 5, 26, 26, '#d6f2ff', False, alpha=70)
    # frame of pane
    p.rect(4, 4, 27, 4, '#eafaff', False, alpha=235)
    p.rect(4, 27, 27, 27, '#8fc9e6', False, alpha=235)
    p.rect(4, 4, 4, 27, '#eafaff', False, alpha=235)
    p.rect(27, 4, 27, 27, '#8fc9e6', False, alpha=235)
    # glints
    p.line(8, 22, 20, 9, '#ffffff', 2)
    p.line(15, 23, 23, 15, '#ffffff', 1)
    p.px(9, 9, '#ffffff')
    p.px(10, 9, '#ffffff')


def ic_warded(p):
    p.rect(4, 4, 27, 27, '#2e2a3a', False)
    p.poly([(4, 4), (27, 4), (27, 8), (8, 8), (8, 27), (4, 27)], '#4c475c', False)  # light top/left bevel
    p.rect(5, 5, 26, 26, '#3a3548', False)
    p.rect(7, 7, 24, 24, '#262232', False)
    p.line(7, 7, 24, 7, '#5d5872', 1)
    p.line(7, 24, 24, 24, '#14111c', 1)
    # metal corner rivets
    for (x, y) in [(8, 8), (23, 8), (8, 23), (23, 23)]:
        p.px(x, y, '#a9a3bd')
    # crimson ward sigil (diamond + core)
    p.poly([(16, 9), (22, 16), (16, 23), (10, 16)], '#8a1a20', False)
    p.poly([(16, 11), (20, 16), (16, 21), (12, 16)], '#e02a2e', False)
    p.px(15, 15, '#ffd0c0')
    p.px(16, 15, '#ffd0c0')


def ic_ladder(p):
    p.rect(8, 3, 10, 28, '#a9743f', False)
    p.rect(21, 3, 23, 28, '#946334', False)
    for y in (6, 12, 18, 24):
        p.rect(8, y, 23, y + 1, '#d2a468', False)
        p.px(23, y + 1, '#6a4524')
    for y in range(4, 28, 5):
        p.px(8, y, '#e3bd85')
    p.px(9, 3, '#e3bd85')


def ic_ledge(p):
    # thin platform slab on two brackets
    p.rect(3, 11, 28, 17, '#9aa6b4', False)       # slab
    p.rect(3, 11, 28, 12, '#cfd9e4', False)
    p.rect(3, 17, 28, 18, '#5a6472', False)
    p.rect(6, 19, 9, 28, '#6d7887', False)        # legs
    p.rect(22, 19, 25, 28, '#5a6472', False)
    p.rect(6, 19, 9, 20, '#9aa6b4', False)
    p.rect(10, 21, 21, 23, '#4a5361', False)      # brace
    p.px(4, 12, '#ff5a4a')


# ---------------- armor
ARMOR_COL = {'cloth': '#b08a5a', 'chain': '#8d939c', 'iron': '#c9d0d8', 'crystal': '#7fe0ff'}


def ic_armor(tier):
    col = ARMOR_COL[tier]

    def f(p):
        # torso + shoulders
        p.poly([(6, 6), (12, 4), (20, 4), (26, 6), (29, 11), (25, 14), (25, 28), (7, 28), (7, 14), (3, 11)], col)
        p.clear([(13, 3), (19, 3), (16, 8)])                     # neck notch
        p.line(7, 27, 25, 27, shade(hx(col), 0.62)[:3], 1)       # hem shadow
        if tier == 'cloth':
            p.line(7, 20, 25, 20, '#6a4a2a', 1)                  # belt
            p.rect(15, 19, 17, 21, '#e8b84a', False)             # buckle
            p.line(9, 9, 9, 26, '#d2b184', 1)
            p.poly([(16, 8), (22, 9), (20, 14), (16, 11)], '#8a6a44', False)  # hood fold
        elif tier == 'chain':
            for y in range(7, 27, 3):
                for x in range(8 + (1 if (y // 3) % 2 else 0), 26, 3):
                    p.px(x, y, '#4a4f58')
                    p.px(x + 1, y + 1, '#c2c8d0')
            p.line(7, 13, 25, 13, '#5a606a', 1)
        elif tier == 'iron':
            p.disc(8, 11, 3.0, '#aab3bd', False)
            p.disc(24, 11, 3.0, '#aab3bd', False)
            p.rect(8, 19, 24, 21, '#8d97a3', False)
            p.rect(15, 20, 17, 27, '#8d97a3', False)
            p.line(10, 8, 22, 8, '#f4f8fc', 1)
            p.px(8, 10, '#ffffff')
            p.px(24, 10, '#ffffff')
        else:  # crystal
            p.poly([(16, 8), (22, 16), (16, 26), (10, 16)], '#c8f3ff', False)
            p.poly([(16, 11), (19, 16), (16, 22), (13, 16)], '#4fb6e0', False)
            p.line(7, 8, 12, 5, '#ffffff', 1)
            p.px(16, 9, '#ffffff')
            p.px(16, 15, '#ffffff')
            p.px(11, 12, '#ff5a4a')
            p.px(21, 12, '#ff5a4a')
    return f


def ic_pip(on=True):
    def f(p):
        if on:
            p.poly([(6, 4), (26, 4), (26, 15), (16, 27), (6, 15)], '#3a1418', False)
            p.poly([(8, 6), (24, 6), (24, 15), (16, 24), (8, 15)], '#c9d0d8', False)
            p.poly([(14, 8), (18, 8), (18, 21), (16, 23), (14, 21)], '#c8202c', False)
            p.poly([(8, 13), (24, 13), (24, 16), (8, 16)], '#c8202c', False)
            p.px(15, 11, '#ffe0c8')
            p.px(10, 7, '#ffffff')
        else:
            p.poly([(6, 4), (26, 4), (26, 15), (16, 27), (6, 15)], '#2a2228', False)
            p.poly([(8, 6), (24, 6), (24, 14), (16, 23), (8, 14)], '#3a333e', False)
            p.line(9, 7, 23, 7, '#4e4656', 1)
            p.px(16, 14, '#4e4656')
    return f


# ---------------- consumables
def ic_apple(p):
    p.disc(12.5, 19, 7.2, '#f0c040')
    p.disc(19.5, 19, 7.2, '#f0c040')
    p.poly([(9, 15), (23, 15), (16, 29), (9, 21)], '#f0c040')
    p.clear([(14, 9), (18, 9), (16, 13)])                      # top notch
    p.line(16, 12, 17, 7, '#6a4524', 2)                        # stem
    p.poly([(17, 8), (21, 4), (25, 6), (20, 10)], '#4fa84a')   # leaf
    p.line(19, 7, 23, 6, '#9fe08a', 1)
    p.disc(10.5, 15.5, 2.0, '#fff2b0', False)                  # shine
    p.px(9, 14, '#fffbe0')
    p.poly([(17, 22), (23, 22), (22, 26), (18, 26)], '#c8922a', False)


def ic_potion(kind):
    def f(p):
        if kind == 'health':
            p.rect(13, 5, 18, 9, '#c8d8e2', False)              # neck
            p.rect(13, 3, 18, 5, '#8a5a34', False)              # cork
            p.disc(16, 19, 9.2, '#d6e6ee', False)               # glass bulb
            p.clear([(7, 10), (25, 10), (25, 3), (7, 3)])
            p.rect(12, 8, 19, 11, '#d6e6ee', False)
            p.disc(16, 20.5, 6.6, '#e0353a', False)             # liquid
            p.disc(14.5, 18.5, 2.4, '#ff7a6a', False)
            # white cross mark
            p.rect(15, 17, 16, 23, '#fff0e8', False)
            p.rect(13, 19, 18, 20, '#fff0e8', False)
            p.px(11, 13, '#ffffff')
            p.px(10, 15, '#ffffff')
        else:  # speed: tall slim flask, cyan + bolt
            p.rect(14, 4, 17, 8, '#c8d8e2', False)
            p.rect(14, 2, 17, 4, '#8a5a34', False)
            p.poly([(11, 9), (20, 9), (23, 14), (23, 24), (20, 28), (11, 28), (8, 24), (8, 14)], '#d6e6ee', False)
            p.poly([(11, 12), (20, 12), (21.5, 15), (21.5, 24), (19, 26.5), (12, 26.5), (9.5, 24), (9.5, 15)], '#38c8e8', False)
            p.line(17, 13, 13, 19, '#fff6a0', 2)               # bolt
            p.line(13, 19, 18, 19, '#fff6a0', 2)
            p.line(18, 19, 14, 25, '#fff6a0', 2)
            p.poly([(20, 14), (22, 16), (22, 22), (20, 24)], '#1f8fb0', False)
            p.px(11, 14, '#ffffff')
            p.px(10, 16, '#ffffff')
    return f


def ic_egg(p):
    p.disc(16, 18.5, 8.6, '#efe3c8', ry=10.2)
    p.poly([(10, 22), (14, 20), (18, 23), (15, 27), (11, 26)], '#3a6fe0', False)
    p.poly([(18, 11), (22, 12), (23, 16), (19, 17)], '#3a6fe0', False)
    p.poly([(17, 19), (22, 20), (21, 24), (18, 23)], '#6a94f0', False)
    p.px(13, 12, '#ffffff')
    p.px(12, 13, '#ffffff')
    p.px(16, 15, '#c9bca0')


def ic_bubble(p):
    # soft translucent ward sphere (kept bright enough to read on dark slots)
    p.disc(15, 17, 11.0, '#4fc8f0', False, alpha=135)
    p.disc(15, 17, 9.2, '#9fe8ff', False, alpha=80)
    p.disc(15, 17, 5.5, '#d8f7ff', False, alpha=60)
    for t in range(0, 360, 12):
        x = 15 + math.cos(math.radians(t)) * 10.6
        y = 17 + math.sin(math.radians(t)) * 10.6
        p.px(round(x), round(y), '#e4fbff')
    p.line(7, 14, 12, 8, '#ffffff', 2)
    p.line(7, 17, 9, 14, '#ffffff', 1)
    p.disc(25, 8, 3.0, '#8fe2ff', False, alpha=200)
    p.px(24, 7, '#ffffff')
    p.px(23, 8, '#e4fbff')
    p.px(25, 9, '#e4fbff')
    p.px(19, 24, '#ff5a4a')
    p.px(20, 23, '#ff8070')


# ---------------- resources
def ic_ingot(col):
    def f(p):
        c = hx(col)
        p.poly([(9, 10), (23, 10), (27, 15), (5, 15)], shade(c, 1.22))      # top face
        p.poly([(5, 15), (27, 15), (25, 25), (7, 25)], c)                   # front face
        p.rect(7, 25, 25, 26, shade(c, 0.6), False)
        p.line(10, 11, 22, 11, shade(c, 1.55)[:3], 1)
        p.line(8, 17, 12, 17, shade(c, 1.55)[:3], 1)
        p.line(14, 19, 20, 19, shade(c, 0.78)[:3], 1)
        p.px(6, 16, '#ffffff')
    return f


def ic_crystal(p):
    p.poly([(10, 5), (22, 5), (27, 11), (16, 29), (5, 11)], '#2f9fc4', False)   # dark rim
    p.poly([(10.5, 6.5), (21.5, 6.5), (25.4, 11), (16, 26.6), (6.6, 11)], '#5fd8f5', False)
    p.poly([(10.5, 6.5), (21.5, 6.5), (19, 11), (13, 11)], '#c4f4ff', False)     # table highlight
    p.poly([(19, 11), (25.4, 11), (16, 26.6)], '#35b4dc', False)                 # dark facet
    p.line(10, 11, 22, 11, '#e8fbff', 1)
    p.px(12, 8, '#ffffff')
    p.px(20, 15, '#ff6a5a')


def ic_emerald(p):
    p.poly([(16, 3), (26, 9), (26, 21), (16, 29), (6, 21), (6, 9)], '#146a38', False)
    p.poly([(16, 5), (24, 10), (24, 20), (16, 26.5), (8, 20), (8, 10)], '#2fc45f', False)
    p.poly([(16, 8.5), (21, 11.5), (21, 19), (16, 22.5), (11, 19), (11, 11.5)], '#7fe88f', False)
    p.poly([(16, 11), (18.5, 15), (16, 20), (13.5, 15)], '#1f9a4a', False)
    p.px(12, 11, '#e8ffe8')
    p.px(13, 10, '#ffffff')
    p.line(16, 5, 16, 8, '#b8f7c0', 1)


# ---------------- beds / misc
def ic_bed(col):
    def f(p):
        c = hx(col)
        p.rect(4, 5, 8, 27, '#5a3a2a', False)                 # headboard
        p.rect(5, 5, 6, 6, '#8a5a3a', False)
        p.rect(8, 19, 28, 25, '#7a4f30', False)               # base
        p.rect(8, 25, 10, 28, '#4a2a1e', False)               # legs
        p.rect(25, 25, 27, 28, '#4a2a1e', False)
        p.rect(9, 15, 27, 19, '#e8e2d4', False)               # mattress
        p.rect(10, 12, 15, 15, '#f6f2e8', False)              # pillow
        p.line(10, 14, 15, 14, '#c8c2b4', 1)
        p.poly([(15, 12), (28, 12), (28, 19), (15, 19)], col) # blanket
        p.line(16, 13, 27, 13, shade(c, 1.4)[:3], 1)
        p.poly([(22, 15), (25, 15), (23, 18)], '#ffffff', False, alpha=140)
        p.px(12, 9, '#ff5a4a')
    return f


def _heart(p, base, hi, empty=False):
    def parts(poly, col, **kw):
        p.disc(10.5, 11.5, 6.6, col, **kw)
        p.disc(21.5, 11.5, 6.6, col, **kw)
        p.poly([(4.5, 14), (27.5, 14), (16, 28)], col, **kw)
    parts(p.poly, base)
    if not empty:
        p.line(8, 11, 13, 6.5, hi, 2)
        p.px(7, 12, hi)
        p.px(15, 21, shade(hx(hi), 0.9)[:3])
    else:
        p.line(8, 11, 13, 6.5, shade(hx(base), 1.25)[:3], 1)
        p.px(10, 18, shade(hx(base), 1.25)[:3])


def ic_heart(kind):
    def f(p):
        if kind == 'full':
            _heart(p, '#e02a32', '#ff9a8a')
        elif kind == 'flash':
            _heart(p, '#fff0c0', '#ffffff')
            p.px(16, 14, '#ffd060')
            p.px(16, 18, '#ffd060')
        elif kind == 'half':
            # empty body
            _heart(p, '#3b2a2e', '#5a4448', empty=True)
            # red left half (clip by drawing then clearing right side)
            p2 = Pix()
            _heart(p2, '#e02a32', '#ff9a8a')
            arr = np.array(p2.im)
            arr[:, 16:] = (0, 0, 0, 0)
            arr[:, 15] = np.where(arr[:, 15:16, 3] > 0, np.array([90, 30, 36, 255]), arr[:, 15])
            hp = Image.fromarray(arr.astype(np.uint8))
            p.im.alpha_composite(hp)
        else:  # empty
            _heart(p, '#3b2a2e', '#5a4448', empty=True)
    return f


def ic_bag(p):
    p.line(11, 12, 12, 6, '#6a4524', 2)                     # handle
    p.line(12, 6, 20, 6, '#6a4524', 2)
    p.line(20, 6, 21, 12, '#6a4524', 2)
    p.poly([(6, 12), (26, 12), (28, 24), (23, 29), (9, 29), (4, 24)], '#8a5a36')
    p.poly([(6, 12), (26, 12), (25, 17), (7, 17)], '#b07a4a', False)   # flap
    p.line(8, 18, 24, 18, '#4a2c1a', 1)
    p.disc(16, 22, 3.6, '#f0c040', False)                    # coin emblem
    p.disc(16, 22, 2.0, '#fff0a0', False)
    p.px(13, 15, '#ff4034')
    p.px(19, 15, '#ff4034')


def ic_compass(p):
    p.line(15, 3, 17, 3, '#c9a04a', 2)
    p.disc(16, 4, 2.4, '#c9a04a', False)
    p.px(16, 4, '#3a2a30')
    p.disc(16, 17, 11.2, '#8a6a2a', False)                   # case rim
    p.disc(16, 17, 9.6, '#d9b45a', False)
    p.disc(16, 17, 7.2, '#efe6d0', False)                    # face
    for (x, y) in [(16, 10), (23, 17), (16, 24), (9, 17)]:
        p.px(x, y, '#6a5a48')
    p.poly([(16, 10), (18.4, 17), (13.6, 17)], '#e02a2e', False)   # north needle
    p.poly([(16, 24), (18.4, 17), (13.6, 17)], '#7a8494', False)   # south needle
    p.px(16, 17, '#ffd060')
    p.px(8, 11, '#fff4c8')


def ic_chip(p):
    for t in range(0, 360, 30):                               # notched rim
        x, y = 16 + math.cos(math.radians(t)) * 11.4, 16 + math.sin(math.radians(t)) * 11.4
        p.disc(x, y, 1.8, '#b07a28', False)
    p.disc(16, 16, 11.2, '#d9a840', False)
    p.disc(16, 16, 9.2, '#f2c862', False)
    p.disc(16, 16, 6.6, '#d9a840', False)
    # star mark
    p.poly([(16, 9.5), (18.4, 14.6), (22.5, 16), (18.4, 17.4), (16, 22.5), (13.6, 17.4), (9.5, 16), (13.6, 14.6)], '#8a5a14', False)
    p.px(11, 11, '#fff0b0')
    p.px(12, 10, '#fff0b0')


# ---------------- registry (order = atlas order, 8 per row)
ICONS = []
def add(name, fn, kind, label):
    ICONS.append({'id': name, 'fn': fn, 'kind': kind, 'label': label})

for t, c in TIERS:
    add(f'wpn_blade_{t}', ic_sword(t, c), 'weapon', f'{t.title()} Blade')
add('wpn_blade_crimson', ic_sword('crimson', T_CRIMSON, 'crimson'), 'weapon', 'Crimson Blade')
add('wpn_bow', ic_bow, 'weapon', 'Shortbow')
add('wpn_arrow', ic_arrow, 'weapon', 'Arrow')
add('wpn_ember_orb', ic_fireball, 'weapon', 'Ember Orb')
add('wpn_shield', ic_shield, 'weapon', 'Roundshield')
for t, c in TIERS:
    add(f'tool_axe_{t}', ic_axe(t, c), 'tool', f'{t.title()} Axe')
for t, c in TIERS:
    add(f'tool_pick_{t}', ic_pick(t, c), 'tool', f'{t.title()} Pickaxe')
for t, c in TIERS:
    add(f'tool_shears_{t}', ic_shears(t, c), 'tool', f'{t.title()} Shears')
for tn, c in TEAMS.items():
    add(f'blk_wool_{tn}', ic_wool(c), 'block', f'{tn.title()} Wool')
add('blk_planks', ic_planks, 'block', 'Oak Planks')
add('blk_brick', ic_brick, 'block', 'Stone Brick')
add('blk_glass', ic_glass, 'block', 'Glass Pane')
add('blk_warded', ic_warded, 'block', 'Warded Block')
add('blk_ladder', ic_ladder, 'block', 'Ladder')
add('blk_ledge', ic_ledge, 'block', 'Ledge Slab')
for t in ['cloth', 'chain', 'iron', 'crystal']:
    add(f'arm_chest_{t}', ic_armor(t), 'armor', f'{t.title()} Chestpiece')
add('ui_pip_off', ic_pip(False), 'misc', 'Armor Pip (empty)')
add('ui_pip_on', ic_pip(True), 'misc', 'Armor Pip (filled)')
add('use_apple', ic_apple, 'consumable', 'Gilded Apple')
add('use_tonic_health', ic_potion('health'), 'consumable', 'Health Tonic')
add('use_tonic_speed', ic_potion('speed'), 'consumable', 'Swift Tonic')
add('use_egg_bridge', ic_egg, 'consumable', 'Bridge Egg')
add('use_bubble', ic_bubble, 'consumable', 'Ward Bubble')
add('res_iron', ic_ingot('#c8cdd4'), 'resource', 'Iron Ingot')
add('res_gold', ic_ingot('#f2c230'), 'resource', 'Gold Ingot')
add('res_crystal', ic_crystal, 'resource', 'Sky Crystal')
add('res_emerald', ic_emerald, 'resource', 'Grove Gem')
for tn in TEAMS:
    add(f'bed_{tn}', ic_bed(TEAMS[tn]), 'misc', f'{tn.title()} Bed')
add('ui_heart_full', ic_heart('full'), 'misc', 'Heart (full)')
add('ui_heart_half', ic_heart('half'), 'misc', 'Heart (half)')
add('ui_heart_empty', ic_heart('empty'), 'misc', 'Heart (empty)')
add('ui_heart_flash', ic_heart('flash'), 'misc', 'Heart (flash)')
add('ui_bag', ic_bag, 'misc', 'Shop Bag')
add('ui_compass', ic_compass, 'misc', 'Tracker Compass')
add('ui_chip', ic_chip, 'misc', 'Coin Chip')

COLS = 8
CELL = 32


def build_icons():
    n = len(ICONS)
    rows = (n + COLS - 1) // COLS
    assert rows * COLS <= 64, f'too many icons for 256 atlas: {n}'
    atlas = Image.new('RGBA', (COLS * CELL, 64 // COLS * CELL), (0, 0, 0, 0))
    amap = {}
    for i, ic in enumerate(ICONS):
        p = Pix()
        ic['fn'](p)
        im = p.finish()
        cx, cy = (i % COLS) * CELL, (i // COLS) * CELL
        atlas.alpha_composite(im, (cx, cy))
        amap[ic['id']] = {'x': cx, 'y': cy, 'w': CELL, 'h': CELL, 'col': i % COLS, 'row': i // COLS,
                          'name': ic['label'], 'kind': ic['kind']}
    atlas.save(os.path.join(OUT, 'icons-atlas.png'), optimize=True)
    atlas2 = atlas.resize((512, 512), Image.NEAREST)
    atlas2.save(os.path.join(OUT, 'icons-atlas@2x.png'), optimize=True)
    meta = {
        'meta': {'cell': CELL, 'cols': COLS, 'rows': 8, 'atlas1x': 'icons-atlas.png', 'atlas2x': 'icons-atlas@2x.png',
                 'atlas1xPx': 256, 'atlas2xPx': 512, 'count': n, 'style': '32x32 pixel art, 1px outline, 3-tone, red rim light'},
        'layout': frame_layout(),
        'icons': amap,
    }
    with open(os.path.join(OUT, 'icons-atlas.json'), 'w') as f:
        json.dump(meta, f, indent=1)
    # compact runtime map for the page (works on file:// in the APK too, no fetch needed)
    rt = {'meta': meta['meta'], 'layout': meta['layout'],
          'icons': {k: [v['col'], v['row'], v['name']] for k, v in amap.items()}}
    with open(os.path.join(OUT, 'atlas-map.js'), 'w') as f:
        f.write('/* generated by tools/hotbar/gen_hotbar.py - do not edit */\nwindow.HB_ATLAS=' + json.dumps(rt, separators=(',', ':')) + ';\n')
    # contact sheets
    for scale, name in [(1, 'contact-sheet-1x.png'), (4, 'contact-sheet-4x.png')]:
        cs = sheet(atlas, amap, scale)
        cs.save(os.path.join(ART, name))
    print(f'icons: {n} in {COLS}x{rows} atlas {atlas.size} -> 2x {atlas2.size}')
    return amap


def sheet(atlas, amap, scale):
    cell = CELL * scale
    lab_h = 14 if scale == 1 else 20
    pad = 6 if scale == 1 else 12
    cw, ch = cell + pad * 2, cell + lab_h + pad * 2
    rows = (len(ICONS) + COLS - 1) // COLS
    bg = Image.new('RGBA', (COLS * cw, rows * ch), (22, 12, 15, 255))
    d = ImageDraw.Draw(bg)
    try:
        font = ImageFont.load_default(size=11 if scale == 1 else 14)
    except Exception:
        font = ImageFont.load_default()
    for i, ic in enumerate(ICONS):
        r, c = i // COLS, i % COLS
        x, y = c * cw + pad, r * ch + pad
        d.rounded_rectangle([x - 2, y - 2, x + cell + 1, y + cell + 1], 4, fill=(34, 18, 22, 255), outline=(70, 28, 32, 255))
        tile = atlas.crop((amap[ic['id']]['x'], amap[ic['id']]['y'], amap[ic['id']]['x'] + 32, amap[ic['id']]['y'] + 32))
        if scale != 1:
            tile = tile.resize((cell, cell), Image.NEAREST)
        bg.alpha_composite(tile, (x, y))
        d.text((x, y + cell + 2), ic['id'], fill=(232, 220, 214, 255), font=font)
    return bg.convert('RGB')


# ================================================================ FRAME REDRAW (code drawn, original)
S = 2  # supersample of the 1672x420 design space


def pj(pts, s=S):
    return [(float(x) * s, float(y) * s) for x, y in pts]


def mir(pts):
    return [(FW - x, y) for x, y in pts]


def frame_layout():
    return {
        'designW': FW, 'designH': FH,
        'slots': [{'x': SLOT_X0 + i * SLOT_STEP, 'y': SLOT_Y, 'w': SLOT_S, 'h': SLOT_S} for i in range(9)],
        'hearts': [{'x': HEART_X0 + i * HEART_STEP, 'y': HEART_Y, 'w': HEART_S, 'h': HEART_S} for i in range(HEART_N)],
        'pips': [{'x': PIP_X0 + i * PIP_STEP, 'y': PIP_Y, 'w': PIP_S, 'h': PIP_S} for i in range(PIP_N)],
        'selMargin': SEL_MARGIN,
        'exports': {str(k): w for k, w in EXPORT_W},
    }


def draw_frame():
    W, H = FW * S, FH * S
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    base = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(base)
    cx = FW // 2

    # ---------- glow sources (red halo behind flames, gems, rails)
    for pts in [
        [(40, 250), (70, 150), (110, 190), (100, 250), (130, 330), (80, 310)],
        [(60, 340), (150, 330), (200, 372), (300, 368), (150, 396)],
        [(cx - 44, 96), (cx + 44, 96), (cx + 50, 190), (cx - 50, 190)],
    ]:
        gd.polygon(pj(pts), fill=(255, 40, 28, 95))
        gd.polygon(pj(mir(pts)), fill=(255, 40, 28, 95))
    glow = glow.filter(ImageFilter.GaussianBlur(18 * S / 2))

    def flame(pts, outer='#a8161e', inner='#f2321f', core=None):
        gd2 = ImageDraw.Draw(glow)
        gd2.polygon(pj(pts), fill=(255, 70, 40, 200))
        d.polygon(pj(pts), fill=hx(outer))
        cxm = sum(x for x, _ in pts) / len(pts)
        cym = sum(y for _, y in pts) / len(pts)
        inset = [(cxm + (x - cxm) * 0.62, cym + (y - cym) * 0.62) for x, y in pts]
        d.polygon(pj(inset), fill=hx(inner))
        if core:
            inset2 = [(cxm + (x - cxm) * 0.3, cym + (y - cym) * 0.3) for x, y in pts]
            d.polygon(pj(inset2), fill=hx(core))

    LEFT_FLAMES = [
        ([(70, 206), (42, 180), (58, 160), (50, 128), (74, 148), (80, 104), (96, 140), (112, 118), (114, 160), (132, 170), (108, 196)],
         '#8c1218', '#f2321f', '#ffb07a'),
        ([(60, 300), (34, 272), (56, 252), (44, 226), (70, 240), (82, 212), (92, 250), (110, 256), (92, 280), (104, 298)],
         '#7a1016', '#e02a1e', '#ff9a6a'),
        ([(96, 372), (70, 344), (88, 330), (76, 304), (102, 318), (112, 292), (124, 322), (140, 334), (128, 356)],
         '#7a1016', '#e02a1e', None),
        ([(150, 386), (180, 366), (214, 380), (250, 368), (222, 390), (176, 396)],
         '#8c1218', '#e8301e', None),
    ]
    for pts, o, i, c in LEFT_FLAMES:
        flame(pts, o, i, c)
        flame(mir(pts), o, i, c)

    # ---------- dark gothic wing blades at both ends
    wing = [(28, 250), (60, 224), (96, 186), (122, 152), (148, 140), (162, 158), (150, 182), (176, 196), (152, 214),
            (180, 236), (150, 250), (178, 276), (148, 292), (164, 322), (136, 334), (142, 356), (112, 340), (96, 352),
            (104, 318), (74, 300), (98, 276), (62, 270)]
    for w in (wing, mir(wing)):
        d.polygon(pj(w), fill=hx('#1a0d12'))
        d.line(pj(w + [w[0]]), fill=hx('#5a1a20'), width=2 * S)
    # lit edges on wing
    d.line(pj([(60, 224), (96, 186), (122, 152), (148, 140)]), fill=(150, 36, 40, 255), width=2 * S)
    d.line(pj([(150, 182), (176, 196), (152, 214)]), fill=(210, 44, 40, 255), width=2 * S)
    d.line(pj([(150, 250), (178, 276), (148, 292)]), fill=(210, 44, 40, 255), width=2 * S)

    # ---------- top rails (hearts / armor pips sockets)
    def rail(x0, y0, x1, y1, r):
        d.rounded_rectangle(pj([(x0 - 6, y0 - 6), (x1 + 6, y1 + 6)]), r * S, fill=(8, 4, 6, 255))
        d.rounded_rectangle(pj([(x0, y0), (x1, y1)]), r * S, fill=hx('#241318'), outline=hx('#5a1b20'), width=2 * S)
        d.rounded_rectangle(pj([(x0 + 4, y0 + 4), (x1 - 4, y1 - 4)]), (r - 4) * S, fill=hx('#170c10'), outline=hx('#0c0607'), width=S)
        d.line(pj([(x0 + 26, y0 + 2), (x1 - 26, y0 + 2)]), fill=(120, 40, 42, 255), width=S)

    rail(HEART_X0 - 10, 114, HEART_X0 + (HEART_N - 1) * HEART_STEP + HEART_S + 10, 182, 26)
    rail(PIP_X0 - 12, 114, PIP_X0 + (PIP_N - 1) * PIP_STEP + PIP_S + 12, 182, 26)
    # diamond studs on the rails
    for (x, y) in [(HEART_X0 - 24, 148), (HEART_X0 + (HEART_N - 1) * HEART_STEP + HEART_S + 24, 148),
                   (PIP_X0 - 26, 148), (PIP_X0 + (PIP_N - 1) * PIP_STEP + PIP_S + 26, 148)]:
        d.polygon(pj([(x, y - 9), (x + 8, y), (x, y + 9), (x - 8, y)]), fill=hx('#7a1218'))
        d.polygon(pj([(x, y - 5), (x + 4, y), (x, y + 5), (x - 4, y)]), fill=hx('#ff3a2c'))

    # ---------- main bar body
    d.rounded_rectangle(pj([(84, 166), (FW - 84, 364)]), 30 * S, fill=(8, 4, 6, 255))
    d.rounded_rectangle(pj([(88, 170), (FW - 88, 360)]), 27 * S, fill=hx('#2a151a'))
    # inner darker plate
    d.rounded_rectangle(pj([(96, 178), (FW - 96, 352)]), 22 * S, fill=hx('#1c0f13'), outline=hx('#0d0608'), width=2 * S)
    # metal highlight strip on top edge + red accent line
    d.line(pj([(130, 172), (FW - 130, 172)]), fill=(92, 34, 38, 255), width=2 * S)
    d.line(pj([(118, 186), (FW - 118, 186)]), fill=hx('#b8181e'), width=3 * S)
    d.line(pj([(118, 190), (FW - 118, 190)]), fill=(60, 14, 18, 255), width=1 * S)
    d.line(pj([(130, 358), (FW - 130, 358)]), fill=(96, 20, 24, 255), width=2 * S)
    d.line(pj([(150, 352), (FW - 150, 352)]), fill=hx('#7a1418'), width=2 * S)

    # ---------- slot wells
    for i in range(9):
        x, y, w = SLOT_X0 + i * SLOT_STEP, SLOT_Y, SLOT_S
        d.rounded_rectangle(pj([(x - 5, y - 5), (x + w + 5, y + w + 5)]), 19 * S, fill=hx('#0a0506'))
        d.rounded_rectangle(pj([(x - 2, y - 2), (x + w + 2, y + w + 2)]), 17 * S, fill=hx('#3a171c'))
        # well body with a vertical gradient
        well = Image.new('RGBA', ((w + 1) * S, (w + 1) * S), (0, 0, 0, 0))
        wd = ImageDraw.Draw(well)
        for yy in range((w + 1) * S):
            t = yy / ((w + 1) * S)
            c = mix(hx('#2b171c'), hx('#120a0d'), t * 0.95 + 0.05)
            wd.line([(0, yy), ((w + 1) * S, yy)], fill=c)
        m = Image.new('L', ((w + 1) * S, (w + 1) * S), 0)
        ImageDraw.Draw(m).rounded_rectangle([0, 0, w * S, w * S], 13 * S, fill=255)
        base.paste(well, (x * S, y * S), m)
        # inner bevel: light top-left, dark bottom-right
        d.rounded_rectangle(pj([(x + 1, y + 1), (x + w - 1, y + w - 1)]), 12 * S, outline=hx('#4c2024'), width=S)
        d.line(pj([(x + 14, y + w - 2), (x + w - 14, y + w - 2)]), fill=(8, 4, 5, 255), width=2 * S)
        d.line(pj([(x + 14, y + 2), (x + w - 14, y + 2)]), fill=(10, 5, 6, 255), width=2 * S)
        # corner studs
        for (sx, sy) in [(x + 9, y + 9), (x + w - 9, y + 9), (x + 9, y + w - 9), (x + w - 9, y + w - 9)]:
            d.ellipse(pj([(sx - 2.2, sy - 2.2), (sx + 2.2, sy + 2.2)]), fill=hx('#6a2a2c'))
            d.point(pj([(sx - 0.8, sy - 0.8)]), fill=(220, 110, 100, 255))
    d = ImageDraw.Draw(base)

    # ---------- bottom rail + hanging gem + spikes
    d.rounded_rectangle(pj([(210, 330), (FW - 210, 376)]), 20 * S, fill=(8, 4, 6, 255))
    d.rounded_rectangle(pj([(214, 334), (FW - 214, 372)]), 17 * S, fill=hx('#241318'), outline=hx('#521a1f'), width=2 * S)
    d.line(pj([(250, 338), (FW - 250, 338)]), fill=(104, 34, 38, 255), width=S)

    def gem(x, y, hw, hh):
        d.polygon(pj([(x, y - hh), (x + hw, y), (x, y + hh), (x - hw, y)]), fill=hx('#160a0d'))
        d.polygon(pj([(x, y - hh + 5), (x + hw - 4, y), (x, y + hh - 5), (x - hw + 4, y)]), fill=hx('#c4181e'))
        d.polygon(pj([(x, y - hh + 9), (x + hw - 9, y - 2), (x - 2, y - 2), (x - hw + 9, y - 2)]), fill=hx('#ff4a36'))
        d.polygon(pj([(x, y + 4), (x + hw - 12, y + 2), (x, y + hh - 12), (x - hw + 12, y + 2)]), fill=hx('#e82a24'))

    # side spikes on bottom rail
    for pts in ([(214, 352), (170, 372), (210, 374)], [(FW - 214, 352), (FW - 170, 372), (FW - 210, 374)]):
        d.polygon(pj(pts), fill=hx('#1a0d12'), outline=hx('#5a1a20'))
    gem(214, 352, 12, 14)
    gem(FW - 214, 352, 12, 14)
    gem(cx, 372, 20, 30)                                     # bottom centre gem
    gem(cx - 76, 362, 10, 12)
    gem(cx + 76, 362, 10, 12)

    # ---------- small top gems beside the crown
    gem(cx - 84, 180, 12, 14)
    gem(cx + 84, 180, 12, 14)

    # ---------- crown (centre top)
    crown = [(760, 182), (750, 118), (778, 142), (788, 78), (812, 122), (cx, 46), (860, 122), (884, 78), (894, 142),
             (922, 118), (912, 182)]
    d.polygon(pj(crown), fill=hx('#140a0d'))
    d.line(pj(crown + [crown[0]]), fill=hx('#5c1c22'), width=2 * S)
    inner = [(772, 174), (762, 128), (782, 146), (792, 92), (814, 132), (cx, 62), (858, 132), (880, 92), (890, 146),
             (910, 128), (900, 174)]
    d.polygon(pj(inner), fill=hx('#2a1418'))
    d.line(pj([(cx, 62), (cx - 24, 132)]), fill=(110, 40, 44, 255), width=2 * S)
    d.line(pj([(cx, 62), (cx + 24, 132)]), fill=(110, 40, 44, 255), width=2 * S)
    # crown band
    d.rounded_rectangle(pj([(766, 152), (906, 182)]), 10 * S, fill=hx('#1c0e12'), outline=hx('#d0242a'), width=2 * S)
    # crown gems: centre big + two small peak gems
    gem(cx, 160, 11, 15)
    for (x, y) in [(788, 92), (884, 92), (cx, 66)]:
        d.polygon(pj([(x, y - 7), (x + 6, y), (x, y + 7), (x - 6, y)]), fill=hx('#ff3a2c'))
        d.point(pj([(x - 1.5, y - 2)]), fill=(255, 220, 180, 255))
    # crown base plate (sits on bar)
    d.rounded_rectangle(pj([(770, 180), (902, 196)]), 8 * S, fill=hx('#1a0d12'), outline=hx('#4c181d'), width=2 * S)
    d = ImageDraw.Draw(base)

    # soft inner glow of gem/red lines on top of the frame (subtle)
    soft = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(soft)
    sd.polygon(pj([(cx, 140), (cx + 14, 160), (cx, 180), (cx - 14, 160)]), fill=(255, 60, 40, 170))
    sd.ellipse(pj([(cx - 26, 346), (cx + 26, 400)]), fill=(255, 60, 40, 150))
    sd.rounded_rectangle(pj([(124, 180), (FW - 124, 192)]), 6 * S, fill=(255, 50, 36, 90))
    soft = soft.filter(ImageFilter.GaussianBlur(7 * S))
    base.alpha_composite(soft)

    out = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    out.alpha_composite(glow)
    out.alpha_composite(base)
    # master PNG (design size 1672x420) for the report
    master = out.resize((FW, FH), Image.LANCZOS)
    master.save(os.path.join(ART, 'frame-master.png'))
    sizes = {}
    for k, w in EXPORT_W:
        h = round(w * FH / FW)
        im = out.resize((w, h), Image.LANCZOS)
        fn = f'frame-{k}x.webp'
        im.save(os.path.join(OUT, fn), 'WEBP', quality=88, method=6)
        sizes[fn] = {'w': w, 'h': h, 'bytes': os.path.getsize(os.path.join(OUT, fn)), 'vram': w * h * 4}
    # selection highlight sprite (slot + glow margin), transparent
    sw = (SLOT_S + SEL_MARGIN * 2)
    sel = draw_selection(sw * S)
    sels = {}
    for k, w in EXPORT_W:
        sc = w / FW
        px = round(sw * sc)
        im = sel.resize((px, px), Image.LANCZOS)
        fn = f'selection-{k}x.webp'
        im.save(os.path.join(OUT, fn), 'WEBP', quality=90, method=6)
        sels[fn] = {'w': px, 'h': px, 'bytes': os.path.getsize(os.path.join(OUT, fn)), 'vram': px * px * 4}
    sel.resize((sw * 2, sw * 2), Image.LANCZOS).save(os.path.join(ART, 'selection-master.png'))
    with open(os.path.join(ART, 'frame-sizes.json'), 'w') as f:
        json.dump({'frame': sizes, 'selection': sels}, f, indent=1)
    print('frame:', json.dumps(sizes))
    print('selection:', json.dumps(sels))


def draw_selection(px):
    """Red glowing slot highlight with a soft pulse-ready halo. px = design px * S."""
    im = Image.new('RGBA', (px, px), (0, 0, 0, 0))
    m = SEL_MARGIN * S                                       # glow margin
    # outer halo
    halo = Image.new('RGBA', (px, px), (0, 0, 0, 0))
    hd = ImageDraw.Draw(halo)
    hd.rounded_rectangle([m - 4 * S, m - 4 * S, px - m + 4 * S, px - m + 4 * S], 18 * S, outline=(255, 50, 34, 230), width=7 * S)
    halo = halo.filter(ImageFilter.GaussianBlur(7 * S))
    im.alpha_composite(halo)
    halo2 = Image.new('RGBA', (px, px), (0, 0, 0, 0))
    ImageDraw.Draw(halo2).rounded_rectangle([m, m, px - m, px - m], 15 * S, outline=(255, 70, 44, 255), width=4 * S)
    im.alpha_composite(halo2.filter(ImageFilter.GaussianBlur(2 * S)))
    d = ImageDraw.Draw(im)
    # bright inner line + hot edge
    d.rounded_rectangle([m + 1 * S, m + 1 * S, px - m - 1 * S, px - m - 1 * S], 14 * S, outline=(255, 170, 140, 255), width=2 * S)
    d.rounded_rectangle([m + 4 * S, m + 4 * S, px - m - 4 * S, px - m - 4 * S], 11 * S, outline=(255, 60, 40, 120), width=2 * S)
    # inner tint
    tint = Image.new('RGBA', (px, px), (0, 0, 0, 0))
    ImageDraw.Draw(tint).rounded_rectangle([m + 5 * S, m + 5 * S, px - m - 5 * S, px - m - 5 * S], 10 * S, fill=(255, 50, 30, 24))
    im.alpha_composite(tint)
    # corner flares
    for (cx, cy) in [(m, m), (px - m, m), (m, px - m), (px - m, px - m)]:
        d.ellipse([cx - 4 * S, cy - 4 * S, cx + 4 * S, cy + 4 * S], fill=(255, 190, 150, 255))
        d.ellipse([cx - 2 * S, cy - 2 * S, cx + 2 * S, cy + 2 * S], fill=(255, 250, 235, 255))
    return im


if __name__ == '__main__':
    what = sys.argv[1] if len(sys.argv) > 1 else 'all'
    if what in ('frame', 'all'):
        draw_frame()
    if what in ('icons', 'all'):
        build_icons()
