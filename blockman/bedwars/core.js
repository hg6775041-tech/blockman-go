/* Isleward core - original whitebox rules shared by the page and the headless simulation.
   No rendering, no DOM. Fixed-step friendly. Deterministic with a seeded RNG. */
(function(root, factory){
  if(typeof module==='object' && module.exports){ module.exports=factory(); }
  else { root.BWCore=factory(); }
})(typeof globalThis!=='undefined'?globalThis:this, function(){
'use strict';

/* ---------------- Config (single place for the working name) ---------------- */
const CFG={
  title:'Isleward',
  subtitle:'Whitebox core loop (Phase 1)',
  version:'p1-whitebox',
  gridX0:-40, gridZ0:-40, gw:81, gh:81,
  maxTime:1200, bedLock:330, rotStart:750, rotEvery:1.5,
  walk:5.0, sprint:6.6, grav:26, jumpV:8.6,
  kb:8.0, kbFriction:6.0, reach:3.0, atkCd:0.5,
  respawn:5.0, invuln:1.5, fallSafe:3.5, fallDmgPerBlock:3,
  eatT:1.5, eatHeal:8, charmT:20, charmMul:1.25,
  bedHp:45, humanR:0.3, voidY:-12,
  genMul:[1,1.25,1.6,2.0],
  gen:{iron:{interval:1.4,cap:24}, gold:{interval:6.0,cap:8}},
  ngens:[
    {id:'diaA', res:'diamond', name:'Diamond', interval:12, cap:4, x:-25.5, z:-25.5, island:'diaA'},
    {id:'diaB', res:'diamond', name:'Diamond', interval:12, cap:4, x:26.5, z:26.5, island:'diaB'},
    {id:'emerald', res:'emerald', name:'Emerald', interval:18, cap:4, x:0.5, z:0.5, island:'center'}
  ]
};

/* ---------------- Arena (plain block units, y=0 is the floor of every island) ---------------- */
const ISLANDS=[
  {id:'center', label:'Center', x0:-7, x1:7, z0:-7, z1:7, color:0x8d949c},
  {id:'blue',   label:'Blue',   x0:-8, x1:8, z0:20, z1:36, color:0xb9c4d6},
  {id:'red',    label:'Red',    x0:-36, x1:-20, z0:-8, z1:8, color:0xd9b9b9},
  {id:'green',  label:'Green',  x0:-8, x1:8, z0:-36, z1:-20, color:0xb9d6bf},
  {id:'yellow', label:'Yellow', x0:20, x1:36, z0:-8, z1:8, color:0xd9d2b0},
  {id:'diaA',   label:'Diamond', x0:-29, x1:-23, z0:-29, z1:-23, color:0x9ac7cf},
  {id:'diaB',   label:'Diamond', x0:23, x1:29, z0:23, z1:29, color:0x9ac7cf}
];
const TEAMS=['blue','red','green','yellow'];
const TEAM_DEF={
  blue:  {name:'Blue',   color:'#4f7dff', hex:0x4f7dff, island:'blue',   spawn:[0,32],   bed:[[0,23],[1,23]],     gen:[0,29],  shop:[5,29]},
  red:   {name:'Red',    color:'#ff5d5d', hex:0xff5d5d, island:'red',    spawn:[-31,0],  bed:[[-24,-1],[-24,0]],  gen:[-29,0], shop:[-29,5]},
  green: {name:'Green',  color:'#4fd27a', hex:0x4fd27a, island:'green',  spawn:[0,-32],  bed:[[0,-25],[1,-25]],   gen:[0,-30], shop:[5,-30]},
  yellow:{name:'Yellow', color:'#ffd23f', hex:0xffd23f, island:'yellow', spawn:[31,0],   bed:[[24,-1],[24,0]],    gen:[29,0],  shop:[29,5]}
};
const SPAWN_YAW={blue:0, red:Math.PI/2, green:Math.PI, yellow:-Math.PI/2};
const HUB=[0.5,0.5];

/* ---------------- Numbers ---------------- */
const WEAPONS=[
  {name:'Fists',       dmg:3, block:1, bed:1},
  {name:'Wood Blade',  dmg:5, block:1, bed:1},
  {name:'Stone Blade', dmg:6, block:2, bed:2},
  {name:'Iron Blade',  dmg:7, block:3, bed:3},
  {name:'Prism Blade', dmg:8, block:4, bed:4}
];
const ARMOR_MUL=[1,0.70,0.50];
const ARMOR_NAME=['No armor','Iron Armor','Prism Armor'];
const BLOCKS={ wool:{hp:30,name:'Wool'}, ward:{hp:55,name:'Wardstone'}, deep:{hp:140,name:'Deepstone'} };
const RES=['iron','gold','diamond','emerald'];
const RES_LABEL={iron:'Iron',gold:'Gold',diamond:'Diamond',emerald:'Emerald'};

const ITEMS=[
  {id:'wool',        tab:'blocks',  name:'Wool Bundle ×16',   desc:'16 wool blocks for bridging and bed cover.',      cost:{iron:4},     ic:'wool'},
  {id:'ward',        tab:'blocks',  name:'Wardstone ×8',      desc:'8 hard grey blocks. Slows attackers down.',       cost:{iron:12},    ic:'brick'},
  {id:'deep',        tab:'blocks',  name:'Deepstone ×4',      desc:'4 very hard blocks. Best bed cover.',             cost:{gold:12},    ic:'deep'},
  {id:'sword_stone', tab:'weapons', name:'Stone Blade',       desc:'Tier II blade. 6 damage per hit.',                cost:{iron:10},    ic:'sword',  tier:2},
  {id:'sword_iron',  tab:'weapons', name:'Iron Blade',        desc:'Tier III blade. 7 damage per hit.',               cost:{gold:7},     ic:'sword',  tier:3},
  {id:'sword_prism', tab:'weapons', name:'Prism Blade',       desc:'Tier IV blade. 8 damage per hit.',                cost:{diamond:4},  ic:'sword',  tier:4},
  {id:'armor_iron',  tab:'armor',   name:'Iron Armor',        desc:'Take 30% less damage from other players.',        cost:{iron:24},    ic:'armor',  armor:1},
  {id:'armor_prism', tab:'armor',   name:'Prism Armor',       desc:'Take 50% less damage from other players.',        cost:{diamond:8},  ic:'armor',  armor:2},
  {id:'pickaxe',     tab:'tools',   name:'Pickaxe',           desc:'Break blocks 50% faster.',                        cost:{iron:12},    ic:'pickaxe', tool:'pickaxe'},
  {id:'shears',      tab:'tools',   name:'Shears',            desc:'Break wool blocks twice as fast.',                cost:{iron:20},    ic:'shears',  tool:'shears'},
  {id:'apple',       tab:'utility', name:'Golden Apple',      desc:'Heals 8 health. Takes 1.5 s to eat.',             cost:{gold:3},     ic:'apple'},
  {id:'charm',       tab:'utility', name:'Rush Charm',        desc:'+25% move speed for 20 s. Instant use.',          cost:{emerald:3},  ic:'charm'},
  {id:'gen1',        tab:'utility', name:'Generator Tier I',  desc:'Your iron and gold gens run 25% faster.',         cost:{diamond:2},  ic:'gear', gen:1},
  {id:'gen2',        tab:'utility', name:'Generator Tier II', desc:'Your generators run 60% faster than base.',       cost:{diamond:4},  ic:'gear', gen:2},
  {id:'gen3',        tab:'utility', name:'Generator Tier III',desc:'Your generators run twice as fast as base.',      cost:{diamond:6},  ic:'gear', gen:3}
];
const ITEMS_BY_ID={}; for(const it of ITEMS) ITEMS_BY_ID[it.id]=it;
const TABS=[['blocks','Blocks'],['weapons','Weapons'],['armor','Armor'],['tools','Tools'],['utility','Utility']];
const QUICK_BUY_DEFAULT=['wool','sword_stone','armor_iron','apple','charm','gen1'];
const SWORD_IDS=['','','sword_stone','sword_iron','sword_prism'];
const SLOTS=[
  {id:'weapon',  kind:'weapon'},
  {id:'wool',    kind:'block'},
  {id:'ward',    kind:'block'},
  {id:'deep',    kind:'block'},
  {id:'pickaxe', kind:'tool'},
  {id:'shears',  kind:'tool'},
  {id:'apple',   kind:'food'},
  {id:'charm',   kind:'charm'},
  {id:'empty',   kind:'none'}
];

/* Difficulty profiles. Bots and scripted players use the same profile shape. */
const DIFFICULTY={
  easy:  {label:'Easy',   react:[0.45,0.60], miss:0.20, defenseLayers:2, weaponCap:2, armorCap:1, genTierMax:1, stumble:0.001, attackStart:150, neutralAfter:180, appleAt:7, sprint:false, speed:3.6, maxWool:12},
  normal:{label:'Normal', react:[0.30,0.50], miss:0.15, defenseLayers:2, weaponCap:3, armorCap:1, genTierMax:2, stumble:0.001, attackStart:120, neutralAfter:150, appleAt:7, sprint:false, speed:3.9, maxWool:12},
  hard:  {label:'Hard',   react:[0.25,0.35], miss:0.12, defenseLayers:3, weaponCap:3, armorCap:1, genTierMax:2, stumble:0.001, attackStart:90,  neutralAfter:110, appleAt:8, sprint:true,  speed:3.8, maxWool:12}
};
const POLICY_PROFILES={
  idle:    {react:[9,9],             miss:1.0,  defenseLayers:0, weaponCap:1, armorCap:0, genTierMax:0, stumble:0,    attackStart:99999, neutralAfter:99999, appleAt:0, sprint:false, speed:5.0, maxWool:0},
  average: {react:[0.35,0.50],       miss:0.15, defenseLayers:2, weaponCap:3, armorCap:1, genTierMax:2, stumble:0.001, attackStart:120, neutralAfter:150, appleAt:7, sprint:false, speed:5.0, maxWool:12},
  good:    {react:[0.18,0.28],       miss:0.05, defenseLayers:3, weaponCap:4, armorCap:2, genTierMax:3, stumble:0.001, attackStart:90,  neutralAfter:100, appleAt:9, sprint:true,  speed:6.6, maxWool:12}
};

/* ---------------- RNG ---------------- */
function mulberry32(seed){
  let s=seed>>>0;
  return function(){ s=(s+0x6D2B79F5)>>>0; let t=s; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; };
}
function rr(M,a,b){ return a+(b-a)*M.rng(); }
function pick(M,arr){ return arr[Math.floor(M.rng()*arr.length)%arr.length]; }

/* ---------------- Grid helpers ---------------- */
function idx(cx,cz){ return (cz-CFG.gridZ0)*CFG.gw+(cx-CFG.gridX0); }
function inb(cx,cz){ return cx>=CFG.gridX0 && cx<CFG.gridX0+CFG.gw && cz>=CFG.gridZ0 && cz<CFG.gridZ0+CFG.gh; }
function cellOfIdx(i){ return [(i%CFG.gw)+CFG.gridX0, Math.floor(i/CFG.gw)+CFG.gridZ0]; }
function islandAtCell(cx,cz){ for(const I of ISLANDS){ if(cx>=I.x0&&cx<=I.x1&&cz>=I.z0&&cz<=I.z1) return I.id; } return null; }
function islandDef(id){ for(const I of ISLANDS) if(I.id===id) return I; return null; }
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
function ringCells(cx,cz,r){
  const out=[];
  for(let z=cz-r;z<=cz+r;z++) for(let x=cx-r;x<=cx+r;x++){
    if(Math.max(Math.abs(x-cx),Math.abs(z-cz))!==r) continue;
    out.push([x,z]);
  }
  return out;
}
/* defense rings around the two bed cells, clipped to island ground and sorted by angle */
function buildDefenseRings(team){
  const def=TEAM_DEF[team], [b0,b1]=def.bed;
  const bx=(b0[0]+b1[0])/2+0.5, bz=(b0[1]+b1[1])/2+0.5;
  const bedSet=new Set([b0[0]+','+b0[1], b1[0]+','+b1[1]]);
  const seen=new Set(), rings=[];
  for(let r=1;r<=4;r++){
    const cells=[];
    for(const [bx0,bz0] of [b0,b1]) for(const [x,z] of ringCells(bx0,bz0,r)){
      const k=x+','+z; if(seen.has(k)||bedSet.has(k)) continue;
      if(islandAtCell(x,z)!==def.island) continue;
      seen.add(k); cells.push([x,z]);
    }
    cells.sort((p,q)=>Math.atan2(p[1]+0.5-bz,p[0]+0.5-bx)-Math.atan2(q[1]+0.5-bz,q[0]+0.5-bx));
    rings.push(cells);
  }
  return rings;
}
const DEFENSE_RINGS={}; for(const t of TEAMS) DEFENSE_RINGS[t]=buildDefenseRings(t);
/* exit / entry gates: two cells on the island edge facing the hub, just outside the 3-layer ring box.
   Each gate waypoint is the cell centre ONE CELL OUTSIDE the island (the first bridge cell). */
const GATES={};
for(const t of TEAMS){
  const def=TEAM_DEF[t], I=islandDef(def.island);
  const xs=def.bed.map(c=>c[0]), zs=def.bed.map(c=>c[1]);
  const bxMin=Math.min.apply(null,xs)-3, bxMax=Math.max.apply(null,xs)+3;
  const bzMin=Math.min.apply(null,zs)-3, bzMax=Math.max.apply(null,zs)+3;
  const icx=(I.x0+I.x1)/2, icz=(I.z0+I.z1)/2;
  const ddx=HUB[0]-icx, ddz=HUB[1]-icz;
  let lx,lz,rx,rz,dx=0,dz=0;
  if(Math.abs(ddx)>Math.abs(ddz)){
    dx=ddx>0?1:-1; const ex = dx>0 ? I.x1 : I.x0;
    lx=ex; lz=Math.max(I.z0, bzMin-1); rx=ex; rz=Math.min(I.z1, bzMax+1);
  } else {
    dz=ddz>0?1:-1; const ez = dz>0 ? I.z1 : I.z0;
    lx=Math.max(I.x0, bxMin-1); lz=ez; rx=Math.min(I.x1, bxMax+1); rz=ez;
  }
  GATES[t]={L:[lx+dx+0.5, lz+dz+0.5], R:[rx+dx+0.5, rz+dz+0.5]};
}
function nearestGate(team, x, z){
  const g=GATES[team]; if(!g) return HUB;
  const dL=Math.hypot(g.L[0]-x,g.L[1]-z), dR=Math.hypot(g.R[0]-x,g.R[1]-z);
  return dL<=dR? g.L : g.R;
}

/* ---------------- Match factory ---------------- */
function createMatch(opts){
  opts=opts||{};
  const seed=(opts.seed==null?1:opts.seed)>>>0;
  const level=opts.level||'normal';
  const policy=opts.policy||'idle';           // blue team brain: idle | average | good | human
  const human=policy==='human';
  const M={
    cfg:CFG, seed, level, policy, human,
    rng:mulberry32(seed), time:0, over:false, win:false, endReason:null, endBy:null,
    grid:new Int8Array(CFG.gw*CFG.gh),       // 0 void, 1 ground, 2 placed block, 3 bed
    blocks:new Map(),                        // cellIdx -> {kind,hp,maxHp,team,cx,cz}
    added:[], removed:[],                    // placement diffs for the renderer
    events:[],                               // hit / break / buy / death ... events
    beds:{}, teams:{}, ngens:[], agents:[],
    input:{f:0,s:0,sprint:false}, humanYaw:0, humanPitch:0,
    blockVer:0, rotT:0,
    stats:{firstBedBreak:null, bedBreaks:[], kills:0, playerDeaths:[], voidBy:{}}
  };
  for(const I of ISLANDS) for(let z=I.z0;z<=I.z1;z++) for(let x=I.x0;x<=I.x1;x++) M.grid[idx(x,z)]=1;

  for(const t of TEAMS){
    const def=TEAM_DEF[t];
    const ringAll=DEFENSE_RINGS[t];
    for(let r=0;r<3;r++) for(const c of ringAll[r]) { if(islandAtCell(c[0],c[1])!==def.island) continue; }
    const genX=def.gen[0]+0.5, genZ=def.gen[1]+0.5, shopX=def.shop[0]+0.5, shopZ=def.shop[1]+0.5;
    const spX=def.spawn[0]+0.5, spZ=def.spawn[1]+0.5;
    const bx=(def.bed[0][0]+def.bed[1][0])/2+0.5, bz=(def.bed[0][1]+def.bed[1][1])/2+0.5;
    M.beds[t]={team:t, cells:def.bed.map(c=>c.slice()), x:bx, z:bz, hp:CFG.bedHp, maxHp:CFG.bedHp, alive:true, lastHitBy:null};
    for(const c of def.bed) M.grid[idx(c[0],c[1])]=3;
    M.teams[t]={
      id:t, name:def.name, color:def.color, hex:def.hex, island:def.island,
      res:{iron:0,gold:0,diamond:0,emerald:0},
      inv:{wool:0,ward:0,deep:0,apple:0},
      weapon:1, armor:0, pickaxe:false, shears:false, genTier:0, charmT:0, charms:0,
      gen:{iron:0,gold:0,ironT:0,goldT:0}, genX, genZ, shopX, shopZ, spawnX:spX, spawnZ:spZ,
      kills:0, bedsBroken:0, lastBedBy:null, defBuilt:0, defBrokenByFoe:0,
      stats:{kills:0,deaths:0,void:0,combat:0,res:{iron:0,gold:0,diamond:0,emerald:0}, blocksPlaced:0, blocksBroken:0, bedsBroken:0, bought:0, hits:0, misses:0}
    };
  }
  for(const g of CFG.ngens) M.ngens.push({id:g.id, res:g.res, name:g.name, interval:g.interval, cap:g.cap, x:g.x, z:g.z, island:g.island, count:0, t:0, pickCd:0});

  /* agents: one per team (array index = TEAMS index). blue = policy or live human; red/green/yellow = difficulty bots */
  TEAMS.forEach((t,i)=>{
    const def=TEAM_DEF[t], T=M.teams[t];
    const isBlue=t==='blue';
    const prof = isBlue ? (human ? Object.assign({}, POLICY_PROFILES.average, {label:'You'}) : Object.assign({}, POLICY_PROFILES[policy]||POLICY_PROFILES.idle, {label:policy}))
                        : Object.assign({}, DIFFICULTY[level]||DIFFICULTY.normal, {label:level});
    M.agents.push({
      id:i, team:t, name:isBlue?'You':def.name+' Bot',
      brain: isBlue ? (human?'human':'bt') : 'bt',
      prof,
      x:T.spawnX, y:0, z:T.spawnZ, kx:0, kz:0, vy:0, fallY:0,
      yaw: Math.atan2(-(HUB[0]-T.spawnX), -(HUB[1]-T.spawnZ)), pitch:0,
      hp:20, maxHp:20, alive:true, eliminated:false, respawnT:0, invulnT:0,
      falling:false, onGround:true, sprinting:!!prof.sprint, speed:prof.speed||5.0,
      atkCd:0, swingT:0, action:0, eatT:0, reactT:0, foeId:null, ignoreT:0, pickCd:0, placeCd:0,
      plan:null, stepTo:null, blkIdx:-1, thinkT:0, huntI:0, sel:1, walkPhase:0, moved:false,
      kills:0, deaths:0
    });
  });

  M.agentOf=t=>M.agents[TEAMS.indexOf(t)];
  M.islandAt=(x,z)=>islandAtCell(Math.floor(x),Math.floor(z));
  M.cell=i=>cellOfIdx(i);
  M.bedCenter=t=>({x:M.beds[t].x, z:M.beds[t].z});
  return M;
}

/* ---------------- small accessors ---------------- */
function T(M,t){ return M.teams[t]; }
function A(M,t){ return M.agents[TEAMS.indexOf(t)]; }
function ownIsland(M,t){ return TEAM_DEF[t].island; }
function blockTotal(team){ return team.inv.wool+team.inv.ward+team.inv.deep; }
function islandGround(cx,cz){ return islandAtCell(cx,cz); }
function inReach(M,a,x,z,extra){ return Math.hypot(x-a.x, z-a.z) <= CFG.reach+(extra||0.35); }

function weaponOf(team){ return WEAPONS[team.weapon]; }
function blockDamage(team, kind){
  let d=weaponOf(team).block;
  if(team.pickaxe) d*=1.5;
  if(team.shears && kind==='wool') d*=2;
  return d;
}

/* ---------------- item / shop rules ---------------- */
function itemState(M, team, id){
  const it=ITEMS_BY_ID[id]; if(!it) return 'unknown';
  const T=M.teams[team];
  if(it.tier) { if(T.weapon>=it.tier) return 'owned'; if(T.weapon<it.tier-1) return 'locked'; }
  if(it.armor){ if(T.armor>=it.armor) return 'owned'; if(T.armor<it.armor-1) return 'locked'; }
  if(it.tool){ if(T[it.tool]) return 'owned'; }
  if(it.gen){ if(T.genTier>=it.gen) return 'owned'; if(T.genTier!==it.gen-1) return 'locked'; }
  for(const k in it.cost) if(T.res[k]<it.cost[k]) return 'poor';
  return 'ok';
}
function applyItem(M, T, it, team){
  if(it.id==='wool') T.inv.wool+=16;
  else if(it.id==='ward') T.inv.ward+=8;
  else if(it.id==='deep') T.inv.deep+=4;
  else if(it.id==='apple') T.inv.apple+=1;
  else if(it.tier) T.weapon=Math.max(T.weapon,it.tier);
  else if(it.armor) T.armor=Math.max(T.armor,it.armor);
  else if(it.tool) T[it.tool]=true;
  else if(it.gen) T.genTier=it.gen;
  else if(it.id==='charm'){ T.charmT=CFG.charmT; T.charms=(T.charms||0)+1; }
}
function buy(M, team, id){
  const it=ITEMS_BY_ID[id]; if(!it) return 'unknown';
  const st=itemState(M, team, id);
  if(st!=='ok') return st;
  const T=M.teams[team];
  for(const k in it.cost) T.res[k]-=it.cost[k];
  applyItem(M, T, it, team);
  T.stats.bought++;
  M.events.push({type:'buy', team, id, ok:true});
  return 'ok';
}

/* ---------------- blocks ---------------- */
function placeBlock(M, team, cx, cz, kind, silent){
  if(!inb(cx,cz)) return false;
  const i=idx(cx,cz);
  if(M.grid[i]!==1) return false;
  M.grid[i]=2; M.blockVer++;
  M.blocks.set(i, {kind, hp:BLOCKS[kind].hp, maxHp:BLOCKS[kind].hp, team, cx, cz});
  M.teams[team].stats.blocksPlaced++;
  M.added.push({cx, cz, kind, team});
  if(!silent) M.events.push({type:'place', team, cx, cz, kind});
  return true;
}
function removeBlock(M, i){
  const b=M.blocks.get(i); if(!b) return;
  M.blocks.delete(i); if(inb(b.cx,b.cz)) M.grid[idx(b.cx,b.cz)]=1; M.blockVer++;
  M.removed.push({cx:b.cx, cz:b.cz});
}
function hitBlock(M, a, i, force){
  const T=M.teams[a.team], b=M.blocks.get(i); if(!b) return false;
  if(!force && a.atkCd>0) return false;
  const c=cellOfIdx(i);
  if(!force && Math.hypot(c[0]+0.5-a.x, c[1]+0.5-a.z) > CFG.reach+0.6) return false;
  if(!force) a.atkCd=CFG.atkCd;
  a.action=1; T.stats.hits++;
  b.hp-=blockDamage(T, b.kind);
  M.events.push({type:'blockHit', team:a.team, cx:b.cx, cz:b.cz, kind:b.kind, hp:Math.max(0,b.hp), max:b.maxHp});
  if(b.hp<=0){
    const owner=b.team;
    removeBlock(M, i);
    if(owner===a.team) T.defBuilt=Math.max(0,T.defBuilt-1);
    else { M.teams[owner].defBrokenByFoe++; T.stats.blocksBroken++; T.blocksBroken++; }
    M.events.push({type:'blockBreak', team:a.team, owner, cx:b.cx, cz:b.cz, kind:b.kind});
  }
  return true;
}

/* ---------------- damage / death ---------------- */
function kill(M, a, cause, killer){
  if(!a.alive) return;
  a.alive=false; a.hp=0; a.eatT=0; a.falling=false; a.y=0; a.foeId=null; a.kx=a.kz=0; a.stepTo=null; a.plan=null; a.vy=0;
  const T=M.teams[a.team];
  T.stats.deaths++; T.stats[cause]++;
  a.deaths++;
  if(killer){ const K=M.teams[killer.team]; K.kills++; K.stats.kills++; killer.kills++; }
  if(M.beds[a.team].alive){
    a.respawnT=CFG.respawn;
    M.events.push({type:'death', team:a.team, cause, by:killer?killer.team:null, respawn:CFG.respawn});
  } else {
    eliminate(M, a, cause);
  }
  if(a.team==='blue') M.stats.playerDeaths.push({t:M.time, cause, by:killer?killer.team:null});
  checkEnd(M);
}
function eliminate(M, a, cause){
  if(a.eliminated) return;
  a.eliminated=true; a.alive=false; a.respawnT=0; a.falling=false; a.y=0;
  M.events.push({type:'eliminate', team:a.team, cause:cause||'none'});
  checkEnd(M);
}
function startFall(a){ if(a.falling||!a.alive) return; a.falling=true; a.vy=0; }

function hitAgent(M, a, foe, force){
  const TA=M.teams[a.team];
  if(!force && a.atkCd>0) return false;
  if(!force) a.atkCd=CFG.atkCd;
  a.action=1; a.swingT=0.25;
  const dmgBase=weaponOf(TA).dmg;
  const dmg=dmgBase*ARMOR_MUL[M.teams[foe.team].armor];
  if(foe.invulnT>0 || foe.falling || !foe.alive){ M.events.push({type:'miss', team:a.team, to:foe.team, invuln:true}); return true; }
  if(!force && M.rng()<a.prof.miss){
    TA.stats.misses++;
    M.events.push({type:'miss', team:a.team, to:foe.team});
    return true;
  }
  TA.stats.hits++;
  foe.hp-=dmg;
  const dx=foe.x-a.x, dz=foe.z-a.z, d=Math.hypot(dx,dz)||1;
  foe.kx+=dx/d*CFG.kb; foe.kz+=dz/d*CFG.kb;
  M.events.push({type:'hit', by:a.team, to:foe.team, dmg:+dmg.toFixed(1), hp:Math.max(0,foe.hp), x:foe.x, z:foe.z});
  if(foe.hp<=0) kill(M, foe, 'combat', a);
  return true;
}
function hitBed(M, a, bedTeam, force){
  const T=M.teams[a.team], bed=M.beds[bedTeam];
  if(!bed.alive) return false;
  if(!force && a.atkCd>0) return false;
  if(!force) a.atkCd=CFG.atkCd;
  a.action=1; a.swingT=0.25;
  if(M.time < CFG.bedLock){
    M.events.push({type:'bedLocked', team:a.team, bed:bedTeam});
    return true;
  }
  bed.lastHitBy=a.team;
  bed.hp-=weaponOf(T).bed;
  M.events.push({type:'bedHit', team:a.team, bed:bedTeam, hp:Math.max(0,bed.hp), max:bed.maxHp, x:bed.x, z:bed.z});
  if(bed.hp<=0) breakBed(M, bedTeam, a.team);
  return true;
}
function breakBed(M, bedTeam, byTeam){
  const bed=M.beds[bedTeam]; if(!bed.alive) return;
  bed.alive=false; bed.hp=0;
  for(const c of bed.cells){ const i=idx(c[0],c[1]); if(M.grid[i]===3) M.grid[i]=1; M.removed.push({cx:c[0], cz:c[1], bed:true}); }
  M.blockVer++;
  const by=byTeam||bed.lastHitBy||null;
  M.teams[bedTeam].lastBedBy=by;
  if(by){ const B=M.teams[by]; B.bedsBroken++; B.stats.bedsBroken++; }
  M.stats.bedBreaks.push({t:M.time, team:bedTeam, by});
  if(M.stats.firstBedBreak==null) M.stats.firstBedBreak=M.time;
  M.events.push({type:'bedBreak', bed:bedTeam, by});
  // a dead agent waiting for respawn is out now
  for(const ag of M.agents) if(ag.team===bedTeam && !ag.alive && !ag.eliminated) eliminate(M, ag, 'bedBroken');
  checkEnd(M);
}

/* ---------------- end of match ---------------- */
function teamScore(M,t){
  const a=A(M,t), b=M.beds[t];
  return (b.alive?4:0)+(a.alive?2:0)+Math.min(4, M.teams[t].kills*0.5);
}
function checkEnd(M){
  if(M.over) return;
  const blue=A(M,'blue');
  if(blue.eliminated){ endMatch(M,false,'Blue eliminated', blue.elimCause||null); return; }
  const foes=TEAMS.filter(t=>t!=='blue');
  if(foes.every(t=>A(M,t).eliminated)){
    const last=M.stats.bedBreaks.length?M.stats.bedBreaks[M.stats.bedBreaks.length-1].team:null;
    endMatch(M,true,'All enemy teams eliminated'); return;
  }
  if(M.time>=CFG.maxTime){
    let best='blue', bs=-1; for(const t of TEAMS){ const s=teamScore(M,t); if(s>bs){ bs=s; best=t; } }
    endMatch(M, best==='blue', 'Time limit');
  }
}
function endMatch(M, win, reason){
  if(M.over) return;
  M.over=true; M.win=!!win; M.endReason=reason;
  M.events.push({type:'end', win:M.win, reason});
}

/* ---------------- generators ---------------- */
function updateGens(M, dt){
  for(const t of TEAMS){
    const T=M.teams[t]; const mul=CFG.genMul[T.genTier]||1;
    T.gen.ironT+=dt; const ii=CFG.gen.iron.interval/mul;
    while(T.gen.ironT>=ii){ T.gen.ironT-=ii; if(T.gen.iron<CFG.gen.iron.cap) T.gen.iron++; }
    T.gen.goldT+=dt; const gi=CFG.gen.gold.interval/mul;
    while(T.gen.goldT>=gi){ T.gen.goldT-=gi; if(T.gen.gold<CFG.gen.gold.cap) T.gen.gold++; }
  }
  for(const g of M.ngens){
    g.t+=dt; if(g.t>=g.interval){ g.t-=g.interval; if(g.count<g.cap) g.count++; }
    if(g.pickCd>0) g.pickCd-=dt;
  }
}
function collectOwn(M, a){
  const T=M.teams[a.team];
  if(Math.hypot(a.x-T.genX, a.z-T.genZ) <= 8.5){
    if(T.gen.iron>0){ T.res.iron+=T.gen.iron; T.stats.res.iron+=T.gen.iron; T.gen.iron=0; }
    if(T.gen.gold>0){ T.res.gold+=T.gen.gold; T.stats.res.gold+=T.gen.gold; T.gen.gold=0; }
  }
}

/* ---------------- perception ---------------- */
function hasLOS(M, x1,z1, x2,z2){
  const d=Math.hypot(x2-x1,z2-z1); const n=Math.max(1,Math.ceil(d/0.35));
  for(let k=1;k<n;k++){
    const t=k/n, cx=Math.floor(x1+(x2-x1)*t), cz=Math.floor(z1+(z2-z1)*t);
    if(!inb(cx,cz)) return false;
    const v=M.grid[idx(cx,cz)];
    if(v===2||v===3) return false;
  }
  return true;
}
function nearestFoe(M, a, range){
  let best=null, bd=range;
  for(const b of M.agents){
    if(b.team===a.team||!b.alive||b.eliminated||b.falling) continue;
    const d=Math.hypot(b.x-a.x,b.z-a.z);
    if(d>bd) continue;
    if(d>0.9 && !hasLOS(M,a.x,a.z,b.x,b.z)) continue;
    bd=d; best=b;
  }
  return best;
}

/* ---------------- buying brain ---------------- */
function nextBuy(M, a){
  const T=M.teams[a.team], p=a.prof, r=T.res;
  const can=id=>{ const c=ITEMS_BY_ID[id].cost; for(const k in c) if(r[k]<c[k]) return false; return true; };
  if(p.maxWool===0) return null;
  if(T.inv.wool<p.maxWool && can('wool')) return 'wool';
  if(T.weapon<p.weaponCap){ const id=SWORD_IDS[T.weapon+1]; if(id && can(id)) return id; }
  if(T.armor<1 && p.armorCap>=1 && can('armor_iron')) return 'armor_iron';
  if(T.armor<2 && p.armorCap>=2 && T.weapon>=3 && can('armor_prism')) return 'armor_prism';
  if(M.time>90 && T.inv.ward<8 && T.inv.wool>=8 && can('ward')) return 'ward';
  if(T.inv.apple<1 && can('apple')) return 'apple';
  if(T.genTier<p.genTierMax){ const id='gen'+(T.genTier+1); if(can(id)) return id; }
  if(T.weapon>=2 && (T.charms||0)<1 && can('charm')) return 'charm';
  return null;
}
function tryBuyAll(M, a){
  for(let k=0;k<8;k++){ const id=nextBuy(M, a); if(!id) break; if(buy(M, a.team, id)!=='ok') break; }
}

/* ---------------- behavior tree (Phase 1) ----------------
ROOT
 0 DEAD        -> bed alive ? wait 5 s, respawn at base : eliminated
 1 THREAT      -> enemy visible within 5 blocks (line of sight, no wall vision)
                  hp <= appleAt and apple held -> RETREAT, eat 1.5 s, +8 hp
                  else FIGHT: wait reaction (250-600 ms by level), close in, hit at 3.0 reach + 0.5 s cooldown, strafe, miss chance by level
 2 ON HOME ISLAND
     2a SHOP    -> nextBuy() affordable ? walk to shop, buy in priority order (wool, sword, armor, wardstone, apple, generator tier, charm)
     2b COLLECT -> own generator pile inside 8.5 blocks is collected automatically; else walk to it
     2c DEFEND  -> bed alive and a ring cell (layers by level) is empty and blocks held ? walk to it, place block
     2d OFFENSE (time >= attackStart, Easy 150 s / Normal 120 s / Hard 90 s)
         2d-i  NEUTRAL -> needs diamonds / emerald and time >= neutralAfter -> walk to neutral generator, pick up, return
         2d-ii RAID    -> nearest enemy bed that is not the strongest team, wool > 0 ? travel via hub (bridge with wool), break blocking blocks, hit bed (never before 2:30)
         2d-iii HUNT   -> no enemy bed left ? patrol enemy spawn/gen/shop/bed; fight what becomes visible
     else WAIT
 3 AWAY        -> keep a valid RAID / NEUTRAL / HUNT plan; wool = 0 or no offense -> RETURN home
Travel = grid steps; a void cell costs 1 wool block (bridge); an enemy block in the way is hit; own blocks are walked around. Stumble chance per second on a bridge by level.
*/
function pickBedTarget(M, a){
  const others=TEAMS.filter(t=>t!==a.team && M.beds[t].alive);
  if(!others.length) return null;
  let strongest=null, hs=-1;
  for(const t of others){ const s=teamScore(M,t); if(s>hs){ hs=s; strongest=t; } }
  const cand=others.filter(t=>others.length===1 || t!==strongest);
  let best=null, bd=1e9;
  for(const t of cand){ const bed=M.beds[t]; const d=Math.hypot(bed.x-a.x, bed.z-a.z); if(d<bd){ bd=d; best=t; } }
  return best;
}
function neutralTarget(M, a){
  const T=M.teams[a.team], p=a.prof, r=T.res;
  if(M.time<p.neutralAfter || T.inv.wool<12) return null;
  let needDia=false;
  if(T.genTier<p.genTierMax){ const c=ITEMS_BY_ID['gen'+(T.genTier+1)].cost.diamond; if(r.diamond<c) needDia=true; }
  if(T.weapon<p.weaponCap && T.weapon===3 && r.diamond<4) needDia=true;
  if(T.armor<2 && p.armorCap>=2 && T.armor>=1 && T.weapon>=3 && r.diamond<8) needDia=true;
  if(needDia){ let best=null, bd=1e9; for(const g of M.ngens){ if(g.res!=='diamond') continue; const d=Math.hypot(g.x-a.x,g.z-a.z); if(d<bd){ bd=d; best=g; } } if(best) return best; }
  if(M.time>p.attackStart+60 && T.weapon>=2 && (T.charms||0)<1 && r.emerald<3) return M.ngens.find(g=>g.res==='emerald');
  return null;
}
function nextDefenseCell(M, a){
  const T=M.teams[a.team], p=a.prof;
  if(p.defenseLayers<=0 || !M.beds[a.team].alive) return null;
  const rings=DEFENSE_RINGS[a.team];
  for(let r=0;r<p.defenseLayers;r++){
    for(const c of rings[r]){
      if(M.grid[idx(c[0],c[1])]===1) return {cx:c[0], cz:c[1], ring:r+1};
    }
  }
  return null;
}
function defenseBlockKind(T, ring, layers){
  if(ring>=layers && T.inv.ward>0) return 'ward';
  if(T.inv.wool>0) return 'wool';
  if(T.inv.ward>0) return 'ward';
  if(T.inv.deep>0) return 'deep';
  return null;
}
function goalPoint(M, a, tx, tz){
  const ci=islandAtCell(Math.floor(a.x),Math.floor(a.z));
  const ti=islandAtCell(Math.floor(tx),Math.floor(tz));
  if(ci===a.team && ti && ti!==ci) return HUB;
  return [tx,tz];
}
function huntPoint(M, a){
  // target the nearest alive enemy's CURRENT position (not patrol points) so bots converge on the player
  const foes=TEAMS.filter(t=>t!==a.team && !A(M,t).eliminated && M.agents[TEAMS.indexOf(t)].alive);
  if(foes.length===0) return HUB;
  let best=null, bd=1e9;
  for(const t of foes){ const ag=M.agents[TEAMS.indexOf(t)]; const d=Math.hypot(ag.x-a.x,ag.z-a.z); if(d<bd){ bd=d; best=ag; } }
  if(!best) return HUB;
  // aim slightly behind the enemy to avoid stacking on the same cell
  return [best.x, best.z];
}

function decide(M, a){
  const p=a.prof, T=M.teams[a.team];
  if(a.eatT>0){ a.plan={goal:'eat'}; return; }
  const foe=nearestFoe(M, a, 5.0);
  if(foe && M.time>=p.attackStart){
    if(a.hp<=p.appleAt && T.inv.apple>0){ a.plan={goal:'retreat', foe}; a.foeId=foe.id; return; }
    a.plan={goal:'fight', foe}; return;
  }
  const home=M.islandAt(a.x,a.z)===ownIsland(M,a.team);
  if(home){
    if(Math.hypot(a.x-T.shopX,a.z-T.shopZ)<=1.6) tryBuyAll(M, a);
    if(nextBuy(M, a)){ a.plan={goal:'shop'}; return; }
    if(blockTotal(T)>0){ const dc=nextDefenseCell(M, a); if(dc){ a.plan={goal:'defend', cell:[dc.cx,dc.cz], ring:dc.ring}; return; } }
    if(M.time>=p.attackStart){
      const bedless=TEAMS.find(t=>t!==a.team && !M.beds[t].alive && M.agents[TEAMS.indexOf(t)].alive && !M.agents[TEAMS.indexOf(t)].eliminated);
      const otherBeds=TEAMS.filter(t=>t!==a.team && M.beds[t].alive).length;
      if(bedless && otherBeds===0 && T.inv.wool>=2){ a.plan={goal:'hunt'}; a.huntI=0; a.sprinting=false; return; }
      const ng=neutralTarget(M, a);
      if(ng){ a.plan={goal:'neutral', gen:ng.id}; return; }
      const tg=pickBedTarget(M, a);
      if(tg && T.inv.wool>0){ a.plan={goal:'raid', team:tg}; return; }
      if(!tg){ a.plan={goal:'hunt'}; a.huntI=0; return; }
    }
    // nothing to do right now: stand at the generator so the next resources are collected
    if(Math.hypot(a.x-T.genX,a.z-T.genZ)>3.0){ a.plan={goal:'collect'}; return; }
    a.plan={goal:'wait'}; return;
  }
  const pl=a.plan;
  if(pl && pl.goal==='raid'){
    if(M.time<p.attackStart || !M.beds[pl.team].alive){ a.plan={goal:'return'}; return; }
    if(T.inv.wool<=0){ a.plan={goal:'return'}; return; }
    return;
  }
  if(pl && pl.goal==='neutral') return;
  if(pl && pl.goal==='hunt'){ return; }
  if(pl && pl.goal==='fight' && foe && M.time>=p.attackStart) return;
  if(M.time>=p.attackStart){
    const tg=pickBedTarget(M, a);
    if(tg && T.inv.wool>0){ a.plan={goal:'raid', team:tg}; return; }
  }
  a.plan={goal:'return'};
}

/* ---------------- movement ---------------- */
/* Route: the grid search handles walls, ring blocks (tunnel) and bridging, so a leg has one target. */
function route(M, a, tx, tz){
  return [[tx,tz,0]];
}
function goto(M, a, tx, tz, dt, opts){
  const r=route(M,a,tx,tz);
  for(let k=0;k<r.length;k++){
    const last=k===r.length-1;
    if(!last && Math.hypot(r[k][0]-a.x, r[k][1]-a.z)<=r[k][2]) continue;
    if(last) return travel(M,a,r[k][0],r[k][1],dt,opts);
    const o=Object.assign({},opts,{stop:0.9});
    return travel(M,a,r[k][0],r[k][1],dt,o);
  }
  return 'arrived';
}
/* Reusable buffers for the grid search */
const _bsN=CFG.gw*CFG.gh;
const _bDist=new Float32Array(_bsN), _bPar=new Int32Array(_bsN), _bClosed=new Uint8Array(_bsN);
const _bHeapF=[], _bHeapI=[];
function buildPath(M, a, tx, tz, canBridge){
  const g=M.grid, W=CFG.gw;
  const sx=Math.floor(a.x), sz=Math.floor(a.z), si=idx(sx,sz);
  _bDist.fill(1e9); _bPar.fill(-1); _bClosed.fill(0);
  _bHeapF.length=0; _bHeapI.length=0;
  function push(f,i){ let k=_bHeapF.length; _bHeapF.push(f); _bHeapI.push(i); while(k>0){ const p=(k-1)>>1; if(_bHeapF[p]<=_bHeapF[k]) break; let t=_bHeapF[p]; _bHeapF[p]=_bHeapF[k]; _bHeapF[k]=t; t=_bHeapI[p]; _bHeapI[p]=_bHeapI[k]; _bHeapI[k]=t; k=p; } }
  function pop(){ const top=_bHeapI[0]; const lf=_bHeapF.pop(), li=_bHeapI.pop(); if(_bHeapF.length){ _bHeapF[0]=lf; _bHeapI[0]=li; let k=0; for(;;){ const l=2*k+1, r=l+1; let m=k; if(l<_bHeapF.length&&_bHeapF[l]<_bHeapF[m]) m=l; if(r<_bHeapF.length&&_bHeapF[r]<_bHeapF[m]) m=r; if(m===k) break; let t=_bHeapF[k]; _bHeapF[k]=_bHeapF[m]; _bHeapF[m]=t; t=_bHeapI[k]; _bHeapI[k]=_bHeapI[m]; _bHeapI[m]=t; k=m; } } return top; }
  _bDist[si]=0; push(0,si);
  let bestI=-1, bestH=Math.hypot(tx-a.x, tz-a.z);
  while(_bHeapF.length){
    const cur=pop(); if(_bClosed[cur]) continue; _bClosed[cur]=1;
    const cx=(cur%W)+CFG.gridX0, cz=Math.floor(cur/W)+CFG.gridZ0;
    const h=Math.hypot(cx+0.5-tx, cz+0.5-tz)+_bDist[cur]*0.02;
    if(h<bestH-1e-6){ bestI=cur; bestH=h; }
    for(let q=0;q<4;q++){
      const nx=cx+DIRS[q][0], nz=cz+DIRS[q][1];
      if(!inb(nx,nz)) continue;
      const ni=idx(nx,nz); if(_bClosed[ni]) continue;
      const v=g[ni];
      if(v===2||v===3) continue;
      if(v===0 && !canBridge) continue;
      const nd=_bDist[cur]+(v===0?1.35:1.0);
      if(nd<_bDist[ni]){ _bDist[ni]=nd; _bPar[ni]=cur; push(nd,ni); }
    }
  }
  const pts=[]; let c=bestI, guard=0;
  while(c!==-1 && c!==si && guard++<_bsN){ pts.push([(c%W)+CFG.gridX0, Math.floor(c/W)+CFG.gridZ0]); c=_bPar[c]; }
  pts.reverse();
  return pts;
}
function travel(M, a, tx, tz, dt, opts){
  opts=opts||{};
  const bridge=opts.bridge!==false, stop=opts.stop==null?0.35:opts.stop;
  const g=M.grid, Tm=M.teams[a.team];
  if(a.stepTo){
    const scx=a.stepTo[0], scz=a.stepTo[1];
    if(!inb(scx,scz) || g[idx(scx,scz)]!==1){ a.stepTo=null; a.path=null; }
    else {
      const px=scx+0.5, pz=scz+0.5, dx=px-a.x, dz=pz-a.z, d=Math.hypot(dx,dz), st=a.speed*dt;
      if(d<=st){ a.x=px; a.z=pz; a.stepTo=null; a.walkPhase+=0.5; }
      else { a.x+=dx/d*st; a.z+=dz/d*st; a.walkPhase+=st*2.4; }
      a.moved=true;
      return 'moving';
    }
  }
  const dcur=Math.hypot(tx-a.x, tz-a.z);
  if(dcur<=stop) return 'arrived';
  const cx=Math.floor(a.x), cz=Math.floor(a.z);
  if(!inb(cx,cz) || g[idx(cx,cz)]!==1) return 'stuck';
  // an enemy block right in front of us on the way to the target: break it instead of walking around
  for(let q=0;q<4;q++){
    const nx=cx+DIRS[q][0], nz=cz+DIRS[q][1];
    if(!inb(nx,nz)) continue;
    const ni=idx(nx,nz);
    if(g[ni]===2 && Math.hypot(nx+0.5-tx, nz+0.5-tz) < dcur-0.35){ const b=M.blocks.get(ni); if(b && b.team!==a.team){ a.blkIdx=ni; return 'blocked'; } }
  }
  const key=Math.round(tx*8)+','+Math.round(tz*8)+','+(bridge?1:0)+','+(Tm.inv.wool>0?1:0)+','+M.blockVer;
  if(!a.path || a.path.key!==key){
    const pts=buildPath(M, a, tx, tz, bridge && Tm.inv.wool>0);
    a.path={key, pts, i:0};
    if(!pts.length) return 'stuck';
  }
  const p=a.path.pts[a.path.i];
  if(!p){ a.path=null; return 'stuck'; }
  const ni=idx(p[0],p[1]);
  const v=g[ni];
  if(v===2||v===3){ a.path=null; return 'stuck'; }
  if(v===0){
    if(!bridge || Tm.inv.wool<=0){ a.path=null; return 'stuck'; }
    g[ni]=1; Tm.inv.wool--; Tm.stats.blocksPlaced++;
    M.added.push({cx:p[0], cz:p[1], kind:'bridge', team:a.team});
    M.events.push({type:'bridge', team:a.team, cx:p[0], cz:p[1], left:Tm.inv.wool});
  }
  a.path.i++;
  a.stepTo=[p[0],p[1]];
  return travel(M, a, tx, tz, dt, opts);
}
function adjacentEnemyBlock(M, a){
  const cx=Math.floor(a.x), cz=Math.floor(a.z);
  for(const [dx,dz] of DIRS){
    const nx=cx+dx, nz=cz+dz; if(!inb(nx,nz)) continue;
    const i=idx(nx,nz);
    if(M.grid[i]===2){ const b=M.blocks.get(i); if(b && b.team!==a.team) return i; }
  }
  return -1;
}
function applyKB(M, a, dt){
  if(a.brain==='human') return; // the live player applies KB in humanUpdate
  if(a.kx||a.kz){
    const nx=a.x+a.kx*dt, nz=a.z+a.kz*dt;
    if(inb(Math.floor(nx),Math.floor(nz))){
      const v=M.grid[idx(Math.floor(nx),Math.floor(nz))];
      if(v!==2 && v!==3){ a.x=nx; a.z=nz; }
    }
    const f=Math.exp(-CFG.kbFriction*dt); a.kx*=f; a.kz*=f;
    if(Math.abs(a.kx)<0.05) a.kx=0; if(Math.abs(a.kz)<0.05) a.kz=0;
  }
}

/* ---------------- execute current plan ---------------- */
function execute(M, a, dt){
  const T=M.teams[a.team], p=a.prof, plan=a.plan;
  if(!plan) return;
  a.moved=false;
  switch(plan.goal){
    case 'fight': {
      const foe=plan.foe;
      if(!foe || !foe.alive || foe.eliminated){ a.plan=null; return; }
      if(a.foeId!==foe.id){ a.foeId=foe.id; a.reactT=rr(M,p.react[0],p.react[1]); }
      const d=Math.hypot(foe.x-a.x, foe.z-a.z);
      if(d>CFG.reach*0.9){
        const r=travel(M, a, foe.x, foe.z, dt, {bridge:true, stop:0.7});
        if(r==='stuck'){ a.plan={goal:'return'}; return; }
      } else if(a.atkCd<=0 && a.reactT<=0){
        hitAgent(M, a, foe, false);
      }
      strafe(M, a, foe, dt, d);
      return;
    }
    case 'retreat': {
      const foe=plan.foe;
      if(!foe || !foe.alive){ a.plan=null; return; }
      const d=Math.hypot(foe.x-a.x, foe.z-a.z);
      if(d>=3.8){ a.eatT=CFG.eatT; a.plan={goal:'eat'}; return; }
      const ox=a.x-foe.x, oz=a.z-foe.z, l=Math.hypot(ox,oz)||1;
      const tx=a.x+ox/l*4, tz=a.z+oz/l*4;
      const r=travel(M, a, tx, tz, dt, {bridge:false, stop:0.4});
      if(r==='stuck'||r==='arrived'||r==='blocked'){ a.eatT=CFG.eatT; a.plan={goal:'eat'}; }
      return;
    }
    case 'eat': return;
    case 'shop': {
      const r=goto(M, a, T.shopX, T.shopZ, dt, {stop:1.0});
      if(r==='blocked') hitBlock(M, a, a.blkIdx, false);
      return;
    }
    case 'defend': {
      // Phase 1 whitebox: the bot walks to its generator spot (within 6.2 blocks of its bed) and
      // places the next cover-ring block from there. The block is a real obstacle for attackers.
      const c=plan.cell; if(!c) return;
      const i=idx(c[0],c[1]);
      if(!inb(c[0],c[1]) || M.grid[i]!==1){ a.plan=null; return; }
      const bed=M.beds[a.team];
      const db=Math.hypot(bed.x-a.x, bed.z-a.z);
      if(db>6.2){ travel(M, a, T.genX, T.genZ, dt, {bridge:false, stop:0.8}); return; }
      if(a.placeCd>0) return;
      const kind=defenseBlockKind(T, plan.ring||1, p.defenseLayers);
      if(kind && placeBlock(M, a.team, c[0], c[1], kind)){ T.defBuilt++; a.placeCd=0.15; }
      a.plan=null;
      return;
    }
    case 'collect': case 'return': {
      const r=goto(M, a, T.genX, T.genZ, dt, {bridge:true, stop:0.8});
      if(r==='blocked') hitBlock(M, a, a.blkIdx, false);
      return;
    }
    case 'neutral': {
      const g=M.ngens.find(x=>x.id===plan.gen); if(!g) { a.plan=null; return; }
      const r=goto(M, a, g.x, g.z, dt, {bridge:true, stop:0.6});
      if(r==='arrived' && Math.hypot(a.x-g.x, a.z-g.z)<=1.2){
        if(g.count>0){ if(g.pickCd<=0 && a.pickCd<=0){ g.count--; g.pickCd=0.2; T.res[g.res]++; T.stats.res[g.res]++; a.pickCd=0.25; M.events.push({type:'pickup', team:a.team, res:g.res, left:g.count}); } }
        else if(g.t>2.2 || M.time<p.attackStart){ a.plan={goal:'return'}; }
      } else if(r==='blocked'){ hitBlock(M, a, a.blkIdx, false); }
      else if(r==='stuck'){ a.plan={goal:'return'}; }
      return;
    }
    case 'raid': {
      const bed=M.beds[plan.team]; if(!bed || !bed.alive){ a.plan=null; return; }
      const r=goto(M, a, bed.x, bed.z, dt, {bridge:true, stop:2.3});
      if(r==='blocked'){ hitBlock(M, a, a.blkIdx, false); }
      else if(r==='arrived'){ if(a.atkCd<=0) hitBed(M, a, plan.team, false); }
      else if(r==='stuck'){ const bi=adjacentEnemyBlock(M, a); if(bi>=0) hitBlock(M, a, bi, false); else a.plan={goal:'return'}; }
      return;
    }
    case 'hunt': {
      a.sprinting=false;
      const pt=huntPoint(M, a);
      const r=goto(M, a, pt[0], pt[1], dt, {bridge:true, stop:1.0});
      if(r==='arrived'){ a.huntI=(a.huntI||0)+1; }
      else if(r==='blocked'){ hitBlock(M, a, a.blkIdx, false); }
      else if(r==='stuck'){ a.huntI=(a.huntI||0)+1; }
      return;
    }
    default: return; // wait
  }
}
function strafe(M, a, foe, dt, d){
  if(d>3.4) return;
  const dx=foe.x-a.x, dz=foe.z-a.z, l=Math.hypot(dx,dz)||1;
  const side=(Math.floor(M.time*3+a.id)%2)?1:-1;
  const px=-dz/l*side, pz=dx/l*side;
  const cx=Math.floor(a.x+px*1.2), cz=Math.floor(a.z+pz*1.2);
  if(!inb(cx,cz) || M.grid[idx(cx,cz)]!==1) return;
  // step toward the side cell center if not already close
  const tx=cx+0.5, tz=cz+0.5;
  if(Math.hypot(tx-a.x,tz-a.z)>0.25){
    const mdx=tx-a.x, mdz=tz-a.z, ml=Math.hypot(mdx,mdz), st=a.speed*0.8*dt;
    const nx=a.x+mdx/ml*st, nz=a.z+mdz/ml*st;
    if(inb(Math.floor(nx),Math.floor(nz)) && M.grid[idx(Math.floor(nx),Math.floor(nz))]===1){ a.x=nx; a.z=nz; a.moved=true; }
  }
}

/* ---------------- agent update ---------------- */
function updateAgent(M, a, dt){
  if(M.over) return;
  if(!a.alive){
    if(a.eliminated) return;
    a.respawnT-=dt;
    if(a.respawnT<=0){
      const def=TEAM_DEF[a.team], T=M.teams[a.team];
      a.x=T.spawnX; a.z=T.spawnZ; a.y=0; a.hp=a.maxHp; a.alive=true; a.falling=false; a.stepTo=null; a.plan=null; a.kx=a.kz=0; a.vy=0;
      a.invulnT=CFG.invuln; a.atkCd=0; a.foeId=null; a.eatT=0; a.onGround=true; a.yaw=Math.atan2(-(HUB[0]-a.x), -(HUB[1]-a.z));
      M.events.push({type:'respawn', team:a.team});
    }
    return;
  }
  if(a.atkCd>0) a.atkCd-=dt;
  if(a.swingT>0) a.swingT=Math.max(0,a.swingT-dt);
  if(a.invulnT>0) a.invulnT-=dt;
  if(a.eatT>0){
    a.eatT-=dt;
    const T=M.teams[a.team];
    if(a.eatT<=0 && T.inv.apple>0){ T.inv.apple--; a.hp=Math.min(a.maxHp, a.hp+CFG.eatHeal); M.events.push({type:'eat', team:a.team, hp:a.hp}); }
    return;
  }
  if(a.charmCD>0) a.charmCD-=dt;
  const T=M.teams[a.team];
  if(T.charmT>0) T.charmT-=dt;
  if(a.pickCd>0) a.pickCd-=dt;
  if(a.placeCd>0) a.placeCd-=dt;

  if(a.falling){
    a.vy-=CFG.grav*dt; a.y+=a.vy*dt;
    if(a.y<CFG.voidY){ if(a.fallCause){ M.stats.voidBy[a.fallCause]=(M.stats.voidBy[a.fallCause]||0)+1; } kill(M, a, 'void', null); }
    return;
  }
  collectOwn(M, a);

  if(a.brain==='human'){ humanUpdate(M, a, dt); return; }

  applyKB(M, a, dt);
  // knocked into the void?
  {
    const cx=Math.floor(a.x), cz=Math.floor(a.z);
    if(!inb(cx,cz) || M.grid[idx(cx,cz)]!==1){ a.fallCause=(a.kx||a.kz)?'knockback':'walk'; startFall(a); a.vy=1.5; return; }
  }
  a.thinkT-=dt;
  if(a.thinkT<=0){ a.thinkT=0.2; decide(M, a); }
  if(a.reactT>0) a.reactT-=dt;
  if(a.ignoreT>0) a.ignoreT-=dt;
  a.speed=(a.prof.speed||5.0)*(a.sprinting?1.32:1)*(T.charmT>0?CFG.charmMul:1);
  execute(M, a, dt);
  // stumble on a bridge (not on an island)
  if(!a.falling && a.alive && islandAtCell(Math.floor(a.x),Math.floor(a.z))===null && M.rng()<a.prof.stumble*dt){
    M.events.push({type:'stumble', team:a.team});
    a.fallCause='stumble';
    startFall(a); a.vy=1.0; return;
  }
  // fell while bridging? (safety)
  { const cx=Math.floor(a.x), cz=Math.floor(a.z); if(!inb(cx,cz) || M.grid[idx(cx,cz)]!==1){ a.fallCause='walk'; startFall(a); a.vy=1.5; } }
}

/* ---------------- human (live player) control ---------------- */
function humanUpdate(M, a, dt){
  const T=M.teams[a.team], inp=M.input;
  const wasGround=a.onGround;
  a.yaw=M.humanYaw; a.pitch=M.humanPitch;
  const f=inp.f, s=inp.s;
  let dx=0, dz=0;
  if(f||s){
    const fx=-Math.sin(a.yaw), fz=-Math.cos(a.yaw), rx=Math.cos(a.yaw), rz=-Math.sin(a.yaw);
    dx=fx*f+rx*s; dz=fz*f+rz*s; const l=Math.hypot(dx,dz); if(l>0){ dx/=l; dz/=l; }
  }
  a.moved=!!(f||s);
  const sp = CFG.walk*(inp.sprint?CFG.sprint/CFG.walk:1)*(T.charmT>0?CFG.charmMul:1);
  // knockback
  if(a.kx||a.kz){
    const nx=a.x+a.kx*dt, nz=a.z+a.kz*dt;
    if(!humanBlocked(M, nx, a.z, a.y, a)) a.x=nx;
    if(!humanBlocked(M, a.x, nz, a.y, a)) a.z=nz;
    const kf=Math.exp(-CFG.kbFriction*dt); a.kx*=kf; a.kz*=kf;
    if(Math.abs(a.kx)<0.05) a.kx=0; if(Math.abs(a.kz)<0.05) a.kz=0;
  }
  if(dx||dz){
    const nx=a.x+dx*sp*dt, nz=a.z+dz*sp*dt;
    if(!humanBlocked(M, nx, a.z, a.y, a)) a.x=nx;
    if(!humanBlocked(M, a.x, nz, a.y, a)) a.z=nz;
    a.walkPhase+=dt*9*Math.min(1, sp/CFG.walk);
  }
  // vertical: y=0 is floor level over any ground cell. Over void the player falls.
  a.vy=Math.max(-50, a.vy-CFG.grav*dt);
  const ny=a.y+a.vy*dt;
  const ground=humanGround(M, a.x, a.z, 0);
  if(ground && ny<=0){
    if(!wasGround){
      const fd=(a.fallY||0);
      if(fd>CFG.fallSafe){
        const dmg=Math.round((fd-CFG.fallSafe)*CFG.fallDmgPerBlock);
        if(dmg>0 && a.invulnT<=0){ a.hp-=dmg; M.events.push({type:'fallDmg', team:a.team, dmg, hp:Math.max(0,a.hp)}); if(a.hp<=0){ a.y=0; kill(M, a, 'fall', null); return; } }
      }
    }
    a.y=0; a.vy=0; a.onGround=true; a.fallY=0;
  } else {
    if(wasGround){ a.fallY=a.y; }
    a.y=ny; a.onGround=false;
    if(a.y<CFG.voidY){ a.y=CFG.voidY; kill(M, a, 'void', null); return; }
  }
}
function humanBlocked(M, x, z, y, a){
  const r=CFG.humanR;
  const x0=Math.floor(x-r), x1=Math.floor(x+r), z0=Math.floor(z-r), z1=Math.floor(z+r);
  for(let cz=z0;cz<=z1;cz++) for(let cx=x0;cx<=x1;cx++){
    if(!inb(cx,cz)) return false;
    const v=M.grid[idx(cx,cz)];
    if(v===2||v===3) return true;
  }
  return false;
}
function humanGround(M, x, z, y){ return M.grid[idx(Math.floor(x),Math.floor(z))]===1 && y<=0.01; }

function humanAttack(M){
  const a=A(M,'blue');
  if(!a || !a.alive || a.eliminated || M.over || a.falling || a.atkCd>0 || a.eatT>0) return null;
  a.atkCd=CFG.atkCd; a.action=1; a.swingT=0.25;
  const fx=-Math.sin(a.yaw), fz=-Math.cos(a.yaw);
  // bot
  let best=null, bd=1e9;
  for(const b of M.agents){
    if(b.team==='blue' || !b.alive || b.eliminated || b.falling) continue;
    const dx=b.x-a.x, dz=b.z-a.z, d=Math.hypot(dx,dz);
    if(d>CFG.reach+0.3) continue;
    const c=(dx*fx+dz*fz)/(d||1);
    if(c<0.4) continue;
    if(d<bd){ bd=d; best=b; }
  }
  if(best){ hitAgent(M, a, best, true); return {kind:'bot', team:best.team}; }
  // block in front
  for(let q=0;q<8;q++){
    const d=0.6+q*0.4; const cx=Math.floor(a.x+fx*d), cz=Math.floor(a.z+fz*d);
    if(!inb(cx,cz)) break;
    const i=idx(cx,cz), v=M.grid[i];
    if(v===2){
      const c=cellOfIdx(i);
      if(Math.hypot(c[0]+0.5-a.x, c[1]+0.5-a.z)<=CFG.reach+0.5 && (Math.abs(c[0]+0.5-a.x)*fx+(c[1]+0.5-a.z)*fz)>=0){ hitBlock(M, a, i, true); return {kind:'block', cx:c[0], cz:c[1]}; }
      break;
    }
  }
  // enemy bed
  for(const t of TEAMS){
    if(t==='blue') continue;
    const bed=M.beds[t]; if(!bed.alive) continue;
    const dx=bed.x-a.x, dz=bed.z-a.z, d=Math.hypot(dx,dz);
    if(d<=CFG.reach+0.6 && (dx*fx+dz*fz)/(d||1)>=0.3){ hitBed(M, a, t, true); return {kind:'bed', team:t}; }
  }
  M.events.push({type:'swing', team:'blue'});
  return {kind:'air'};
}
function humanPlace(M){
  const a=A(M,'blue');
  if(!a || !a.alive || a.eliminated || M.over || a.falling || a.eatT>0) return false;
  const sl=SLOTS[(a.sel||1)-1]; if(!sl || sl.kind!=='block') return false;
  const T=M.teams.blue; const kind=sl.id;
  if(T.inv[kind]<=0) return false;
  const fx=-Math.sin(a.yaw), fz=-Math.cos(a.yaw);
  const pc=[Math.floor(a.x), Math.floor(a.z)];
  for(let q=2;q<=7;q++){
    const d=q*0.5; const cx=Math.floor(a.x+fx*d), cz=Math.floor(a.z+fz*d);
    if(!inb(cx,cz)) break;
    if(cx===pc[0] && cz===pc[1]) continue;
    if(M.grid[idx(cx,cz)]===1){
      if(placeBlock(M, 'blue', cx, cz, kind, false)){ T.inv[kind]--; return {kind, cx, cz}; }
    }
  }
  return false;
}
function humanUse(M){
  const a=A(M,'blue');
  if(!a || !a.alive || a.eliminated || M.over || a.falling || a.eatT>0) return false;
  const T=M.teams.blue;
  const sl=SLOTS[(a.sel||1)-1];
  if(sl && sl.id==='apple'){
    if(T.inv.apple<=0) return false;
    a.eatT=CFG.eatT; return 'eat';
  }
  if(sl && sl.id==='charm'){
    if(T.charmT>0) return 'active';
    T.charmT=CFG.charmT; return 'charm';
  }
  return false;
}
function humanJump(M){
  const a=A(M,'blue');
  if(!a || !a.alive || a.eliminated || M.over || a.falling || a.eatT>0) return false;
  if(a.onGround){ a.vy=CFG.jumpV; a.onGround=false; a.fallY=a.y; return true; }
  return false;
}
function selectSlot(M, slot){
  const a=A(M,'blue'); if(!a) return;
  a.sel=Math.max(1, Math.min(9, slot|0));
}

/* ---------------- step ---------------- */
function step(M, dt){
  if(M.over) return;
  M.time+=dt;
  updateGens(M, dt);
  // endgame bed rot: from 12:30 every bed loses 1 HP per 1.5 s, so stalemates end
  if(M.time>=CFG.rotStart){
    M.rotT+=dt;
    while(M.rotT>=CFG.rotEvery && !M.over){
      M.rotT-=CFG.rotEvery;
      for(const t of TEAMS){ const bed=M.beds[t]; if(!bed.alive) continue; bed.hp-=1; M.events.push({type:'rot', bed:t, hp:Math.max(0,bed.hp), max:bed.maxHp}); if(bed.hp<=0){ breakBed(M, t, bed.lastHitBy); } }
      if(M.over) break;
    }
  }
  if(M.over) return;
  for(const a of M.agents) updateAgent(M, a, dt);
  checkEnd(M);
}

/* ---------------- weak player bots for tests: none. helpers for the sim ---------------- */
function summary(M){
  const blue=A(M,'blue');
  return {
    seed:M.seed, level:M.level, policy:M.policy,
    over:M.over, win:M.win, endReason:M.endReason, len:+M.time.toFixed(2),
    firstBedBreak: M.stats.firstBedBreak==null?null:+M.stats.firstBedBreak.toFixed(2),
    bedBreaks:M.stats.bedBreaks.map(b=>({t:+b.t.toFixed(2), team:b.team, by:b.by})),
    playerDeaths:M.stats.playerDeaths.map(d=>({t:+d.t.toFixed(2), cause:d.cause, by:d.by})),
    teams:Object.fromEntries(TEAMS.map(t=>{ const T=M.teams[t], a=A(M,t); return [t, {
      alive:a.alive, eliminated:a.eliminated, bed:M.beds[t].alive, weapon:T.weapon, armor:T.armor, genTier:T.genTier,
      kills:T.stats.kills, deaths:T.stats.deaths, void:T.stats.void, combat:T.stats.combat,
      res:T.stats.res, bought:T.stats.bought, blocksPlaced:T.stats.blocksPlaced, hits:T.stats.hits, misses:T.stats.misses, bedsBroken:T.stats.bedsBroken
    }]; }))
  };
}

return {
  CFG, ISLANDS, TEAMS, TEAM_DEF, WEAPONS, ARMOR_MUL, ARMOR_NAME, BLOCKS, RES, RES_LABEL, ITEMS, ITEMS_BY_ID, TABS, QUICK_BUY_DEFAULT, SLOTS, SWORD_IDS, DIFFICULTY, POLICY_PROFILES,
  DEFENSE_RINGS, HUB,
  createMatch, step, buy, itemState, breakBed, placeBlock, hitBlock, hitAgent, hitBed,
  humanAttack, humanPlace, humanUse, humanJump, selectSlot,
  summary, nextBuy, nextDefenseCell, pickBedTarget, hasLOS, nearestFoe, nearestWalkCell:null,
  idx, inb, islandAtCell, cellOfIdx, blockTotal, weaponOf, blockDamage, teamScore,
  _debug:{route, travel, goto, GATES},
  mulberry32
};
});
