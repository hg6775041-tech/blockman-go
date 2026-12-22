import os, sys, collections, json, time, pickle
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nbt import Region, read_level

W = sys.argv[1] if len(sys.argv) > 1 else '/tmp/elves/world/Elves War4v4 - 8v8'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/elves/world.pkl'
regdir = os.path.join(W, 'region')
blocks = {}  # (x,y,z) -> id | meta<<12
tiles = []
biomes = {}
t0 = time.time()
for fn in sorted(os.listdir(regdir)):
    if not fn.endswith('.mca'): continue
    rx, rz = [int(v) for v in fn[2:-4].split('.')]
    reg = Region(os.path.join(regdir, fn))
    for cx, cz, off in reg.chunk_offsets():
        c = reg.chunk_nbt(off)
        if 'Level' not in c: continue
        L = c['Level']
        gx = rx * 32 + cx; gz = rz * 32 + cz
        biomes[(gx, gz)] = L.get('Biome')
        for sec in L.get('Sections', []):
            blocksA = sec.get('Blocks')
            if blocksA is None: continue
            dataA = sec.get('Data', bytes(len(blocksA) // 2))
            addA = sec.get('Add', b'')
            y = sec['Y']
            for i, b in enumerate(blocksA):
                if addA:
                    idn = b | (((addA[i // 2] >> (4 * (i % 2))) & 0xF) << 8)
                else:
                    idn = b
                if idn == 0: continue
                meta = (dataA[i // 2] >> (4 * (i % 2))) & 0xF
                bx = (i & 15); bz = ((i >> 4) & 15)
                blocks[(gx * 16 + bx, y * 16 + (i >> 8), gz * 16 + bz)] = idn | (meta << 12)
        for te in L.get('TileEntities', []):
            t = dict(te)
            t.pop('Inventory', None) if False else None
            if 'Inventory' in t:
                t['Inventory'] = [(it.get('Slot'), it.get('id'), it.get('Count'), it.get('tag', {}).get('display', {}).get('Name') if isinstance(it.get('tag'), dict) else None) for it in t['Inventory']]
            if 'tag' in t:
                tg = t['tag']
                t['tag'] = {k: tg[k] for k in ('Text1', 'Text2', 'Text3', 'Text4', 'Items', 'id', 'display') if k in tg}
            tiles.append(t)
print('blocks', len(blocks), 'tiles', len(tiles), 'time', round(time.time() - t0, 1))
json.dump({'blocks': {f'{x},{y},{z}': v for (x, y, z), v in blocks.items()}, 'tiles': tiles, 'biomes': {f'{a},{b}': v for (a, b), v in biomes.items()}},
          open(OUT, 'w'))
print('saved', OUT)

# tile summary
tc = collections.Counter(t.get('id') for t in tiles)
print('tile ids', tc)
for t in tiles:
    if t.get('id') == 'minecraft:chest':
        inv = t.get('Inventory') or []
        print('CHEST', t['x'], t['y'], t['z'], [(s, i, n) for (s, i, n, _) in inv])
for t in tiles:
    if t.get('id') == 'minecraft:sign':
        print('SIGN', t['x'], t['y'], t['z'], [t.get('Text%d' % i) for i in range(1, 5)])
for t in tiles:
    if t.get('id') not in ('minecraft:chest', 'minecraft:sign'):
        print('TILE', t.get('id'), t['x'], t['y'], t['z'], str(t)[:200])
