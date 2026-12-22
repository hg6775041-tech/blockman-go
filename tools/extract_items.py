#!/usr/bin/env python3
"""Slice the BlockWorld item contact-sheet into individual item sprites.

The sheet is a white-background pixel-art contact sheet. We treat near-white as
background, label connected non-white regions (8-connectivity), merge fragments
that belong to the same item, then write one transparent PNG per item plus a
manifest for the game and a montage for visual verification.
"""
import json
import os
import sys
from collections import deque
from PIL import Image, ImageDraw

SRC = sys.argv[1] if len(sys.argv) > 1 else 'artifacts/items/sheet.jpg'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'blockman/items'
DEBUG = 'artifacts/items/montage.png'
WHITE = 242          # >= this on all channels counts as background
MIN_AREA = 50
MAX_ITEM = 72        # px; bigger bbox is likely a merged blob
MERGE_GAP = 1        # px of bbox expansion when merging fragments

os.makedirs(OUT, exist_ok=True)

im = Image.open(SRC).convert('RGB')
W, H = im.size
px = im.load()

# mask: True = sprite pixel
mask = bytearray(W * H)
for y in range(H):
    row = y * W
    for x in range(W):
        r, g, b = px[x, y]
        mask[row + x] = 0 if (r >= WHITE and g >= WHITE and b >= WHITE) else 1

# connected components (8-connectivity) via BFS
labels = [-1] * (W * H)
comps = []  # dict(x0,y0,x1,y1,area,pixels)
for y in range(H):
    for x in range(W):
        i = y * W + x
        if not mask[i] or labels[i] != -1:
            continue
        lab = len(comps)
        q = deque([i])
        labels[i] = lab
        x0 = x1 = x
        y0 = y1 = y
        area = 0
        while q:
            j = q.popleft()
            jy, jx = divmod(j, W)
            area += 1
            if jx < x0: x0 = jx
            if jx > x1: x1 = jx
            if jy < y0: y0 = jy
            if jy > y1: y1 = jy
            for dy in (-1, 0, 1):
                ny = jy + dy
                if ny < 0 or ny >= H:
                    continue
                for dx in (-1, 0, 1):
                    if dx == 0 and dy == 0:
                        continue
                    nx = jx + dx
                    if nx < 0 or nx >= W:
                        continue
                    k = ny * W + nx
                    if mask[k] and labels[k] == -1:
                        labels[k] = lab
                        q.append(k)
        if area >= MIN_AREA:
            comps.append(dict(x0=x0, y0=y0, x1=x1, y1=y1, area=area, lab=lab))

# union-find merge of fragments whose boxes nearly coincide
parent = list(range(len(comps)))
def find(a):
    while parent[a] != a:
        parent[a] = parent[parent[a]]
        a = parent[a]
    return a
def union(a, b):
    ra, rb = find(a), find(b)
    if ra != rb:
        parent[rb] = ra

for i in range(len(comps)):
    a = comps[i]
    for j in range(i + 1, len(comps)):
        b = comps[j]
        if a['x0'] - MERGE_GAP > b['x1'] or b['x0'] - MERGE_GAP > a['x1']:
            continue
        if a['y0'] - MERGE_GAP > b['y1'] or b['y0'] - MERGE_GAP > a['y1']:
            continue
        ix = min(a['x1'], b['x1']) - max(a['x0'], b['x0']) + 1
        iy = min(a['y1'], b['y1']) - max(a['y0'], b['y0']) + 1
        if ix <= 0 or iy <= 0:
            continue
        inter = ix * iy
        small = min((a['x1'] - a['x0'] + 1) * (a['y1'] - a['y0'] + 1),
                    (b['x1'] - b['x0'] + 1) * (b['y1'] - b['y0'] + 1))
        if inter / small >= 0.55:
            union(i, j)

groups = {}
for idx, c in enumerate(comps):
    groups.setdefault(find(idx), []).append(c)

items = []
for g in groups.values():
    x0 = min(c['x0'] for c in g)
    y0 = min(c['y0'] for c in g)
    x1 = max(c['x1'] for c in g)
    y1 = max(c['y1'] for c in g)
    w = x1 - x0 + 1
    h = y1 - y0 + 1
    if w > MAX_ITEM or h > MAX_ITEM:
        continue
    if w < 6 or h < 6:
        continue
    labels_in = set(c['lab'] for c in g)
    items.append(dict(x0=x0, y0=y0, x1=x1, y1=y1, w=w, h=h, labs=labels_in))

# reading order
items.sort(key=lambda it: (it['y0'] // 6, it['x0']))

manifest = []
for n, it in enumerate(items, 1):
    x0, y0, x1, y1 = it['x0'], it['y0'], it['x1'], it['y1']
    crop = Image.new('RGBA', (x1 - x0 + 1, y1 - y0 + 1), (0, 0, 0, 0))
    cp = crop.load()
    rsum = gsum = bsum = cnt = 0
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            k = y * W + x
            if mask[k] and labels[k] in it['labs']:
                r, g, b = px[x, y]
                cp[x - x0, y - y0] = (r, g, b, 255)
                rsum += r; gsum += g; bsum += b; cnt += 1
    name = 'item_%03d.png' % n
    crop.save(os.path.join(OUT, name))
    col = '#%02x%02x%02x' % ((rsum // cnt, gsum // cnt, bsum // cnt) if cnt else (128, 128, 128))
    manifest.append({'f': name, 'w': it['w'], 'h': it['h'], 'c': col})

with open(os.path.join(OUT, 'manifest.js'), 'w') as f:
    f.write('window.ITEMS = ' + json.dumps(manifest, separators=(',', ':')) + ';\n')

# montage for visual checking (checker background so transparency is visible)
cols = 10
cell = 80
rows = (len(manifest) + cols - 1) // cols
mont = Image.new('RGBA', (cols * cell, rows * cell), (30, 30, 40, 255))
d = ImageDraw.Draw(mont)
for i, m in enumerate(manifest):
    x = (i % cols) * cell
    y = (i // cols) * cell
    for cy in range(0, cell, 10):
        for cx in range(0, cell, 10):
            if ((cx // 10) + (cy // 10)) % 2 == 0:
                d.rectangle([x + cx, y + cy, x + cx + 9, y + cy + 9], fill=(16, 16, 24, 255))
    sp = Image.open(os.path.join(OUT, m['f']))
    scale = min(64 / sp.width, 64 / sp.height)
    sp = sp.resize((max(1, int(sp.width * scale)), max(1, int(sp.height * scale))), Image.NEAREST)
    mont.alpha_composite(sp, (x + (cell - sp.width) // 2, y + (cell - sp.height) // 2))
mont.convert('RGB').save(DEBUG)
print('items:', len(manifest), '->', OUT)
print('montage:', DEBUG)
