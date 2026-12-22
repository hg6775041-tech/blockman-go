"""Convert the extracted Minecraft world (Elves War 4v4) into blockman/bedwars/world.json."""
import json, sys, os, collections

SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/elves/world.pkl'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'blockman/bedwars/world.json'
W = json.load(open(SRC))
raw = {}
for k, v in W['blocks'].items():
    x, y, z = [int(t) for t in k.split(',')]
    raw[(x, y, z)] = v

# key -> [topTex, sideTex, bottomTex, topTint, sideTint, mode]
KEYS = {
    'stone': ['stone', 'stone', 'stone', '#ffffff', '#ffffff', 'cube'],
    'grass': ['grass_top', 'grass_side', 'dirt', '#74c24a', '#a8d68a', 'cube'],
    'dirt': ['dirt', 'dirt', 'dirt', '#ffffff', '#ffffff', 'cube'],
    'cobble': ['cobblestone', 'cobblestone', 'cobblestone', '#ffffff', '#ffffff', 'cube'],
    'planks_oak': ['planks_oak', 'planks_oak', 'planks_oak', '#ffffff', '#ffffff', 'cube'],
    'planks_spruce': ['planks_spruce', 'planks_spruce', 'planks_spruce', '#ffffff', '#ffffff', 'cube'],
    'planks_birch': ['planks_birch', 'planks_birch', 'planks_birch', '#ffffff', '#ffffff', 'cube'],
    'log': ['log_oak_top', 'log_oak', 'log_oak_top', '#ffffff', '#ffffff', 'cube'],
    'leaves': ['leaves_oak_opaque', 'leaves_oak_opaque', 'leaves_oak_opaque', '#7cc45a', '#6cb44e', 'cube'],
    'sand': ['sand', 'sand', 'sand', '#ffffff', '#ffffff', 'cube'],
    'gravel': ['gravel', 'gravel', 'gravel', '#ffffff', '#ffffff', 'cube'],
    'gold_ore': ['gold_ore', 'gold_ore', 'gold_ore', '#ffffff', '#ffffff', 'cube'],
    'lapis_ore': ['lapis_ore', 'lapis_ore', 'lapis_ore', '#ffffff', '#ffffff', 'cube'],
    'lapis_block': ['lapis_block', 'lapis_block', 'lapis_block', '#ffffff', '#ffffff', 'cube'],
    'redstone_ore': ['redstone_ore', 'redstone_ore', 'redstone_ore', '#ffffff', '#ffffff', 'cube'],
    'emerald_ore': ['emerald_ore', 'emerald_ore', 'emerald_ore', '#ffffff', '#ffffff', 'cube'],
    'gold_block': ['gold_block', 'gold_block', 'gold_block', '#ffffff', '#ffffff', 'cube'],
    'iron_block': ['iron_block', 'iron_block', 'iron_block', '#ffffff', '#ffffff', 'cube'],
    'emerald_block': ['emerald_block', 'emerald_block', 'emerald_block', '#ffffff', '#ffffff', 'cube'],
    'redstone_block': ['redstone_block', 'redstone_block', 'redstone_block', '#ffffff', '#ffffff', 'cube'],
    'stonebrick': ['stonebrick', 'stonebrick', 'stonebrick', '#ffffff', '#ffffff', 'cube'],
    'stone_slab': ['stone_slab_top', 'stone_slab_side', 'stone_slab_side', '#ffffff', '#ffffff', 'cube'],
    'quartz': ['quartz_block_top', 'quartz_block_side', 'quartz_block_top', '#ffffff', '#ffffff', 'cube'],
    'concrete_white': ['concrete_white', 'concrete_white', 'concrete_white', '#ffffff', '#ffffff', 'cube'],
    'hardened_white': ['hardened_clay_stained_white', 'hardened_clay_stained_white', 'hardened_clay_stained_white', '#ffffff', '#ffffff', 'cube'],
    'glowstone': ['glowstone', 'glowstone', 'glowstone', '#ffffff', '#ffffff', 'cube'],
    'crafting': ['crafting_table_top', 'crafting_table_side', 'planks_oak', '#ffffff', '#ffffff', 'cube'],
    'furnace': ['furnace_top', 'furnace_front_off', 'furnace_top', '#ffffff', '#ffffff', 'cube'],
    'pumpkin': ['pumpkin_top', 'pumpkin_face_off', 'pumpkin_top', '#ffffff', '#ffffff', 'cube'],
    'hay': ['hay_block_top', 'hay_block_side', 'hay_block_top', '#ffffff', '#ffffff', 'cube'],
    'water': ['glass_light_blue', 'glass_light_blue', 'glass_light_blue', '#7fc3ff', '#7fc3ff', 'cut'],
    'iron_bars': ['iron_bars', 'iron_bars', 'iron_bars', '#ffffff', '#ffffff', 'cut'],
    'tallgrass': ['tallgrass', 'tallgrass', 'tallgrass', '#b9e08e', '#b9e08e', 'cross'],
    'fern': ['fern', 'fern', 'fern', '#b9e08e', '#b9e08e', 'cross'],
    'double_grass': ['double_plant_grass_top', 'double_plant_grass_top', 'double_plant_grass_top', '#b9e08e', '#b9e08e', 'cross'],
    'dandelion': ['flower_dandelion', 'flower_dandelion', 'flower_dandelion', '#ffffff', '#ffffff', 'cross'],
    'rose': ['flower_rose', 'flower_rose', 'flower_rose', '#ffffff', '#ffffff', 'cross'],
    'mushroom_brown': ['mushroom_brown', 'mushroom_brown', 'mushroom_brown', '#ffffff', '#ffffff', 'cross'],
    'mushroom_red': ['mushroom_red', 'mushroom_red', 'mushroom_red', '#ffffff', '#ffffff', 'cross'],
    'wheat': ['wheat_stage_7', 'wheat_stage_7', 'wheat_stage_7', '#ffffff', '#ffffff', 'cross'],
    'torch': ['torch_on', 'torch_on', 'torch_on', '#ffffff', '#ffffff', 'cross'],
    'fence_oak': ['planks_oak', 'planks_oak', 'planks_oak', '#ffffff', '#ffffff', 'post'],
    'fence_spruce': ['planks_spruce', 'planks_spruce', 'planks_spruce', '#ffffff', '#ffffff', 'post'],
    'wall_cobble': ['cobblestone', 'cobblestone', 'cobblestone', '#ffffff', '#ffffff', 'post'],
}
WOOL = {0: 'white', 1: 'orange', 2: 'magenta', 3: 'light_blue', 4: 'yellow', 5: 'lime', 6: 'pink', 7: 'gray',
        8: 'silver', 9: 'cyan', 10: 'purple', 11: 'blue', 12: 'brown', 13: 'green', 14: 'red', 15: 'black'}
