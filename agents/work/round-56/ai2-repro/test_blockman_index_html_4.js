// ===== BlockWorld GO =====
const BW_BUILD = '1.10';
// Never let one bad frame / missing ref kill the whole game; errors are logged and shown briefly.
let bwErrCount=0;
function bwErr(tag,e){
  bwErrCount++;
  try{ console.error('[BW:'+tag+']', e && e.stack ? e.stack : e); }catch(_){}
  try{
    if(bwErrCount<=3){
      const el=document.getElementById('errToast');
      if(el){ el.style.display='block'; el.textContent='Error: '+tag+' '+((e&&e.message)||e); setTimeout(()=>{ el.style.display='none'; }, 6000); }
    }
  }catch(_){}
}
window.addEventListener('error', ev=>bwErr('window', ev.error||ev.message));
window.addEventListener('unhandledrejection', ev=>bwErr('promise', ev.reason));
function bwSafe(tag, fn){ try{ return fn(); }catch(e){ bwErr(tag,e); return null; } }
const BLOCKS = {
  air:   {id:0, name:'Air', color:null, solid:false},
  grass: {id:1, name:'Grass', color:0x5a9e3a, solid:true},
  dirt:  {id:2, name:'Dirt', color:0x7a5230, solid:true},
  stone: {id:3, name:'Stone', color:0x8a8a8a, solid:true},
  wood:  {id:4, name:'Wood', color:0x8b5a2b, solid:true},
  leaves:{id:5, name:'Leaves', color:0x2d6b2d, solid:true, transparent:true},
  sand:  {id:6, name:'Sand', color:0xe8d08a, solid:true},
  water: {id:7, name:'Water', color:0x2a6fc4, solid:false, transparent:true},
  coal:  {id:8, name:'Coal', color:0x2a2a2a, solid:true},
  iron:  {id:9, name:'Iron', color:0xc9a87c, solid:true},
  glass: {id:10,name:'Glass', color:0xadd8e6, solid:true, transparent:true},
  snow:  {id:11,name:'Snow', color:0xf0f4f8, solid:true},
  cactus:{id:12,name:'Cactus', color:0x3d7a3d, solid:true},
  flower:{id:13,name:'Flower', color:0xff6b9d, solid:false},
  torch: {id:14,name:'Torch', color:0xffa040, solid:false},
  craft: {id:15,name:'Crafting Table', color:0x8b6914, solid:true},
  chest: {id:16,name:'Chest', color:0x9c6b3a, solid:true},
  brick: {id:17,name:'Brick', color:0xb85a3a, solid:true},
  gold:  {id:18,name:'Gold', color:0xffd700, solid:true},
  diamond:{id:19,name:'Diamond', color:0x5de0e6, solid:true},
  ladder:{id:20,name:'Ladder', color:0x8b6914, solid:false},
  bed:   {id:21,name:'Bed', color:0xc93030, solid:true},
  lava:  {id:22,name:'Lava', color:0xff5a00, solid:false, transparent:true, liquid:true},
  water2:{id:23,name:'Water (Still)', color:0x2a6fc4, solid:false, transparent:true, liquid:true},
  obsidian:{id:24,name:'Obsidian', color:0x1a1030, solid:true},
  cobble:{id:25,name:'Cobblestone', color:0x6a6a6a, solid:true},
  planks:{id:26,name:'Oak Planks', color:0xb88a5a, solid:true},
  spruce:{id:27,name:'Spruce Wood', color:0x4a3020, solid:true},
  birch:{id:28,name:'Birch Wood', color:0xd8c89a, solid:true},
  acacia:{id:29,name:'Acacia Wood', color:0xa0522d, solid:true},
  jungle:{id:30,name:'Jungle Wood', color:0x5a3a1a, solid:true},
  darkoak:{id:31,name:'Dark Oak', color:0x3a2410, solid:true},
  woolw:{id:32,name:'White Wool', color:0xf0f0f0, solid:true},
  woolor:{id:33,name:'Orange Wool', color:0xf07020, solid:true},
  woolm:{id:34,name:'Magenta Wool', color:0xc050a0, solid:true},
  woollb:{id:35,name:'Light Blue Wool', color:0x50a0d0, solid:true},
  wooley:{id:36,name:'Yellow Wool', color:0xe0d020, solid:true},
  woollm:{id:37,name:'Lime Wool', color:0x60c020, solid:true},
  woolpk:{id:38,name:'Pink Wool', color:0xf080a0, solid:true},
  woolgy:{id:39,name:'Gray Wool', color:0x505050, solid:true},
  woollg:{id:40,name:'Light Gray Wool', color:0xa0a0a0, solid:true},
  woolcy:{id:41,name:'Cyan Wool', color:0x20a0a0, solid:true},
  woolpu:{id:42,name:'Purple Wool', color:0x7030a0, solid:true},
  woolbl:{id:43,name:'Blue Wool', color:0x2040a0, solid:true},
  woolbr:{id:44,name:'Brown Wool', color:0x604020, solid:true},
  woolgn:{id:45,name:'Green Wool', color:0x206020, solid:true},
  woolrd:{id:46,name:'Red Wool', color:0xa02020, solid:true},
  woolbk:{id:47,name:'Black Wool', color:0x181818, solid:true},
  clay:{id:48,name:'Clay', color:0xa8a8b8, solid:true},
  gravel:{id:49,name:'Gravel', color:0x8a8a80, solid:true},
  ice:{id:50,name:'Ice', color:0xa0d8f0, solid:true, transparent:true},
  packedice:{id:51,name:'Packed Ice', color:0x90c8e8, solid:true},
  glowstone:{id:52,name:'Glowstone', color:0xffe080, solid:true, emissive:true},
  sealantern:{id:53,name:'Sea Lantern', color:0x90e0d0, solid:true},
  quartz:{id:54,name:'Quartz', color:0xe8e0d8, solid:true},
  netherbrick:{id:55,name:'Nether Brick', color:0x3a1818, solid:true},
  endstone:{id:56,name:'End Stone', color:0xe0d890, solid:true},
  purpur:{id:57,name:'Purpur', color:0xa060a0, solid:true},
  prismarine:{id:58,name:'Prismarine', color:0x509070, solid:true},
  darkprism:{id:59,name:'Dark Prismarine', color:0x204030, solid:true},
  sponge:{id:60,name:'Sponge', color:0xc0c030, solid:true},
  slime:{id:61,name:'Slime Block', color:0x60c060, solid:true, transparent:true},
  magma:{id:62,name:'Magma', color:0x803010, solid:true, emissive:true},
  netherrack:{id:63,name:'Netherrack', color:0x702020, solid:true},
  soulsand:{id:64,name:'Soul Sand', color:0x5a4030, solid:true},
  bone:{id:65,name:'Bone Block', color:0xe0d8c0, solid:true},
  redsand:{id:66,name:'Red Sand', color:0xb85020, solid:true},
  mycelium:{id:67,name:'Mycelium', color:0x6a5060, solid:true},
  podzol:{id:68,name:'Podzol', color:0x5a3a20, solid:true},
  farmland:{id:69,name:'Farmland', color:0x5a3a1a, solid:true},
  hay:{id:70,name:'Hay Bale', color:0xc8a030, solid:true},
  melon:{id:71,name:'Melon', color:0x60a030, solid:true},
  pumpkin:{id:72,name:'Pumpkin', color:0xd08020, solid:true},
  jackolantern:{id:73,name:'Jack o Lantern', color:0xe09020, solid:true, emissive:true},
  bucket:{id:74,name:'Bucket', color:0x8a8a8a, solid:false},
  waterbucket:{id:75,name:'Water Bucket', color:0x2a6fc4, solid:false},
  emerald_ore: {id:76, name:'Emerald Ore', color:0x20a050, solid:true},
  lapis_ore: {id:77, name:'Lapis Ore', color:0x2040a0, solid:true},
  redstone_ore: {id:78, name:'Redstone Ore', color:0xa02020, solid:true},
  quartz_ore: {id:79, name:'Quartz Ore', color:0xe8e0d8, solid:true},
  gold_ore: {id:80, name:'Gold Ore', color:0xffd700, solid:true},
  diamond_ore: {id:81, name:'Diamond Ore', color:0x5de0e6, solid:true},
  iron_ore: {id:82, name:'Iron Ore', color:0xc9a87c, solid:true},
  coal_ore: {id:83, name:'Coal Ore', color:0x2a2a2a, solid:true},
  lucky_block_red: {id:84, name:'Lucky Block Red', color:0xa02020, solid:true},
  lucky_block_green: {id:85, name:'Lucky Block Green', color:0x206020, solid:true},
  lucky_block_blue: {id:86, name:'Lucky Block Blue', color:0x2040a0, solid:true},
  lucky_block_yellow: {id:87, name:'Lucky Block Yellow', color:0xe0d020, solid:true},
  lucky_block_colorful: {id:88, name:'Lucky Block Colorful', color:0xff80c0, solid:true},
  lucky_block_hollow: {id:89, name:'Lucky Block Hollow', color:0x808080, solid:true},
  defenceTower: {id:90, name:'Defence Tower', color:0x8a8a8a, solid:true},
  defenceWall: {id:91, name:'Defence Wall', color:0x6a6a6a, solid:true},
  money: {id:92, name:'Money', color:0xc0a020, solid:true},
  jin: {id:93, name:'Jin', color:0xd0a060, solid:true},
  yin: {id:94, name:'Yin', color:0x6060a0, solid:true},
  senior_green: {id:95, name:'Senior Green', color:0x206020, solid:true},
  senior_red: {id:96, name:'Senior Red', color:0xa02020, solid:true},
  senior_yellow: {id:97, name:'Senior Yellow', color:0xe0d020, solid:true},
  common_green: {id:98, name:'Common Green', color:0x206020, solid:true},
  common_red: {id:99, name:'Common Red', color:0xa02020, solid:true},
  common_yellow: {id:100, name:'Common Yellow', color:0xe0d020, solid:true},
  nest: {id:101, name:'Nest', color:0xa08040, solid:true},
  road_carpet: {id:102, name:'Road Carpet', color:0x606060, solid:true},
  window_frame: {id:103, name:'Window Frame', color:0x80a0c0, solid:true},
  anvil: {id:104, name:'Anvil', color:0x8a8a8a, solid:true},
  beacon: {id:105, name:'Beacon', color:0x40a0a0, solid:true, emissive:true},
  fruits: {id:106, name:'Fruits', color:0xc04040, solid:true},
  iron_chest: {id:107, name:'Iron Chest', color:0x8a8a8a, solid:true},
  gold_chest: {id:108, name:'Gold Chest', color:0xffd700, solid:true},
  silver_chest: {id:109, name:'Silver Chest', color:0xa0a0a0, solid:true},
  trapped: {id:110, name:'Trapped Chest', color:0x9c6b3a, solid:true},
  darkdoorfull: {id:111, name:'Dark Door', color:0x4a3020, solid:true},
  glass_new: {id:112, name:'Glass New', color:0xadd8e6, solid:true, transparent:true},
  dirt_new: {id:113, name:'Dirt New', color:0x7a5230, solid:true},
  normal_new: {id:114, name:'Normal', color:0x8a8a8a, solid:true},
  normal_double: {id:115, name:'Normal Double', color:0x8a8a8a, solid:true},
  trapped_new: {id:116, name:'Trapped New', color:0x9c6b3a, solid:true},
  trapped_new_double: {id:117, name:'Trapped New Double', color:0x9c6b3a, solid:true},
  normal_new_double: {id:118, name:'Normal New Double', color:0x8a8a8a, solid:true},
  prismarine_bricks: {id:119, name:'Prismarine Bricks', color:0x509070, solid:true},
  red_nether_brick: {id:120, name:'Red Nether Brick', color:0x601010, solid:true},
  end_bricks: {id:121, name:'End Bricks', color:0xe0d890, solid:true},
  nether_wart_block: {id:122, name:'Nether Wart Block', color:0x702020, solid:true},
  end_rod: {id:123, name:'End Rod', color:0xc0c0c0, solid:false, emissive:true},
  observer: {id:124, name:'Observer', color:0x8a8a8a, solid:true},
  dispenser: {id:125, name:'Dispenser', color:0x8a8a8a, solid:true},
  dropper: {id:126, name:'Dropper', color:0x8a8a8a, solid:true},
  hopper: {id:127, name:'Hopper', color:0x6a6a6a, solid:true},
  comparator: {id:128, name:'Comparator', color:0xa08060, solid:true},
  repeater: {id:129, name:'Repeater', color:0xa08060, solid:true},
  daylight_detector: {id:130, name:'Daylight Detector', color:0xa08060, solid:true},
  piston: {id:131, name:'Piston', color:0xa08060, solid:true},
  jukebox: {id:132, name:'Jukebox', color:0x8b6914, solid:true},
  noteblock: {id:133, name:'Note Block', color:0x8b6914, solid:true},
  enchanting_table: {id:134, name:'Enchanting Table', color:0x6040a0, solid:true},
  brewing_stand: {id:135, name:'Brewing Stand', color:0x8a8a8a, solid:false},
  cauldron: {id:136, name:'Cauldron', color:0x6a6a6a, solid:true},
  b_100001_wheat_stage_0:{id:137,name:'b_100001_wheat_stage_0',color:0xffffff,solid:true},
  b_100001_wheat_stage_1:{id:138,name:'b_100001_wheat_stage_1',color:0xffffff,solid:true},
  b_100001_wheat_stage_2:{id:139,name:'b_100001_wheat_stage_2',color:0xffffff,solid:true},
  b_100001_wheat_stage_3:{id:140,name:'b_100001_wheat_stage_3',color:0xffffff,solid:true},
  b_100001_wheat_stage_4:{id:141,name:'b_100001_wheat_stage_4',color:0xffffff,solid:true},
  b_100001_wheat_stage_5:{id:142,name:'b_100001_wheat_stage_5',color:0xffffff,solid:true},
  b_100002_corn_stage_0:{id:143,name:'b_100002_corn_stage_0',color:0xffffff,solid:true},
  b_100002_corn_stage_1:{id:144,name:'b_100002_corn_stage_1',color:0xffffff,solid:true},
  b_100002_corn_stage_2:{id:145,name:'b_100002_corn_stage_2',color:0xffffff,solid:true},
  b_100002_corn_stage_3:{id:146,name:'b_100002_corn_stage_3',color:0xffffff,solid:true},
  b_100002_corn_stage_4:{id:147,name:'b_100002_corn_stage_4',color:0xffffff,solid:true},
  b_100002_corn_stage_5:{id:148,name:'b_100002_corn_stage_5',color:0xffffff,solid:true},
  b_100003_carrots_stage_0:{id:149,name:'b_100003_carrots_stage_0',color:0xffffff,solid:true},
  b_100003_carrots_stage_1:{id:150,name:'b_100003_carrots_stage_1',color:0xffffff,solid:true},
  b_100003_carrots_stage_2:{id:151,name:'b_100003_carrots_stage_2',color:0xffffff,solid:true},
  b_100003_carrots_stage_3:{id:152,name:'b_100003_carrots_stage_3',color:0xffffff,solid:true},
  b_100003_carrots_stage_4:{id:153,name:'b_100003_carrots_stage_4',color:0xffffff,solid:true},
  b_100003_carrots_stage_5:{id:154,name:'b_100003_carrots_stage_5',color:0xffffff,solid:true},
  b_100004_sugar_cane_stage_0:{id:155,name:'b_100004_sugar_cane_stage_0',color:0xffffff,solid:true},
  b_100004_sugar_cane_stage_1:{id:156,name:'b_100004_sugar_cane_stage_1',color:0xffffff,solid:true},
  b_100004_sugar_cane_stage_2:{id:157,name:'b_100004_sugar_cane_stage_2',color:0xffffff,solid:true},
  b_100004_sugar_cane_stage_3:{id:158,name:'b_100004_sugar_cane_stage_3',color:0xffffff,solid:true},
  b_100004_sugar_cane_stage_4:{id:159,name:'b_100004_sugar_cane_stage_4',color:0xffffff,solid:true},
  b_100004_sugar_cane_stage_5:{id:160,name:'b_100004_sugar_cane_stage_5',color:0xffffff,solid:true},
  b_100005_cotton_stage_0:{id:161,name:'b_100005_cotton_stage_0',color:0xffffff,solid:true},
  b_100005_cotton_stage_1:{id:162,name:'b_100005_cotton_stage_1',color:0xffffff,solid:true},
  b_100005_cotton_stage_2:{id:163,name:'b_100005_cotton_stage_2',color:0xffffff,solid:true},
  b_100005_cotton_stage_3:{id:164,name:'b_100005_cotton_stage_3',color:0xffffff,solid:true},
  b_100005_cotton_stage_4:{id:165,name:'b_100005_cotton_stage_4',color:0xffffff,solid:true},
  b_100005_cotton_stage_5:{id:166,name:'b_100005_cotton_stage_5',color:0xffffff,solid:true},
  b_100006_strawberry_stage_0:{id:167,name:'b_100006_strawberry_stage_0',color:0xffffff,solid:true},
  b_100006_strawberry_stage_1:{id:168,name:'b_100006_strawberry_stage_1',color:0xffffff,solid:true},
  b_100006_strawberry_stage_2:{id:169,name:'b_100006_strawberry_stage_2',color:0xffffff,solid:true},
  b_100006_strawberry_stage_3:{id:170,name:'b_100006_strawberry_stage_3',color:0xffffff,solid:true},
  b_100006_strawberry_stage_4:{id:171,name:'b_100006_strawberry_stage_4',color:0xffffff,solid:true},
  b_100006_strawberry_stage_5:{id:172,name:'b_100006_strawberry_stage_5',color:0xffffff,solid:true},
  b_100007_tomato_stage_0:{id:173,name:'b_100007_tomato_stage_0',color:0xffffff,solid:true},
  b_100007_tomato_stage_1:{id:174,name:'b_100007_tomato_stage_1',color:0xffffff,solid:true},
  b_100007_tomato_stage_2:{id:175,name:'b_100007_tomato_stage_2',color:0xffffff,solid:true},
  b_100007_tomato_stage_3:{id:176,name:'b_100007_tomato_stage_3',color:0xffffff,solid:true},
  b_100007_tomato_stage_4:{id:177,name:'b_100007_tomato_stage_4',color:0xffffff,solid:true},
  b_100007_tomato_stage_5:{id:178,name:'b_100007_tomato_stage_5',color:0xffffff,solid:true},
  b_100008_pine_stage_0:{id:179,name:'b_100008_pine_stage_0',color:0xffffff,solid:true},
  b_100008_pine_stage_1:{id:180,name:'b_100008_pine_stage_1',color:0xffffff,solid:true},
  b_100008_pine_stage_2:{id:181,name:'b_100008_pine_stage_2',color:0xffffff,solid:true},
  b_100008_pine_stage_3:{id:182,name:'b_100008_pine_stage_3',color:0xffffff,solid:true},
  b_100008_pine_stage_4:{id:183,name:'b_100008_pine_stage_4',color:0xffffff,solid:true},
  b_100008_pine_stage_5:{id:184,name:'b_100008_pine_stage_5',color:0xffffff,solid:true},
  b_100009_potatoes_stage_0:{id:185,name:'b_100009_potatoes_stage_0',color:0xffffff,solid:true},
  b_100009_potatoes_stage_1:{id:186,name:'b_100009_potatoes_stage_1',color:0xffffff,solid:true},
  b_100009_potatoes_stage_2:{id:187,name:'b_100009_potatoes_stage_2',color:0xffffff,solid:true},
  b_100009_potatoes_stage_3:{id:188,name:'b_100009_potatoes_stage_3',color:0xffffff,solid:true},
  b_100009_potatoes_stage_4:{id:189,name:'b_100009_potatoes_stage_4',color:0xffffff,solid:true},
  b_100009_potatoes_stage_5:{id:190,name:'b_100009_potatoes_stage_5',color:0xffffff,solid:true},
  b_100010_cocoa_beans_stage_0:{id:191,name:'b_100010_cocoa_beans_stage_0',color:0xffffff,solid:true},
  b_100010_cocoa_beans_stage_1:{id:192,name:'b_100010_cocoa_beans_stage_1',color:0xffffff,solid:true},
  b_100010_cocoa_beans_stage_2:{id:193,name:'b_100010_cocoa_beans_stage_2',color:0xffffff,solid:true},
  b_100010_cocoa_beans_stage_3:{id:194,name:'b_100010_cocoa_beans_stage_3',color:0xffffff,solid:true},
  b_100010_cocoa_beans_stage_4:{id:195,name:'b_100010_cocoa_beans_stage_4',color:0xffffff,solid:true},
  b_100010_cocoa_beans_stage_5:{id:196,name:'b_100010_cocoa_beans_stage_5',color:0xffffff,solid:true},
  b_100011_rubber_wood_stage_0:{id:197,name:'b_100011_rubber_wood_stage_0',color:0xffffff,solid:true},
  b_100011_rubber_wood_stage_1:{id:198,name:'b_100011_rubber_wood_stage_1',color:0xffffff,solid:true},
  b_100011_rubber_wood_stage_2:{id:199,name:'b_100011_rubber_wood_stage_2',color:0xffffff,solid:true},
  b_100011_rubber_wood_stage_3:{id:200,name:'b_100011_rubber_wood_stage_3',color:0xffffff,solid:true},
  b_100011_rubber_wood_stage_4:{id:201,name:'b_100011_rubber_wood_stage_4',color:0xffffff,solid:true},
  b_100011_rubber_wood_stage_5:{id:202,name:'b_100011_rubber_wood_stage_5',color:0xffffff,solid:true},
  b_100012_silk_stage_0:{id:203,name:'b_100012_silk_stage_0',color:0xffffff,solid:true},
  b_100012_silk_stage_1:{id:204,name:'b_100012_silk_stage_1',color:0xffffff,solid:true},
  b_100012_silk_stage_2:{id:205,name:'b_100012_silk_stage_2',color:0xffffff,solid:true},
  b_100012_silk_stage_3:{id:206,name:'b_100012_silk_stage_3',color:0xffffff,solid:true},
  b_100012_silk_stage_4:{id:207,name:'b_100012_silk_stage_4',color:0xffffff,solid:true},
  b_100012_silk_stage_5:{id:208,name:'b_100012_silk_stage_5',color:0xffffff,solid:true},
  air_wall:{id:209,name:'air_wall',color:0xffffff,solid:true},
  anvil_base:{id:210,name:'anvil_base',color:0xffffff,solid:true},
  anvil_top_damaged_0:{id:211,name:'anvil_top_damaged_0',color:0xffffff,solid:true},
  anvil_top_damaged_1:{id:212,name:'anvil_top_damaged_1',color:0xffffff,solid:true},
  anvil_top_damaged_2:{id:213,name:'anvil_top_damaged_2',color:0xffffff,solid:true},
  banner:{id:214,name:'banner',color:0xffffff,solid:true},
  banner_slate:{id:215,name:'banner_slate',color:0xffffff,solid:true},
  bed_feet_end:{id:216,name:'bed_feet_end',color:0xffffff,solid:true},
  bed_feet_side:{id:217,name:'bed_feet_side',color:0xffffff,solid:true},
  bed_feet_top:{id:218,name:'bed_feet_top',color:0xffffff,solid:true},
  bed_head_end:{id:219,name:'bed_head_end',color:0xffffff,solid:true},
  bed_head_side:{id:220,name:'bed_head_side',color:0xffffff,solid:true},
  bed_head_top:{id:221,name:'bed_head_top',color:0xffffff,solid:true},
  bedrock:{id:222,name:'bedrock',color:0xffffff,solid:true},
  beetroots_stage_0:{id:223,name:'beetroots_stage_0',color:0xffffff,solid:true},
  beetroots_stage_1:{id:224,name:'beetroots_stage_1',color:0xffffff,solid:true},
  beetroots_stage_2:{id:225,name:'beetroots_stage_2',color:0xffffff,solid:true},
  beetroots_stage_3:{id:226,name:'beetroots_stage_3',color:0xffffff,solid:true},
  blue_bed_feet_end:{id:227,name:'blue_bed_feet_end',color:0xffffff,solid:true},
  blue_bed_feet_side:{id:228,name:'blue_bed_feet_side',color:0xffffff,solid:true},
  blue_bed_feet_top:{id:229,name:'blue_bed_feet_top',color:0xffffff,solid:true},
  blue_bed_head_end:{id:230,name:'blue_bed_head_end',color:0xffffff,solid:true},
  blue_bed_head_side:{id:231,name:'blue_bed_head_side',color:0xffffff,solid:true},
  blue_bed_head_top:{id:232,name:'blue_bed_head_top',color:0xffffff,solid:true},
  bone_block_side:{id:233,name:'bone_block_side',color:0xffffff,solid:true},
  bone_block_top:{id:234,name:'bone_block_top',color:0xffffff,solid:true},
  bookshelf:{id:235,name:'bookshelf',color:0xffffff,solid:true},
  brewing_stand_base:{id:236,name:'brewing_stand_base',color:0xffffff,solid:true},
  cactus_bottom:{id:237,name:'cactus_bottom',color:0xffffff,solid:true},
  cactus_side:{id:238,name:'cactus_side',color:0xffffff,solid:true},
  cactus_top:{id:239,name:'cactus_top',color:0xffffff,solid:true},
  cake_bottom:{id:240,name:'cake_bottom',color:0xffffff,solid:true},
  cake_inner:{id:241,name:'cake_inner',color:0xffffff,solid:true},
  cake_side:{id:242,name:'cake_side',color:0xffffff,solid:true},
  cake_top:{id:243,name:'cake_top',color:0xffffff,solid:true},
  carrots_stage_0:{id:244,name:'carrots_stage_0',color:0xffffff,solid:true},
  carrots_stage_1:{id:245,name:'carrots_stage_1',color:0xffffff,solid:true},
  carrots_stage_2:{id:246,name:'carrots_stage_2',color:0xffffff,solid:true},
  carrots_stage_3:{id:247,name:'carrots_stage_3',color:0xffffff,solid:true},
  cauldron_bottom:{id:248,name:'cauldron_bottom',color:0xffffff,solid:true},
  cauldron_inner:{id:249,name:'cauldron_inner',color:0xffffff,solid:true},
  cauldron_side:{id:250,name:'cauldron_side',color:0xffffff,solid:true},
  cauldron_top:{id:251,name:'cauldron_top',color:0xffffff,solid:true},
  chorus_flower:{id:252,name:'chorus_flower',color:0xffffff,solid:true},
  chorus_flower_dead:{id:253,name:'chorus_flower_dead',color:0xffffff,solid:true},
  chorus_plant:{id:254,name:'chorus_plant',color:0xffffff,solid:true},
  coal_block:{id:255,name:'coal_block',color:0xffffff,solid:true},
  cobblestone:{id:256,name:'cobblestone',color:0xffffff,solid:true},
  cobblestone_mossy:{id:257,name:'cobblestone_mossy',color:0xffffff,solid:true},
  cocoa_stage_0:{id:258,name:'cocoa_stage_0',color:0xffffff,solid:true},
  cocoa_stage_1:{id:259,name:'cocoa_stage_1',color:0xffffff,solid:true},
  cocoa_stage_2:{id:260,name:'cocoa_stage_2',color:0xffffff,solid:true},
  command_block:{id:261,name:'command_block',color:0xffffff,solid:true},
  comparator_off:{id:262,name:'comparator_off',color:0xffffff,solid:true},
  comparator_on:{id:263,name:'comparator_on',color:0xffffff,solid:true},
  concrete_black:{id:264,name:'concrete_black',color:0xffffff,solid:true},
  concrete_blue:{id:265,name:'concrete_blue',color:0xffffff,solid:true},
  concrete_brown:{id:266,name:'concrete_brown',color:0xffffff,solid:true},
  concrete_cyan:{id:267,name:'concrete_cyan',color:0xffffff,solid:true},
  concrete_gray:{id:268,name:'concrete_gray',color:0xffffff,solid:true},
  concrete_green:{id:269,name:'concrete_green',color:0xffffff,solid:true},
  concrete_light_blue:{id:270,name:'concrete_light_blue',color:0xffffff,solid:true},
  concrete_lime:{id:271,name:'concrete_lime',color:0xffffff,solid:true},
  concrete_magenta:{id:272,name:'concrete_magenta',color:0xffffff,solid:true},
  concrete_orange:{id:273,name:'concrete_orange',color:0xffffff,solid:true},
  concrete_pink:{id:274,name:'concrete_pink',color:0xffffff,solid:true},
  concrete_powder_black:{id:275,name:'concrete_powder_black',color:0xffffff,solid:true},
  concrete_powder_blue:{id:276,name:'concrete_powder_blue',color:0xffffff,solid:true},
  concrete_powder_brown:{id:277,name:'concrete_powder_brown',color:0xffffff,solid:true},
  concrete_powder_cyan:{id:278,name:'concrete_powder_cyan',color:0xffffff,solid:true},
  concrete_powder_gray:{id:279,name:'concrete_powder_gray',color:0xffffff,solid:true},
  concrete_powder_green:{id:280,name:'concrete_powder_green',color:0xffffff,solid:true},
  concrete_powder_light_blue:{id:281,name:'concrete_powder_light_blue',color:0xffffff,solid:true},
  concrete_powder_lime:{id:282,name:'concrete_powder_lime',color:0xffffff,solid:true},
  concrete_powder_magenta:{id:283,name:'concrete_powder_magenta',color:0xffffff,solid:true},
  concrete_powder_orange:{id:284,name:'concrete_powder_orange',color:0xffffff,solid:true},
  concrete_powder_pink:{id:285,name:'concrete_powder_pink',color:0xffffff,solid:true},
  concrete_powder_purple:{id:286,name:'concrete_powder_purple',color:0xffffff,solid:true},
  concrete_powder_red:{id:287,name:'concrete_powder_red',color:0xffffff,solid:true},
  concrete_powder_silver:{id:288,name:'concrete_powder_silver',color:0xffffff,solid:true},
  concrete_powder_white:{id:289,name:'concrete_powder_white',color:0xffffff,solid:true},
  concrete_powder_yellow:{id:290,name:'concrete_powder_yellow',color:0xffffff,solid:true},
  concrete_purple:{id:291,name:'concrete_purple',color:0xffffff,solid:true},
  concrete_red:{id:292,name:'concrete_red',color:0xffffff,solid:true},
  concrete_silver:{id:293,name:'concrete_silver',color:0xffffff,solid:true},
  concrete_white:{id:294,name:'concrete_white',color:0xffffff,solid:true},
  concrete_yellow:{id:295,name:'concrete_yellow',color:0xffffff,solid:true},
  crafting_table_front:{id:296,name:'crafting_table_front',color:0xffffff,solid:true},
  crafting_table_side:{id:297,name:'crafting_table_side',color:0xffffff,solid:true},
  crafting_table_top:{id:298,name:'crafting_table_top',color:0xffffff,solid:true},
  cyan_bed_feet_end:{id:299,name:'cyan_bed_feet_end',color:0xffffff,solid:true},
  cyan_bed_feet_side:{id:300,name:'cyan_bed_feet_side',color:0xffffff,solid:true},
  cyan_bed_feet_top:{id:301,name:'cyan_bed_feet_top',color:0xffffff,solid:true},
  cyan_bed_head_end:{id:302,name:'cyan_bed_head_end',color:0xffffff,solid:true},
  cyan_bed_head_side:{id:303,name:'cyan_bed_head_side',color:0xffffff,solid:true},
  cyan_bed_head_top:{id:304,name:'cyan_bed_head_top',color:0xffffff,solid:true},
  daylight_detector_inverted_top:{id:305,name:'daylight_detector_inverted_top',color:0xffffff,solid:true},
  daylight_detector_side:{id:306,name:'daylight_detector_side',color:0xffffff,solid:true},
  daylight_detector_top:{id:307,name:'daylight_detector_top',color:0xffffff,solid:true},
  deadbush:{id:308,name:'deadbush',color:0xffffff,solid:true},
  debug:{id:309,name:'debug',color:0xffffff,solid:true},
  debug2:{id:310,name:'debug2',color:0xffffff,solid:true},
  destroy_stage_0:{id:311,name:'destroy_stage_0',color:0xffffff,solid:true},
  destroy_stage_1:{id:312,name:'destroy_stage_1',color:0xffffff,solid:true},
  destroy_stage_2:{id:313,name:'destroy_stage_2',color:0xffffff,solid:true},
  destroy_stage_3:{id:314,name:'destroy_stage_3',color:0xffffff,solid:true},
  destroy_stage_4:{id:315,name:'destroy_stage_4',color:0xffffff,solid:true},
  destroy_stage_5:{id:316,name:'destroy_stage_5',color:0xffffff,solid:true},
  destroy_stage_6:{id:317,name:'destroy_stage_6',color:0xffffff,solid:true},
  destroy_stage_7:{id:318,name:'destroy_stage_7',color:0xffffff,solid:true},
  destroy_stage_8:{id:319,name:'destroy_stage_8',color:0xffffff,solid:true},
  destroy_stage_9:{id:320,name:'destroy_stage_9',color:0xffffff,solid:true},
  diamond_block:{id:321,name:'diamond_block',color:0xffffff,solid:true},
  dirt_coarse:{id:322,name:'dirt_coarse',color:0xffffff,solid:true},
  dirt_podzol_side:{id:323,name:'dirt_podzol_side',color:0xffffff,solid:true},
  dirt_podzol_top:{id:324,name:'dirt_podzol_top',color:0xffffff,solid:true},
  dirt_top:{id:325,name:'dirt_top',color:0xffffff,solid:true},
  dispenser_front_horizontal:{id:326,name:'dispenser_front_horizontal',color:0xffffff,solid:true},
  dispenser_front_vertical:{id:327,name:'dispenser_front_vertical',color:0xffffff,solid:true},
  door_acacia_lower:{id:328,name:'door_acacia_lower',color:0xffffff,solid:true},
  door_acacia_upper:{id:329,name:'door_acacia_upper',color:0xffffff,solid:true},
  door_birch_lower:{id:330,name:'door_birch_lower',color:0xffffff,solid:true},
  door_birch_upper:{id:331,name:'door_birch_upper',color:0xffffff,solid:true},
  door_dark_oak_lower:{id:332,name:'door_dark_oak_lower',color:0xffffff,solid:true},
  door_dark_oak_upper:{id:333,name:'door_dark_oak_upper',color:0xffffff,solid:true},
  door_iron_lower:{id:334,name:'door_iron_lower',color:0xffffff,solid:true},
  door_iron_new_lower:{id:335,name:'door_iron_new_lower',color:0xffffff,solid:true},
  door_iron_new_upper:{id:336,name:'door_iron_new_upper',color:0xffffff,solid:true},
  door_iron_upper:{id:337,name:'door_iron_upper',color:0xffffff,solid:true},
  door_jungle_lower:{id:338,name:'door_jungle_lower',color:0xffffff,solid:true},
  door_jungle_upper:{id:339,name:'door_jungle_upper',color:0xffffff,solid:true},
  door_spruce_lower:{id:340,name:'door_spruce_lower',color:0xffffff,solid:true},
  door_spruce_upper:{id:341,name:'door_spruce_upper',color:0xffffff,solid:true},
  door_wood_lower:{id:342,name:'door_wood_lower',color:0xffffff,solid:true},
  door_wood_upper:{id:343,name:'door_wood_upper',color:0xffffff,solid:true},
  double_plant_fern_bottom:{id:344,name:'double_plant_fern_bottom',color:0xffffff,solid:true},
  double_plant_fern_top:{id:345,name:'double_plant_fern_top',color:0xffffff,solid:true},
  double_plant_grass_bottom:{id:346,name:'double_plant_grass_bottom',color:0xffffff,solid:true},
  double_plant_grass_top:{id:347,name:'double_plant_grass_top',color:0xffffff,solid:true},
  double_plant_paeonia_bottom:{id:348,name:'double_plant_paeonia_bottom',color:0xffffff,solid:true},
  double_plant_paeonia_top:{id:349,name:'double_plant_paeonia_top',color:0xffffff,solid:true},
  double_plant_rose_bottom:{id:350,name:'double_plant_rose_bottom',color:0xffffff,solid:true},
  double_plant_rose_top:{id:351,name:'double_plant_rose_top',color:0xffffff,solid:true},
  double_plant_sunflower_back:{id:352,name:'double_plant_sunflower_back',color:0xffffff,solid:true},
  double_plant_sunflower_bottom:{id:353,name:'double_plant_sunflower_bottom',color:0xffffff,solid:true},
  double_plant_sunflower_front:{id:354,name:'double_plant_sunflower_front',color:0xffffff,solid:true},
  double_plant_sunflower_top:{id:355,name:'double_plant_sunflower_top',color:0xffffff,solid:true},
  double_plant_syringa_bottom:{id:356,name:'double_plant_syringa_bottom',color:0xffffff,solid:true},
  double_plant_syringa_top:{id:357,name:'double_plant_syringa_top',color:0xffffff,solid:true},
  dragon_egg:{id:358,name:'dragon_egg',color:0xffffff,solid:true},
  dropper_front_horizontal:{id:359,name:'dropper_front_horizontal',color:0xffffff,solid:true},
  dropper_front_vertical:{id:360,name:'dropper_front_vertical',color:0xffffff,solid:true},
  emerald_block:{id:361,name:'emerald_block',color:0xffffff,solid:true},
  empty:{id:362,name:'empty',color:0xffffff,solid:true},
  enchanting_table_bottom:{id:363,name:'enchanting_table_bottom',color:0xffffff,solid:true},
  enchanting_table_side:{id:364,name:'enchanting_table_side',color:0xffffff,solid:true},
  enchanting_table_top:{id:365,name:'enchanting_table_top',color:0xffffff,solid:true},
  end_stone:{id:366,name:'end_stone',color:0xffffff,solid:true},
  endframe_eye:{id:367,name:'endframe_eye',color:0xffffff,solid:true},
  endframe_side:{id:368,name:'endframe_side',color:0xffffff,solid:true},
  endframe_top:{id:369,name:'endframe_top',color:0xffffff,solid:true},
  farmland_dry:{id:370,name:'farmland_dry',color:0xffffff,solid:true},
  farmland_wet:{id:371,name:'farmland_wet',color:0xffffff,solid:true},
  fern:{id:372,name:'fern',color:0xffffff,solid:true},
  flower_allium:{id:373,name:'flower_allium',color:0xffffff,solid:true},
  flower_blue_orchid:{id:374,name:'flower_blue_orchid',color:0xffffff,solid:true},
  flower_dandelion:{id:375,name:'flower_dandelion',color:0xffffff,solid:true},
  flower_houstonia:{id:376,name:'flower_houstonia',color:0xffffff,solid:true},
  flower_oxeye_daisy:{id:377,name:'flower_oxeye_daisy',color:0xffffff,solid:true},
  flower_paeonia:{id:378,name:'flower_paeonia',color:0xffffff,solid:true},
  flower_pot:{id:379,name:'flower_pot',color:0xffffff,solid:true},
  flower_rose:{id:380,name:'flower_rose',color:0xffffff,solid:true},
  flower_tulip_orange:{id:381,name:'flower_tulip_orange',color:0xffffff,solid:true},
  flower_tulip_pink:{id:382,name:'flower_tulip_pink',color:0xffffff,solid:true},
  flower_tulip_red:{id:383,name:'flower_tulip_red',color:0xffffff,solid:true},
  flower_tulip_white:{id:384,name:'flower_tulip_white',color:0xffffff,solid:true},
  frosted_ice_0:{id:385,name:'frosted_ice_0',color:0xffffff,solid:true},
  frosted_ice_1:{id:386,name:'frosted_ice_1',color:0xffffff,solid:true},
  frosted_ice_2:{id:387,name:'frosted_ice_2',color:0xffffff,solid:true},
  frosted_ice_3:{id:388,name:'frosted_ice_3',color:0xffffff,solid:true},
  fruits_01:{id:389,name:'fruits_01',color:0xffffff,solid:true},
  fruits_02:{id:390,name:'fruits_02',color:0xffffff,solid:true},
  fruits_03:{id:391,name:'fruits_03',color:0xffffff,solid:true},
  fruits_04:{id:392,name:'fruits_04',color:0xffffff,solid:true},
  fruits_05:{id:393,name:'fruits_05',color:0xffffff,solid:true},
  fruits_06:{id:394,name:'fruits_06',color:0xffffff,solid:true},
  fruits_07:{id:395,name:'fruits_07',color:0xffffff,solid:true},
  fruits_08:{id:396,name:'fruits_08',color:0xffffff,solid:true},
  fruits_09:{id:397,name:'fruits_09',color:0xffffff,solid:true},
  fruits_10:{id:398,name:'fruits_10',color:0xffffff,solid:true},
  fruits_11:{id:399,name:'fruits_11',color:0xffffff,solid:true},
  fruits_12:{id:400,name:'fruits_12',color:0xffffff,solid:true},
  furnace_front_off:{id:401,name:'furnace_front_off',color:0xffffff,solid:true},
  furnace_front_on:{id:402,name:'furnace_front_on',color:0xffffff,solid:true},
  furnace_side:{id:403,name:'furnace_side',color:0xffffff,solid:true},
  furnace_top:{id:404,name:'furnace_top',color:0xffffff,solid:true},
  glass_black:{id:405,name:'glass_black',color:0xffffff,solid:true},
  glass_blue:{id:406,name:'glass_blue',color:0xffffff,solid:true},
  glass_brown:{id:407,name:'glass_brown',color:0xffffff,solid:true},
  glass_cyan:{id:408,name:'glass_cyan',color:0xffffff,solid:true},
  glass_gray:{id:409,name:'glass_gray',color:0xffffff,solid:true},
  glass_green:{id:410,name:'glass_green',color:0xffffff,solid:true},
  glass_light_blue:{id:411,name:'glass_light_blue',color:0xffffff,solid:true},
  glass_lime:{id:412,name:'glass_lime',color:0xffffff,solid:true},
  glass_magenta:{id:413,name:'glass_magenta',color:0xffffff,solid:true},
  glass_orange:{id:414,name:'glass_orange',color:0xffffff,solid:true},
  glass_pane_top:{id:415,name:'glass_pane_top',color:0xffffff,solid:true},
  glass_pane_top_black:{id:416,name:'glass_pane_top_black',color:0xffffff,solid:true},
  glass_pane_top_blue:{id:417,name:'glass_pane_top_blue',color:0xffffff,solid:true},
  glass_pane_top_brown:{id:418,name:'glass_pane_top_brown',color:0xffffff,solid:true},
  glass_pane_top_cyan:{id:419,name:'glass_pane_top_cyan',color:0xffffff,solid:true},
  glass_pane_top_gray:{id:420,name:'glass_pane_top_gray',color:0xffffff,solid:true},
  glass_pane_top_green:{id:421,name:'glass_pane_top_green',color:0xffffff,solid:true},
  glass_pane_top_light_blue:{id:422,name:'glass_pane_top_light_blue',color:0xffffff,solid:true},
  glass_pane_top_lime:{id:423,name:'glass_pane_top_lime',color:0xffffff,solid:true},
  glass_pane_top_magenta:{id:424,name:'glass_pane_top_magenta',color:0xffffff,solid:true},
  glass_pane_top_orange:{id:425,name:'glass_pane_top_orange',color:0xffffff,solid:true},
  glass_pane_top_pink:{id:426,name:'glass_pane_top_pink',color:0xffffff,solid:true},
  glass_pane_top_purple:{id:427,name:'glass_pane_top_purple',color:0xffffff,solid:true},
  glass_pane_top_red:{id:428,name:'glass_pane_top_red',color:0xffffff,solid:true},
  glass_pane_top_silver:{id:429,name:'glass_pane_top_silver',color:0xffffff,solid:true},
  glass_pane_top_white:{id:430,name:'glass_pane_top_white',color:0xffffff,solid:true},
  glass_pane_top_yellow:{id:431,name:'glass_pane_top_yellow',color:0xffffff,solid:true},
  glass_pink:{id:432,name:'glass_pink',color:0xffffff,solid:true},
  glass_purple:{id:433,name:'glass_purple',color:0xffffff,solid:true},
  glass_purple_1:{id:434,name:'glass_purple_1',color:0xffffff,solid:true},
  glass_red:{id:435,name:'glass_red',color:0xffffff,solid:true},
  glass_silver:{id:436,name:'glass_silver',color:0xffffff,solid:true},
  glass_silver_1:{id:437,name:'glass_silver_1',color:0xffffff,solid:true},
  glass_white:{id:438,name:'glass_white',color:0xffffff,solid:true},
  glass_yellow:{id:439,name:'glass_yellow',color:0xffffff,solid:true},
  glowstone_hell:{id:440,name:'glowstone_hell',color:0xffffff,solid:true},
  gold_block:{id:441,name:'gold_block',color:0xffffff,solid:true},
  gold_chest_front:{id:442,name:'gold_chest_front',color:0xffffff,solid:true},
  gold_chest_side:{id:443,name:'gold_chest_side',color:0xffffff,solid:true},
  gold_chest_top:{id:444,name:'gold_chest_top',color:0xffffff,solid:true},
  grass_path_side:{id:445,name:'grass_path_side',color:0xffffff,solid:true},
  grass_path_top:{id:446,name:'grass_path_top',color:0xffffff,solid:true},
  grass_side:{id:447,name:'grass_side',color:0xffffff,solid:true},
  grass_side_overlay:{id:448,name:'grass_side_overlay',color:0xffffff,solid:true},
  grass_side_snowed:{id:449,name:'grass_side_snowed',color:0xffffff,solid:true},
  grass_side_snowed_55:{id:450,name:'grass_side_snowed_55',color:0xffffff,solid:true},
  grass_top:{id:451,name:'grass_top',color:0xffffff,solid:true},
  grass_top_1:{id:452,name:'grass_top_1',color:0xffffff,solid:true},
  gray_bed_feet_end:{id:453,name:'gray_bed_feet_end',color:0xffffff,solid:true},
  gray_bed_feet_side:{id:454,name:'gray_bed_feet_side',color:0xffffff,solid:true},
  gray_bed_feet_top:{id:455,name:'gray_bed_feet_top',color:0xffffff,solid:true},
  gray_bed_head_end:{id:456,name:'gray_bed_head_end',color:0xffffff,solid:true},
  gray_bed_head_side:{id:457,name:'gray_bed_head_side',color:0xffffff,solid:true},
  gray_bed_head_top:{id:458,name:'gray_bed_head_top',color:0xffffff,solid:true},
  green_bed_feet_end:{id:459,name:'green_bed_feet_end',color:0xffffff,solid:true},
  green_bed_feet_side:{id:460,name:'green_bed_feet_side',color:0xffffff,solid:true},
  green_bed_feet_top:{id:461,name:'green_bed_feet_top',color:0xffffff,solid:true},
  green_bed_head_end:{id:462,name:'green_bed_head_end',color:0xffffff,solid:true},
  green_bed_head_side:{id:463,name:'green_bed_head_side',color:0xffffff,solid:true},
  green_bed_head_top:{id:464,name:'green_bed_head_top',color:0xffffff,solid:true},
  hardened_clay:{id:465,name:'hardened_clay',color:0xffffff,solid:true},
  hardened_clay_stained_black:{id:466,name:'hardened_clay_stained_black',color:0xffffff,solid:true},
  hardened_clay_stained_blue:{id:467,name:'hardened_clay_stained_blue',color:0xffffff,solid:true},
  hardened_clay_stained_brown:{id:468,name:'hardened_clay_stained_brown',color:0xffffff,solid:true},
  hardened_clay_stained_cyan:{id:469,name:'hardened_clay_stained_cyan',color:0xffffff,solid:true},
  hardened_clay_stained_gray:{id:470,name:'hardened_clay_stained_gray',color:0xffffff,solid:true},
  hardened_clay_stained_green:{id:471,name:'hardened_clay_stained_green',color:0xffffff,solid:true},
  hardened_clay_stained_light_blue:{id:472,name:'hardened_clay_stained_light_blue',color:0xffffff,solid:true},
  hardened_clay_stained_lime:{id:473,name:'hardened_clay_stained_lime',color:0xffffff,solid:true},
  hardened_clay_stained_magenta:{id:474,name:'hardened_clay_stained_magenta',color:0xffffff,solid:true},
  hardened_clay_stained_orange:{id:475,name:'hardened_clay_stained_orange',color:0xffffff,solid:true},
  hardened_clay_stained_pink:{id:476,name:'hardened_clay_stained_pink',color:0xffffff,solid:true},
  hardened_clay_stained_purple:{id:477,name:'hardened_clay_stained_purple',color:0xffffff,solid:true},
  hardened_clay_stained_red:{id:478,name:'hardened_clay_stained_red',color:0xffffff,solid:true},
  hardened_clay_stained_silver:{id:479,name:'hardened_clay_stained_silver',color:0xffffff,solid:true},
  hardened_clay_stained_white:{id:480,name:'hardened_clay_stained_white',color:0xffffff,solid:true},
  hardened_clay_stained_yellow:{id:481,name:'hardened_clay_stained_yellow',color:0xffffff,solid:true},
  hay_block_side:{id:482,name:'hay_block_side',color:0xffffff,solid:true},
  hay_block_top:{id:483,name:'hay_block_top',color:0xffffff,solid:true},
  hopper_inside:{id:484,name:'hopper_inside',color:0xffffff,solid:true},
  hopper_outside:{id:485,name:'hopper_outside',color:0xffffff,solid:true},
  hopper_top:{id:486,name:'hopper_top',color:0xffffff,solid:true},
  ice_packed:{id:487,name:'ice_packed',color:0xffffff,solid:true},
  iron_bars:{id:488,name:'iron_bars',color:0xffffff,solid:true},
  iron_block:{id:489,name:'iron_block',color:0xffffff,solid:true},
  iron_chest_front:{id:490,name:'iron_chest_front',color:0xffffff,solid:true},
  iron_chest_side:{id:491,name:'iron_chest_side',color:0xffffff,solid:true},
  iron_chest_top:{id:492,name:'iron_chest_top',color:0xffffff,solid:true},
  iron_trapdoor:{id:493,name:'iron_trapdoor',color:0xffffff,solid:true},
  itemframe_background:{id:494,name:'itemframe_background',color:0xffffff,solid:true},
  jukebox_side:{id:495,name:'jukebox_side',color:0xffffff,solid:true},
  jukebox_top:{id:496,name:'jukebox_top',color:0xffffff,solid:true},
  lapis_block:{id:497,name:'lapis_block',color:0xffffff,solid:true},
  leaves_acacia:{id:498,name:'leaves_acacia',color:0xffffff,solid:true},
  leaves_acacia_opaque:{id:499,name:'leaves_acacia_opaque',color:0xffffff,solid:true},
  leaves_big_oak:{id:500,name:'leaves_big_oak',color:0xffffff,solid:true},
  leaves_big_oak_opaque:{id:501,name:'leaves_big_oak_opaque',color:0xffffff,solid:true},
  leaves_birch:{id:502,name:'leaves_birch',color:0xffffff,solid:true},
  leaves_birch_opaque:{id:503,name:'leaves_birch_opaque',color:0xffffff,solid:true},
  leaves_jungle:{id:504,name:'leaves_jungle',color:0xffffff,solid:true},
  leaves_jungle_opaque:{id:505,name:'leaves_jungle_opaque',color:0xffffff,solid:true},
  leaves_oak:{id:506,name:'leaves_oak',color:0xffffff,solid:true},
  leaves_oak_opaque:{id:507,name:'leaves_oak_opaque',color:0xffffff,solid:true},
  leaves_spruce:{id:508,name:'leaves_spruce',color:0xffffff,solid:true},
  leaves_spruce_opaque:{id:509,name:'leaves_spruce_opaque',color:0xffffff,solid:true},
  lever:{id:510,name:'lever',color:0xffffff,solid:true},
  log_acacia:{id:511,name:'log_acacia',color:0xffffff,solid:true},
  log_acacia_top:{id:512,name:'log_acacia_top',color:0xffffff,solid:true},
  log_big_oak:{id:513,name:'log_big_oak',color:0xffffff,solid:true},
  log_big_oak_top:{id:514,name:'log_big_oak_top',color:0xffffff,solid:true},
  log_birch:{id:515,name:'log_birch',color:0xffffff,solid:true},
  log_birch_top:{id:516,name:'log_birch_top',color:0xffffff,solid:true},
  log_jungle:{id:517,name:'log_jungle',color:0xffffff,solid:true},
  log_jungle2:{id:518,name:'log_jungle2',color:0xffffff,solid:true},
  log_jungle_top:{id:519,name:'log_jungle_top',color:0xffffff,solid:true},
  log_oak:{id:520,name:'log_oak',color:0xffffff,solid:true},
  log_oak_top:{id:521,name:'log_oak_top',color:0xffffff,solid:true},
  log_spruce:{id:522,name:'log_spruce',color:0xffffff,solid:true},
  log_spruce_top:{id:523,name:'log_spruce_top',color:0xffffff,solid:true},
  melon_side:{id:524,name:'melon_side',color:0xffffff,solid:true},
  melon_stem_connected:{id:525,name:'melon_stem_connected',color:0xffffff,solid:true},
  melon_stem_disconnected:{id:526,name:'melon_stem_disconnected',color:0xffffff,solid:true},
  melon_top:{id:527,name:'melon_top',color:0xffffff,solid:true},
  mob_spawner:{id:528,name:'mob_spawner',color:0xffffff,solid:true},
  mushroom_block_inside:{id:529,name:'mushroom_block_inside',color:0xffffff,solid:true},
  mushroom_block_skin_brown:{id:530,name:'mushroom_block_skin_brown',color:0xffffff,solid:true},
  mushroom_block_skin_red:{id:531,name:'mushroom_block_skin_red',color:0xffffff,solid:true},
  mushroom_block_skin_stem:{id:532,name:'mushroom_block_skin_stem',color:0xffffff,solid:true},
  mushroom_brown:{id:533,name:'mushroom_brown',color:0xffffff,solid:true},
  mushroom_red:{id:534,name:'mushroom_red',color:0xffffff,solid:true},
  mycelium_side:{id:535,name:'mycelium_side',color:0xffffff,solid:true},
  mycelium_top:{id:536,name:'mycelium_top',color:0xffffff,solid:true},
  nest_01:{id:537,name:'nest_01',color:0xffffff,solid:true},
  nest_02:{id:538,name:'nest_02',color:0xffffff,solid:true},
  nether_brick:{id:539,name:'nether_brick',color:0xffffff,solid:true},
  nether_wart_stage_0:{id:540,name:'nether_wart_stage_0',color:0xffffff,solid:true},
  nether_wart_stage_1:{id:541,name:'nether_wart_stage_1',color:0xffffff,solid:true},
  nether_wart_stage_2:{id:542,name:'nether_wart_stage_2',color:0xffffff,solid:true},
  normal_chest_front:{id:543,name:'normal_chest_front',color:0xffffff,solid:true},
  normal_chest_side:{id:544,name:'normal_chest_side',color:0xffffff,solid:true},
  normal_chest_top:{id:545,name:'normal_chest_top',color:0xffffff,solid:true},
  observer_back:{id:546,name:'observer_back',color:0xffffff,solid:true},
  observer_back_lit:{id:547,name:'observer_back_lit',color:0xffffff,solid:true},
  observer_front:{id:548,name:'observer_front',color:0xffffff,solid:true},
  observer_side:{id:549,name:'observer_side',color:0xffffff,solid:true},
  observer_top:{id:550,name:'observer_top',color:0xffffff,solid:true},
  pink_bed_feet_end:{id:551,name:'pink_bed_feet_end',color:0xffffff,solid:true},
  pink_bed_feet_side:{id:552,name:'pink_bed_feet_side',color:0xffffff,solid:true},
  pink_bed_feet_top:{id:553,name:'pink_bed_feet_top',color:0xffffff,solid:true},
  pink_bed_head_end:{id:554,name:'pink_bed_head_end',color:0xffffff,solid:true},
  pink_bed_head_side:{id:555,name:'pink_bed_head_side',color:0xffffff,solid:true},
  pink_bed_head_top:{id:556,name:'pink_bed_head_top',color:0xffffff,solid:true},
  piston_bottom:{id:557,name:'piston_bottom',color:0xffffff,solid:true},
  piston_inner:{id:558,name:'piston_inner',color:0xffffff,solid:true},
  piston_side:{id:559,name:'piston_side',color:0xffffff,solid:true},
  piston_top_normal:{id:560,name:'piston_top_normal',color:0xffffff,solid:true},
  piston_top_sticky:{id:561,name:'piston_top_sticky',color:0xffffff,solid:true},
  planks_acacia:{id:562,name:'planks_acacia',color:0xffffff,solid:true},
  planks_big_oak:{id:563,name:'planks_big_oak',color:0xffffff,solid:true},
  planks_birch:{id:564,name:'planks_birch',color:0xffffff,solid:true},
  planks_jungle:{id:565,name:'planks_jungle',color:0xffffff,solid:true},
  planks_oak:{id:566,name:'planks_oak',color:0xffffff,solid:true},
  planks_spruce:{id:567,name:'planks_spruce',color:0xffffff,solid:true},
  potatoes_stage_0:{id:568,name:'potatoes_stage_0',color:0xffffff,solid:true},
  potatoes_stage_1:{id:569,name:'potatoes_stage_1',color:0xffffff,solid:true},
  potatoes_stage_2:{id:570,name:'potatoes_stage_2',color:0xffffff,solid:true},
  potatoes_stage_3:{id:571,name:'potatoes_stage_3',color:0xffffff,solid:true},
  potatoes_stage_4:{id:572,name:'potatoes_stage_4',color:0xffffff,solid:true},
  prismarine_dark:{id:573,name:'prismarine_dark',color:0xffffff,solid:true},
  prismarine_rough:{id:574,name:'prismarine_rough',color:0xffffff,solid:true},
  pumpkin_face_off:{id:575,name:'pumpkin_face_off',color:0xffffff,solid:true},
  pumpkin_face_on:{id:576,name:'pumpkin_face_on',color:0xffffff,solid:true},
  pumpkin_side:{id:577,name:'pumpkin_side',color:0xffffff,solid:true},
  pumpkin_stem_connected:{id:578,name:'pumpkin_stem_connected',color:0xffffff,solid:true},
  pumpkin_stem_disconnected:{id:579,name:'pumpkin_stem_disconnected',color:0xffffff,solid:true},
  pumpkin_top:{id:580,name:'pumpkin_top',color:0xffffff,solid:true},
  purpur_block:{id:581,name:'purpur_block',color:0xffffff,solid:true},
  purpur_pillar:{id:582,name:'purpur_pillar',color:0xffffff,solid:true},
  purpur_pillar_top:{id:583,name:'purpur_pillar_top',color:0xffffff,solid:true},
  quartz_block_bottom:{id:584,name:'quartz_block_bottom',color:0xffffff,solid:true},
  quartz_block_chiseled:{id:585,name:'quartz_block_chiseled',color:0xffffff,solid:true},
  quartz_block_chiseled_top:{id:586,name:'quartz_block_chiseled_top',color:0xffffff,solid:true},
  quartz_block_lines:{id:587,name:'quartz_block_lines',color:0xffffff,solid:true},
  quartz_block_lines_top:{id:588,name:'quartz_block_lines_top',color:0xffffff,solid:true},
  quartz_block_side:{id:589,name:'quartz_block_side',color:0xffffff,solid:true},
  quartz_block_side_200:{id:590,name:'quartz_block_side_200',color:0xffffff,solid:true},
  quartz_block_top:{id:591,name:'quartz_block_top',color:0xffffff,solid:true},
  quartz_block_top_05:{id:592,name:'quartz_block_top_05',color:0xffffff,solid:true},
  quartz_block_top_201:{id:593,name:'quartz_block_top_201',color:0xffffff,solid:true},
  rail_activator:{id:594,name:'rail_activator',color:0xffffff,solid:true},
  rail_activator_powered:{id:595,name:'rail_activator_powered',color:0xffffff,solid:true},
  rail_detector:{id:596,name:'rail_detector',color:0xffffff,solid:true},
  rail_detector_powered:{id:597,name:'rail_detector_powered',color:0xffffff,solid:true},
  rail_golden:{id:598,name:'rail_golden',color:0xffffff,solid:true},
  rail_golden_powered:{id:599,name:'rail_golden_powered',color:0xffffff,solid:true},
  rail_normal:{id:600,name:'rail_normal',color:0xffffff,solid:true},
  rail_normal_turned:{id:601,name:'rail_normal_turned',color:0xffffff,solid:true},
  red_bed_feet_end:{id:602,name:'red_bed_feet_end',color:0xffffff,solid:true},
  red_bed_feet_side:{id:603,name:'red_bed_feet_side',color:0xffffff,solid:true},
  red_bed_feet_top:{id:604,name:'red_bed_feet_top',color:0xffffff,solid:true},
  red_bed_head_end:{id:605,name:'red_bed_head_end',color:0xffffff,solid:true},
  red_bed_head_side:{id:606,name:'red_bed_head_side',color:0xffffff,solid:true},
  red_bed_head_top:{id:607,name:'red_bed_head_top',color:0xffffff,solid:true},
  red_sand:{id:608,name:'red_sand',color:0xffffff,solid:true},
  red_sandstone_bottom:{id:609,name:'red_sandstone_bottom',color:0xffffff,solid:true},
  red_sandstone_carved:{id:610,name:'red_sandstone_carved',color:0xffffff,solid:true},
  red_sandstone_normal:{id:611,name:'red_sandstone_normal',color:0xffffff,solid:true},
  red_sandstone_smooth:{id:612,name:'red_sandstone_smooth',color:0xffffff,solid:true},
  red_sandstone_top:{id:613,name:'red_sandstone_top',color:0xffffff,solid:true},
  redstone_block:{id:614,name:'redstone_block',color:0xffffff,solid:true},
  redstone_dust_cross:{id:615,name:'redstone_dust_cross',color:0xffffff,solid:true},
  redstone_dust_cross_overlay:{id:616,name:'redstone_dust_cross_overlay',color:0xffffff,solid:true},
  redstone_dust_dot:{id:617,name:'redstone_dust_dot',color:0xffffff,solid:true},
  redstone_dust_line:{id:618,name:'redstone_dust_line',color:0xffffff,solid:true},
  redstone_dust_line0:{id:619,name:'redstone_dust_line0',color:0xffffff,solid:true},
  redstone_dust_line1:{id:620,name:'redstone_dust_line1',color:0xffffff,solid:true},
  redstone_dust_line_overlay:{id:621,name:'redstone_dust_line_overlay',color:0xffffff,solid:true},
  redstone_dust_overlay:{id:622,name:'redstone_dust_overlay',color:0xffffff,solid:true},
  redstone_lamp_off:{id:623,name:'redstone_lamp_off',color:0xffffff,solid:true},
  redstone_lamp_on:{id:624,name:'redstone_lamp_on',color:0xffffff,solid:true},
  redstone_lamp_on_animoff:{id:625,name:'redstone_lamp_on_animoff',color:0xffffff,solid:true},
  redstone_torch_off:{id:626,name:'redstone_torch_off',color:0xffffff,solid:true},
  redstone_torch_on:{id:627,name:'redstone_torch_on',color:0xffffff,solid:true},
  reeds:{id:628,name:'reeds',color:0xffffff,solid:true},
  repeater_off:{id:629,name:'repeater_off',color:0xffffff,solid:true},
  repeater_on:{id:630,name:'repeater_on',color:0xffffff,solid:true},
  sandstone_bottom:{id:631,name:'sandstone_bottom',color:0xffffff,solid:true},
  sandstone_carved:{id:632,name:'sandstone_carved',color:0xffffff,solid:true},
  sandstone_normal:{id:633,name:'sandstone_normal',color:0xffffff,solid:true},
  sandstone_smooth:{id:634,name:'sandstone_smooth',color:0xffffff,solid:true},
  sandstone_top:{id:635,name:'sandstone_top',color:0xffffff,solid:true},
  sapling_acacia:{id:636,name:'sapling_acacia',color:0xffffff,solid:true},
  sapling_birch:{id:637,name:'sapling_birch',color:0xffffff,solid:true},
  sapling_jungle:{id:638,name:'sapling_jungle',color:0xffffff,solid:true},
  sapling_oak:{id:639,name:'sapling_oak',color:0xffffff,solid:true},
  sapling_roofed_oak:{id:640,name:'sapling_roofed_oak',color:0xffffff,solid:true},
  sapling_spruce:{id:641,name:'sapling_spruce',color:0xffffff,solid:true},
  sea_lantern:{id:642,name:'sea_lantern',color:0xffffff,solid:true},
  seeds_cabbage_stage_0:{id:643,name:'seeds_cabbage_stage_0',color:0xffffff,solid:true},
  seeds_cabbage_stage_1:{id:644,name:'seeds_cabbage_stage_1',color:0xffffff,solid:true},
  seeds_cabbage_stage_2:{id:645,name:'seeds_cabbage_stage_2',color:0xffffff,solid:true},
  seeds_cabbage_stage_3:{id:646,name:'seeds_cabbage_stage_3',color:0xffffff,solid:true},
  seeds_cabbage_stage_4:{id:647,name:'seeds_cabbage_stage_4',color:0xffffff,solid:true},
  seeds_cabbage_stage_5:{id:648,name:'seeds_cabbage_stage_5',color:0xffffff,solid:true},
  seeds_carrot_stage_0:{id:649,name:'seeds_carrot_stage_0',color:0xffffff,solid:true},
  seeds_carrot_stage_1:{id:650,name:'seeds_carrot_stage_1',color:0xffffff,solid:true},
  seeds_carrot_stage_2:{id:651,name:'seeds_carrot_stage_2',color:0xffffff,solid:true},
  seeds_carrot_stage_3:{id:652,name:'seeds_carrot_stage_3',color:0xffffff,solid:true},
  seeds_carrot_stage_4:{id:653,name:'seeds_carrot_stage_4',color:0xffffff,solid:true},
  seeds_carrot_stage_5:{id:654,name:'seeds_carrot_stage_5',color:0xffffff,solid:true},
  seeds_pea_stage_0:{id:655,name:'seeds_pea_stage_0',color:0xffffff,solid:true},
  seeds_pea_stage_1:{id:656,name:'seeds_pea_stage_1',color:0xffffff,solid:true},
  seeds_pea_stage_2:{id:657,name:'seeds_pea_stage_2',color:0xffffff,solid:true},
  seeds_pea_stage_3:{id:658,name:'seeds_pea_stage_3',color:0xffffff,solid:true},
  seeds_pea_stage_4:{id:659,name:'seeds_pea_stage_4',color:0xffffff,solid:true},
  seeds_pea_stage_5:{id:660,name:'seeds_pea_stage_5',color:0xffffff,solid:true},
  seeds_tomato_stage_0:{id:661,name:'seeds_tomato_stage_0',color:0xffffff,solid:true},
  seeds_tomato_stage_1:{id:662,name:'seeds_tomato_stage_1',color:0xffffff,solid:true},
  seeds_tomato_stage_2:{id:663,name:'seeds_tomato_stage_2',color:0xffffff,solid:true},
  seeds_tomato_stage_3:{id:664,name:'seeds_tomato_stage_3',color:0xffffff,solid:true},
  seeds_tomato_stage_4:{id:665,name:'seeds_tomato_stage_4',color:0xffffff,solid:true},
  seeds_tomato_stage_5:{id:666,name:'seeds_tomato_stage_5',color:0xffffff,solid:true},
  seeds_wheat1_stage_0:{id:667,name:'seeds_wheat1_stage_0',color:0xffffff,solid:true},
  seeds_wheat1_stage_1:{id:668,name:'seeds_wheat1_stage_1',color:0xffffff,solid:true},
  seeds_wheat1_stage_2:{id:669,name:'seeds_wheat1_stage_2',color:0xffffff,solid:true},
  seeds_wheat1_stage_3:{id:670,name:'seeds_wheat1_stage_3',color:0xffffff,solid:true},
  seeds_wheat1_stage_4:{id:671,name:'seeds_wheat1_stage_4',color:0xffffff,solid:true},
  seeds_wheat1_stage_5:{id:672,name:'seeds_wheat1_stage_5',color:0xffffff,solid:true},
  shulker_top_black:{id:673,name:'shulker_top_black',color:0xffffff,solid:true},
  shulker_top_blue:{id:674,name:'shulker_top_blue',color:0xffffff,solid:true},
  shulker_top_brown:{id:675,name:'shulker_top_brown',color:0xffffff,solid:true},
  shulker_top_cyan:{id:676,name:'shulker_top_cyan',color:0xffffff,solid:true},
  shulker_top_gray:{id:677,name:'shulker_top_gray',color:0xffffff,solid:true},
  shulker_top_green:{id:678,name:'shulker_top_green',color:0xffffff,solid:true},
  shulker_top_light_blue:{id:679,name:'shulker_top_light_blue',color:0xffffff,solid:true},
  shulker_top_lime:{id:680,name:'shulker_top_lime',color:0xffffff,solid:true},
  shulker_top_magenta:{id:681,name:'shulker_top_magenta',color:0xffffff,solid:true},
  shulker_top_orange:{id:682,name:'shulker_top_orange',color:0xffffff,solid:true},
  shulker_top_pink:{id:683,name:'shulker_top_pink',color:0xffffff,solid:true},
  shulker_top_purple:{id:684,name:'shulker_top_purple',color:0xffffff,solid:true},
  shulker_top_red:{id:685,name:'shulker_top_red',color:0xffffff,solid:true},
  shulker_top_silver:{id:686,name:'shulker_top_silver',color:0xffffff,solid:true},
  shulker_top_white:{id:687,name:'shulker_top_white',color:0xffffff,solid:true},
  shulker_top_yellow:{id:688,name:'shulker_top_yellow',color:0xffffff,solid:true},
  silver_chest_front:{id:689,name:'silver_chest_front',color:0xffffff,solid:true},
  silver_chest_side:{id:690,name:'silver_chest_side',color:0xffffff,solid:true},
  silver_chest_top:{id:691,name:'silver_chest_top',color:0xffffff,solid:true},
  slime_face:{id:692,name:'slime_face',color:0xffffff,solid:true},
  soul_sand:{id:693,name:'soul_sand',color:0xffffff,solid:true},
  sponge_wet:{id:694,name:'sponge_wet',color:0xffffff,solid:true},
  stone_andesite:{id:695,name:'stone_andesite',color:0xffffff,solid:true},
  stone_andesite_smooth:{id:696,name:'stone_andesite_smooth',color:0xffffff,solid:true},
  stone_andesite_smooth1:{id:697,name:'stone_andesite_smooth1',color:0xffffff,solid:true},
  stone_diorite:{id:698,name:'stone_diorite',color:0xffffff,solid:true},
  stone_diorite_smooth:{id:699,name:'stone_diorite_smooth',color:0xffffff,solid:true},
  stone_granite:{id:700,name:'stone_granite',color:0xffffff,solid:true},
  stone_granite_smooth:{id:701,name:'stone_granite_smooth',color:0xffffff,solid:true},
  stone_slab_side:{id:702,name:'stone_slab_side',color:0xffffff,solid:true},
  stone_slab_top:{id:703,name:'stone_slab_top',color:0xffffff,solid:true},
  stonebrick:{id:704,name:'stonebrick',color:0xffffff,solid:true},
  stonebrick_carved:{id:705,name:'stonebrick_carved',color:0xffffff,solid:true},
  stonebrick_cracked:{id:706,name:'stonebrick_cracked',color:0xffffff,solid:true},
  stonebrick_mossy:{id:707,name:'stonebrick_mossy',color:0xffffff,solid:true},
  structure_block:{id:708,name:'structure_block',color:0xffffff,solid:true},
  structure_block_corner:{id:709,name:'structure_block_corner',color:0xffffff,solid:true},
  structure_block_data:{id:710,name:'structure_block_data',color:0xffffff,solid:true},
  structure_block_load:{id:711,name:'structure_block_load',color:0xffffff,solid:true},
  structure_block_save:{id:712,name:'structure_block_save',color:0xffffff,solid:true},
  tallgrass:{id:713,name:'tallgrass',color:0xffffff,solid:true},
  tnt_bottom:{id:714,name:'tnt_bottom',color:0xffffff,solid:true},
  tnt_side:{id:715,name:'tnt_side',color:0xffffff,solid:true},
  tnt_top:{id:716,name:'tnt_top',color:0xffffff,solid:true},
  torch_on:{id:717,name:'torch_on',color:0xffffff,solid:true},
  transparency:{id:718,name:'transparency',color:0xffffff,solid:true},
  trapdoor:{id:719,name:'trapdoor',color:0xffffff,solid:true},
  trip_wire:{id:720,name:'trip_wire',color:0xffffff,solid:true},
  trip_wire_source:{id:721,name:'trip_wire_source',color:0xffffff,solid:true},
  vine:{id:722,name:'vine',color:0xffffff,solid:true},
  water_overlay:{id:723,name:'water_overlay',color:0xffffff,solid:true},
  waterlily:{id:724,name:'waterlily',color:0xffffff,solid:true},
  web:{id:725,name:'web',color:0xffffff,solid:true},
  wheat_stage_0:{id:726,name:'wheat_stage_0',color:0xffffff,solid:true},
  wheat_stage_07:{id:727,name:'wheat_stage_07',color:0xffffff,solid:true},
  wheat_stage_1:{id:728,name:'wheat_stage_1',color:0xffffff,solid:true},
  wheat_stage_2:{id:729,name:'wheat_stage_2',color:0xffffff,solid:true},
  wheat_stage_3:{id:730,name:'wheat_stage_3',color:0xffffff,solid:true},
  wheat_stage_4:{id:731,name:'wheat_stage_4',color:0xffffff,solid:true},
  wheat_stage_5:{id:732,name:'wheat_stage_5',color:0xffffff,solid:true},
  wheat_stage_6:{id:733,name:'wheat_stage_6',color:0xffffff,solid:true},
  wheat_stage_7:{id:734,name:'wheat_stage_7',color:0xffffff,solid:true},
  white_bed_feet_end:{id:735,name:'white_bed_feet_end',color:0xffffff,solid:true},
  white_bed_feet_side:{id:736,name:'white_bed_feet_side',color:0xffffff,solid:true},
  white_bed_feet_top:{id:737,name:'white_bed_feet_top',color:0xffffff,solid:true},
  white_bed_head_end:{id:738,name:'white_bed_head_end',color:0xffffff,solid:true},
  white_bed_head_side:{id:739,name:'white_bed_head_side',color:0xffffff,solid:true},
  white_bed_head_top:{id:740,name:'white_bed_head_top',color:0xffffff,solid:true},
  wool_colored_black:{id:741,name:'wool_colored_black',color:0xffffff,solid:true},
  wool_colored_blue:{id:742,name:'wool_colored_blue',color:0xffffff,solid:true},
  wool_colored_brown:{id:743,name:'wool_colored_brown',color:0xffffff,solid:true},
  wool_colored_cyan:{id:744,name:'wool_colored_cyan',color:0xffffff,solid:true},
  wool_colored_gray:{id:745,name:'wool_colored_gray',color:0xffffff,solid:true},
  wool_colored_green:{id:746,name:'wool_colored_green',color:0xffffff,solid:true},
  wool_colored_light_blue:{id:747,name:'wool_colored_light_blue',color:0xffffff,solid:true},
  wool_colored_lime:{id:748,name:'wool_colored_lime',color:0xffffff,solid:true},
  wool_colored_magenta:{id:749,name:'wool_colored_magenta',color:0xffffff,solid:true},
  wool_colored_orange:{id:750,name:'wool_colored_orange',color:0xffffff,solid:true},
  wool_colored_pink:{id:751,name:'wool_colored_pink',color:0xffffff,solid:true},
  wool_colored_purple:{id:752,name:'wool_colored_purple',color:0xffffff,solid:true},
  wool_colored_red:{id:753,name:'wool_colored_red',color:0xffffff,solid:true},
  wool_colored_silver:{id:754,name:'wool_colored_silver',color:0xffffff,solid:true},
  wool_colored_white:{id:755,name:'wool_colored_white',color:0xffffff,solid:true},
  wool_colored_yellow:{id:756,name:'wool_colored_yellow',color:0xffffff,solid:true},
  yellow_bed_feet_end:{id:757,name:'yellow_bed_feet_end',color:0xffffff,solid:true},
  yellow_bed_feet_side:{id:758,name:'yellow_bed_feet_side',color:0xffffff,solid:true},
  yellow_bed_feet_top:{id:759,name:'yellow_bed_feet_top',color:0xffffff,solid:true},
  yellow_bed_head_end:{id:760,name:'yellow_bed_head_end',color:0xffffff,solid:true},
  yellow_bed_head_side:{id:761,name:'yellow_bed_head_side',color:0xffffff,solid:true},
  yellow_bed_head_top:{id:762,name:'yellow_bed_head_top',color:0xffffff,solid:true},
};
const BLOCK_LIST = Object.values(BLOCKS).map(b=>b.id).filter(id=>id!==0);
const blockById = {}; for(const k in BLOCKS) blockById[BLOCKS[k].id]=BLOCKS[k];

