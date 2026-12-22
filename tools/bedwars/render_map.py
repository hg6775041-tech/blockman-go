import json, sys
from PIL import Image, ImageDraw
W = json.load(open('/tmp/elves/world.pkl'))
blocks = {tuple(int(v) for v in k.split(',')): val for k, val in W['blocks'].items()}
xs = [p[0] for p in blocks]; zs = [p[2] for p in blocks]
x0, x1, z0, z1 = min(xs), max(xs), min(zs), max(zs)
print('bounds', x0, x1, z0, z1)
# top block per column
top = {}
for (x, y, z), v in blocks.items():
    cur = top.get((x, z))
    if cur is None or y > cur[0]: top[(x, z)] = (y, v & 0xFFF)
COLS = {1: (125,125,125), 2: (95,159,53), 3: (134,96,67), 4: (110,110,110), 5: (162,130,78), 9: (60,90,220),
        12: (219,211,160), 13: (136,126,126), 14: (250,220,60), 17: (102,80,50), 18: (60,120,40), 21: (50,80,200),
        31: (100,150,60), 35: (200,200,200), 41: (250,230,60), 42: (220,220,220), 43: (160,160,160), 44: (160,160,160),
        48: (90,130,90), 53: (150,120,70), 67: (120,120,120), 73: (220,80,60), 85: (150,120,70), 89: (255,240,150),
        98: (120,120,125), 125: (150,120,70), 126: (150,120,70), 129: (60,220,180), 133: (80,220,150), 134: (120,90,55),
        135: (200,190,150), 139: (130,130,130), 152: (200,30,30), 155: (235,228,215), 156: (225,220,210), 159: (230,225,220),
        160: (200,230,255), 170: (230,200,70), 175: (100,150,60), 188: (120,95,60), 189: (180,180,180), 193: (130,100,60),
        251: (230,240,240)}
S = 6
img = Image.new('RGB', ((x1-x0+1)*S, (z1-z0+1)*S), (10, 10, 20))
px = img.load()
for (x, z), (y, v) in top.items():
    c = COLS.get(v, (255, 0, 255))
    sh = 0.65 + 0.35 * ((y - 60) / 30.0)
    sh = max(0.4, min(1.25, sh))
    c = tuple(min(255, int(ch * sh)) for ch in c)
    for dx in range(S):
        for dz in range(S):
            px[(x-x0)*S+dx, (z-z0)*S+dz] = c
d = ImageDraw.Draw(img)
for (x, z), (y, v) in top.items():
    if v in (133, 41, 42, 152, 89):  # marker blocks
        d.rectangle([(x-x0)*S, (z-z0)*S, (x-x0)*S+S-1, (z-z0)*S+S-1], outline=(255, 0, 0))
d.text((5, 5), f'x {x0}..{x1}  z {z0}..{z1}', fill=(255, 255, 255))
img.save('/tmp/elves/topdown.png')
print('height range', min(v[0] for v in top.values()), max(v[0] for v in top.values()))
# print a coarse ascii every 4 blocks around bounds to see layout
# list columns of special blocks
for target in (89, 41, 42, 133, 152, 98, 155, 175, 170, 35, 160, 251):
    pts = [(x, z, y) for (x, z), (y, v) in top.items() if v == target]
    if pts:
        xs2 = [p[0] for p in pts]; zs2 = [p[1] for p in pts]
        print('top block', target, 'count', len(pts), 'x', min(xs2), max(xs2), 'z', min(zs2), max(zs2))