for m, name in WOOL.items():
    tex = 'wool_colored_' + name
    KEYS['wool_' + name] = [tex, tex, tex, '#ffffff', '#ffffff', 'cube']
for m, name in WOOL.items():
    if m in (0,):
        continue
    # stained glass colours that exist as textures
    pass
GLASS = {1: 'orange', 3: 'light_blue', 4: 'yellow', 5: 'lime', 6: 'pink', 11: 'blue', 13: 'green', 14: 'red'}
for m, name in GLASS.items():
    tex = 'glass_' + name
    KEYS['glass_' + name] = [tex, tex, tex, '#ffffff', '#ffffff', 'cut']

SKIP = {0, 9, 26, 50, 63, 96, 111, 140, 144, 183, 193}


def key_for(idn, meta):
    if idn in SKIP:
        return None
    if idn == 1: return 'stone'
    if idn == 2: return 'grass'
    if idn == 3: return 'dirt'
    if idn in (4, 48, 67, 139): return 'cobble' if idn != 139 else 'wall_cobble'
    if idn == 53: return 'planks_oak'
    if idn in (5, 125, 126): return 'planks_oak'
    if idn == 17: return 'log'
    if idn == 18: return 'leaves'
    if idn == 12: return 'sand'
    if idn == 13: return 'gravel'
    if idn == 14: return 'gold_ore'
    if idn == 21: return 'lapis_ore'
    if idn == 22: return 'lapis_block'
    if idn == 31: return 'tallgrass'
    if idn == 175: return 'double_grass' if meta in (2, 3, 10) else 'fern'
    if idn == 35: return 'wool_' + WOOL.get(meta & 15, 'white')
    if idn == 160: return 'glass_' + GLASS.get(meta & 15, 'light_blue')
    if idn == 37: return 'dandelion'
    if idn == 38: return 'rose'
    if idn == 39: return 'mushroom_brown'
    if idn == 40: return 'mushroom_red'
    if idn == 41: return 'gold_block'
    if idn == 42: return 'iron_block'
    if idn in (43, 44): return 'stone_slab'
    if idn == 50: return 'torch'
    if idn == 58: return 'crafting'
    if idn == 59: return 'wheat'
    if idn == 60: return 'dirt'
    if idn == 61: return 'furnace'
    if idn == 73: return 'redstone_ore'
    if idn in (85, 188): return 'fence_oak' if idn == 85 else 'fence_spruce'
    if idn == 86: return 'pumpkin'
    if idn == 89: return 'glowstone'
    if idn == 98: return 'stonebrick'
    if idn == 129: return 'emerald_ore'
    if idn == 133: return 'emerald_block'
    if idn == 134: return 'planks_spruce'
    if idn == 135: return 'planks_birch'
    if idn == 152: return 'redstone_block'
    if idn == 155: return 'quartz'
    if idn == 156: return 'quartz'
    if idn == 159: return 'hardened_white'
    if idn == 170: return 'hay'
    if idn == 189: return 'iron_bars'
    if idn == 251: return 'concrete_white'
    return None