// Rich procedural textures (canvas-based, no image files)
function makeTexProcedural(b){
  const c=document.createElement('canvas'); c.width=16; c.height=16;
  const ctx=c.getContext('2d');
  const base='#'+b.color.toString(16).padStart(6,'0');
  ctx.fillStyle=base; ctx.fillRect(0,0,16,16);
  const id=b.id;
  if(id===1){ // grass: green with darker blade strokes + dirt specks
    for(let i=0;i<200;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(20,60,10,'+(0.2+Math.random()*0.4)+')'; ctx.fillRect(x,y,1,1); }
    for(let i=0;i<40;i++){ const x=Math.random()*16|0; ctx.strokeStyle='rgba(30,80,15,0.6)'; ctx.beginPath(); ctx.moveTo(x,16); ctx.lineTo(x+Math.random()*3-1.5,16-Math.random()*6-2); ctx.stroke(); }
  } else if(id===2){ // dirt: brown with pebbles
    for(let i=0;i<120;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; const v=Math.random()*60-30; ctx.fillStyle='rgba('+(120+v)+','+(80+v*0.5)+','+(50+v*0.3)+',0.7)'; ctx.fillRect(x,y,1+Math.random()*2|0,1+Math.random()*2|0); }
  } else if(id===3){ // stone: grey with cracks
    for(let i=0;i<80;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(60,60,60,'+(0.3+Math.random()*0.4)+')'; ctx.fillRect(x,y,1,1); }
    ctx.strokeStyle='rgba(40,40,40,0.5)';
    for(let i=0;i<4;i++){ ctx.beginPath(); ctx.moveTo(Math.random()*16,Math.random()*16); ctx.lineTo(Math.random()*16,Math.random()*16); ctx.stroke(); }
  } else if(id===4){ // wood: vertical grain
    for(let x=0;x<16;x+=4){ ctx.fillStyle='rgba(60,35,15,0.5)'; ctx.fillRect(x,0,1,16); }
    for(let i=0;i<60;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(100,60,30,0.4)'; ctx.fillRect(x,y,1,1); }
  } else if(id===5){ // leaves: dark green patches
    for(let i=0;i<150;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(20,50,20,'+(0.3+Math.random()*0.5)+')'; ctx.fillRect(x,y,2,2); }
  } else if(id===6){ // sand: tan speckles
    for(let i=0;i<100;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(180,160,100,0.5)'; ctx.fillRect(x,y,1,1); }
  } else if(id===8){ // coal: dark with black specks
    for(let i=0;i<60;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(10,10,10,0.8)'; ctx.fillRect(x,y,2,2); }
  } else if(id===9){ // iron: tan with orange specks
    for(let i=0;i<50;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(220,120,60,0.7)'; ctx.fillRect(x,y,2,2); }
  } else if(id===10){ // glass: light blue with grid
    ctx.strokeStyle='rgba(150,200,230,0.6)'; ctx.strokeRect(0,0,16,16);
    for(let i=0;i<20;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(200,230,255,0.3)'; ctx.fillRect(x,y,1,1); }
  } else if(id===11){ // snow: white with light blue specks
    for(let i=0;i<60;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(180,200,230,0.5)'; ctx.fillRect(x,y,1,1); }
  } else if(id===14){ // torch: orange flame top
    ctx.fillStyle='#5a3a1a'; ctx.fillRect(6,8,4,24); // stick
    for(let i=0;i<60;i++){ const x=Math.random()*16|0,y=Math.random()*8|0; ctx.fillStyle='rgba(255,160,40,0.7)'; ctx.fillRect(x,y,1,1); }
  } else if(id===15){ // crafting: brown with grid
    ctx.strokeStyle='rgba(60,40,10,0.6)'; for(let i=0;i<=4;i++){ ctx.beginPath(); ctx.moveTo(i*8,0); ctx.lineTo(i*8,16); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0,i*8); ctx.lineTo(16,i*8); ctx.stroke(); }
  } else if(id===16){ // chest: brown with dark band
    ctx.fillStyle='rgba(40,25,10,0.6)'; ctx.fillRect(0,12,16,8);
    for(let i=0;i<60;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(80,50,20,0.4)'; ctx.fillRect(x,y,1,1); }
  } else if(id===17){ // brick: red-orange with mortar lines
    ctx.fillStyle='rgba(200,180,160,0.5)'; for(let y=0;y<16;y+=8){ ctx.fillRect(0,y,16,2); } for(let x=0;x<16;x+=16){ for(let y=0;y<16;y+=16){ ctx.fillRect(x,y,2,8); } }
  } else if(id===18){ // gold: yellow with specks
    for(let i=0;i<80;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(255,220,80,0.6)'; ctx.fillRect(x,y,2,2); }
  } else if(id===19){ // diamond: cyan with specks
    for(let i=0;i<80;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(120,240,240,0.6)'; ctx.fillRect(x,y,2,2); }
  } else if(id===20){ // ladder: brown rails
    ctx.fillStyle='rgba(60,35,15,0.8)'; ctx.fillRect(4,0,4,16); ctx.fillRect(24,0,4,16);
    for(let y=4;y<16;y+=8){ ctx.fillRect(4,y,24,3); }
  } else if(id===21){ // bed: red with white pillow
    ctx.fillStyle='rgba(240,240,240,0.8)'; ctx.fillRect(0,0,16,10);
    ctx.fillStyle='rgba(180,40,40,0.6)'; for(let i=0;i<60;i++){ const x=Math.random()*16|0,y=10+Math.random()*22|0; ctx.fillRect(x,y,1,1); }
  } else { // default: generic noise
    for(let i=0;i<80;i++){ const x=Math.random()*16|0,y=Math.random()*16|0; ctx.fillStyle='rgba(0,0,0,0.2)'; ctx.fillRect(x,y,1,1); }
  }
  const t=new THREE.CanvasTexture(c);
  t.magFilter=THREE.NearestFilter; t.minFilter=THREE.NearestFilter;
  return t;
}
const texCache={};
function texFor(b){ if(texCache[b.id]) return texCache[b.id]; const t=makeTexProcedural(b); texCache[b.id]=t; return t; }

// Attempt to load real Blockman Go-style textures from textures/<key>.png with NearestFilter.
// Falls back to procedural texture on missing/corrupt/blocked images.
// Some pack textures (grass, leaves) are stored as grayscale masks that the game must tint
// with the block colour; otherwise they render as flat white/grey in the world.
const texTint={}; // block id -> THREE.Color applied to a grayscale texture
function isGrayTexture(tex){
  try{
    const c=document.createElement('canvas'); c.width=16; c.height=16;
    const x=c.getContext('2d'); x.drawImage(tex.image,0,0,16,16);
    const d=x.getImageData(0,0,16,16).data;
    let sat=0,n=0;
    for(let i=0;i<d.length;i+=4){ sat+=Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]); n++; }
    return n>0 && sat/n<10;
  }catch(e){ return false; }
}
// Some BLOCKS keys do not match their PNG file name: crop stages drop the
// leading 'b_', and six alt-texture blocks use '-' before the number.
const TEX_FILE_ALIASES={
  glass_purple_1:'glass_purple-1', glass_silver_1:'glass_silver-1',
  grass_side_snowed_55:'grass_side_snowed-55', quartz_block_side_200:'quartz_block_side-200',
  quartz_block_top_05:'quartz_block_top-05', quartz_block_top_201:'quartz_block_top-201'
};
function textureFileKey(key){
  if(TEX_FILE_ALIASES[key]) return TEX_FILE_ALIASES[key];
  if(key.indexOf('b_')===0 && key.indexOf('_stage_')>0) return key.slice(2);
  return key;
}
function preloadRealTextures(){
  if(!window.THREE) return;
  const loader=new THREE.TextureLoader();
  for(const key in BLOCKS){
    const b=BLOCKS[key];
    if(!b || b.id===0) continue;
    if(key==='bucket' || key==='waterbucket') continue;
    (function(b,key){
      loader.load('textures/'+textureFileKey(key)+'.png',
        function(tex){
          try{
            tex.magFilter=THREE.NearestFilter; tex.minFilter=THREE.NearestFilter; tex.needsUpdate=true;
            if(isGrayTexture(tex)) texTint[b.id]=new THREE.Color(b.color);
            texCache[b.id]=tex;
            if(materials[b.id]){
              materials[b.id].map=tex;
              if(texTint[b.id]) materials[b.id].color.copy(texTint[b.id]);
              materials[b.id].needsUpdate=true;
            }
            if(typeof buildHotbar==='function') buildHotbar();
          }catch(e){}
        },
        undefined,
        function(){ /* keep procedural fallback */ }
      );
    })(b,key);
  }
}

// ===== Audio (Web Audio synth, offline & lightweight) =====
const audioState = { sfx:true, music:false, sfxVol:0.6, musicVol:0.35 };
try { const _s=JSON.parse(localStorage.getItem('bw.audio')||'{}'); Object.assign(audioState,_s); } catch(e){}
let audioCtx=null, noiseBuffer=null;
function getAudioCtx(){
  if(!audioCtx){ try{ audioCtx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ audioCtx=null; } }
  if(audioCtx && !noiseBuffer){
    const sz=Math.floor(audioCtx.sampleRate*1);
    noiseBuffer=audioCtx.createBuffer(1,sz,audioCtx.sampleRate);
    const d=noiseBuffer.getChannelData(0);
    for(let i=0;i<sz;i++) d[i]=Math.random()*2-1;
  }
  if(audioCtx && audioCtx.state==='suspended') audioCtx.resume();
  return audioCtx;
}
let audioUnlocked=false;
function unlockAudio(){ if(audioUnlocked) return; audioUnlocked=true; getAudioCtx(); if(audioState.music) startMusic(); }
window.addEventListener('pointerdown', unlockAudio, {once:true});
window.addEventListener('keydown', unlockAudio, {once:true});
window.addEventListener('touchstart', unlockAudio, {once:true});
window.addEventListener('beforeunload', stopMusic);
document.addEventListener('visibilitychange', ()=>{ if(document.hidden) stopMusic(); else if(audioState.music && audioUnlocked) startMusic(); });
function envGain(ctx, peak, dur){
  const g=ctx.createGain(); const t=ctx.currentTime;
  g.gain.setValueAtTime(0.0001,t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0001,peak), t+0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t+dur);
  return g;
}
function playTone(freq, dur, vol, type='square', slide=0){
  if(!audioState.sfx) return;
  const ctx=getAudioCtx(); if(!ctx) return;
  const o=ctx.createOscillator(); o.type=type;
  const g=envGain(ctx, vol*audioState.sfxVol, dur);
  o.frequency.setValueAtTime(Math.max(40,freq), ctx.currentTime);
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq+slide), ctx.currentTime+dur);
  o.connect(g).connect(ctx.destination);
  o.start(); o.stop(ctx.currentTime+dur+0.03);
}
function playNoise(dur, vol, filterFreq=1200){
  if(!audioState.sfx) return;
  const ctx=getAudioCtx(); if(!ctx || !noiseBuffer) return;
  const src=ctx.createBufferSource(); src.buffer=noiseBuffer;
  const filt=ctx.createBiquadFilter(); filt.type='lowpass'; filt.frequency.value=filterFreq;
  const g=envGain(ctx, vol*audioState.sfxVol, dur);
  src.connect(filt).connect(g).connect(ctx.destination);
  const off=Math.random()*(noiseBuffer.duration-dur);
  src.start(ctx.currentTime, off, dur);
  src.stop(ctx.currentTime+dur+0.03);
}
function playSndFile(path){
  if(!audioState.sfx) return;
  try{ const a=new Audio(path); a.volume=Math.max(0,Math.min(1,audioState.sfxVol*0.8)); a.play().catch(()=>{}); }catch(e){}
}
function ultraDigSound(id){
  const b=blockById[id]; const key=b? (Object.keys(BLOCKS).find(k=>BLOCKS[k]===b)||'') : '';
  if(/grass|dirt|earth|podzol/.test(key)) return 'sounds/dig/grass_dig.mp3';
  if(/sand/.test(key)) return 'sounds/dig/sand_dig.mp3';
  if(/snow|ice/.test(key)) return 'sounds/dig/snow_dig.mp3';
  if(/wood|log|plank|tree/.test(key)) return 'sounds/dig/wood_dig1.mp3';
  if(/gold/.test(key)) return 'sounds/dig/gold_dig1.mp3';
  if(/leaves/.test(key)) return 'sounds/dig/air_dig1.mp3';
  return 'sounds/dig/stone.mp3';
}
function sfxBlockBreak(id){
  playSndFile(ultraDigSound(id));
  if(id===7||id===22||id===23){ playNoise(0.28,0.45,1600); playTone(200,0.18,0.3,'sine',-90); return; }
  if(id===4||id===26||id===27||id===28||id===29||id===30||id===31||id===15||id===16||id===20||id===21){ playTone(170,0.12,0.35,'square',-60); playNoise(0.07,0.22,900); return; }
  if(id===5||id===1||id===2||id===6||id===66||id===49||id===48||id===67||id===68||id===69||id===70||id===71||id===72||id===73){ playNoise(0.14,0.32,700); playTone(110,0.09,0.2,'triangle',-40); return; }
  if(id===10){ playTone(1300,0.16,0.32,'sine',-500); playTone(900,0.1,0.18,'sine',-250); return; }
  if(id===11||id===50||id===51){ playNoise(0.1,0.28,2200); playTone(620,0.08,0.18,'sine',-120); return; }
  if(id===12){ playTone(260,0.1,0.3,'square',-80); playNoise(0.06,0.2,1000); return; }
  // default stone
  playNoise(0.09,0.38,1300); playTone(290,0.07,0.28,'square',-110);
}
function sfxBlockPlace(id){ sfxBlockBreak(id); playTone(500,0.04,0.12,'sine',0); playSndFile('sounds/dig/lay1.mp3'); }
function sfxStep(surfaceId){
  if(surfaceId===7||surfaceId===23||surfaceId===22){ playNoise(0.12,0.25,900); return; }
  if(surfaceId===4||surfaceId===26||surfaceId===27||surfaceId===28||surfaceId===29||surfaceId===30||surfaceId===31||surfaceId===15||surfaceId===16){ playTone(150,0.06,0.18,'square',-40); return; }
  if(surfaceId===5||surfaceId===1||surfaceId===2||surfaceId===6||surfaceId===66||surfaceId===49||surfaceId===48){ playNoise(0.08,0.2,600); return; }
  if(surfaceId===10){ playTone(700,0.05,0.15,'sine',-100); return; }
  playNoise(0.06,0.22,1100); playTone(220,0.05,0.15,'square',-60);
}
function sfxJump(){ playTone(420,0.1,0.22,'sine',260); }
function sfxLand(){ playNoise(0.1,0.3,700); playTone(120,0.08,0.2,'triangle',-40); }
function sfxWaterSplash(){ playNoise(0.3,0.4,1800); playTone(300,0.2,0.2,'sine',-150); playSndFile('sounds/liquid/splash.mp3'); }
function sfxLavaHurt(){ playNoise(0.2,0.35,600); playTone(90,0.25,0.3,'sawtooth',-40); playSndFile('sounds/fire/fire.mp3'); }
function sfxMobAttack(){ playNoise(0.15,0.3,500); playTone(140,0.12,0.25,'sawtooth',-60); }
function sfxUI(){ if(audioState.sfx) playTone(880,0.05,0.18,'sine',0); }
function sfxEmote(){ if(audioState.sfx) { playTone(660,0.08,0.2,'sine',330); playTone(990,0.08,0.18,'sine',0); } }
function sfxHotbar(){ if(audioState.sfx) playTone(520,0.04,0.15,'square',0); }

// Background music (procedural cheerful loop)
let musicTimer=null, musicStep=0;
const musicNotes=[262,294,330,392,440,392,330,294, 262,330,392,440,523,440,392,330];
function startMusic(){
  if(musicTimer) return;
  if(!audioState.music) return;
  const ctx=getAudioCtx(); if(!ctx) return;
  musicTimer=setInterval(()=>{
    if(!audioState.music){ stopMusic(); return; }
    const f=musicNotes[musicStep % musicNotes.length]; musicStep++;
    const o=ctx.createOscillator(); o.type='triangle';
    const g=ctx.createGain(); const t=ctx.currentTime;
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001,0.12*audioState.musicVol), t+0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t+0.22);
    o.frequency.value=f;
    // bass
    const o2=ctx.createOscillator(); o2.type='sine'; o2.frequency.value=f/2;
    const g2=ctx.createGain(); g2.gain.setValueAtTime(0.0001,t); g2.gain.exponentialRampToValueAtTime(Math.max(0.0001,0.08*audioState.musicVol),t+0.02); g2.gain.exponentialRampToValueAtTime(0.0001,t+0.22);
    o.connect(g).connect(ctx.destination); o2.connect(g2).connect(ctx.destination);
    o.start(); o.stop(t+0.24); o2.start(); o2.stop(t+0.24);
  }, 230);
}
function stopMusic(){ if(musicTimer){ clearInterval(musicTimer); musicTimer=null; } }
function persistAudio(){ try{ localStorage.setItem('bw.audio', JSON.stringify(audioState)); }catch(e){} }
function settingsSfx(on){ audioState.sfx=on; persistAudio(); if(on) sfxUI(); }
function settingsSfxVol(v){ audioState.sfxVol=+v/100; persistAudio(); }
function settingsMusic(on){ audioState.music=on; persistAudio(); if(on){ startMusic(); } else { stopMusic(); } }
function settingsMusicVol(v){ audioState.musicVol=+v/100; persistAudio(); }

// Scene setup
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9fd0f6);
const fog=new THREE.Fog(0xbfe6ff, 50, 125);
scene.fog=fog;
const camera=new THREE.PerspectiveCamera(75, innerWidth/innerHeight, 0.1, 200);
// Camera actually used for rendering; positioned from the player each frame (third-person rig).
const viewCamera=new THREE.PerspectiveCamera(75, innerWidth/innerHeight, 0.1, 200);
let renderer=null;
try{ renderer=new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance', failIfMajorPerformanceCaveat:false}); }catch(e){ bwErr('webgl',e); }
if(!renderer){
  const ld=document.getElementById('loading');
  if(ld){ ld.textContent='WebGL is not available on this device/browser. Please update Android System WebView / Chrome and reopen.'; ld.style.display='flex'; }
  throw new Error('WebGL unavailable');
}
renderer.setSize(innerWidth,innerHeight);
// Cap the drawing buffer on budget phones (Realme C51 etc.) to keep the GPU responsive.
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1));
renderer.setClearColor(0x9fd0f6,1);
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.shadowMap.enabled=false;
document.getElementById('game').appendChild(renderer.domElement);
renderer.domElement.addEventListener('webglcontextlost', e=>{ e.preventDefault(); bwErr('webgl','context lost - recovering'); }, false);
renderer.domElement.addEventListener('webglcontextrestored', ()=>{ bwSafe('ctx-restore', ()=>{ applyRenderScale(); rebuildAllChunks(); }); }, false);

const controls=new THREE.PointerLockControls(camera, document.body);
scene.add(controls.getObject());
// NOTE: the controls object doubles as the player physics position, so it is never
// offset. viewCamera is placed behind/above it every frame in animate().

// Lighting
const amb=new THREE.AmbientLight(0xffffff,0.5); scene.add(amb);
const sun=new THREE.DirectionalLight(0xfff6e2,0.9); sun.position.set(60,90,40); sun.castShadow=true;
sun.shadow.mapSize.width=128; sun.shadow.mapSize.height=128;
sun.shadow.camera.near=10; sun.shadow.camera.far=200;
sun.shadow.camera.left=-20; sun.shadow.camera.right=20; sun.shadow.camera.top=20; sun.shadow.camera.bottom=-20;
scene.add(sun);
const hemi=new THREE.HemisphereLight(0xbfeaff,0x5aa83a,0.4); scene.add(hemi);
// stars (visible at night)
const starGeo=new THREE.BufferGeometry();
const starPos=[];
for(let i=0;i<300;i++){ starPos.push((Math.random()-0.5)*200, 40+Math.random()*60, (Math.random()-0.5)*200); }
starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos,3));
const starMat=new THREE.PointsMaterial({color:0xffffff, size:0.6, transparent:true, opacity:0.9});
const stars=new THREE.Points(starGeo, starMat); stars.visible=false; scene.add(stars);
// ===== Puffy Blockman-style clouds =====
const cloudTexture=(function(){
  const c=document.createElement('canvas'); c.width=96; c.height=48;
  const g=c.getContext('2d');
  const blobs=[[18,30,16],[34,22,18],[52,20,17],[70,26,15],[84,32,12],[30,34,14],[62,34,15],[46,34,16]];
  for(let pass=0;pass<2;pass++){
    g.fillStyle = pass===0 ? 'rgba(190,225,255,0.55)' : 'rgba(255,255,255,0.95)';
    for(const [x,y,r] of blobs){ g.beginPath(); g.arc(x, y+(pass?0:3), r-(pass?0:3), 0, Math.PI*2); g.fill(); }
  }
  const t=new THREE.CanvasTexture(c); t.magFilter=THREE.LinearFilter; t.minFilter=THREE.LinearFilter; return t;
})();
const clouds=[];
for(let i=0;i<12;i++){
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cloudTexture,transparent:true,depthWrite:false,fog:false,opacity:0.95}));
  sp.scale.set(34+Math.random()*28, 15+Math.random()*8, 1);
  sp.position.set((Math.random()-0.5)*260, 62+Math.random()*26, (Math.random()-0.5)*260);
  scene.add(sp); clouds.push({mesh:sp, speed:0.8+Math.random()*1.4});
}
function updateClouds(dt, p){
  for(const c of clouds){
    c.mesh.position.x += c.speed*dt;
    if(c.mesh.position.x > p.x+150) c.mesh.position.x = p.x-150;
    if(c.mesh.position.x < p.x-150) c.mesh.position.x = p.x+150;
    if(c.mesh.position.z > p.z+150) c.mesh.position.z = p.z-150;
    if(c.mesh.position.z < p.z-150) c.mesh.position.z = p.z+150;
    c.mesh.material.opacity = 0.9;
  }
}


