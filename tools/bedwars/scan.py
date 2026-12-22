import os, sys, collections, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nbt import Region, read_level

W = sys.argv[1] if len(sys.argv) > 1 else '/tmp/elves/world/Elves War4v4 - 8v8'
lvl = read_level(os.path.join(W, 'level.dat'))
d = lvl['Data']
print('spawn', d.get('SpawnX'), d.get('SpawnY'), d.get('SpawnZ'))
print('time', d.get('Time'), 'daytime', d.get('DayTime'), 'DataVersion', d.get('DataVersion'))
print('GameRules', d.get('GameRules'))
print('Generator', d.get('generatorName'))

regdir = os.path.join(W, 'region')
hist = collections.Counter()
top = {}
present = []
t0 = time.time()
for fn in sorted(os.listdir(regdir)):
    if not fn.endswith('.mca'): continue
    rx, rz = [int(v) for v in fn[2:-4].split('.')]
    reg = Region(os.path.join(regdir, fn))
    for cx, cz, off in reg.chunk_offsets():
        try:
            c = reg.chunk_nbt(off)
        except Exception as e:
            print('err', fn, cx, cz, e); continue
        if 'Level' not in c: continue
        L = c['Level']
        if 'Sections' not in L: continue
        gx = rx * 32 + cx; gz = rz * 32 + cz
        present.append((gx, gz))
        for sec in L['Sections']:
            y = sec.get('Y')
            blocks = sec.get('Blocks')
            if blocks is None: continue
            add = sec.get('Add', bytes(len(blocks) // 2))
            for i, b in enumerate(blocks):
                idn = b | (((add[i // 2] >> (4 * (i % 2))) & 0xF) << 8) if add else b
                if idn == 0: continue
                hist[idn] += 1
                bx = (i & 15); bz = ((i >> 4) & 15); by = y * 16 + (i >> 8)
                wx = gx * 16 + bx; wz = gz * 16 + bz
                cur = top.get((wx, wz))
                if cur is None or by > cur[0]: top[(wx, wz)] = (by, idn)
print('chunks with sections', len(present), 'time', round(time.time() - t0, 1))
xs = [p[0] for p in present]; zs = [p[1] for p in present]
print('chunk bounds', min(xs), max(xs), min(zs), max(zs))
print('top blocks', len(top))
print('hist top', hist.most_common(80))
json.dump({'hist': hist.most_common(),
           'top': {f'{x},{z}': v for (x, z), v in top.items()}},
          open('/tmp/elves/scan.json', 'w'))