keyNames = list(KEYS.keys())
keyIdx = {k: i for i, k in enumerate(keyNames)}
rows = []
skipped = collections.Counter()
for (x, y, z), v in raw.items():
    if y < 64:
        continue
    idn = v & 0xFFF
    meta = v >> 12
    if idn == 26:
        continue  # beds are separate objects
    k = key_for(idn, meta)
    if k is None:
        skipped[idn] += 1
        continue
    rows.append((x, y, z, keyIdx[k]))
rows.sort()
print('rows', len(rows), 'keys', len(keyNames), 'skipped', dict(skipped), 'missing', [i for i in sorted(set(v & 0xFFF for v in raw.values())) if i not in SKIP and key_for(i, 0) is None])

# beds (tile entities give colour, blocks give head/feet)
TEAM_BY_COLOR = {13: 'green', 4: 'yellow', 11: 'blue', 14: 'red'}
beds = {}
for t in W['tiles']:
    if t.get('id') != 'minecraft:bed':
        continue
    team = TEAM_BY_COLOR.get(t.get('color', 0))
    if not team:
        continue
    x, y, z = t['x'], t['y'], t['z']
    b = raw.get((x, y, z))
    head = 1 if b is not None and ((b >> 12) & 8) else 0
    beds.setdefault(team, []).append([x, y, z, head])
for team in beds:
    beds[team].sort(key=lambda c: c[3], reverse=True)
    print('bed', team, beds[team])

# shop sign positions
shops = {}
for t in W['tiles']:
    if t.get('id') == 'minecraft:sign':
        txt = ''.join(str(t.get('Text%d' % i, '')) for i in range(1, 5))
        if 'Shop' in txt:
            shops[(t['x'], t['y'], t['z'])] = True
print('signs shop', list(shops))

# pads: centre island gold generator = the 4 "Gold" signs
golds = []
for t in W['tiles']:
    if t.get('id') == 'minecraft:sign':
        txt = ''.join(str(t.get('Text%d' % i, '')) for i in range(1, 5))
        if 'Gold' in txt:
            golds.append([t['x'], t['y'], t['z']])
print('gold gen signs', golds)

out = {
    'name': 'Elves War 4v4 - 8v8',
    'pal': keyNames,
    'keys': KEYS,
    'blocks': [c for r in rows for c in r],
    'beds': beds,
    'shops': {k: v for k, v in {
        'blue': [12, 75, 89], 'red': [91, 75, 6], 'green': [-71, 75, 10], 'yellow': [8, 75, -73]}.items()},
    'goldSigns': golds,
}
os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(out, open(OUT, 'w'), separators=(',', ':'))
print('wrote', OUT, round(os.path.getsize(OUT) / 1024), 'KB')