// ===== Sun, moon phases and 2D effect icons from the supplied sprite art =====
const SKYASSETS=window.SKY||{};
function skyTexture(data){
  const t=new THREE.TextureLoader().load(data);
  t.magFilter=THREE.NearestFilter; t.minFilter=THREE.NearestFilter; t.generateMipmaps=false;
  return t;
}
let sunSprite=null, moonSprite=null, moonTextures=[];
if(SKYASSETS.sun){
  sunSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:skyTexture(SKYASSETS.sun),transparent:true,depthWrite:false,fog:false}));
  sunSprite.scale.set(30,30,1); scene.add(sunSprite);
}
if(SKYASSETS.moons && SKYASSETS.moons.length){
  moonTextures=SKYASSETS.moons.map(skyTexture);
  moonSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:moonTextures[0],transparent:true,depthWrite:false,fog:false}));
  moonSprite.scale.set(22,22,1); scene.add(moonSprite);
}
const FX_ICONS={};
(function(){ const f=SKYASSETS.fx||{}; for(const k in f){ FX_ICONS[k]=skyTexture(f[k]); } })();

// small sprite-based effects (hearts, snowflakes, sparks, suns...) used by the magic system
const fxSpriteList=[];
function spriteBurst(icon,x,y,z,n,spread,rise,size){
  const tex=FX_ICONS[icon]; if(!tex) return;
  for(let i=0;i<(n||6);i++){
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,fog:false}));
    s.position.set(x+(Math.random()-0.5)*spread, y+(Math.random()-0.5)*spread*0.6, z+(Math.random()-0.5)*spread);
    s.scale.setScalar((size||0.5)*(0.8+Math.random()*0.6));
    scene.add(s);
    fxSpriteList.push({mesh:s,life:0,dur:0.9+Math.random()*0.6,vy:(rise||1.2)*(0.6+Math.random()*0.8),vx:(Math.random()-0.5)*spread*0.6,vz:(Math.random()-0.5)*spread*0.6});
  }
  if(fxSpriteList.length>80){ fxSpriteList.splice(0,fxSpriteList.length-80).forEach(o=>scene.remove(o.mesh)); }
}
function updateFxSprites(dt){
  for(let i=fxSpriteList.length-1;i>=0;i--){
    const o=fxSpriteList[i]; o.life+=dt;
    if(o.life>=o.dur){ scene.remove(o.mesh); o.mesh.material.dispose(); fxSpriteList.splice(i,1); continue; }
    o.mesh.position.x+=o.vx*dt; o.mesh.position.y+=o.vy*dt; o.mesh.position.z+=o.vz*dt;
    o.mesh.material.opacity=1-o.life/o.dur;
  }
}

// World data
const CHUNK=16, RENDER=1;
const world=new Map(); // key "x,y,z" -> block id
function key(x,y,z){ return x+','+y+','+z; }
function getBlock(x,y,z){ return world.get(key(x,y,z))||0; }
function setBlock(x,y,z,id){ if(id===0) world.delete(key(x,y,z)); else world.set(key(x,y,z),id); }

// World seed (compact persistence)
let worldSeed=0;
try{ const ss=localStorage.getItem('bw.seed'); if(ss) worldSeed=(+ss)||0; }catch(e){}
if(!worldSeed){ worldSeed=(Math.random()*2147483647)|0; try{ localStorage.setItem('bw.seed', worldSeed); }catch(e){} }
// Simple noise (value noise)
function hash(x,y,z){ let n=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,1274126177); n^=Math.imul(worldSeed,2654435761); n=Math.imul(n^(n>>>16),2246822507); n=Math.imul(n^(n>>>13),3266489909); return ((n^(n>>>16))>>>0)/4294967296; }
function noise2(x,z){ 
  const ix=Math.floor(x), iz=Math.floor(z);
  const fx=x-ix, fz=z-iz;
  const a=hash(ix,0,iz), b=hash(ix+1,0,iz), c=hash(ix,0,iz+1), d=hash(ix+1,0,iz+1);
  const ux=fx*fx*(3-2*fx), uz=fz*fz*(3-2*fz);
  return a*(1-ux)*(1-uz)+b*ux*(1-uz)+c*(1-ux)*uz+d*ux*uz;
}
function heightAt(x,z){
  let h=0, amp=8, freq=0.05;
  for(let i=0;i<4;i++){ h+=noise2(x*freq,z*freq)*amp; amp*=0.5; freq*=2; }
  return Math.floor(h+4);
}

// Generate initial world
function genChunk(cx,cz){
  for(let x=0;x<CHUNK;x++) for(let z=0;z<CHUNK;z++){
    const wx=cx*CHUNK+x, wz=cz*CHUNK+z;
    const h=heightAt(wx,wz);
    for(let y=0;y<=h;y++){
      let id=2; // dirt
      if(y===h) id= (h>6?1:6); // grass or sand
      if(y<h-3) id=3; // stone
      if(y===0) id=3;
      setBlock(wx,y,wz,id);
    }
    // carve caves underground
    for(let y=1;y<h-1;y++){
      const cn=noise2(wx*0.12,wz*0.12)+noise2(wx*0.25+100,wz*0.25+100)*0.5 - (y/(h+1))*0.65;
      if(cn>0.58){ setBlock(wx,y,wz,0); }
    }
    // trees
    if(hash(wx,0,wz)>0.88 && h>3){
      const th=4+ (hash(wx,1,wz)*3|0);
      for(let i=1;i<=th;i++) setBlock(wx,h+i,wz,4);
      for(let dx=-2;dx<=2;dx++) for(let dz=-2;dz<=2;dz++) for(let dy=0;dy<=2;dy++){
        if(Math.abs(dx)+Math.abs(dz)+dy<5) setBlock(wx+dx,h+th-1+dy,wz+dz,5);
      }
    }
    // coal/iron/gold/diamond single
    if(hash(wx,2,wz)>0.97){ setBlock(wx,h-2,wz,8); }
    if(hash(wx,3,wz)>0.985){ setBlock(wx,h-3,wz,9); }
    if(hash(wx,4,wz)>0.992 && h>8){ setBlock(wx,Math.max(1,h-8),wz,18); }
    if(hash(wx,5,wz)>0.997 && h>10){ setBlock(wx,Math.max(1,h-12),wz,19); }
  }
  // ore veins (cluster) per chunk
  const veinCount=1+(hash(cx,7,cz)*2|0);
  for(let v=0;v<veinCount;v++){
    const vx=cx*CHUNK+(hash(cx,v,cz)*15|0);
    const vz=cz*CHUNK+(hash(cx,v+1,cz)*15|0);
    const vh=heightAt(vx,vz);
    const vy=Math.max(1, vh-6 - (hash(cx,v+2,cz)*8|0));
    const oid = hash(cx,v+3,cz)>0.5 ? 18 : (hash(cx,v+4,cz)>0.7 ? 19 : (hash(cx,v+5,cz)>0.5?8:9));
    for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++) for(let dz=-1;dz<=1;dz++){
      const x=vx+dx, y=vy+dy, z=vz+dz;
      if(y<1) continue;
      if(getBlock(x,y,z)===3){ setBlock(x,y,z,oid); }
    }
  }
}
for(let cx=-RENDER;cx<=RENDER;cx++) for(let cz=-RENDER;cz<=RENDER;cz++) genChunk(cx,cz);
document.getElementById('loading').style.display='none';

// Mesh management: chunked InstancedMesh for frustum culling + perf
const materials={};
function matFor(id){
  if(materials[id]) return materials[id];
  const b=blockById[id];
  if(!b) return matFor(3); // unknown id from an old/corrupt save -> render as stone
  const glow = b.emissive || id===14 || id===22 || id===52 || id===53 || id===62; // torch, lava, glowstone, sealantern, magma
  const m=new THREE.MeshLambertMaterial({map:texFor(b), color: texTint[id]?texTint[id].clone():0xffffff, transparent:!!b.transparent, opacity:b.transparent?0.6:1, emissive: glow?new THREE.Color(b.color):new THREE.Color(0,0,0), emissiveIntensity: glow?0.35:0});
  materials[id]=m; return m;
}
const blockGeo=new THREE.BoxGeometry(1,1,1);
const typeIds=Object.values(BLOCKS).map(b=>b.id).filter(id=>id!==0);
const chunkMeshes=new Map(); // "cx,cz" -> Map id->InstancedMesh
let targetX=0,targetY=0,targetZ=0,targetId=0,targetFace=null;
function chunkKey(cx,cz){ return cx+','+cz; }
function chunkOf(x,z){ return Math.floor(x/16)+','+Math.floor(z/16); }
function rebuildChunk(cx,cz){
  const ck=chunkKey(cx,cz);
  // remove old
  const old=chunkMeshes.get(ck);
  if(old){ old.forEach(m=>scene.remove(m)); }
  // count blocks in this chunk
  const counts={};
  const minX=cx*16, maxX=minX+15, minZ=cz*16, maxZ=minZ+15;
  world.forEach((id,k)=>{
    if(id===0 || !blockById[id]) return;
    const [x,y,z]=k.split(',').map(Number);
    if(x<minX||x>maxX||z<minZ||z>maxZ) return;
    counts[id]=(counts[id]||0)+1;
  });
  const typeMeshes=new Map();
  typeIds.forEach(id=>{
    const c=counts[id]||0;
    if(c===0) return;
    const im=new THREE.InstancedMesh(blockGeo, matFor(id), c);
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    // InstancedMesh bounds are computed from the single block geometry at the origin,
    // so chunk-wide instances were being culled away entirely; keep chunks always drawn.
    im.frustumCulled=false;
    im.receiveShadow=true;
    if(id===3||id===4||id===8||id===9) im.castShadow=true;
    im.userData.blockId=id;
    typeMeshes.set(id, im);
    scene.add(im);
  });
  // fill matrices
  const cursors={}; typeIds.forEach(id=>cursors[id]=0);
  const positionsByType={}; typeIds.forEach(id=>positionsByType[id]=[]);
  const dummy=new THREE.Object3D();
  world.forEach((id,k)=>{
    if(id===0) return;
    const [x,y,z]=k.split(',').map(Number);
    if(x<minX||x>maxX||z<minZ||z>maxZ) return;
    const im=typeMeshes.get(id);
    if(!im) return; // unknown block id in a corrupted save
    const idx=cursors[id]++;
    dummy.position.set(x+0.5,y+0.5,z+0.5);
    dummy.updateMatrix();
    im.setMatrixAt(idx,dummy.matrix);
    positionsByType[id].push({x,y,z});
  });
  typeMeshes.forEach((im,id)=>{ im.userData.positions=positionsByType[id]; });
  typeMeshes.forEach(im=>im.instanceMatrix.needsUpdate=true);
  chunkMeshes.set(ck, typeMeshes);
}
function rebuildAllChunks(){
  // remove all
  chunkMeshes.forEach(tm=>tm.forEach(m=>scene.remove(m)));
  chunkMeshes.clear();
  const chunks=new Set();
  world.forEach((id,k)=>{
    if(id===0) return;
    const [x,y,z]=k.split(',').map(Number);
    chunks.add(Math.floor(x/16)+','+Math.floor(z/16));
  });
  chunks.forEach(ck=>{ const [cx,cz]=ck.split(',').map(Number); rebuildChunk(cx,cz); });
}
function addMesh(x,y,z,id){ rebuildChunk(Math.floor(x/16), Math.floor(z/16)); }
function removeMesh(x,y,z){ rebuildChunk(Math.floor(x/16), Math.floor(z/16)); }
bwSafe('rebuild', rebuildAllChunks);

// Player
const player={x:0,y:20,z:0, vx:0,vy:0,vz:0, onGround:false, health:20, hunger:20, hotbar:0 };
// Look state lives outside the camera so rendering can never disturb player physics.
let lookYaw=0, lookPitch=-0.28;
const PITCH_LIMIT=1.15;
let wasOnGround=false, wasInWater=false, lastStepTime=0, lavaHurtTimer=0, mobHitTimer=0, hurtFlash=0, prevHealth=20, wasNight=false, targetFrame=0;
let gameStarted=false;
// Shadows default OFF for budget-phone performance; user can enable it.
let shadowsOn = (localStorage.getItem('bw.shadows') === 'on');
function applyShadows(){
  renderer.shadowMap.enabled = shadowsOn;
  sun.castShadow = shadowsOn;
  // update button label
  const btn=document.getElementById('shadowBtn');
  if(btn) btn.textContent = 'Shadows: ' + (shadowsOn?'ON':'OFF');
  localStorage.setItem('bw.shadows', shadowsOn?'on':'off');
}
function toggleShadows(){ shadowsOn=!shadowsOn; applyShadows(); }
applyShadows();
// find spawn height
let spawnY=20;
// spawn on real ground, not on a tree canopy (logs/leaves are not valid footing)
for(let y=30;y>0;y--){
  const below=getBlock(0,y-1,0);
  if(getBlock(0,y,0)===0 && getBlock(0,y+1,0)===0 && below!==0 && below!==4 && below!==5 && below!==20){ spawnY=y; break; }
}
player.y=spawnY;
controls.getObject().position.set(0,spawnY,0);
viewCamera.position.set(0,spawnY+2.4,4.5);

// Player character (third-person) - articulated BG-style rig
const playerGroup=new THREE.Group();
const skinMat=new THREE.MeshLambertMaterial({color:0xf5c9a0});
const shirtMat=new THREE.MeshLambertMaterial({color:0x3b82f6});
const pantsMat=new THREE.MeshLambertMaterial({color:0x1e3a8a});
const shoeMat=new THREE.MeshLambertMaterial({color:0x1f2937});
// body
const body=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.9,0.3), shirtMat); body.position.y=1.05; body.castShadow=true; playerGroup.add(body);
// head
const head=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.5,0.5), skinMat); head.position.y=1.75; head.castShadow=true; playerGroup.add(head);
const eyeMat=new THREE.MeshBasicMaterial({color:0x111});
const le=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.08,0.02), eyeMat); le.position.set(-0.12,1.8,0.26); playerGroup.add(le);
const re=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.08,0.02), eyeMat); re.position.set(0.12,1.8,0.26); playerGroup.add(re);
// hat/cap
const hatMat=new THREE.MeshLambertMaterial({color:0xe11d48});
const cap=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.15,0.55), hatMat); cap.position.y=2.05; cap.castShadow=true; playerGroup.add(cap);
const brim=new THREE.Mesh(new THREE.BoxGeometry(0.65,0.05,0.2), hatMat); brim.position.set(0,2.0,0.25); brim.castShadow=true; playerGroup.add(brim);
// backpack
const bpMat=new THREE.MeshLambertMaterial({color:0x16a34a});
const bp=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.5,0.2), bpMat); bp.position.set(0,1.1,-0.25); bp.castShadow=true; playerGroup.add(bp);
// articulated arms (pivot at shoulder)
const leftArmPivot=new THREE.Group(); leftArmPivot.position.set(-0.45,1.4,0); playerGroup.add(leftArmPivot);
const la=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.7,0.2), skinMat); la.position.y=-0.35; la.castShadow=true; leftArmPivot.add(la);
const rightArmPivot=new THREE.Group(); rightArmPivot.position.set(0.45,1.4,0); playerGroup.add(rightArmPivot);
const ra=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.7,0.2), skinMat); ra.position.y=-0.35; ra.castShadow=true; rightArmPivot.add(ra);
// articulated legs (pivot at hip)
const leftLegPivot=new THREE.Group(); leftLegPivot.position.set(-0.15,0.7,0); playerGroup.add(leftLegPivot);
const ll=new THREE.Mesh(new THREE.BoxGeometry(0.25,0.7,0.25), pantsMat); ll.position.y=-0.35; ll.castShadow=true; leftLegPivot.add(ll);
const rs2=new THREE.Mesh(new THREE.BoxGeometry(0.27,0.15,0.3), shoeMat); rs2.position.set(0,-0.75,0.05); leftLegPivot.add(rs2);
const rightLegPivot=new THREE.Group(); rightLegPivot.position.set(0.15,0.7,0); playerGroup.add(rightLegPivot);
const rl=new THREE.Mesh(new THREE.BoxGeometry(0.25,0.7,0.25), pantsMat); rl.position.y=-0.35; rl.castShadow=true; rightLegPivot.add(rl);
const rs=new THREE.Mesh(new THREE.BoxGeometry(0.27,0.15,0.3), shoeMat); rs.position.set(0,-0.75,0.05); rightLegPivot.add(rs);
scene.add(playerGroup);
// animation state
let walkPhase=0; let mineAnim=0;
// selection highlight box
const selBoxGeo=new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02,1.02,1.02));
const selBoxMat=new THREE.LineBasicMaterial({color:0xffff66, transparent:true, opacity:0.9});
const selBox=new THREE.LineSegments(selBoxGeo, selBoxMat);
selBox.visible=false; scene.add(selBox);

// Inventory
const HOTBAR=[1,2,3,4,5,6,7,8,9,10,11,14,15,16,17,18,19,20,21,22,24,26,32,48,50,52,54,56,60,62,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720,721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762]; // block ids
let hotbarOffset=0;
const inv={1:20,2:20,3:20,4:10,5:10,6:10,7:20,8:5,9:5,10:5,22:5,74:1,75:1};
let selectedSlot=0;
const hotbarEl=document.getElementById('mcHotbar');
function blockIconUrl(id){
  const t=texCache[id];
  try{
    if(t && t.image){
      if(typeof t.image.src==='string' && t.image.src) return t.image.src;
      if(t.image.toDataURL) return t.image.toDataURL();
    }
  }catch(e){}
  return '';
}
function makeIcon(id){
  const b=blockById[id];
  const ico=document.createElement('div'); ico.className='ico';
  const url=blockIconUrl(id);
  if(url) ico.style.backgroundImage='url("'+url+'")';
  else if(b) ico.style.background='#'+b.color.toString(16).padStart(6,'0');
  return ico;
}
function buildHotbar(){
  hotbarEl.innerHTML='';
  const visible=HOTBAR.slice(hotbarOffset, hotbarOffset+9);
  visible.forEach((id,i)=>{
    const slot=document.createElement('div'); slot.className='slot'+(i===selectedSlot?' sel':'');
    slot.appendChild(makeIcon(id));
    const num=document.createElement('span'); num.className='num'; num.textContent=String(i+1); slot.appendChild(num);
    const cnt=document.createElement('span'); cnt.className='count'; cnt.textContent=(inv[id]||0); slot.appendChild(cnt);
    slot.onclick=()=>{ selectedSlot=i; sfxHotbar(); buildHotbar(); };
    hotbarEl.appendChild(slot);
  });
  if(hotbarOffset>0 || hotbarOffset+9<HOTBAR.length){
    const hint=document.createElement('div'); hint.id='scrollHint'; hint.textContent='↕'; hotbarEl.appendChild(hint);
  }
}
function buildPips(){
  const hp=document.getElementById('hpPips'), fd=document.getElementById('foodPips');
  if(!hp||!fd) return;
  hp.innerHTML=''; fd.innerHTML='';
  for(let i=0;i<10;i++){
    const a=document.createElement('div'); a.className='pip hp'; hp.appendChild(a);
    const b=document.createElement('div'); b.className='pip food'; fd.appendChild(b);
  }
}
function updateMcBars(){
  const hp=document.getElementById('hpPips'), fd=document.getElementById('foodPips');
  if(!hp||!fd) return;
  for(let i=0;i<10;i++){
    const h=player.health-i*2;
    if(hp.children[i]) hp.children[i].className='pip hp'+(h>=2?' on':(h>0?' on dim':''));
    const f=player.hunger-i*2;
    if(fd.children[i]) fd.children[i].className='pip food'+(f>=2?' on':(f>0?' on dim':''));
  }
}
function buildInvGrid(){
  const g=document.getElementById('invGrid'); if(!g) return;
  g.innerHTML='';
  const ids=[...new Set([...HOTBAR, ...Object.keys(inv).map(Number)])].filter(id=>blockById[id]);
  ids.forEach(id=>{
    const cell=document.createElement('div'); cell.className='invCell'; cell.title=blockById[id].name;
    cell.appendChild(makeIcon(id));
    const c=document.createElement('span'); c.className='count'; c.textContent=(inv[id]||0); cell.appendChild(c);
    cell.onclick=()=>{
      HOTBAR[hotbarOffset+selectedSlot]=id;
      if(!inv[id]) inv[id]=1;
      buildHotbar(); buildInvGrid(); sfxHotbar();
    };
    g.appendChild(cell);
  });
}
function openInventory(){
  if(!gameStarted) return;
  buildInvGrid();
  document.getElementById('inventory').style.display='flex';
  sfxUI();
}
function closeInventory(){ document.getElementById('inventory').style.display='none'; }
function toggleInventory(){
  const el=document.getElementById('inventory');
  if(el.style.display==='flex') closeInventory(); else openInventory();
}
window.openInventory=openInventory; window.closeInventory=closeInventory;
buildPips(); buildHotbar(); updateMcBars();

// Raycast for block selection

function updateTarget(){
  // Cheap voxel ray-march from the player's eye (raycasting 30k+ instanced blocks every
  // couple of frames was locking up budget phones).
  const pp=controls.getObject().position;
  const cp=Math.cos(lookPitch);
  const dx=-Math.sin(lookYaw)*cp, dy=Math.sin(lookPitch), dz=-Math.cos(lookYaw)*cp;
  const ox=pp.x, oy=pp.y+1.55, oz=pp.z;
  let hitId=0, hx=0, hy=0, hz=0, nx=0, ny=0, nz=0;
  let px=Math.floor(ox), py=Math.floor(oy), pz=Math.floor(oz);
  for(let t=0.12;t<=6;t+=0.12){
    const bx=Math.floor(ox+dx*t), by=Math.floor(oy+dy*t), bz=Math.floor(oz+dz*t);
    if(bx===px && by===py && bz===pz) continue;
    const id=getBlock(bx,by,bz);
    if(id!==0 && blockById[id]){
      hitId=id; hx=bx; hy=by; hz=bz;
      // outward normal of the face we entered through
      nx=px-bx; ny=py-by; nz=pz-bz;
      break;
    }
    px=bx; py=by; pz=bz;
  }
  if(hitId!==0){ targetX=hx; targetY=hy; targetZ=hz; targetId=hitId; targetFace={normal:{x:nx,y:ny,z:nz}}; }
  else { targetId=0; targetFace=null; }
  if(targetId!==0){ selBox.position.set(targetX+0.5, targetY+0.5, targetZ+0.5); selBox.visible=true; }
  else { selBox.visible=false; }
}

// Input
const keys={};
document.addEventListener('keydown',e=>{
  keys[e.code]=true;
  if(e.code.startsWith('Digit')){ const n=+e.code.slice(5); if(n>=1&&n<=9){ selectedSlot=n-1; buildHotbar(); sfxHotbar(); } }
  if(e.code==='KeyE'){ toggleInventory(); }
  if(e.code==='KeyL'){ toggleShadows(); }
});
document.addEventListener('keyup',e=>{ keys[e.code]=false; });

document.addEventListener('mousedown',e=>{
  if(!gameStarted) return;
  const emoteOpen=document.getElementById('emotes').style.display==='flex';
  const settingsOpen=document.getElementById('settings').style.display==='flex';
  if(emoteOpen||settingsOpen) return;
  updateTarget();
  if(targetId===0) return;
  const x=targetX,y=targetY,z=targetZ;
  if(e.button===0){ // break
    const bid=getBlock(x,y,z);
    const sel=HOTBAR[hotbarOffset+selectedSlot];
    if((bid===7||bid===23) && (sel===74||sel===75)){
      // water bucket pickup
      setBlock(x,y,z,0); removeMesh(x,y,z);
      inv[75]=(inv[75]||0)+1; buildHotbar();
    } else {
      setBlock(x,y,z,0); removeMesh(x,y,z);
      if(bid!==0){ inv[bid]=(inv[bid]||0)+1; buildHotbar(); }
    }
  } else if(e.button===2){ // place
    if(!targetFace) return;
    const n=targetFace.normal;
    const px=x+Math.round(n.x), py=y+Math.round(n.y), pz=z+Math.round(n.z);
    // don't place inside player
    const p=controls.getObject().position;
    if(Math.abs(px+0.5-p.x)<1 && Math.abs(py+0.5-p.y)<2 && Math.abs(pz+0.5-p.z)<1) return;
    const id=HOTBAR[hotbarOffset+selectedSlot];
    const placeId = (id===75)?7:id;
    if(id===75){
      if(getBlock(px,py,pz)===0){ setBlock(px,py,pz,placeId); addMesh(px,py,pz,placeId); buildHotbar(); sfxBlockPlace(placeId); }
    } else if((inv[id]||0)>0 && getBlock(px,py,pz)===0){ inv[id]--; setBlock(px,py,pz,placeId); addMesh(px,py,pz,placeId); buildHotbar(); sfxBlockPlace(placeId); }
  }
});
document.addEventListener('contextmenu',e=>e.preventDefault());
// scroll hotbar
document.addEventListener('wheel',e=>{
  const prev=hotbarOffset;
  if(e.deltaY>0){ hotbarOffset=Math.min(hotbarOffset+1, HOTBAR.length-9); }
  else { hotbarOffset=Math.max(hotbarOffset-1,0); }
  if(hotbarOffset!==prev) sfxHotbar();
  if(selectedSlot>=9) selectedSlot=0;
  buildHotbar();
}, {passive:true});

// Movement
const SPEED=5, JUMP=7, GRAVITY=20;
let velocityY=0;
function updatePlayer(dt){
  if(!gameStarted) return;
  const obj=controls.getObject();
  // horizontal
  let dx=0,dz=0;
  if(keys['KeyW']) dz-=1; if(keys['KeyS']) dz+=1;
  if(keys['KeyA']) dx-=1; if(keys['KeyD']) dx+=1;
  const len=Math.hypot(dx,dz); if(len>0){dx/=len;dz/=len;}
  // transform by camera yaw
  const yaw=obj.rotation.y;
  const fx=Math.sin(yaw), fz=Math.cos(yaw);
  const rx=Math.cos(yaw), rz=-Math.sin(yaw);
  const bx=Math.floor(obj.position.x), by=Math.floor(obj.position.y), bz=Math.floor(obj.position.z);
  const feetId=getBlock(bx,by,bz);
  const inWater = (feetId===7||feetId===23);
  const inLava = (feetId===22);
  const fluidMul = inWater?0.5:(inLava?0.4:1);
  const crouchMul = keys['ShiftLeft'] ? 0.4 : 1;
  const spd = SPEED * fluidMul * crouchMul * (performance.now()<speedUntil?1.8:1);
  const vx=(fx*dz+rx*dx)*spd, vz=(fz*dz+rz*dx)*spd;
  // collision simple: move with axis separation
  let nx=obj.position.x+vx*dt;
  let nz=obj.position.z+vz*dt;
  // block collision X
  if(collides(nx,obj.position.y,obj.position.z)){ nx=obj.position.x; }
  if(collides(nx,obj.position.y,nz)){ nz=obj.position.z; }
  obj.position.x=nx; obj.position.z=nz;
  // gravity (buoyancy in fluids)
  const grav = (inWater ? GRAVITY*0.25 : (inLava ? GRAVITY*0.5 : GRAVITY)) * (performance.now()<levitateUntil?0.3:1);
  velocityY-=grav*dt;
  let ny=obj.position.y+velocityY*dt;
  // ground collision
  if(velocityY<0 && collides(obj.position.x,ny,obj.position.z)){
    // snap to top of block below
    ny=Math.ceil(ny-0.001); // approximate
    // better: find floor
    const bx=Math.floor(obj.position.x), bz=Math.floor(obj.position.z);
    let floorY=-100;
    for(let y=Math.floor(obj.position.y);y>=Math.floor(obj.position.y)-3;y--){
      if(getBlock(bx,y,bz)!==0 && getBlock(bx,y,bz)!==7){ floorY=y+1; break; }
    }
    if(floorY>-100 && ny<floorY+0.01){
      if(!player.onGround){
        if(velocityY < -12){ player.health=Math.max(0, player.health - (Math.abs(velocityY)-12)*1.5); }
        sfxLand();
      }
      ny=floorY; velocityY=0; player.onGround=true;
    }
  } else { player.onGround=false; }
  if(keys['Space']){
    const jv=JUMP*(performance.now()<jumpUntil?1.55:1);
    if(player.onGround){ velocityY=jv; player.onGround=false; sfxJump(); if(navigator.vibrate) navigator.vibrate(10); }
    else if(inWater||inLava){ velocityY=Math.max(velocityY, 3); }
  }
  // water splash on entry
  if(inWater && !wasInWater){ sfxWaterSplash(); }
  // lava damage
  if(inLava && gameStarted){ player.health=Math.max(0, player.health - dt*4); lavaHurtTimer-=dt; if(lavaHurtTimer<=0){ lavaHurtTimer=1.0; sfxLavaHurt(); } } else { lavaHurtTimer=0; }
  // footsteps
  if(gameStarted && player.onGround && (keys['KeyW']||keys['KeyS']||keys['KeyA']||keys['KeyD']) ){
    const now=performance.now()/1000;
    if(now-lastStepTime>0.38){ lastStepTime=now; sfxStep(feetId); }
  }
  if(player.health<prevHealth) hurtFlash=0.5;
  prevHealth=player.health;
  hurtFlash=Math.max(0,hurtFlash-dt*2);
  wasOnGround=player.onGround;
  wasInWater=inWater;
  obj.position.y=ny;
  if(obj.position.y< -20){ obj.position.set(0,spawnY,0); velocityY=0; }
}
function collides(x,y,z){
  const r=0.325, h=1.8;
  const minX=Math.floor(x-r), maxX=Math.floor(x+r);
  const minY=Math.floor(y), maxY=Math.floor(y+h);
  const minZ=Math.floor(z-r), maxZ=Math.floor(z+r);
  for(let bx=minX;bx<=maxX;bx++) for(let by=minY;by<=maxY;by++) for(let bz=minZ;bz<=maxZ;bz++){
    const id=getBlock(bx,by,bz);
    const b=blockById[id];
    // unknown/corrupt block ids must never throw here (that used to freeze movement)
    if(id!==0 && b && b.solid) return true;
  }
  return false;
}

// Day/night
let timeOfDay=0.3, dayCount=0; // 0-1
function updateTime(dt){
  const prevT=timeOfDay;
  timeOfDay=(timeOfDay+dt*0.02)%1;
  if(timeOfDay<prevT) dayCount++;
  const t=timeOfDay;
  // sun angle
  const angle=t*Math.PI*2;
  sun.position.set(Math.cos(angle)*80, Math.sin(angle)*80+10, Math.sin(angle)*30);
  const day=Math.sin(angle);
  const dusk=Math.max(0, -day);
  const skyColor = day>0 ? new THREE.Color(0x9fd0f6).lerp(new THREE.Color(0xffb06a), dusk*0.8) : new THREE.Color(0x0b1430).lerp(new THREE.Color(0x22305a), Math.max(0,day+0.1)*2);
  scene.background=skyColor; fog.color=skyColor;
  amb.color.setHex(day>0?0xfff1dc:0x8aa0ff);
  amb.intensity = 0.26 + Math.max(0,day)*0.30 + (day<0?0.06:0);
  sun.color.setHex(day>0?0xfff4e0:0x8090ff);
  sun.intensity = 0.05 + Math.max(0,day)*0.85;
  hemi.color.setHex(day>0?0xbfeaff:0x22305a);
  hemi.groundColor.setHex(0x5aa83a);
  hemi.intensity = 0.2 + Math.max(0,day)*0.22;
  fog.far = 62 + Math.max(0,day)*58;
  document.getElementById('time').textContent = day>0.15?'Day':(day<-0.15?'Night':'Dusk');
  stars.visible = day < -0.1;
  // 3D sun + moon with real phases, following the player so they never leave the sky
  const sp=controls.getObject().position, sunA=t*Math.PI*2;
  if(sunSprite){
    // low, readable arc (like Minecraft) instead of a straight-overhead zenith
    sunSprite.position.set(sp.x+Math.cos(sunA)*95, sp.y+Math.sin(sunA)*42+4, sp.z-85);
    sunSprite.visible=Math.sin(sunA)>-0.15;
    sunSprite.material.opacity=Math.max(0,Math.min(1,(Math.sin(sunA)+0.15)*2.5));
  }
  if(moonSprite){
    const ma=sunA+Math.PI;
    moonSprite.position.set(sp.x+Math.cos(ma)*95, sp.y+Math.sin(ma)*42+4, sp.z-85);
    moonSprite.visible=Math.sin(ma)>-0.15;
    moonSprite.material.opacity=Math.max(0,Math.min(1,(Math.sin(ma)+0.15)*2.5));
    if(moonTextures.length){
      const ph=dayCount%moonTextures.length;
      if(moonSprite.material.map!==moonTextures[ph]){ moonSprite.material.map=moonTextures[ph]; moonSprite.material.needsUpdate=true; }
    }
  }
}

// Mobs (zombies at night)
const mobs=[];
const mobGeo=new THREE.BoxGeometry(0.8,1.8,0.8);
const mobMat=new THREE.MeshLambertMaterial({color:0x2d5a2d});
function spawnMob(){
  const p=controls.getObject().position;
  const angle=Math.random()*Math.PI*2;
  const dist=20+Math.random()*10;
  const x=p.x+Math.cos(angle)*dist, z=p.z+Math.sin(angle)*dist;
  // find ground
  let y=spawnY;
  for(let yy=30;yy>0;yy--){ if(getBlock(Math.floor(x),yy,Math.floor(z))!==0){ y=yy+1; break; } }
  const m=new THREE.Mesh(mobGeo, mobMat);
  m.position.set(x,y,z);
  scene.add(m);
  mobs.push({mesh:m, hp:10, speed:2});
}
let mobTimer=0;
function updateMobs(dt){
  const p=controls.getObject().position;
  const isNight = (Math.sin(timeOfDay*Math.PI*2)) < -0.1;
  if(isNight && !wasNight){ sfxUI(); playTone(180,0.6,0.25,'sine',-30); }
  wasNight=isNight;
  // spawn
  if(isNight){
    mobTimer+=dt;
    if(mobTimer>3 && mobs.length<8){ mobTimer=0; spawnMob(); }
  } else {
    // despawn all at day
    mobs.forEach(m=>scene.remove(m.mesh)); mobs.length=0;
  }
  // move & damage
  let contact=false;
  mobs.forEach((m,i)=>{
    if(m.frozen){
      if(m.frozen>performance.now()) return; // frozen by Frost Nova
      m.frozen=0;
      if(m.blue){ m.mesh.material=mobMat; m.blue=false; }
    }
    const dx=p.x-m.mesh.position.x, dz=p.z-m.mesh.position.z;
    const d=Math.hypot(dx,dz);
    if(d>1.2){
      m.mesh.position.x += (dx/d)*m.speed*dt;
      m.mesh.position.z += (dz/d)*m.speed*dt;
    } else {
      // damage player
      if(controls.isLocked && performance.now()>shieldUntil){ player.health=Math.max(0, player.health - dt*2); contact=true; mobHitTimer-=dt; if(mobHitTimer<=0){ mobHitTimer=0.7; sfxMobAttack(); } }
    }
    m.mesh.position.y = m.mesh.position.y; // keep
  });
  if(!contact) mobHitTimer=0;
}

// HUD update
let lastT=performance.now(), frames=0, fpsT=0;
let renderScale=1, perfAcc=0, perfN=0;
function applyRenderScale(){
  renderScale=Math.max(0.65, Math.min(1, renderScale));
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1)*renderScale);
  renderer.setSize(innerWidth,innerHeight);
}
function animate(){
  requestAnimationFrame(animate);
  try{
  const now=performance.now();
  const dt=Math.min(0.05,(now-lastT)/1000);
  lastT=now;
  // adaptive render resolution
  perfAcc+=dt; perfN++;
  if(perfN>=30){
    const avg=perfAcc/perfN;
    if(avg>0.033) renderScale=Math.max(0.65, renderScale-0.1);
    else if(avg<0.02) renderScale=Math.min(1, renderScale+0.05);
    applyRenderScale();
    perfAcc=0; perfN=0;
  }
  if(!vault.open){ updatePlayer(dt); updateMobs(dt); }
  updateTime(dt);
  if((++targetFrame)%2===0) updateTarget();
  const ho=document.getElementById('hurtOverlay'); if(ho) ho.style.opacity=hurtFlash;
  // player model follows the player, yaw comes from the look state
  controls.getObject().rotation.y=lookYaw;
  const p=controls.getObject().position;
  const yaw=lookYaw;
  playerGroup.position.set(p.x, p.y, p.z);
  playerGroup.rotation.y=yaw;
  playerGroup.visible=thirdPerson;
  // articulated limb animation
  try{
    const moving = !!(keys['KeyW']||keys['KeyS']||keys['KeyA']||keys['KeyD']);
    const onG = player.onGround;
    if(moving && onG){ walkPhase += dt*10; } else { walkPhase *= 0.85; }
    const swing = Math.sin(walkPhase)*0.7;
    leftArmPivot.rotation.x = swing;
    rightArmPivot.rotation.x = -swing;
    leftLegPivot.rotation.x = -swing*0.9;
    rightLegPivot.rotation.x = swing*0.9;
    // jump pose
    if(!onG){ leftArmPivot.rotation.x=-0.6; rightArmPivot.rotation.x=-0.6; leftLegPivot.rotation.x=0.4; rightLegPivot.rotation.x=-0.4; }
    // mining pose
    if(mineAnim>0){ mineAnim=Math.max(0,mineAnim-dt*4); const a=Math.sin((1-mineAnim)*Math.PI)*1.2; rightArmPivot.rotation.x=-a; }
  }catch(_){}
  // no pitch/roll drift on the physics object
  controls.getObject().rotation.x=0; controls.getObject().rotation.z=0;
  // render camera rig (separate from the player physics position)
  // UltraGo-style camera: fixed chase view with block clip guard.
  const camSolid=(x,y,z)=>{
    const id=getBlock(Math.floor(x),Math.floor(y),Math.floor(z));
    const b=blockById[id];
    return !!(b && b.solid && id!==5);
  };
  if(thirdPerson){
    const eyeX=p.x, eyeY=p.y+1.4, eyeZ=p.z;
    const tx=p.x+Math.sin(yaw)*4.5;
    const ty=p.y+2.4;
    const tz=p.z+Math.cos(yaw)*4.5;
    // March from the player's head to the camera target. Stop before a solid block.
    let hit=1;
    for(let i=1;i<=12;i++){
      const f=i/12;
      const x=eyeX+(tx-eyeX)*f, y=eyeY+(ty-eyeY)*f, z=eyeZ+(tz-eyeZ)*f;
      if(camSolid(x,y,z)){ hit=(i-1)/12; break; }
    }
    const hx=eyeX+(tx-eyeX)*hit, hy=eyeY+(ty-eyeY)*hit, hz=eyeZ+(tz-eyeZ)*hit;
    const follow=Math.min(1, dt*10);
    viewCamera.position.x += (hx-viewCamera.position.x)*follow;
    viewCamera.position.y += (hy-viewCamera.position.y)*follow;
    viewCamera.position.z += (hz-viewCamera.position.z)*follow;
    // If the smoothed camera is inside a block, snap it back to the clear point.
    if(camSolid(viewCamera.position.x, viewCamera.position.y, viewCamera.position.z)){
      viewCamera.position.set(hx,hy,hz);
    }
    viewCamera.rotation.set(lookPitch, yaw, 0);
  } else {
    viewCamera.position.set(p.x, p.y+1.6, p.z);
    viewCamera.rotation.set(lookPitch, yaw, 0);
  }
  updateEmote(dt);
  updateParticles(dt);
  renderParticles();
  updateFx(dt);
  updateFxSprites(dt);
  updateClouds(dt, p);
  updateSpirits(dt);
  if(performance.now()<shakeUntil){
    viewCamera.position.x+=(Math.random()-0.5)*shakeAmp;
    viewCamera.position.y+=(Math.random()-0.5)*shakeAmp*0.7;
    viewCamera.position.z+=(Math.random()-0.5)*shakeAmp;
  }
  if(shadowsOn){
    const pp=controls.getObject().position;
    sun.position.set(pp.x+30, pp.y+50, pp.z+20);
    sun.target.position.set(pp.x, pp.y, pp.z);
    sun.target.updateMatrixWorld();
  }
  // fps
  frames++; fpsT+=dt; if(fpsT>=0.5){ document.getElementById('fps').textContent=Math.round(frames/fpsT)+' fps'; frames=0; fpsT=0; }
  document.getElementById('pos').textContent=Math.floor(p.x)+', '+Math.floor(p.y)+', '+Math.floor(p.z);
  const mc=document.getElementById('mobs'); if(mc) mc.textContent='Mobs: '+mobs.length;
  const cb=document.getElementById('castBtn'); if(cb) cb.style.opacity=castReadyIn()>0?'0.4':'1';
  // bars drain slowly
  if(controls.isLocked){
    player.hunger=Math.max(0, player.hunger - dt*0.05);
    if(player.hunger<5) player.health=Math.max(0, player.health - dt*0.5);
    // update bars
    updateMcBars();
    if(player.health<=0){ player.health=20; player.hunger=20; controls.getObject().position.set(0,spawnY,0); velocityY=0; hurtFlash=0.8; prevHealth=20; sfxLavaHurt(); }
  }
  updateMcBars();
  if(vault.open){
    const vt=performance.now()*0.001;
    vault.cam.aspect=innerWidth/Math.max(1,innerHeight);
    vault.cam.updateProjectionMatrix();
    vault.meshes.forEach((m,i)=>{
      const sel=m.userData.index===vault.sel;
      m.rotation.y = sel ? vt*1.5 : Math.sin(vt*0.8+i)*0.55;
      m.rotation.x = 0.05*Math.sin(vt*0.5+i);
      const s = sel ? 1.12 : 1;
      m.scale.x=m.scale.y=m.scale.z=s;
    });
    renderer.render(vault.scene,vault.cam);
  } else {
    renderer.render(scene,viewCamera);
  }
  }catch(e){ bwErr('frame',e); }
}
// Start
document.getElementById('play').onclick=()=>{
  document.getElementById('menu').style.display='none';
  document.getElementById('hud').style.display='block';
  document.getElementById('loading').style.display='none';
  gameStarted=true;
  bwReleaseKeys();
  try{ controls.lock(); }catch(e){ bwErr('lock', e); }
  try{ if(screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(()=>{}); }catch(e){}
  try{ if(document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(()=>{}); }catch(e){}
};
document.getElementById('mp').onclick=()=>{ document.getElementById('mpwarn').style.display='flex'; };
function acceptMpWarn(){ document.getElementById('mpwarn').style.display='none'; document.getElementById('mpmodal').style.display='flex'; }
function toggleSettings(){
  const s=document.getElementById('settings');
  s.style.display = (s.style.display==='flex')?'none':'flex';
  sfxUI();
}
function showSettingsTab(tab){
  ['controls','graphics','audio','world','mp'].forEach(t=>{ const el=document.getElementById('tab-'+t); if(el) el.style.display = (t===tab)?'block':'none'; });
  document.querySelectorAll('.stab').forEach(b=>{ const active=b.dataset.tab===tab; b.style.background=active?'#3b82f6':'transparent'; b.style.color=active?'#fff':'#aaa'; });
}
function settingsRender(v){ /* placeholder for render distance */ }
function exitToMenu(){ saveWorld(); location.reload(); }
function settingsShadows(on){ shadowsOn=on; applyShadows(); }
function settingsFog(v){ scene.fog.far=+v; }
// Fixed UltraGo camera sensitivity. No user setting.
window.__sensitivity = 0.0035;
function settingsSens(v){}
function settingsFps(on){ document.getElementById('fps').style.display = on?'block':'none'; }
function settingsCtrl(v){ setControlMode(v); }
function settingsFbUrl(v){
  const url = v.trim();
  if (url && !url.startsWith('https://')) {
    alert('Please enter a valid HTTPS URL.');
    return;
  }
  try{ localStorage.setItem('bw.fbUrl', url); }catch(e){}
}
function settingsScale(v){ const s=(+v)/100; localStorage.setItem('bw.scale',v); applyButtonScale(s); }
function applyButtonScale(s){ const t='scale('+s+')'; const o='bottom left'; const tc=document.getElementById('touchControls'); const ac=document.getElementById('actionControls'); if(tc){ tc.style.transform=t; tc.style.transformOrigin=o; } if(ac){ ac.style.transform=t; ac.style.transformOrigin='bottom right'; } }

// ===== EMOTES =====
const EMOTES = [
  {name:'Wave', icon:'👋', type:'wave'},
  {name:'Dance', icon:'💃', type:'dance'},
  {name:'Flex', icon:'💪', type:'flex'},
  {name:'Bow', icon:'🙇', type:'bow'},
  {name:'Jump', icon:'⬆️', type:'jump'},
  {name:'Spin', icon:'🔄', type:'spin'},
  {name:'Laugh', icon:'😂', type:'laugh'},
  {name:'Cry', icon:'😢', type:'cry'},
  {name:'Angry', icon:'😡', type:'angry'},
  {name:'Thumbs', icon:'👍', type:'thumbs'},
  {name:'Peace', icon:'✌️', type:'peace'},
  {name:'Dab', icon:'🕺', type:'dab'},
  {name:'Floss', icon:' groove', type:'floss'},
  {name:'Salute', icon:'🫡', type:'salute'},
  {name:'Clap', icon:'👏', type:'clap'},
  {name:'Facepalm', icon:'🤦', type:'facepalm'},
  {name:'Shrug', icon:'🤷', type:'shrug'},
  {name:'Point', icon:'👉', type:'point'},
  {name:'Kneel', icon:'🧎', type:'kneel'},
  {name:'Sit', icon:'🪑', type:'sit'},
  {name:'Sleep', icon:'😴', type:'sleep'},
  {name:'Zombie', icon:'🧟', type:'zombie'},
  {name:'Robot', icon:'🤖', type:'robot'},
  {name:'Ninja', icon:'🥷', type:'ninja'},
  {name:'Hero', icon:'🦸', type:'hero'},
  {name:'Winner', icon:'🏆', type:'winner'},
  {name:'Heart', icon:'❤️', type:'heart'},
  {name:'Fire', icon:'🔥', type:'fire'},
  {name:'Star', icon:'⭐', type:'star'},
  {name:'Money', icon:'💰', type:'money'},
  {name:'Rich', icon:'🤑', type:'rich'},
  {name:'Showoff', icon:'😎', type:'showoff'},
  {name:'GodKiller', icon:'⚡', type:'godkiller'},
  {name:'Flex2', icon:'🔥💪', type:'flex2'},
  {name:'Dance2', icon:'🕺', type:'dance2'},
  {name:'Spin2', icon:'🌀', type:'spin2'},
  {name:'Jump2', icon:'🚀', type:'jump2'},
  {name:'Taunt', icon:'😈', type:'taunt'},
  {name:'Victory', icon:'✌️🏆', type:'victory'},
  {name:'GG', icon:'🎮', type:'gg'},
  {name:'Noob', icon:'🐣', type:'noob'},
  {name:'Pro', icon:'👑', type:'pro'},
  {name:'Legend', icon:'🌟', type:'legend'},
];
let emoteActive=null, emoteStart=0, emoteDur=2000, emoteSpin=0;
const particles=[]; // {x,y,z,vx,vy,vz,life,color}
function toggleEmotes(){
  const e=document.getElementById('emotes');
  e.style.display = (e.style.display==='flex')?'none':'flex';
  if(e.style.display==='flex') buildEmoteGrid();
  sfxUI();
}
function buildEmoteGrid(){
  const g=document.getElementById('emoteGrid'); g.innerHTML='';
  EMOTES.forEach((em,i)=>{
    const btn=document.createElement('button');
    btn.style.cssText='padding:10px 4px;border-radius:10px;border:1px solid #444;background:#2a2a2a;color:#fff;cursor:pointer;font-size:12px;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:60px;touch-action:none';
    btn.innerHTML='<span style="font-size:20px">'+em.icon+'</span><span>'+em.name+'</span>';
    btn.onclick=()=>{ playEmote(i); toggleEmotes(); };
    g.appendChild(btn);
  });
}
function playEmote(i){
  emoteActive=EMOTES[i]; emoteStart=performance.now(); emoteSpin=0;
  sfxEmote();
  // ensure third-person so player sees the emote
  if(typeof thirdPerson!=='undefined' && !thirdPerson){ thirdPerson=true; }
  // special particles
  if(emoteActive.type==='money' || emoteActive.type==='rich' || emoteActive.type==='showoff'){
    spawnParticles('coin', 12);
  }
  if(emoteActive.type==='godkiller'){ spawnParticles('lightning', 10); }
  if(emoteActive.type==='heart'){ spawnParticles('heart', 8); }
  if(emoteActive.type==='fire'){ spawnParticles('fire', 10); }
}
function spawnParticles(kind,n){
  const p=playerGroup.position;
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2;
    particles.push({x:p.x,y:p.y+1.5,z:p.z, vx:Math.cos(a)*(1+Math.random()), vy:2+Math.random()*2, vz:Math.sin(a)*(1+Math.random()), life:1.0, kind});
  }
}
function updateParticles(dt){
  // cap to keep mobile perf stable
  if(particles.length>140) particles.splice(0, particles.length-140);
  for(let i=particles.length-1;i>=0;i--){
    const pt=particles[i];
    pt.x+=pt.vx*dt; pt.y+=pt.vy*dt; pt.z+=pt.vz*dt; pt.vy-=9.8*dt; pt.life-=dt*0.8;
    if(pt.life<=0){ particles.splice(i,1); }
  }
}
// particle mesh pool (reused to avoid per-frame allocation)
const particleGeo=new THREE.SphereGeometry(0.1,6,6);
const particleColors={coin:0xffd700, lightning:0xa855f7, heart:0xff3b5c, fire:0xff6b00};
const particlePool=[];
function ensureParticlePool(n){
  while(particlePool.length<n){
    const mat=new THREE.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:1});
    const m=new THREE.Mesh(particleGeo, mat);
    scene.add(m);
    particlePool.push(m);
  }
}
function renderParticles(){
  ensureParticlePool(particles.length);
  particles.forEach((pt,i)=>{
    const m=particlePool[i];
    m.material.color.setHex(pt.color||particleColors[pt.kind]||0xffffff);
    m.material.opacity=pt.life;
    m.position.set(pt.x,pt.y,pt.z);
    m.visible=true;
  });
  for(let i=particles.length;i<particlePool.length;i++) particlePool[i].visible=false;
}
// emote animation (called in animate)
function updateEmote(dt){
  if(!emoteActive) return;
  const yaw=controls.getObject().rotation.y;
  const t=(performance.now()-emoteStart)/emoteDur;
  if(t>=1){ emoteActive=null; resetPose(); return; }
  const e=emoteActive;
  const tt=Math.sin(t*Math.PI); // ease
  resetPose();
  const type=e.type;
  if(type==='wave'){ ra.rotation.z=-Math.PI/2*tt; ra.rotation.x=Math.sin(t*Math.PI*4)*0.3; }
  else if(type==='dance'){ body.position.y=1.05+Math.abs(Math.sin(t*Math.PI*4))*0.15; la.rotation.z=Math.sin(t*Math.PI*4)*0.6; ra.rotation.z=-Math.sin(t*Math.PI*4)*0.6; }
  else if(type==='flex'){ la.rotation.z=1.2*tt; ra.rotation.z=-1.2*tt; body.scale.y=1+0.1*tt; }
  else if(type==='bow'){ body.rotation.x=0.8*tt; head.rotation.x=-0.4*tt; }
  else if(type==='jump'){ body.position.y=1.05+Math.sin(t*Math.PI)*1.5; }
  else if(type==='spin'){ emoteSpin += dt*8; playerGroup.rotation.y = yaw + emoteSpin; }
  else if(type==='laugh'){ body.rotation.z=Math.sin(t*Math.PI*8)*0.1; head.rotation.x=Math.sin(t*Math.PI*8)*0.15; }
  else if(type==='cry'){ head.rotation.x=0.5*tt; la.rotation.x=0.5*tt; ra.rotation.x=0.5*tt; }
  else if(type==='angry'){ la.rotation.z=0.8*tt; ra.rotation.z=-0.8*tt; head.rotation.x=-0.2*tt; }
  else if(type==='thumbs'){ ra.rotation.z=-1.3*tt; ra.rotation.x=-0.3*tt; }
  else if(type==='peace'){ ra.rotation.z=-0.8*tt; ra.rotation.x=-0.5*tt; la.rotation.z=0.4*tt; }
  else if(type==='dab'){ body.rotation.z=0.6*tt; ra.rotation.z=-1.5*tt; ra.rotation.x=-0.8*tt; la.rotation.z=0.3*tt; head.rotation.x=-0.4*tt; }
  else if(type==='salute'){ ra.rotation.z=-1.2*tt; ra.rotation.x=-0.2*tt; }
  else if(type==='clap'){ la.rotation.z=Math.sin(t*Math.PI*6)*0.5; ra.rotation.z=-Math.sin(t*Math.PI*6)*0.5; }
  else if(type==='facepalm'){ ra.rotation.x=1.2*tt; ra.rotation.z=-0.3*tt; head.rotation.x=0.4*tt; }
  else if(type==='shrug'){ la.rotation.z=0.8*tt; ra.rotation.z=-0.8*tt; }
  else if(type==='point'){ ra.rotation.z=-1.0*tt; ra.rotation.x=-0.8*tt; }
  else if(type==='kneel'){ body.position.y=1.05-0.4*tt; ll.rotation.x=-1.2*tt; rl.rotation.x=-1.2*tt; }
  else if(type==='sit'){ body.position.y=0.7* (1-tt)+1.05*tt; ll.rotation.x=-1.5*tt; rl.rotation.x=-1.5*tt; }
  else if(type==='sleep'){ body.rotation.z=1.57*tt; body.position.y=0.3; }
  else if(type==='zombie'){ la.rotation.x=Math.sin(t*Math.PI*2)*0.3; ra.rotation.x=Math.sin(t*Math.PI*2)*0.3; body.position.y=1.05+Math.sin(t*Math.PI*2)*0.05; }
  else if(type==='robot'){ body.rotation.y=Math.sin(t*Math.PI*4)*0.3; la.rotation.z=Math.sin(t*Math.PI*4)*0.5; ra.rotation.z=-Math.sin(t*Math.PI*4)*0.5; }
  else if(type==='ninja'){ body.rotation.y=t*Math.PI*2; }
  else if(type==='hero'){ la.rotation.z=1.0*tt; ra.rotation.z=-1.0*tt; body.position.y=1.05+0.1*tt; }
  else if(type==='winner'){ la.rotation.z=1.5*tt; ra.rotation.z=-1.5*tt; body.position.y=1.05+0.2*tt; }
  else if(type==='heart'){ /* handled by particles */ }
  else if(type==='money' || type==='rich' || type==='showoff'){ /* particles */ }
  else if(type==='godkiller'){ la.rotation.z=1.5*tt; ra.rotation.z=-1.5*tt; body.position.y=1.05+0.3*tt; head.rotation.x=-0.3*tt; }
  else if(type==='flex2'){ la.rotation.z=1.4*tt; ra.rotation.z=-1.4*tt; body.scale.x=1+0.15*tt; body.scale.z=1+0.15*tt; }
  else if(type==='dance2'){ body.position.y=1.05+Math.abs(Math.sin(t*Math.PI*6))*0.2; la.rotation.z=Math.sin(t*Math.PI*6)*0.8; ra.rotation.z=-Math.sin(t*Math.PI*6)*0.8; ll.rotation.z=Math.sin(t*Math.PI*6)*0.3; rl.rotation.z=-Math.sin(t*Math.PI*6)*0.3; }
  else if(type==='spin2'){ emoteSpin += dt*12; playerGroup.rotation.y = yaw + emoteSpin; body.position.y=1.05+Math.sin(t*Math.PI*2)*0.2; }
  else if(type==='jump2'){ body.position.y=1.05+Math.sin(t*Math.PI)*2.5; }
  else if(type==='taunt'){ body.rotation.x=-0.3*tt; la.rotation.z=1.0*tt; ra.rotation.z=-1.0*tt; head.rotation.x=-0.5*tt; }
  else if(type==='victory'){ la.rotation.z=1.5*tt; ra.rotation.z=-1.5*tt; body.position.y=1.05+0.15*Math.sin(t*Math.PI*4); }
  else if(type==='gg'){ head.rotation.y=Math.sin(t*Math.PI*4)*0.5; la.rotation.z=0.5*tt; ra.rotation.z=-0.5*tt; }
  else if(type==='noob'){ body.rotation.z=Math.sin(t*Math.PI*4)*0.2; head.rotation.x=0.3*tt; }
  else if(type==='pro'){ body.position.y=1.05+0.05*tt; la.rotation.z=0.3*tt; ra.rotation.z=-0.3*tt; head.rotation.x=-0.1*tt; }
  else if(type==='legend'){ la.rotation.z=1.5*tt; ra.rotation.z=-1.5*tt; body.position.y=1.05+0.25*tt; head.rotation.x=-0.3*tt; body.scale.y=1+0.1*tt; }
}
function resetPose(){
  body.position.y=1.05; body.rotation.set(0,0,0); body.scale.set(1,1,1);
  head.rotation.set(0,0,0); head.position.y=1.75;
  la.rotation.set(0,0,0); la.position.set(-0.45,1.0,0);
  ra.rotation.set(0,0,0); ra.position.set(0.45,1.0,0);
  ll.rotation.set(0,0,0); rl.rotation.set(0,0,0);
  playerGroup.rotation.y=controls.getObject().rotation.y;
}
// init settings controls state
setTimeout(()=>bwSafe('settings-init', ()=>{
  const verEl=document.getElementById('ver'); if(verEl) verEl.textContent='Build '+BW_BUILD;
  document.getElementById('sShadows').checked = shadowsOn;
  document.getElementById('sFps').checked = true;
  const cm=localStorage.getItem('bw.ctrl'); if(cm){ document.getElementById('sCtrl').value=cm; setControlMode(cm); }
  const sc=localStorage.getItem('bw.scale'); if(sc){ document.getElementById('sScale').value=sc; applyButtonScale((+sc)/100); }
  // audio init
  document.getElementById('sSfx').checked = audioState.sfx;
  document.getElementById('sMusic').checked = audioState.music;
  document.getElementById('sSfxVol').value = Math.round(audioState.sfxVol*100);
  document.getElementById('sMusicVol').value = Math.round(audioState.musicVol*100);
  try{ startJoystick(); }catch(e){}
}), 100);
controls.addEventListener('lock',()=>{});
// Touch controls wiring
function wireBtn(btn,key){
  if(!btn) return;
  const press=e=>{ if(e){ e.preventDefault(); e.stopPropagation(); } if(key) keys[key]=true; btn.classList.add('on'); };
  const release=e=>{ if(e){ try{ e.preventDefault(); e.stopPropagation(); }catch(_){}} if(key) keys[key]=false; btn.classList.remove('on'); };
  btn.addEventListener('touchstart',press,{passive:false});
  btn.addEventListener('touchend',release,{passive:false});
  btn.addEventListener('touchcancel',release,{passive:false});
  // Pointer events cover Android WebView, Chrome and mouse in one path.
  btn.addEventListener('pointerdown',press);
  btn.addEventListener('pointerup',release);
  btn.addEventListener('pointercancel',release);
  btn.addEventListener('lostpointercapture',release);
  btn.addEventListener('mousedown',press);
  btn.addEventListener('mouseup',release);
  btn.addEventListener('mouseleave',release);
  btn.addEventListener('contextmenu',e=>e.preventDefault());
  btn.__bwRelease=release;
}
document.querySelectorAll('.dpad').forEach(btn=>wireBtn(btn,btn.dataset.key));
wireBtn(document.getElementById('jumpBtn'),'Space');
// Never leave a key stuck if the touch is cancelled or the app loses focus.
function bwReleaseKeys(){ for(const k in keys) keys[k]=false; }
window.addEventListener('blur', bwReleaseKeys);
document.addEventListener('visibilitychange', ()=>{ if(document.hidden) bwReleaseKeys(); });
// crouch toggle
const crouchBtn=document.getElementById('crouchBtn');
let crouching=false;
if(crouchBtn){
  crouchBtn.addEventListener('touchstart',e=>{ e.preventDefault(); e.stopPropagation(); crouching=!crouching; crouchBtn.style.background=crouching?'rgba(59,130,246,.5)':'rgba(0,0,0,.4)'; keys['ShiftLeft']=crouching; }, {passive:false});
  crouchBtn.addEventListener('mousedown',e=>{ e.preventDefault(); crouching=!crouching; crouchBtn.style.background=crouching?'rgba(59,130,246,.5)':'rgba(0,0,0,.4)'; keys['ShiftLeft']=crouching; });
}
// secondary actions
const mineBtn=document.getElementById('mineBtn');
const placeBtn=document.getElementById('placeBtn');
const viewBtn=document.getElementById('viewBtn');
if(mineBtn){ mineBtn.addEventListener('touchstart',e=>{ e.preventDefault(); e.stopPropagation(); doMine(); }, {passive:false}); mineBtn.addEventListener('mousedown',e=>{ e.preventDefault(); doMine(); }); }
if(placeBtn){ placeBtn.addEventListener('touchstart',e=>{ e.preventDefault(); e.stopPropagation(); doPlace(); }, {passive:false}); placeBtn.addEventListener('mousedown',e=>{ e.preventDefault(); doPlace(); }); }
if(viewBtn){ viewBtn.addEventListener('touchstart',e=>{ e.preventDefault(); e.stopPropagation(); toggleView(); }, {passive:false}); viewBtn.addEventListener('mousedown',e=>{ e.preventDefault(); toggleView(); }); }
function doMine(){ try{ mineAnim=0.5; }catch(_){}  if(!gameStarted) return; updateTarget(); if(targetId===0) return; if(navigator.vibrate) navigator.vibrate(12); const bid=getBlock(targetX,targetY,targetZ); const sel=HOTBAR[hotbarOffset+selectedSlot]; if((bid===7||bid===23) && (sel===74||sel===75)){ setBlock(targetX,targetY,targetZ,0); removeMesh(targetX,targetY,targetZ); inv[75]=(inv[75]||0)+1; buildHotbar(); sfxBlockBreak(bid); } else { setBlock(targetX,targetY,targetZ,0); removeMesh(targetX,targetY,targetZ); if(bid!==0){ inv[bid]=(inv[bid]||0)+1; buildHotbar(); sfxBlockBreak(bid); } } }
function doPlace(){ if(!gameStarted) return; updateTarget(); if(targetId===0) return; if(navigator.vibrate) navigator.vibrate(8); if(!targetFace) return; const n=targetFace.normal; const px=targetX+Math.round(n.x), py=targetY+Math.round(n.y), pz=targetZ+Math.round(n.z); const p=controls.getObject().position; if(Math.abs(px+0.5-p.x)<1 && Math.abs(py+0.5-p.y)<2 && Math.abs(pz+0.5-p.z)<1) return; const id=HOTBAR[hotbarOffset+selectedSlot]; const placeId=(id===75)?7:id; if(id===75){ if(getBlock(px,py,pz)===0){ setBlock(px,py,pz,placeId); addMesh(px,py,pz,placeId); buildHotbar(); sfxBlockPlace(placeId); } } else if((inv[id]||0)>0 && getBlock(px,py,pz)===0){ inv[id]--; setBlock(px,py,pz,placeId); addMesh(px,py,pz,placeId); buildHotbar(); sfxBlockPlace(placeId); } }
let thirdPerson=true;
function toggleView(){ thirdPerson=!thirdPerson; sfxUI(); }

// Camera look + tap/hold mining on right side of screen
touchState={x:0,y:0,t:0,holding:false,mineTimeout:null,mineInterval:null};
const touchRegion=document.createElement('div');
touchRegion.style.cssText='position:fixed;inset:0;z-index:15;pointer-events:none';
document.body.appendChild(touchRegion);
let activeTouch=null;
function isOnControl(el){ if(!el) return false; return !!el.closest('#touchControls,#jumpBtn,#hud .info,#hotbar') || el.tagName==='BUTTON' || el.id==='emotes' || el.id==='settings'; }
document.addEventListener('touchstart',e=>{
  if(!gameStarted || vault.open) return;
  for(const t of e.changedTouches){
    const el=document.elementFromPoint(t.clientX,t.clientY);
    if(isOnControl(el)) continue;
    if(t.clientX < innerWidth*0.4) continue; // left side reserved for dpad area
    if(activeTouch===null){ activeTouch=t.identifier; touchState.x=t.clientX; touchState.y=t.clientY; touchState.t=Date.now(); touchState.holding=false; touchState.mineTimeout=setTimeout(()=>{ touchState.holding=true; doMine(); touchState.mineInterval=setInterval(()=>{ if(touchState.holding) doMine(); }, 350); }, 250); }
  }
},{passive:true});
document.addEventListener('touchmove',e=>{
  if(!gameStarted) return;
  for(const t of e.changedTouches){
    if(t.identifier!==activeTouch) continue;
    const dx=t.clientX-touchState.x, dy=t.clientY-touchState.y;
    touchState.x=t.clientX; touchState.y=t.clientY;
    const s=window.__sensitivity||0.002;
    lookYaw -= dx*s;
    lookPitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, lookPitch - dy*s));
  }
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!gameStarted) return;
  for(const t of e.changedTouches){
    if(t.identifier!==activeTouch) continue;
    activeTouch=null;
    if(touchState.mineTimeout){ clearTimeout(touchState.mineTimeout); touchState.mineTimeout=null; }
    if(touchState.mineInterval){ clearInterval(touchState.mineInterval); touchState.mineInterval=null; }
    touchState.holding=false;
    const held=Date.now()-touchState.t;
    if(held<250){ doPlace(); }
  }
},{passive:true});
// handle cancelled touches to avoid timer leaks
document.addEventListener('touchcancel',e=>{
  if(!gameStarted) return;
  for(const t of e.changedTouches){
    if(t.identifier!==activeTouch) continue;
    activeTouch=null;
    if(touchState.mineTimeout){ clearTimeout(touchState.mineTimeout); touchState.mineTimeout=null; }
    if(touchState.mineInterval){ clearInterval(touchState.mineInterval); touchState.mineInterval=null; }
    touchState.holding=false;
  }
},{passive:true});

// Joystick toggle via settings
let controlMode='dpad';
function setControlMode(m){
  controlMode=m;
  const dpad=document.getElementById('dpad');
  const joy=document.getElementById('joystick');
  if(m==='joystick'){ dpad.style.display='none'; joy.style.display='block'; }
  else { dpad.style.display='block'; joy.style.display='none'; }
  // reset keys on switch
  keys['KeyW']=false; keys['KeyS']=false; keys['KeyA']=false; keys['KeyD']=false;
  localStorage.setItem('bw.ctrl',m);
}
let joyTouch=null, joyCenter={x:0,y:0};
function startJoystick(){
  const base=document.getElementById('joyBase');
  const knob=document.getElementById('joyKnob');
  base.addEventListener('touchstart',e=>{ e.preventDefault(); const t=e.changedTouches[0]; joyTouch=t.identifier; const r=base.getBoundingClientRect(); joyCenter={x:r.left+r.width/2, y:r.top+r.height/2}; knob.style.left='50px'; knob.style.top='50px'; }, {passive:false});
  base.addEventListener('touchmove',e=>{ e.preventDefault(); for(const t of e.changedTouches){ if(t.identifier!==joyTouch) continue; const dx=t.clientX-joyCenter.x, dy=t.clientY-joyCenter.y; const mag=Math.min(40,Math.hypot(dx,dy)); const ang=Math.atan2(dy,dx); const kx=joyCenter.x+Math.cos(ang)*mag, ky=joyCenter.y+Math.sin(ang)*mag; const r=base.getBoundingClientRect(); knob.style.left=(kx-r.left-25)+'px'; knob.style.top=(ky-r.top-25)+'px'; // set keys
    keys['KeyW']=dy<-15; keys['KeyS']=dy>15; keys['KeyA']=dx<-15; keys['KeyD']=dx>15;
  }}, {passive:false});
  base.addEventListener('touchend',e=>{ e.preventDefault(); joyTouch=null; knob.style.left='50px'; knob.style.top='50px'; keys['KeyW']=false; keys['KeyS']=false; keys['KeyA']=false; keys['KeyD']=false; }, {passive:false});
}
function stopJoystick(){}
controls.addEventListener('unlock',()=>{ if(document.getElementById('hud').style.display==='block') document.getElementById('menu').style.display='flex'; });
// Desktop mouse-look (pointer lock) feeds the same look state as touch.
document.addEventListener('mousemove', e=>{
  if(!controls.isLocked) return;
  const s=window.__sensitivity||0.002;
  lookYaw -= (e.movementX||0)*s;
  lookPitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, lookPitch - (e.movementY||0)*s));
}, {passive:true});

window.addEventListener('resize',()=>{ camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); viewCamera.aspect=innerWidth/innerHeight; viewCamera.updateProjectionMatrix(); if(vault.open){ bwSafe('vault-layout', buildVaultPage); } applyRenderScale(); });

// Save/load (localStorage only)
function saveWorld(){ try{ localStorage.setItem('bw.world.v3', JSON.stringify([...world.entries()])); }catch(e){} }
function loadWorld(){
  try{
    const s=localStorage.getItem('bw.world.v3');
    if(s){
      const entries=JSON.parse(s);
      if(!Array.isArray(entries)) throw new Error('bad');
      world.clear(); chunkMeshes.forEach(tm=>tm.forEach(m=>scene.remove(m))); chunkMeshes.clear();
      for(const [k,v] of entries){ if(typeof k!=='string' || !blockById[v]) continue; world.set(k,v); }
      rebuildAllChunks();
    }
  }catch(e){ bwErr('loadWorld', e); try{ localStorage.removeItem('bw.world.v3'); }catch(_){} }
  sfxUI();
}
function exportSeed(){ prompt('World seed (copy):', worldSeed); }
function importSeedPrompt(){
  const v=prompt('Paste world seed:');
  if(v===null) return;
  const n=+v;
  if(!Number.isFinite(n)){ alert('Invalid seed'); return; }
  if(!confirm('Regenerate world from this seed? Current changes will be lost.')) return;
  worldSeed=n|0;
  try{ localStorage.setItem('bw.seed', worldSeed); }catch(e){}
  // regenerate
  world.clear(); chunkMeshes.forEach(tm=>tm.forEach(m=>scene.remove(m))); chunkMeshes.clear();
  for(let cx=-RENDER;cx<=RENDER;cx++) for(let cz=-RENDER;cz<=RENDER;cz++) genChunk(cx,cz);
  rebuildAllChunks();
  saveWorld();
  sfxUI();
}
setInterval(saveWorld, 10000);
window.addEventListener('beforeunload', saveWorld);

// ===== Lightweight Multiplayer (client-authoritative, Firebase RTDB relay) =====
let mpRoom=null, mpId='p'+Math.random().toString(36).slice(2,8), mpTimer=null, mpRemote={};
function isValidUrl(s){ try{ const u=new URL(s); return u.protocol==='https:'; }catch(e){ return false; } }
function fbBase(){ try{ const s=(localStorage.getItem('bw.fbUrl')||'').trim().replace(/\/$/,''); return isValidUrl(s) ? s : ''; }catch(e){ return ''; } }
function createRoom(){
  const base=fbBase(); if(!base){ alert('Set Firebase URL in Settings > Multiplayer'); return; }
  const code=(document.getElementById('roomcode').value||Math.random().toString(36).slice(2,8)).toUpperCase();
  fetch(base+'/rooms/'+code+'.json', {method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify({seed:worldSeed, created:Date.now()})})
    .then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); })
    .then(()=>joinRoom(code)).catch(e=>{ console.error(e); alert('Create failed'); });
}
function joinRoomPrompt(){ const code=document.getElementById('roomcode').value.trim().toUpperCase(); if(code) joinRoom(code); }
function joinRoom(code){
  const base=fbBase(); if(!base){ alert('Set Firebase URL in Settings > Multiplayer'); return; }
  fetch(base+'/rooms/'+code+'.json').then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); }).then(d=>{
    if(!d){ alert('Room not found'); return; }
    if(Number.isFinite(d.seed)){ worldSeed=d.seed|0; try{ localStorage.setItem('bw.seed', worldSeed); }catch(e){} }
    mpRoom=code;
    // regenerate world from seed
    world.clear(); chunkMeshes.forEach(tm=>tm.forEach(m=>scene.remove(m))); chunkMeshes.clear();
    for(let cx=-RENDER;cx<=RENDER;cx++) for(let cz=-RENDER;cz<=RENDER;cz++) genChunk(cx,cz);
    rebuildAllChunks();
    document.getElementById('mpmodal').style.display='none';
    document.getElementById('menu').style.display='none';
    document.getElementById('hud').style.display='block';
    gameStarted=true;
    controls.lock();
    startMpSync();
  }).catch(e=>{ console.error(e); alert('Join failed: Room data missing or invalid'); });
}
function startMpSync(){
  if(mpTimer) clearInterval(mpTimer);
  mpTimer=setInterval(()=>{
    if(!mpRoom) return;
    const base=fbBase(); const p=controls.getObject().position;
    const payload={x:p.x,y:p.y,z:p.z,yaw:controls.getObject().rotation.y,t:Date.now()};
    fetch(base+'/rooms/'+mpRoom+'/players/'+mpId+'.json', {method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)}).catch(e=>console.error(e));
    // poll players
    fetch(base+'/rooms/'+mpRoom+'/players.json').then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); }).then(d=>{
      if(!d) return;
      Object.keys(d).forEach(pid=>{
        if(pid===mpId) return;
        const info=d[pid];
        if(!mpRemote[pid]){
          const m=new THREE.Mesh(new THREE.BoxGeometry(0.6,1.8,0.6), new THREE.MeshLambertMaterial({color:0x4488ff}));
          scene.add(m); mpRemote[pid]=m;
        }
        const m=mpRemote[pid];
        m.position.lerp(new THREE.Vector3(info.x,info.y,info.z), 0.35);
        m.rotation.y=info.yaw||0;
      });
      // remove stale
      Object.keys(mpRemote).forEach(pid=>{ if(!d[pid]){ scene.remove(mpRemote[pid]); delete mpRemote[pid]; } });
    }).catch(e=>{});
    // poll block deltas
    fetch(base+'/rooms/'+mpRoom+'/blocks.json').then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); }).then(d=>{
      if(!d) return;
      mpApplyingRemote=true;
      Object.keys(d).forEach(key=>{
        const [x,y,z]=key.split('_').map(Number);
        const b=d[key];
        if(!Number.isFinite(x)) return;
        const cur=getBlock(x,y,z);
        if(cur!==b.id){ setBlock(x,y,z,b.id); rebuildChunk(Math.floor(x/16), Math.floor(z/16)); }
      });
      mpApplyingRemote=false;
    }).catch(e=>{ console.error(e); mpApplyingRemote=false; });
  }, 200);
}
// Hook block changes to push deltas
let mpApplyingRemote=false;
const _origSetBlock = setBlock;
setBlock = function(x,y,z,id){
  _origSetBlock(x,y,z,id);
  if(mpRoom && !mpApplyingRemote){
    const base=fbBase(); const key=x+'_'+y+'_'+z;
    fetch(base+'/rooms/'+mpRoom+'/blocks/'+key+'.json', {method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify({id:id,t:Date.now(),by:mpId})}).catch(e=>console.error(e));
  }
};

// ===== 3D Item Vault: 2D sprite sheet items become extruded 3D models =====
const ITEM_LIST=(window.ITEMS||[]);
const vault={open:false,page:0,cols:7,rows:4,per:28,scene:null,cam:null,group:null,meshes:[],sel:-1,held:null,heldIndex:null,tex:{},drag:null};
function itemTex(e){
  if(vault.tex[e.f]) return vault.tex[e.f];
  const t=new THREE.TextureLoader().load(e.d||('items/'+e.f));
  t.magFilter=THREE.NearestFilter; t.minFilter=THREE.NearestFilter; t.generateMipmaps=false;
  vault.tex[e.f]=t; return t;
}
// One sprite = one real 3D mesh: a thin extruded slab whose front/back keep the exact
// pixel art, with texture-mapped sides so it reads as a solid object from any angle.
function makeItemMesh(e,size){
  const h=size||1.4;
  const w=Math.max(0.16, h*(e.w/Math.max(1,e.h)));
  const d=Math.max(0.06, h*0.11);
  const tex=itemTex(e);
  const mk=()=>new THREE.MeshLambertMaterial({map:tex, alphaTest:0.5, side:THREE.DoubleSide});
  const side=mk(), front=mk(), back=mk();
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[side,side,side,side,front,back]);
  mesh.userData.entry=e;
  return mesh;
}
function initVault(){
  if(vault.scene) return;
  const s=new THREE.Scene(); s.background=new THREE.Color(0x0a1220);
  const cam=new THREE.PerspectiveCamera(45, innerWidth/Math.max(1,innerHeight), 0.1, 120);
  cam.position.set(0,0,11.5);
  s.add(new THREE.AmbientLight(0xffffff,0.85));
  const dl=new THREE.DirectionalLight(0xffffff,0.85); dl.position.set(3,6,9); s.add(dl);
  const dl2=new THREE.DirectionalLight(0x7aa2ff,0.45); dl2.position.set(-5,-2,-7); s.add(dl2);
  const g=new THREE.Group(); s.add(g);
  vault.scene=s; vault.cam=cam; vault.group=g;
}
function vaultLayout(){
  const asp=innerWidth/Math.max(1,innerHeight);
  const wide=asp>1.25;
  const cols=wide?7:4;
  const rows=wide?4:6;
  const camZ=wide?11.5:13.5;
  const visH=2*Math.tan(45*Math.PI/180/2)*camZ;
  return {asp,cols,rows,camZ,per:cols*rows,visH,visW:visH*asp,cellH:visH/rows,cellW:(visH*asp)/cols};
}
function vaultPageCount(){ return Math.max(1, Math.ceil(ITEM_LIST.length/vaultLayout().per)); }
function buildVaultPage(){
  initVault();
  [...vault.group.children].forEach(m=>vault.group.remove(m));
  vault.meshes=[]; vault.sel=-1;
  const L=vaultLayout();
  vault.per=L.per;
  vault.cam.position.z=L.camZ;
  // keep the last row clear of the Hold/Clear buttons on tall screens
  vault.group.position.y = L.asp>1.25 ? 0 : L.visH*0.06;
  const size=Math.min(1.5, L.cellH*0.6, L.cellW*0.8);
  const start=vault.page*vault.per;
  ITEM_LIST.slice(start,start+vault.per).forEach((e,i)=>{
    const m=makeItemMesh(e,size);
    const col=i%L.cols, row=Math.floor(i/L.cols);
    m.position.set((col-(L.cols-1)/2)*L.cellW*0.88, ((L.rows-1)/2-row)*L.cellH*0.80, 0);
    m.userData.index=start+i;
    vault.group.add(m); vault.meshes.push(m);
  });
  document.getElementById('vaultPage').textContent=(vault.page+1)+'/'+vaultPageCount();
  document.getElementById('vaultCount').textContent='('+ITEM_LIST.length+' items)';
  document.getElementById('vaultInfo').textContent='Tap item to select · swipe to change page';
}
function setVaultPage(p){
  vault.page=(p+vaultPageCount())%vaultPageCount();
  buildVaultPage();
}
function openVault(){
  if(!ITEM_LIST.length){ return; }
  initVault(); vault.open=true;
  document.getElementById('vault').style.display='block';
  document.getElementById('hud').style.display='none';
  buildVaultPage();
  try{ bwReleaseKeys(); }catch(_){}
}
function closeVault(){
  vault.open=false;
  document.getElementById('vault').style.display='none';
  if(gameStarted) document.getElementById('hud').style.display='block';
}
function vaultPick(clientX,clientY){
  const r=renderer.domElement.getBoundingClientRect();
  if(!r.width||!r.height) return;
  const nx=((clientX-r.left)/r.width)*2-1, ny=-((clientY-r.top)/r.height)*2+1;
  vault.cam.aspect=innerWidth/Math.max(1,innerHeight); vault.cam.updateProjectionMatrix();
  const rc=new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(nx,ny), vault.cam);
  const hits=rc.intersectObjects(vault.meshes,false);
  if(hits.length){
    vault.sel=hits[0].object.userData.index;
    const e=ITEM_LIST[vault.sel];
    const mg=magicFor(vault.sel);
    document.getElementById('vaultInfo').textContent='Item '+(vault.sel+1)+' · '+mg.name+' Lv'+mg.lvl+' ('+mg.el+') · '+e.w+'×'+e.h;
  }
}
function holdItem(idx){
  if(vault.held){ playerGroup.remove(vault.held); vault.held=null; }
  const e=ITEM_LIST[idx]; if(!e) return;
  const m=makeItemMesh(e,0.62);
  m.position.set(0.55,1.02,0.28);
  m.rotation.set(0.1,0,-0.35);
  playerGroup.add(m);
  vault.held=m; vault.heldIndex=idx;
  try{ localStorage.setItem('bw.held', String(idx)); }catch(_){}
  updatePowerLine();
}
function clearHeld(){
  if(vault.held){ playerGroup.remove(vault.held); vault.held=null; }
  vault.heldIndex=null;
  try{ localStorage.removeItem('bw.held'); }catch(_){}
  updatePowerLine();
}
function holdSelected(){
  if(vault.sel<0){ document.getElementById('vaultInfo').textContent='Pehle koi item tap karke select karo'; return; }
  holdItem(vault.sel);
  closeVault();
}
(function wireVault(){
  const el=document.getElementById('vault');
  el.addEventListener('pointerdown', e=>{ if(e.target.tagName==='BUTTON') return; vault.drag={x:e.clientX,y:e.clientY}; });
  el.addEventListener('pointerup', e=>{
    if(e.target.tagName==='BUTTON') return;
    const d=vault.drag; vault.drag=null;
    if(!d) return;
    if(Math.abs(e.clientX-d.x)>45){ setVaultPage(vault.page+((e.clientX-d.x)<0?1:-1)); return; }
    if(Math.abs(e.clientX-d.x)<14 && Math.abs(e.clientY-d.y)<14) vaultPick(e.clientX,e.clientY);
  });
  el.addEventListener('pointercancel', ()=>{ vault.drag=null; });
  el.addEventListener('lostpointercapture', ()=>{ vault.drag=null; });
})();
document.getElementById('vaultPrev').onclick=()=>setVaultPage(vault.page-1);
  document.getElementById('vaultNext').onclick=()=>setVaultPage(vault.page+1);
  document.getElementById('vaultClose').onclick=closeVault;
  document.getElementById('vaultHold').onclick=holdSelected;
  document.getElementById('vaultClear').onclick=clearHeld;
  document.getElementById('vaultCast').onclick=castSelected;
  document.addEventListener('keydown', e=>{ if(e.code==='Escape' && vault.open) closeVault(); });

// ===== Magic: every item gets an element + a real power =====
const ELEMENT_POWERS={
  fire:[{k:'fireburst',n:'Fireburst'},{k:'meteor',n:'Meteor'}],
  ice:[{k:'freeze',n:'Frost Nova'},{k:'icefield',n:'Ice Field'}],
  storm:[{k:'lightning',n:'Lightning'},{k:'shockwave',n:'Shockwave'}],
  nature:[{k:'heal',n:'Healing Bloom'},{k:'overgrowth',n:'Overgrowth'}],
  holy:[{k:'smite',n:'Smite'},{k:'shield',n:'Aegis Shield'}],
  dark:[{k:'drain',n:'Life Drain'},{k:'blink',n:'Shadow Blink'}],
  arcane:[{k:'levitate',n:'Levitate'},{k:'spirits',n:'Spirit Summon'}]
};
const ELEMENT_COLORS={fire:0xff6a1a,ice:0x5fd8ff,storm:0x7aa2ff,nature:0x4ade80,holy:0xffe066,dark:0xb06cff,arcane:0xff7ad9};
function hueElement(hex){
  try{
    const r=parseInt(hex.slice(1,3),16)/255, g=parseInt(hex.slice(3,5),16)/255, b=parseInt(hex.slice(5,7),16)/255;
    const mx=Math.max(r,g,b), mn=Math.min(r,g,b), d=mx-mn, sat=mx>0?d/mx:0;
    if(sat<0.14) return mx>0.72?'holy':(mx<0.3?'dark':'arcane');
    let h=0;
    if(d>0){
      if(mx===r) h=((g-b)/d)%6;
      else if(mx===g) h=(b-r)/d+2;
      else h=(r-g)/d+4;
      h*=60; if(h<0) h+=360;
    }
    if(h<24||h>=330) return 'fire';
    if(h<52) return 'holy';
    if(h<150) return 'nature';
    if(h<205) return 'ice';
    if(h<260) return 'storm';
    return 'dark';
  }catch(e){ return 'arcane'; }
}
const MAGIC=ITEM_LIST.map((e,i)=>{
  const el=hueElement(e.c);
  const pick=ELEMENT_POWERS[el][(i+e.w+e.h)%2];
  return {el, power:pick.k, name:pick.n, lvl:1+(i%3), color:ELEMENT_COLORS[el]};
});
function magicFor(idx){ return MAGIC[idx]||{el:'arcane',power:'levitate',name:'Levitate',lvl:1,color:ELEMENT_COLORS.arcane}; }

// --- effects (expanding rings, orbs, bolts, beams, screen flash, shake) ---
const fxList=[];
function addFx(mesh,dur,opts){
  opts=opts||{};
  mesh.material.transparent=true; mesh.material.depthWrite=false;
  scene.add(mesh);
  fxList.push({mesh,life:0,dur:dur||0.8,grow:!!opts.grow,to:opts.to||1,fade:opts.fade!==false,moveY:opts.moveY||0});
}
function fxRing(x,y,z,color,to,dur){
  const m=new THREE.Mesh(new THREE.TorusGeometry(0.7,0.1,8,26), new THREE.MeshBasicMaterial({color,blending:THREE.AdditiveBlending}));
  m.position.set(x,y,z); m.rotation.x=Math.PI/2;
  addFx(m,dur||0.85,{to:to||4,grow:true});
}
function fxOrb(x,y,z,color,to,dur){
  const m=new THREE.Mesh(new THREE.SphereGeometry(0.6,12,10), new THREE.MeshBasicMaterial({color,blending:THREE.AdditiveBlending}));
  m.position.set(x,y,z);
  addFx(m,dur||0.6,{to:to||2,grow:true});
}
function fxBoltAt(x,z,color){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.55,28,8,1,true), new THREE.MeshBasicMaterial({color,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
  m.position.set(x,14,z);
  addFx(m,0.45,{to:1.2,grow:true});
}
function fxBeam(a,b,color){
  const dir=new THREE.Vector3(b.x-a.x,b.y-a.y,b.z-a.z), len=Math.max(0.1,dir.length());
  const m=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,len,6), new THREE.MeshBasicMaterial({color,blending:THREE.AdditiveBlending}));
  m.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());
  addFx(m,0.45,{});
}
function updateFx(dt){
  for(let i=fxList.length-1;i>=0;i--){
    const f=fxList[i]; f.life+=dt;
    const t=f.life/f.dur;
    if(t>=1){ scene.remove(f.mesh); f.mesh.geometry.dispose(); f.mesh.material.dispose(); fxList.splice(i,1); continue; }
    if(f.grow) f.mesh.scale.setScalar(1+(f.to-1)*t);
    if(f.moveY) f.mesh.position.y+=f.moveY*dt;
    if(f.fade) f.mesh.material.opacity=Math.max(0,1-t);
  }
}
let shakeUntil=0, shakeAmp=0;
function shakeCam(a,dur){ shakeAmp=a; shakeUntil=performance.now()+(dur||300); }
function flashScreen(color,a){
  const el=document.getElementById('magicFlash'); if(!el) return;
  el.style.background='#'+('000000'+color.toString(16)).slice(-6);
  el.style.transition='none'; el.style.opacity=String(a||0.25);
  setTimeout(()=>{ el.style.transition='opacity .5s'; el.style.opacity='0'; }, 30);
}
function burst(x,y,z,color,n,spd){
  for(let i=0;i<(n||16);i++){
    const a=Math.random()*Math.PI*2, r=(spd||4)*(0.3+Math.random());
    particles.push({x,y,z,vx:Math.cos(a)*r,vy:(Math.random()*1.4+0.2)*(spd||4)*0.55,vz:Math.sin(a)*r,life:1,color});
  }
}

// --- real gameplay effects ---
let lastCast=0, speedUntil=0, jumpUntil=0, levitateUntil=0, shieldUntil=0;
const CAST_CD=2000;
const spirits=[];
function castReadyIn(){ return Math.max(0, CAST_CD-(performance.now()-lastCast)); }
function rayPoint(dist){
  const p=controls.getObject().position, cp=Math.cos(lookPitch);
  return {x:p.x-Math.sin(lookYaw)*cp*dist, y:p.y+1.55+Math.sin(lookPitch)*dist, z:p.z-Math.cos(lookYaw)*cp*dist};
}
function groundPoint(dist){
  const a=rayPoint(dist);
  const bx=Math.floor(a.x), bz=Math.floor(a.z);
  for(let yy=Math.min(60,Math.floor(a.y)+3); yy>1; yy--){
    if(getBlock(bx,yy,bz)!==0){ a.y=yy+1.05; break; }
  }
  return a;
}
function destroySphere(x,y,z,r){
  const r2=r*r, touched=new Set();
  for(let bx=Math.floor(x-r);bx<=Math.floor(x+r);bx++)
   for(let by=Math.max(1,Math.floor(y-r));by<=Math.floor(y+r);by++)
    for(let bz=Math.floor(z-r);bz<=Math.floor(z+r);bz++){
      const dx=bx+0.5-x, dy=by+0.5-y, dz=bz+0.5-z;
      if(dx*dx+dy*dy+dz*dz>r2) continue;
      const id=getBlock(bx,by,bz);
      if(id!==0 && blockById[id]){ setBlock(bx,by,bz,0); touched.add(Math.floor(bx/16)+','+Math.floor(bz/16)); }
    }
  touched.forEach(k=>{ const [cx,cz]=k.split(',').map(Number); rebuildChunk(cx,cz); });
}
function damageMobs(x,y,z,r,dmg){
  const dead=[];
  mobs.forEach(m=>{
    const mx=m.mesh.position.x, mz=m.mesh.position.z;
    if(Math.hypot(mx-x,mz-z)>r) return;
    m.hp-=dmg;
    burst(mx,m.mesh.position.y+0.8,mz,0xff4444,6,3);
    if(m.hp<=0) dead.push(m);
  });
  dead.forEach(m=>{ scene.remove(m.mesh); const i=mobs.indexOf(m); if(i>=0) mobs.splice(i,1); });
}
function freezeMobs(x,z,r,ms){
  mobs.forEach(m=>{
    if(Math.hypot(m.mesh.position.x-x,m.mesh.position.z-z)>r) return;
    m.frozen=performance.now()+ms;
    if(!m.blue){ m.mesh.material=mobMat.clone(); m.mesh.material.color.setHex(0x8fd8ff); m.blue=true; }
  });
}
function placeRingBlock(id,x,z,r,count){
  let placed=0;
  for(let i=0;i<count;i++){
    const a=Math.PI*2*i/count, bx=Math.floor(x+Math.cos(a)*r), bz=Math.floor(z+Math.sin(a)*r);
    let by=-1;
    for(let yy=Math.min(60,Math.floor(controls.getObject().position.y)+4); yy>1; yy--){ if(getBlock(bx,yy,bz)!==0){ by=yy+1; break; } }
    if(by<0) continue;
    if(getBlock(bx,by,bz)===0){ setBlock(bx,by,bz,id); rebuildChunk(Math.floor(bx/16),Math.floor(bz/16)); placed++; }
  }
  return placed;
}
function summonSpirits(n){
  for(let i=0;i<n;i++){
    const m=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.5,0.5), new THREE.MeshBasicMaterial({color:0x9fe8ff,transparent:true,opacity:0.85,blending:THREE.AdditiveBlending,depthWrite:false}));
    scene.add(m);
    spirits.push({mesh:m,life:14,ang:Math.random()*Math.PI*2,rad:2+Math.random()});
  }
}
function updateSpirits(dt){
  const p=controls.getObject().position;
  for(let i=spirits.length-1;i>=0;i--){
    const s=spirits[i]; s.life-=dt; s.ang+=dt*1.6;
    if(s.life<=0){ scene.remove(s.mesh); spirits.splice(i,1); continue; }
    s.mesh.position.set(p.x+Math.cos(s.ang)*s.rad, p.y+1.6+Math.sin(s.ang*2)*0.4, p.z+Math.sin(s.ang)*s.rad);
    s.mesh.rotation.y+=dt*2;
    s.mesh.material.opacity=Math.min(0.85,s.life*0.2);
  }
}
function castHeld(){
  if(vault.heldIndex==null){ document.getElementById('powerLine').textContent='⚡ Pehle 🎒 vault se item hold karo'; return; }
  if(castReadyIn()>0) return;
  castByIndex(vault.heldIndex);
}
function castSelected(){
  if(vault.sel<0){ document.getElementById('vaultInfo').textContent='Pehle koi item tap karke select karo'; return; }
  const idx=vault.sel;
  closeVault();
  lastCast=0;
  castByIndex(idx);
}
function castByIndex(idx){
  const m=magicFor(idx), now=performance.now(), col=m.color, lvl=m.lvl;
  lastCast=now;
  const aim=groundPoint(4.5+lvl*0.5);
  try{
    switch(m.power){
      case 'fireburst':
        destroySphere(aim.x,aim.y,aim.z,1.7+lvl*0.35);
        fxRing(aim.x,aim.y,aim.z,col,3+lvl,0.9); fxOrb(aim.x,aim.y+0.3,aim.z,col,2.6,0.55);
        burst(aim.x,aim.y+0.3,aim.z,col,30,6);
        spriteBurst('fire',aim.x,aim.y+0.6,aim.z,10,2.4,1.6,0.55);
        damageMobs(aim.x,aim.y,aim.z,5+lvl,6+lvl*2);
        flashScreen(col,0.22); shakeCam(0.3,280);
        playNoise(0.25,0.4,900); playTone(90,0.3,0.25,'sawtooth',-40);
        break;
      case 'meteor': {
        const {x,y,z}=aim;
        const mesh=new THREE.Mesh(new THREE.SphereGeometry(0.9,12,10), new THREE.MeshBasicMaterial({color:0xffb347,blending:THREE.AdditiveBlending}));
        mesh.position.set(x,y+16,z);
        addFx(mesh,0.6,{fade:false,moveY:-26});
        fxRing(x,y+0.1,z,0xff6a1a,4,0.9);
        setTimeout(()=>bwSafe('meteor',()=>{
          destroySphere(x,y,z,2.4+lvl*0.45); damageMobs(x,y,z,6+lvl,8+lvl*2);
          fxOrb(x,y+0.5,z,0xff6a1a,3.4,0.6); burst(x,y+0.5,z,0xffb347,34,7);
          spriteBurst('fire',x,y+0.8,z,14,3,1.8,0.6);
          flashScreen(0xff6a1a,0.3); shakeCam(0.45,420);
          playNoise(0.35,0.5,600); playTone(70,0.4,0.3,'sawtooth',-30);
        }),600);
        break;
      }
      case 'freeze':
        freezeMobs(aim.x,aim.z,7+lvl,5000);
        fxRing(aim.x,aim.y,aim.z,col,7+lvl,1.1);
        for(let i=0;i<4;i++) fxOrb(aim.x+(Math.random()-0.5)*3, aim.y+0.6, aim.z+(Math.random()-0.5)*3, 0xbdf1ff, 1.6, 0.8);
        burst(aim.x,aim.y+0.4,aim.z,0xbdf1ff,28,5);
        spriteBurst('snow',aim.x,aim.y+0.6,aim.z,14,4.2,0.7,0.75);
        flashScreen(col,0.18); playTone(1400,0.2,0.2,'sine',-500);
        break;
      case 'icefield': {
        const n=placeRingBlock(50,aim.x,aim.z,2.5+lvl,10+lvl*3);
        fxRing(aim.x,aim.y,aim.z,col,5,1.0); burst(aim.x,aim.y+0.3,aim.z,0xbdf1ff,24,4);
        spriteBurst('snow',aim.x,aim.y+0.4,aim.z,12,3.6,0.8,0.7);
        flashScreen(col,0.15); playTone(1100,0.2,0.18,'sine',-300);
        break;
      }
      case 'lightning': {
        const targets=mobs.filter(mo=>Math.hypot(mo.mesh.position.x-aim.x,mo.mesh.position.z-aim.z)<7+lvl).slice(0,3);
        fxBoltAt(aim.x,aim.z,0xdbeafe); burst(aim.x,aim.y+1,aim.z,0xffffff,22,6);
        spriteBurst('spark',aim.x,aim.y+1,aim.z,10,2.6,1.6,0.6);
        targets.forEach((mo,i)=>setTimeout(()=>bwSafe('bolt',()=>{
          fxBoltAt(mo.mesh.position.x,mo.mesh.position.z,0xdbeafe);
          burst(mo.mesh.position.x,mo.mesh.position.y+1,mo.mesh.position.z,0xffffff,14,5);
        }), 100*(i+1)));
        damageMobs(aim.x,aim.y,aim.z,7+lvl,7+lvl*2);
        flashScreen(0xffffff,0.35); shakeCam(0.4,380);
        playNoise(0.25,0.4,1500); playTone(110,0.3,0.3,'sawtooth',-70);
        break;
      }
      case 'shockwave': {
        mobs.forEach(mo=>{
          const dx=mo.mesh.position.x-aim.x, dz=mo.mesh.position.z-aim.z, d=Math.max(0.6,Math.hypot(dx,dz));
          if(d<9+lvl){ mo.mesh.position.x+=dx/d*3; mo.mesh.position.z+=dz/d*3; }
        });
        for(let i=0;i<3;i++) setTimeout(()=>bwSafe('wave',()=>fxRing(aim.x,aim.y+0.1,aim.z,col,8+i*3,0.9)), i*120);
        burst(aim.x,aim.y+0.3,aim.z,col,26,6); spriteBurst('sparkle',aim.x,aim.y+0.5,aim.z,12,3.4,0.9,0.6);
        flashScreen(col,0.2); shakeCam(0.4,350);
        playTone(220,0.3,0.25,'triangle',-120);
        break;
      }
      case 'heal': {
        player.health=Math.min(20,player.health+5+lvl*2); player.hunger=Math.min(20,player.hunger+2);
        const p=controls.getObject().position;
        fxRing(p.x,p.y+0.15,p.z,0x4ade80,3.4,1.0);
        for(let i=0;i<14;i++) burst(p.x,p.y+1.2,p.z,0x86efac,2,2);
        spriteBurst('heart',p.x,p.y+1.1,p.z,8,1.4,1.5,0.6);
        fxOrb(p.x,p.y+1,p.z,0x4ade80,2.2,0.7); flashScreen(0x4ade80,0.16);
        playTone(660,0.25,0.2,'sine',220); playTone(990,0.3,0.15,'sine',0);
        break;
      }
      case 'overgrowth': {
        const n=placeRingBlock(13,aim.x,aim.z,2+lvl,8+lvl*2);
        const logs=placeRingBlock(4,aim.x,aim.z,1.2,3);
        fxRing(aim.x,aim.y,aim.z,0x4ade80,5,1.0); burst(aim.x,aim.y+0.3,aim.z,0x4ade80,30,5);
        spriteBurst('star',aim.x,aim.y+0.6,aim.z,10,2.8,1.2,0.55);
        flashScreen(0x4ade80,0.14); playTone(520,0.2,0.2,'triangle',120);
        break;
      }
      case 'smite': {
        fxBoltAt(aim.x,aim.z,0xfff3b0);
        destroySphere(aim.x,aim.y,aim.z,1.2+lvl*0.25);
        damageMobs(aim.x,aim.y,aim.z,5+lvl,9+lvl*2);
        player.health=Math.min(20,player.health+2);
        burst(aim.x,aim.y+0.6,aim.z,0xfff3b0,26,6);
        spriteBurst('sun',aim.x,aim.y+1,aim.z,7,2,0.9,0.8);
        fxRing(aim.x,aim.y,aim.z,0xffe066,5,0.8);
        flashScreen(0xffe066,0.3); shakeCam(0.35,340);
        playNoise(0.2,0.35,1300); playTone(300,0.3,0.25,'sine',-100);
        break;
      }
      case 'shield': {
        shieldUntil=performance.now()+6000+lvl*1200;
        const p=controls.getObject().position;
        fxOrb(p.x,p.y+1,p.z,0xffe066,3.2,1.1); fxRing(p.x,p.y+0.2,p.z,0xffe066,3.2,1.0);
        burst(p.x,p.y+1,p.z,0xffe066,24,3); spriteBurst('star',p.x,p.y+1,p.z,8,1.6,0.9,0.6); flashScreen(0xffe066,0.2);
        playTone(880,0.4,0.2,'sine',180);
        break;
      }
      case 'drain': {
        const p=controls.getObject().position;
        let best=null, bd=15;
        mobs.forEach(mo=>{ const d=Math.hypot(mo.mesh.position.x-p.x,mo.mesh.position.z-p.z); if(d<bd){ bd=d; best=mo; } });
        if(best){
          best.hp-=10+lvl*3;
          fxBeam({x:p.x,y:p.y+1.2,z:p.z},{x:best.mesh.position.x,y:best.mesh.position.y+1,z:best.mesh.position.z},col);
          burst(best.mesh.position.x,best.mesh.position.y+1,best.mesh.position.z,col,18,4);
          spriteBurst('crystal',best.mesh.position.x,best.mesh.position.y+1,best.mesh.position.z,7,1.6,1.1,0.55);
          player.health=Math.min(20,player.health+4+lvl);
          if(best.hp<=0){ scene.remove(best.mesh); const i=mobs.indexOf(best); if(i>=0) mobs.splice(i,1); }
        } else {
          player.health=Math.min(20,player.health+2);
          fxOrb(p.x,p.y+1,p.z,col,2,0.6); burst(p.x,p.y+1,p.z,col,16,3);
        }
        flashScreen(col,0.16); playTone(180,0.35,0.22,'sawtooth',80);
        break;
      }
      case 'blink': {
        const p=controls.getObject().position;
        const dir={x:-Math.sin(lookYaw),z:-Math.cos(lookYaw)};
        let best=null;
        for(let d=12;d>=3;d-=1){
          const tx=p.x+dir.x*d, tz=p.z+dir.z*d;
          if(!collides(tx,p.y,tz) && !collides(tx,p.y+0.1,tz)){ best={x:tx,z:tz}; break; }
        }
        if(best){
          burst(p.x,p.y+1,p.z,0xb06cff,22,4);
          p.x=best.x; p.z=best.z;
          burst(p.x,p.y+1,p.z,0xd8b4fe,22,4); fxOrb(p.x,p.y+1,p.z,0xb06cff,2.4,0.6);
          spriteBurst('sparkle',p.x,p.y+1,p.z,8,1.4,1.0,0.55);
          playTone(600,0.18,0.2,'sine',-400);
        }
        flashScreen(0xb06cff,0.2);
        break;
      }
      case 'levitate': {
        velocityY=8+lvl*1.5; levitateUntil=performance.now()+3500;
        const p=controls.getObject().position;
        fxRing(p.x,p.y+0.2,p.z,0xff7ad9,3,0.9); burst(p.x,p.y+0.5,p.z,0xff7ad9,22,3);
        spriteBurst('sparkle',p.x,p.y+0.8,p.z,8,1.6,1.4,0.5);
        playTone(520,0.3,0.2,'sine',320);
        break;
      }
      case 'spirits':
        summonSpirits(2+lvl);
        burst(controls.getObject().position.x,controls.getObject().position.y+1,controls.getObject().position.z,0x9fe8ff,26,4);
        spriteBurst('sparkle',controls.getObject().position.x,controls.getObject().position.y+1,controls.getObject().position.z,10,2,1.2,0.55);
        flashScreen(0x9fe8ff,0.18); playTone(740,0.3,0.18,'sine',200);
        break;
    }
  }catch(e){ bwErr('cast', e); }
  updatePowerLine();
}
function updatePowerLine(){
  const el=document.getElementById('powerLine'); if(!el) return;
  if(vault.heldIndex==null){ el.textContent='⚡ No magic item'; return; }
  const m=magicFor(vault.heldIndex);
  const col='#'+('000000'+m.color.toString(16)).slice(-6);
  el.innerHTML='<span style="color:'+col+'">⚡ '+m.name+'</span> Lv'+m.lvl;
}

// Load saved world (validated; a corrupt save must never block startup or movement)
try{
  const s=localStorage.getItem('bw.world.v3');
  if(s){
    const entries=JSON.parse(s);
    if(!Array.isArray(entries)) throw new Error('bad');
    let valid=0;
    world.clear(); chunkMeshes.forEach(tm=>tm.forEach(m=>scene.remove(m))); chunkMeshes.clear();
    for(const [k,v] of entries){
      if(typeof k!=='string') continue;
      if(!blockById[v]) continue;
      world.set(k,v); valid++;
    }
    if(valid===0) throw new Error('empty save');
    rebuildAllChunks();
  }
}catch(e){
  bwErr('load-save', e);
  try{ localStorage.removeItem('bw.world.v3'); }catch(_){}
  bwSafe('regen', ()=>{
    world.clear();
    for(let cx=-RENDER;cx<=RENDER;cx++) for(let cz=-RENDER;cz<=RENDER;cz++) genChunk(cx,cz);
    rebuildAllChunks();
  });
}

// restore the last held 3D item
bwSafe('held', ()=>{ const h=+localStorage.getItem('bw.held'); if(Number.isFinite(h) && ITEM_LIST[h]) holdItem(h); });
bwSafe('textures', preloadRealTextures);
bwSafe('start', animate);