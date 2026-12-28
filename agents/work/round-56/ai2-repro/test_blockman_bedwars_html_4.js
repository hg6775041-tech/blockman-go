(function(){
'use strict';
const $=id=>document.getElementById(id);
const Feel=window.PKFeel||{sfx(){},unlock(){},haptic(){},show(){},hide(){},hideNow(){}};

/* ---------- SVG icons (no emoji anywhere) ---------- */
const IC={
 heart:'<path d="M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.6 12 20 12 20z" fill="currentColor" stroke="none"/>',
 bed:'<path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18v2M21 18v2M3 14h18M7 10V8h5v2"/>',
 ok:'<polyline points="4 12 9 17 20 6"/>',
 no:'<path d="M6 6l12 12M18 6L6 18"/>',
 coin:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.5h5M9.5 13.5h5"/>',
 cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
 sword:'<path d="M20 4l-9 9M20 4h-5M20 4v5M5 19l4-4M3 17l4 4"/>',
 armor:'<path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z"/>',
 apple:'<path d="M12 7c2-2 5-1.6 6 .6 1 2.2.3 6.5-2 9.4-1.2 1.5-2.6 2-4 2s-2.8-.5-4-2C5.7 14.1 5 9.8 6 7.6 7 5.4 10 5 12 7zM12 7c0-2 1-3.4 3-4"/>',
 bag:'<path d="M4 9h16l-1 11H5L4 9zM8 9a4 4 0 0 1 8 0"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 warn:'<path d="M12 3l9.5 17h-19L12 3zM12 10v4M12 17h.01"/>',
 win:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>'
};
function ic(name,size,cls){ return '<svg class="ic'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" width="'+(size||18)+'" height="'+(size||18)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[name]||'')+'</svg>'; }

/* ---------- Teams / constants ---------- */
const TEAMS={
  blue:{name:'Blue',css:'#5b8dff',tex:'wool_colored_blue'},
  red:{name:'Red',css:'#ff6363',tex:'wool_colored_red'},
  green:{name:'Green',css:'#6fdc68',tex:'wool_colored_green'},
  yellow:{name:'Yellow',css:'#ffd84d',tex:'wool_colored_yellow'}
};
const ENEMIES=['red','green','yellow'];
const FACE=[
  {d:[1,0,0],  v:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},
  {d:[-1,0,0], v:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},
  {d:[0,1,0],  v:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},
  {d:[0,-1,0], v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},
  {d:[0,0,1],  v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},
  {d:[0,0,-1], v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}
];
const FUV=[[0,1],[1,1],[1,0],[0,0]];
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
const GRAV=26, JUMPV=8.6, WALK=5.0, SPRINT=6.6, PR=0.3, PH=1.8;
const REACH=3.6, BOT_REACH=2.25, PLACE_REACH=4.8, MERCHANT_R=3.0;
const SHOP_POS=[12.5,89.5], CENTER_POS=[10.5,8.5];
const BOT_CFG={
  red:{spawn:[90,10], farm:100, swordAt:16, armorAt:30},
  green:{spawn:[-68,15], farm:118, swordAt:32, armorAt:46},
  yellow:{spawn:[12,-72], farm:112, swordAt:24, armorAt:38}
};
const WEAPON_TIERS=['wpn_blade_wood','wpn_blade_stone','wpn_blade_iron','wpn_blade_crystal'];
const WEAPONS={
  wpn_blade_wood:{dmg:3,cd:0.42,knock:4.6,bed:1,swing:0.34},
  wpn_blade_stone:{dmg:5,cd:0.44,knock:5.2,bed:1.5,swing:0.36},
  wpn_blade_iron:{dmg:7,cd:0.46,knock:5.8,bed:2,swing:0.38},
  wpn_blade_crystal:{dmg:9,cd:0.5,knock:6.4,bed:2.5,swing:0.4},
  tool_pick_iron:{dmg:4,cd:0.52,knock:4.4,bed:2.4,swing:0.4},
  tool_shears_iron:{dmg:3,cd:0.3,knock:3.4,bed:1.2,swing:0.26},
  wpn_bow:{ranged:true,dmg:5,cd:0.75,knock:4.0,bed:0,swing:0.44,speed:26,ammo:'arrows'}
};
const ARMOR_MUL=[1,0.85,0.72,0.58,0.45];
const BLOCK_DEF={
  wool:{icon:'blk_wool_blue',tex:'wool_colored_blue',name:'Wool'},
  planks:{icon:'blk_planks',tex:'planks_oak',name:'Oak planks'},
  brick:{icon:'blk_brick',tex:'stonebrick',name:'Stone brick'},
  glass:{icon:'blk_glass',tex:'glass_light_blue',name:'Glass'}
};

/* ---------- State ---------- */
let W=null, pal=null, keyDefs=null, blockMap=null, solidSet=new Set(), beds={}, teamState={}, bots=[], merchants=[], projs=[];
let walk=null, spawnCell=null, nextBedCell=null, blueBedCenter=null;
const S={loaded:false,running:false,paused:false,shopOpen:false,over:false,time:0,kills:0,bedsBroken:0,shopCat:'blocks',nearMerchant:false};
const player={x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:Math.PI,pitch:-0.06,cy:Math.PI,cp:-0.06,onGround:false,jumpBuf:0,coyoteT:0,hp:20,maxHp:20,iron:0,gold:0,crystal:0,emerald:0,wool:64,blocks:{planks:0,brick:0,glass:0},blockSel:'wool',armorLvl:0,weapon:'wpn_blade_wood',pick:false,shears:false,bow:false,alive:true,respawnT:0,attackCd:0,swingT:0,atk:null,walkPhase:0,landT:0,hurtT:0,fwdT:0,sprint:0,speedT:0,skinT:0,moveAmt:0,swapT:0};
const gen={iron:0,gold:0,center:0,crystal:0};
const keyDown={}; const dpad=new Set(); let hitHeld=false; let hudT=0;
const inv={arrows:0, apple:1, tonic:1, swift:0};
function blockCount(k){ return k==='wool'?player.wool:(player.blocks[k]||0); }
function addBlocks(k,n){ if(k==='wool') player.wool=Math.max(0,player.wool+n); else player.blocks[k]=Math.max(0,(player.blocks[k]||0)+n); }
/* Shop: every item has a price, icon, description, category and a real effect. */
const SHOP=[
  {cat:'blocks',id:'wool',name:'Wool \u00d716',desc:'Bridge and build blocks. Place one block at a time.',cost:{iron:4},ic:'blk_wool_blue',buy(){addBlocks('wool',16);}},
  {cat:'blocks',id:'planks',name:'Oak planks \u00d712',desc:'Solid building blocks for bridges and walls.',cost:{iron:8},ic:'blk_planks',buy(){addBlocks('planks',12);}},
  {cat:'blocks',id:'brick',name:'Stone brick \u00d78',desc:'Strong defence blocks.',cost:{iron:12},ic:'blk_brick',buy(){addBlocks('brick',8);}},
  {cat:'blocks',id:'glass',name:'Glass \u00d78',desc:'See-through blocks for safe walls.',cost:{gold:2},ic:'blk_glass',buy(){addBlocks('glass',8);}},
  {cat:'weapons',id:'sword_stone',name:'Stone blade',desc:'5 damage per hit. Replaces your wood blade.',cost:{iron:10},ic:'wpn_blade_stone',own:()=>WEAPON_TIERS.indexOf(player.weapon)>=1,buy(){player.weapon='wpn_blade_stone';}},
  {cat:'weapons',id:'sword_iron',name:'Iron blade',desc:'7 damage and heavy knockback.',cost:{gold:6},ic:'wpn_blade_iron',own:()=>WEAPON_TIERS.indexOf(player.weapon)>=2,buy(){player.weapon='wpn_blade_iron';}},
  {cat:'weapons',id:'sword_crystal',name:'Crystal blade',desc:'9 damage. The strongest blade.',cost:{crystal:4},ic:'wpn_blade_crystal',own:()=>WEAPON_TIERS.indexOf(player.weapon)>=3,buy(){player.weapon='wpn_blade_crystal';}},
  {cat:'armor',id:'armor_cloth',name:'Cloth tunic',desc:'Blocks 15% of incoming damage.',cost:{iron:8},ic:'arm_chest_cloth',own:()=>player.armorLvl>=1,buy(){player.armorLvl=Math.max(player.armorLvl,1);}},
  {cat:'armor',id:'armor_chain',name:'Chainmail',desc:'Blocks 28% of incoming damage.',cost:{iron:20},ic:'arm_chest_chain',own:()=>player.armorLvl>=2,buy(){player.armorLvl=Math.max(player.armorLvl,2);}},
  {cat:'armor',id:'armor_iron',name:'Iron armor',desc:'Blocks 42% of incoming damage.',cost:{gold:10},ic:'arm_chest_iron',own:()=>player.armorLvl>=3,buy(){player.armorLvl=Math.max(player.armorLvl,3);}},
  {cat:'armor',id:'armor_crystal',name:'Crystal armor',desc:'Blocks 55% of incoming damage.',cost:{crystal:5},ic:'arm_chest_crystal',own:()=>player.armorLvl>=4,buy(){player.armorLvl=Math.max(player.armorLvl,4);}},
  {cat:'tools',id:'pick',name:'Iron pickaxe',desc:'4 damage. Breaks beds 2.4\u00d7 faster (slot 3).',cost:{iron:12},ic:'tool_pick_iron',own:()=>player.pick,buy(){player.pick=true;}},
  {cat:'tools',id:'shears',name:'Shears',desc:'Fast light attacks with a 0.3 s cooldown (slot 4).',cost:{iron:8},ic:'tool_shears_iron',own:()=>player.shears,buy(){player.shears=true;}},
  {cat:'ranged',id:'bow',name:'Bow',desc:'Fires arrows. 5 damage per hit (slot 6).',cost:{gold:8},ic:'wpn_bow',own:()=>player.bow,buy(){player.bow=true;}},
  {cat:'ranged',id:'arrows',name:'Arrows \u00d78',desc:'Ammo for the bow.',cost:{iron:4},ic:'wpn_arrow',buy(){inv.arrows+=8;}},
  {cat:'utility',id:'apple',name:'Golden apple',desc:'Heals 8 health. Use it from the hotbar.',cost:{gold:3},ic:'use_apple',buy(){inv.apple++;}},
  {cat:'utility',id:'tonic',name:'Health tonic',desc:'Heals 6 health. Use it from the hotbar.',cost:{iron:6},ic:'use_tonic_health',buy(){inv.tonic++;}},
  {cat:'utility',id:'swift',name:'Swift tonic',desc:'+35% move speed for 12 s. Use it from the hotbar.',cost:{gold:4},ic:'use_tonic_speed',buy(){inv.swift++;}}
];
const shopItems=SHOP;
const SHOP_CATS=[{id:'blocks',name:'Blocks',ic:'blk_planks'},{id:'weapons',name:'Weapons',ic:'wpn_blade_stone'},{id:'armor',name:'Armor',ic:'arm_chest_iron'},{id:'tools',name:'Tools',ic:'tool_pick_iron'},{id:'ranged',name:'Ranged',ic:'wpn_bow'},{id:'utility',name:'Utility',ic:'use_apple'}];
const CURR_IC={iron:'res_iron',gold:'res_gold',crystal:'res_crystal'};
const CURR_NAME={iron:'iron',gold:'gold',crystal:'diamonds'};

/* ---------- Renderer / scene / sky ---------- */
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,0.08,800);
camera.rotation.order='YXZ';
scene.add(camera);
const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1));
renderer.setSize(innerWidth,innerHeight);
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.0;
$('game').appendChild(renderer.domElement);
const cvs=renderer.domElement;

const hemi=new THREE.HemisphereLight(0xfff3e0,0x6b6a5a,0.78); scene.add(hemi);
const sunLight=new THREE.DirectionalLight(0xfff6e6,0.62); sunLight.position.set(0.5,1,0.35); scene.add(sunLight);
scene.add(new THREE.AmbientLight(0xffffff,0.22));
scene.fog=new THREE.Fog(0xC6DAE4,85,290);

const skyU={uTop:{value:new THREE.Color('#5C93B8')},uBottom:{value:new THREE.Color('#F0D5A8')},uSunCol:{value:new THREE.Color('#FFF1D0')},uSunDir:{value:new THREE.Vector3(0.62,0.42,0.30).normalize()},uTime:{value:0},uClouds:{value:1}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(400,24,14),new THREE.ShaderMaterial({
  side:THREE.BackSide, depthWrite:false, fog:false, uniforms:skyU,
  vertexShader:'varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:[
    'precision highp float;',
    'uniform vec3 uTop,uBottom,uSunCol,uSunDir; uniform float uTime,uClouds;',
    'varying vec3 vDir;',
    'float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }',
    'float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x), mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x), f.y); }',
    'float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<4;i++){ s+=a*noise(p); p*=2.03; a*=0.5; } return s; }',
    'void main(){',
    '  vec3 d=normalize(vDir);',
    '  float t=pow(clamp(d.y,0.0,1.0),0.55);',
    '  vec3 col=mix(uBottom,uTop,t);',
    '  vec3 sd=normalize(uSunDir); float sdot=max(dot(d,sd),0.0);',
    '  col+=uSunCol*(smoothstep(0.9986,0.9993,sdot)*0.85+pow(sdot,72.0)*0.24+pow(sdot,6.0)*0.07);',
    '  if(uClouds>0.5&&d.y>0.02){',
    '    vec2 uv=d.xz/(d.y+0.24)*1.25+vec2(uTime*0.006,uTime*0.002);',
    '    float c=fbm(uv); float cover=smoothstep(0.50,0.76,c)*smoothstep(0.02,0.24,d.y);',
    '    vec3 cc=mix(vec3(0.88,0.87,0.84),uSunCol,0.35);',
    '    col=mix(col,cc,cover*0.5);',
    '  }',
    '  gl_FragColor=vec4(col,1.0);',
    '}'
  ].join('\n')
}));
sky.frustumCulled=false; sky.renderOrder=-2; scene.add(sky);

/* ---------- Textures / materials ---------- */
const TL=new THREE.TextureLoader(); const texCache={}, matCache={};
function getTex(file){
  if(texCache[file]) return texCache[file];
  const t=TL.load('textures-bg/'+file+'.png');
  t.magFilter=THREE.NearestFilter; t.minFilter=THREE.NearestFilter; t.generateMipmaps=false;
  if('encoding' in t) t.encoding=THREE.sRGBEncoding;
  texCache[file]=t; return t;
}
const cutTex=new Set(), dblTex=new Set();
function getCutMat(tex){
  const k='c_'+tex; if(matCache[k]) return matCache[k];
  let m;
  if(String(tex).indexOf('glass_')===0){
    m=new THREE.MeshLambertMaterial({map:getTex(tex),vertexColors:true,transparent:true,opacity:0.55,depthWrite:false,side:THREE.DoubleSide});
  } else {
    m=new THREE.MeshLambertMaterial({map:getTex(tex),vertexColors:true,alphaTest:cutTex.has(tex)?0.45:0,side:dblTex.has(tex)?THREE.DoubleSide:THREE.FrontSide});
  }
  matCache[k]=m; return m;
}
function dynMat(tex){
  const k='d_'+tex; if(matCache[k]) return matCache[k];
  matCache[k]=new THREE.MeshLambertMaterial({map:getTex(tex),color:0xffffff}); return matCache[k];
}

/* ---------- Atlas icons (single source of truth: hotbar/atlas-map.js + icons-atlas.json) ---------- */
const HB_ATLAS=window.HB_ATLAS||{meta:{cell:32,cols:8},layout:{designW:1672,designH:420,slots:[],hearts:[],pips:[],selMargin:24},icons:{}};
function hbXY(id){ const c=HB_ATLAS.icons[id]; return c?[c[0]*32,c[1]*32]:[0,0]; }
function hbLabel(id){ const c=HB_ATLAS.icons[id]; return c?c[2]:id; }
function atHTML(id,sz,cls){ const xy=hbXY(id); return '<i class="at'+(cls?' '+cls:'')+'" style="width:'+sz+'px;height:'+sz+'px;--ats:'+sz+'px;--ax:'+xy[0]+';--ay:'+xy[1]+'" aria-hidden="true"></i>'; }
function paintIcons(scope){
  (scope||document).querySelectorAll('.at[data-ic]').forEach(el=>{
    const xy=hbXY(el.dataset.ic), sz=+(el.dataset.sz||18);
    el.style.width=sz+'px'; el.style.height=sz+'px';
    el.style.setProperty('--ats',sz+'px'); el.style.setProperty('--ax',xy[0]); el.style.setProperty('--ay',xy[1]);
  });
}

/* ---------- Hotbar: compact DOM/CSS bar (atlas icons, hearts, armor pips) ---------- */
const HB={sel:0, built:false, ptr:null, w:0, h:0, slot:52, cd:{}, flashT:0, flashI:-1};
function hbItem(i){
  if(i===0) return player.weapon;
  if(i===1) return BLOCK_DEF[player.blockSel].icon;
  if(i===2) return 'tool_pick_iron';
  if(i===3) return 'tool_shears_iron';
  if(i===4) return 'use_apple';
  if(i===5) return 'wpn_bow';
  if(i===6) return 'wpn_arrow';
  if(i===7) return 'use_tonic_health';
  return 'use_tonic_speed';
}
function hbCount(i){
  if(i===1) return blockCount(player.blockSel);
  if(i===4) return inv.apple;
  if(i===6) return inv.arrows;
  if(i===7) return inv.tonic;
  if(i===8) return inv.swift;
  return 0;
}
function hbBlocked(i){
  if(i===1) return blockCount(player.blockSel)<=0;
  if(i===2) return !player.pick;
  if(i===3) return !player.shears;
  if(i===4) return inv.apple<=0||player.hp>=player.maxHp;
  if(i===5) return !player.bow;
  if(i===6) return inv.arrows<=0;
  if(i===7) return inv.tonic<=0||player.hp>=player.maxHp;
  if(i===8) return inv.swift<=0||player.speedT>0;
  return false;
}
function hbFx(){}
function hbSetLow(){}
function hbBump(i){
  if(HB.flashT>0) return;
  const b=$('hbSlots').children[i]; if(!b) return;
  b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
}
function refreshHotbar(){
  if(!HB.built) return;
  const hEls=$('hbHearts').children;
  for(let i=0;i<hEls.length;i++){
    const v=player.hp/2-i;
    let id=v>=1?'ui_heart_full':v>=0.5?'ui_heart_half':'ui_heart_empty';
    if(HB.flashT>0 && i===HB.flashI) id='ui_heart_flash';
    const xy=hbXY(id); hEls[i].style.setProperty('--ax',xy[0]); hEls[i].style.setProperty('--ay',xy[1]);
  }
  const lit=Math.min(6,player.armorLvl), pEls=$('hbPips').children;
  for(let i=0;i<pEls.length;i++){ const xy=hbXY(i<lit?'ui_pip_on':'ui_pip_off'); pEls[i].style.setProperty('--ax',xy[0]); pEls[i].style.setProperty('--ay',xy[1]); }
  const now=performance.now();
  $('hbSlots').querySelectorAll('.hbs').forEach((btn,i)=>{
    const id=hbItem(i), xy=hbXY(id), ic=btn.querySelector('.hic');
    ic.style.setProperty('--ax',xy[0]); ic.style.setProperty('--ay',xy[1]);
    const n=hbCount(i), cnt=btn.querySelector('.cnt'); cnt.textContent=n>1?String(n):'';
    const blocked=hbBlocked(i);
    btn.classList.toggle('no',blocked);
    btn.classList.toggle('sel',i===HB.sel);
    const c=HB.cd[i], cd=btn.querySelector('.cd');
    if(c&&c.end>now){ btn.classList.add('cool'); cd.style.setProperty('--cd',String(Math.max(0,(c.end-now)/c.dur))); } else btn.classList.remove('cool');
    btn.setAttribute('aria-label','Slot '+(i+1)+': '+hbLabel(id)+(n>1?', '+n:'')+(blocked?' (cannot use)':''));
    btn.setAttribute('aria-pressed',i===HB.sel?'true':'false');
  });
  const hi=$('hitIc');
  if(hi){ const pid=hbItem(HB.sel); const hid=(pid==='wpn_bow'||pid==='wpn_arrow')?'wpn_bow':(HB.sel===0?player.weapon:(HB.sel===2&&player.pick?'tool_pick_iron':HB.sel===3&&player.shears?'tool_shears_iron':player.weapon)); const xy=hbXY(hid); hi.style.setProperty('--ax',xy[0]); hi.style.setProperty('--ay',xy[1]); }
  const pi=$('placeIc');
  if(pi){ const xy=hbXY(BLOCK_DEF[player.blockSel].icon); pi.style.setProperty('--ax',xy[0]); pi.style.setProperty('--ay',xy[1]); const pb=$('placeBtn'); if(pb) pb.classList.toggle('no',HB.sel!==1||hbBlocked(1)); }
}
function hbTick(dt){
  if(!HB.built) return;
  if(HB.flashT>0){ HB.flashT-=dt; if(HB.flashT<=0){ HB.flashT=0; refreshHotbar(); } }
  HB.acc=(HB.acc||0)+dt; if(HB.acc>=0.1){ HB.acc=0; const now=performance.now(); for(const k in HB.cd){ if(HB.cd[k]&&HB.cd[k].end>now-0.15) refreshHotbar(); } }
}
function hbSelect(i,silent){
  i=((i%9)+9)%9;
  const ch=i!==HB.sel; HB.sel=i;
  if(HB.built){ refreshHotbar(); hbBump(i); }
  if(ch){ player.swapT=1; if(!silent) Feel.sfx('tap'); }
  return HB.sel;
}
function cycleBlock(){
  const owned=Object.keys(BLOCK_DEF).filter(k=>blockCount(k)>0||k===player.blockSel);
  if(owned.length<2) return false;
  const i=owned.indexOf(player.blockSel); player.blockSel=owned[(i+1)%owned.length];
  if(HB.built) refreshHotbar();
  return true;
}
function hbActivate(i){
  if(i!==HB.sel) return false;
  if(i===1) return cycleBlock();
  if(hbBlocked(i)) return false;
  const now=performance.now();
  if(HB.cd[i]&&HB.cd[i].end>now) return false;
  if(i===4){ player.hp=Math.min(player.maxHp,player.hp+8); inv.apple--; HB.cd[i]={end:now+2500,dur:2500}; }
  else if(i===7){ player.hp=Math.min(player.maxHp,player.hp+6); inv.tonic--; HB.cd[i]={end:now+4000,dur:4000}; }
  else if(i===8){ inv.swift--; player.speedT=12; HB.cd[i]={end:now+1500,dur:1500}; showToast('Swift tonic: +35% speed for 12 s',1600,'use_tonic_speed'); }
  else return false;
  Feel.sfx('checkpoint'); updateHud(); return true;
}
function layoutHotbar(){
  const vw=innerWidth, vh=innerHeight;
  const S=Math.round(Math.max(46, Math.min(56, Math.min(vw/12.5, vh*0.085))));
  const hs=Math.max(12,Math.round(S*0.3)), ps=Math.max(11,Math.round(S*0.25)), is=Math.round(S*0.64);
  HB.slot=S; HB.w=9*S+8*3+10; HB.h=S+10+16+4;
  const rt=document.documentElement.style;
  rt.setProperty('--slot',S+'px'); rt.setProperty('--hb-h',HB.h+'px'); rt.setProperty('--hbw',HB.w+'px');
  const use2=S>=52||((window.devicePixelRatio||1)>=1.5);
  rt.setProperty('--atlas','url(hotbar/icons-atlas'+(use2?'@2x':'')+'.png)');
  [...$('hbHearts').children].forEach(e=>{ e.style.width=hs+'px'; e.style.height=hs+'px'; e.style.setProperty('--ats',hs+'px'); });
  [...$('hbPips').children].forEach(e=>{ e.style.width=ps+'px'; e.style.height=ps+'px'; e.style.setProperty('--ats',ps+'px'); });
  $('hbSlots').querySelectorAll('.hbs').forEach(btn=>{
    const ic=btn.querySelector('.hic'); ic.style.width=is+'px'; ic.style.height=is+'px'; ic.style.setProperty('--ats',is+'px');
    btn.querySelector('.cnt').style.fontSize=Math.max(12,Math.round(S*0.24))+'px';
  });
  const pi=$('placeIc'); if(pi){ const s=Math.round(S*0.42); pi.style.width=s+'px'; pi.style.height=s+'px'; pi.style.setProperty('--ats',s+'px'); }
  const hi=$('hitIc'); if(hi){ const s=Math.round(S*0.5); hi.style.width=s+'px'; hi.style.height=s+'px'; hi.style.setProperty('--ats',s+'px'); }
  refreshHotbar();
}
function buildHotbar(){
  $('hbHearts').innerHTML=Array.from({length:10},()=>'<i class="at hbh"></i>').join('');
  $('hbPips').innerHTML=Array.from({length:6},()=>'<i class="at hbp"></i>').join('');
  $('hbSlots').innerHTML=Array.from({length:9},(_,i)=>'<button class="hbs" type="button" data-i="'+i+'" aria-pressed="false"><i class="at hic"></i><span class="cd"></span><b class="cnt"></b><span class="key">'+(i+1)+'</span></button>').join('');
  $('hbSlots').querySelectorAll('.hbs').forEach(btn=>{
    const i=+btn.dataset.i;
    btn.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); HB.ptr={id:e.pointerId,x:e.clientX,y:e.clientY,i}; try{ btn.setPointerCapture(e.pointerId); }catch(_){} });
    btn.addEventListener('pointerup',e=>{
      const p=HB.ptr; if(!p||p.id!==e.pointerId) return; HB.ptr=null;
      const dx=e.clientX-p.x, dy=e.clientY-p.y;
      if(Math.abs(dx)>=18&&Math.abs(dx)>Math.abs(dy)){ hbSelect(HB.sel+(dx>0?-1:1)); }       // swipe the bar to cycle selection
      else if(Math.abs(dx)<14&&Math.abs(dy)<14){ if(i===HB.sel) hbActivate(i); else hbSelect(i); }
    });
    btn.addEventListener('pointercancel',()=>{ HB.ptr=null; });
    btn.addEventListener('contextmenu',e=>e.preventDefault());
  });
  HB.built=true;
  paintIcons();
  layoutHotbar();
}

/* ---------- First-person held item: a separate 2D sprite renderer (flat atlas icon, not a 3D model) ---------- */
const fpScene=new THREE.Scene();
const fpCam=new THREE.OrthographicCamera(-1,1,1,-1,0,10); fpCam.position.z=5;
const fpTex=new THREE.TextureLoader().load('hotbar/icons-atlas.png');
fpTex.magFilter=THREE.NearestFilter; fpTex.minFilter=THREE.LinearFilter; fpTex.generateMipmaps=false;
if('encoding' in fpTex) fpTex.encoding=THREE.sRGBEncoding;
const fpMat=new THREE.MeshBasicMaterial({map:fpTex,transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide,fog:false,toneMapped:false});
const fpSprite=new THREE.Mesh(new THREE.PlaneGeometry(1,1),fpMat); fpSprite.visible=false; fpScene.add(fpSprite);
const FPI={id:null,swayX:0,swayY:0,swayVX:0,swayVY:0};
const VM={}; // legacy API hook: every atlas icon has a 2D first-person sprite
function fpSetItem(id){
  if(id===FPI.id) return; FPI.id=id;
  const c=HB_ATLAS.icons[id]; if(!c){ fpSprite.visible=false; return; }
  fpSprite.visible=true;
  const cols=HB_ATLAS.meta.cols||8, rows=HB_ATLAS.meta.rows||8;
  fpTex.repeat.set(1/cols,1/rows);
  fpTex.offset.set(c[0]/cols, 1-(c[1]+1)/rows);
  fpTex.needsUpdate=true;
}
function applyHand(){ fpSetItem(hbItem(HB.sel)); }
function updateHand(dt){
  if(!player.alive||S.over){ fpSprite.visible=false; return; }
  const id=hbItem(HB.sel);
  if(id!==FPI.id) fpSetItem(id);
  const c=HB_ATLAS.icons[id]; if(!c){ fpSprite.visible=false; return; }
  fpSprite.visible=true;
  const aspect=innerWidth/innerHeight;
  fpCam.left=-aspect; fpCam.right=aspect; fpCam.top=1; fpCam.bottom=-1; fpCam.updateProjectionMatrix();
  let size=0.56*Math.min(1, Math.max(0.55, aspect/1.55));
  // keep the held item clear of the action buttons (bottom-right) and the hotbar (bottom-centre)
  let x=aspect-(200*2/innerHeight)-size*0.5, y=innerHeight<520?-0.26:-0.62, rot=-0.06;
  // walk bob
  const bob=player.onGround?Math.sin(player.walkPhase)*player.moveAmt:0;
  const bob2=player.onGround?Math.abs(Math.cos(player.walkPhase))*player.moveAmt:0;
  x+=Math.cos(player.walkPhase*0.5)*0.018*player.moveAmt;
  y+=Math.abs(bob)*0.022+bob2*0.012;
  rot+=bob*0.03;
  // landing dip
  y-=player.landT*0.09; rot-=player.landT*0.18;
  // look sway (small spring, driven by drag deltas)
  FPI.swayVX+=(-FPI.swayX*90-FPI.swayVX*14)*dt; FPI.swayX+=FPI.swayVX*dt;
  FPI.swayVY+=(-FPI.swayY*90-FPI.swayVY*14)*dt; FPI.swayY+=FPI.swayVY*dt;
  x+=Math.max(-0.14,Math.min(0.14,FPI.swayX*0.05)); y+=Math.max(-0.1,Math.min(0.1,FPI.swayY*0.04)); rot+=Math.max(-0.25,Math.min(0.25,FPI.swayX*0.12));
  // hurt shake
  if(player.hurtT>0){ x+=Math.sin(S.time*70)*0.03*player.hurtT; y+=Math.cos(S.time*55)*0.025*player.hurtT; }
  // sprint: lower and tilt back
  y-=player.sprint*0.06; rot+=player.sprint*0.1;
  // item swap drop-in
  if(player.swapT>0){ const sw=player.swapT; y-=0.22*sw; rot+=0.35*sw; }
  // attack swing: anticipation -> strike -> recovery (same clock as the hit logic)
  const a=player.atk;
  if(a){
    const w=a.hitAt/a.dur, u=a.t/a.dur;
    if(a.profile.ranged){
      if(u<w){ const k=u/w; x+=0.07*k; y+=0.04*k; rot+=0.22*k; size*=1+0.05*k; }
      else { const k=Math.min(1,(u-w)/0.3), e=1-Math.pow(1-k,3); x+=0.07*(1-e)-0.04*e; y+=0.04*(1-e); rot+=0.22*(1-e)-0.12*e; size*=1+0.05*(1-e); }
    } else if(u<w){
      const k=u/w; rot+=0.62*k; x+=0.1*k; y+=0.07*k; size*=1-0.05*k;                 // anticipation: pull the blade back
    } else if(u<w+0.3){
      const k=(u-w)/0.3, e=k*k*(3-2*k); rot+=0.62-1.95*e; x+=0.1-0.46*e; y+=0.07-0.2*e; size*=1-0.05+0.1*e; // strike
    } else {
      const k=Math.min(1,(u-w-0.3)/(1-w-0.3)), e=1-Math.pow(1-k,2); rot+=-1.33*(1-e); x+=-0.36*(1-e); y+=-0.13*(1-e); size*=1.05-0.05*e; // recovery
    }
    if(!a.target) rot+=Math.sin(Math.min(1,u)*Math.PI)*-0.08;   // lighter whiff
  }
  fpSprite.scale.set(size,size,1);
  fpSprite.position.set(x,y,0);
  fpSprite.rotation.z=rot;
}
buildHotbar();
applyHand();

/* ---------- World mesh ---------- */
function hash3(x,y,z){ const s=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453; return s-Math.floor(s); }
const tintCache={};
function tintRGB(hex){ let v=tintCache[hex]; if(!v){ const c=new THREE.Color(hex); v=[c.r,c.g,c.b]; tintCache[hex]=v; } return v; }
function buildWorldMesh(){
  const rows=W.blocks;
  blockMap=new Map();
  for(let i=0;i<rows.length;i+=4) blockMap.set(rows[i]+','+rows[i+1]+','+rows[i+2], rows[i+3]);
  for(const k in keyDefs){ const d=keyDefs[k]; if(d[5]==='cut'||d[5]==='cross'){ cutTex.add(d[0]); cutTex.add(d[1]); cutTex.add(d[2]); } if(d[5]==='cross'){ dblTex.add(d[0]); dblTex.add(d[1]); dblTex.add(d[2]); } }
  for(const k in keyDefs){ if(k==='grass'){ cutTex.delete('dirt'); } }
  const G=new Map();
  function grp(tex){ let g=G.get(tex); if(!g){ g={p:[],u:[],n:[],c:[],i:[],n4:0}; G.set(tex,g); } return g; }
  function quad(g, v, n, uv, col){
    for(let k=0;k<4;k++){
      g.p.push(v[k][0],v[k][1],v[k][2]); g.u.push(uv[k][0],uv[k][1]); g.n.push(n[0],n[1],n[2]);
      g.c.push(col[k][0],col[k][1],col[k][2]);
    }
    g.i.push(g.n4,g.n4+1,g.n4+2,g.n4,g.n4+2,g.n4+3); g.n4+=4;
  }
  function box(tex, x0,y0,z0, x1,y1,z1, def, vary){
    for(let f=0;f<6;f++){
      const F=FACE[f];
      const t= f===2?def[0] : f===3?def[2] : def[1];
      const th= f===2?def[3] : f===3?(def[2]===def[0]?def[3]:'#ffffff') : def[4];
      const g=grp(t); const tr=tintRGB(th);
      const vs=[]; const cs=[];
      for(let k=0;k<4;k++){
        const p=F.v[k];
        vs.push([p[0]?x1:x0, p[1]?y1:y0, p[2]?z1:z0]);
        let sh; if(f===2) sh=1.04; else if(f===3) sh=0.55; else sh=(p[1]>0.5?0.95:0.77);
        const m=Math.min(1.25, sh*vary); cs.push([tr[0]*m,tr[1]*m,tr[2]*m]);
      }
      quad(g, vs, F.d, FUV, cs);
    }
  }
  function cross(tex, x,y,z, def, vary){
    const g=grp(tex); const tr=tintRGB(def[4]);
    const planes=[[[0.12,0.12],[0.88,0.88]],[[0.88,0.12],[0.12,0.88]]];
    for(const pl of planes){
      const a=pl[0], b=pl[1];
      const vs=[[x+a[0],y,z+a[1]],[x+b[0],y,z+b[1]],[x+b[0],y+1,z+b[1]],[x+a[0],y+1,z+a[1]]];
      const cs=[]; for(let k=0;k<4;k++) cs.push([tr[0]*vary*0.95,tr[1]*vary*0.95,tr[2]*vary*0.95]);
      quad(g, vs, [0,1,0], FUV, cs);
    }
  }
  for(let i=0;i<rows.length;i+=4){
    const x=rows[i],y=rows[i+1],z=rows[i+2],ki=rows[i+3];
    const key=pal[ki]; const def=keyDefs[key]; const mode=def[5];
    const vary=0.94+0.09*hash3(x,y,z);
    if(mode==='cube'||mode==='cut'){
      const same='cube'||'';
      for(let f=0;f<6;f++){
        const F=FACE[f];
        const nb=blockMap.get((x+F.d[0])+','+(y+F.d[1])+','+(z+F.d[2]));
        if(nb!==undefined){
          const nd=keyDefs[pal[nb]]; const nm=nd[5];
          if(mode==='cube' && nm==='cube') continue;
          if(mode==='cut' && nm==='cube') continue;
          if(mode==='cut' && nm==='cut' && pal[nb]===key) continue;
        }
        const t= f===2?def[0] : f===3?def[2] : def[1];
        const th= f===2?def[3] : f===3?(def[2]===def[0]?def[3]:'#ffffff') : def[4];
        const g=grp(t); const tr=tintRGB(th); const vs=[]; const cs=[];
        for(let k=0;k<4;k++){
          const p=F.v[k];
          vs.push([x+p[0], y+p[1], z+p[2]]);
          let sh; if(f===2) sh=1.04; else if(f===3) sh=0.55; else sh=(p[1]>0.5?0.95:0.77);
          const m=Math.min(1.25, sh*vary); cs.push([tr[0]*m,tr[1]*m,tr[2]*m]);
        }
        quad(g, vs, F.d, FUV, cs);
      }
    } else if(mode==='cross'){
      cross(def[0], x,y,z, def, vary);
    } else if(mode==='post'){
      const w=key==='wall_cobble'?0.5:0.24, h=0.18+0.98; // post + rail height
      const c=0.5, hw=w/2;
      box(def[1], x+c-hw, y, z+c-hw, x+c+hw, y+1, z+c+hw, def, vary);
      // top rail for fences
      if(w<0.4){
        box(def[1], x+c-hw, y+0.78, z, x+c+hw, y+0.96, z+1, def, vary);
        box(def[1], x, y+0.78, z+c-hw, x+1, y+0.96, z+c+hw, def, vary);
      }
    }
  }
  const group=new THREE.Group();
  G.forEach((g,tex)=>{
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(g.p,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(g.u,2));
    geo.setAttribute('normal',new THREE.Float32BufferAttribute(g.n,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(g.c,3));
    geo.setIndex(g.i);
    const mesh=new THREE.Mesh(geo,getCutMat(tex));
    mesh.frustumCulled=false;
    group.add(mesh);
  });
  scene.add(group);
  // collision
  for(let i=0;i<rows.length;i+=4){
    const x=rows[i],y=rows[i+1],z=rows[i+2],ki=rows[i+3];
    const key=pal[ki]; const mode=keyDefs[key][5];
    if(mode==='cube' || (mode==='cut' && key!=='water')) solidSet.add(x+','+y+','+z);
  }
}
function solidAt(x,y,z){ return solidSet.has(x+','+y+','+z); }

/* ---------- Beds ---------- */
function buildBeds(){
  for(const team of ['blue','red','green','yellow']){
    const cells=(W.beds&&W.beds[team])||[];
    const g=new THREE.Group(); let sx=0,sz=0,sy=0;
    for(const c of cells){
      const x=c[0],y=c[1],z=c[2],head=c[3];
      const mat=t=>dynMat(t);
      const top=mat(team+'_bed_'+(head?'head':'feet')+'_top');
      const side=mat(team+'_bed_'+(head?'head':'feet')+'_side');
      const end=mat(team+'_bed_'+(head?'head':'feet')+'_end');
      const wood=mat('planks_oak');
      const m=new THREE.Mesh(new THREE.BoxGeometry(1,0.5625,1),[side,side,top,wood,end,end]);
      m.position.set(x+0.5,y+0.28125,z+0.5); g.add(m);
      solidSet.add(x+','+y+','+z);
      sx+=x+0.5; sz+=z+0.5; sy+=y;
    }
    scene.add(g);
    const n=Math.max(1,cells.length);
    beds[team]={group:g};
    teamState[team]={team,bedAlive:cells.length>0&&team!=='__',prog:0,center:[sx/n,sz/n],cells:cells.slice()};
  }
  blueBedCenter=teamState.blue.center;
  teamState.blue.bedAlive=true; teamState.red.bedAlive=true; teamState.green.bedAlive=true; teamState.yellow.bedAlive=true;
}
function breakBed(team){
  const st=teamState[team]; if(!st||!st.bedAlive) return;
  st.bedAlive=false; st.prog=0;
  if(beds[team]&&beds[team].group) beds[team].group.visible=false;
  for(const c of st.cells) solidSet.delete(c[0]+','+c[1]+','+c[2]);
  Feel.sfx('checkpoint'); if(navigator.vibrate) Feel.haptic('checkpoint');
  if(team==='blue'){ showToast('Your bed was destroyed. You cannot respawn now.',3200,'bed_blue'); }
  else { S.bedsBroken++; showToast(TEAMS[team].name+' bed destroyed!',2600,'bed_'+team); const b=bots.find(x=>x.team===team); if(b&&!b.alive&&!b.eliminated) eliminateBot(b); }
  updateHud(); checkEnd();
}

/* ---------- Dynamic blocks (manual placement + bot bridges) ---------- */
const unitBoxGeo=new THREE.BoxGeometry(1,1,1);
const dynBlocks=new Map();
let glassDynMat=null;
function dynBlockMat(tex){
  if(tex==='glass_light_blue'){ if(!glassDynMat) glassDynMat=new THREE.MeshLambertMaterial({map:getTex(tex),transparent:true,opacity:0.55,depthWrite:false}); return glassDynMat; }
  return dynMat(tex);
}
function addDynamicBlock(x,y,z,tex){
  const k=x+','+y+','+z; if(solidSet.has(k)) return false;
  solidSet.add(k);
  const m=new THREE.Mesh(unitBoxGeo,dynBlockMat(tex)); m.position.set(x+0.5,y+0.5,z+0.5); scene.add(m);
  dynBlocks.set(k,m);
  if(walk){ const ix=x-walk.x0, iz=z-walk.z0; if(ix>=0&&ix<walk.w&&iz>=0&&iz<walk.d){ const idx=iz*walk.w+ix; if(walk.data[idx]<y+1) walk.data[idx]=y+1; } }
  return true;
}
function addBridge(x,y,z,team){ return addDynamicBlock(x,y,z,TEAMS[team].tex); }

/* ---------- Cheap ray tests (voxel DDA + AABB slabs) ---------- */
const _rv={hit:false,x:0,y:0,z:0,nx:0,ny:0,nz:0,d:0};
function rayVoxelCell(ox,oy,oz,dx,dy,dz,maxD){
  _rv.hit=false;
  let x=Math.floor(ox), y=Math.floor(oy), z=Math.floor(oz);
  const sx=dx>0?1:-1, sy=dy>0?1:-1, sz=dz>0?1:-1;
  const tdx=dx!==0?Math.abs(1/dx):1e30, tdy=dy!==0?Math.abs(1/dy):1e30, tdz=dz!==0?Math.abs(1/dz):1e30;
  let tmx=dx!==0?((dx>0?x+1-ox:ox-x)*tdx):1e30, tmy=dy!==0?((dy>0?y+1-oy:oy-y)*tdy):1e30, tmz=dz!==0?((dz>0?z+1-oz:oz-z)*tdz):1e30;
  let nx=0,ny=0,nz=0,t=0;
  if(solidAt(x,y,z)) return false;
  for(let i=0;i<96;i++){
    if(tmx<tmy){ if(tmx<tmz){ t=tmx; x+=sx; tmx+=tdx; nx=-sx; ny=0; nz=0; } else { t=tmz; z+=sz; tmz+=tdz; nx=0; ny=0; nz=-sz; } }
    else { if(tmy<tmz){ t=tmy; y+=sy; tmy+=tdy; nx=0; ny=-sy; nz=0; } else { t=tmz; z+=sz; tmz+=tdz; nx=0; ny=0; nz=-sz; } }
    if(t>maxD) return false;
    if(solidAt(x,y,z)){ _rv.hit=true; _rv.x=x; _rv.y=y; _rv.z=z; _rv.nx=nx; _rv.ny=ny; _rv.nz=nz; _rv.d=t; return true; }
  }
  return false;
}
function losClear(ax,ay,az,bx,by,bz){
  const dx=bx-ax, dy=by-ay, dz=bz-az, d=Math.hypot(dx,dy,dz); if(d<0.05) return true;
  return !rayVoxelCell(ax,ay,az,dx/d,dy/d,dz/d,d-0.12);
}
function rayAABB(ox,oy,oz,dx,dy,dz,minx,miny,minz,maxx,maxy,maxz,maxD){
  let t0=0,t1=maxD;
  if(Math.abs(dx)<1e-9){ if(ox<minx||ox>maxx) return -1; } else { let a=(minx-ox)/dx,b=(maxx-ox)/dx; if(a>b){const q=a;a=b;b=q;} if(a>t0)t0=a; if(b<t1)t1=b; if(t0>t1) return -1; }
  if(Math.abs(dy)<1e-9){ if(oy<miny||oy>maxy) return -1; } else { let a=(miny-oy)/dy,b=(maxy-oy)/dy; if(a>b){const q=a;a=b;b=q;} if(a>t0)t0=a; if(b<t1)t1=b; if(t0>t1) return -1; }
  if(Math.abs(dz)<1e-9){ if(oz<minz||oz>maxz) return -1; } else { let a=(minz-oz)/dz,b=(maxz-oz)/dz; if(a>b){const q=a;a=b;b=q;} if(a>t0)t0=a; if(b<t1)t1=b; if(t0>t1) return -1; }
  return t0<=maxD?t0:-1;
}
function raycastBots(ox,oy,oz,dx,dy,dz,maxD){
  let best=null, bd=maxD;
  for(const b of bots){
    if(!b.alive||b.eliminated) continue;
    const t=rayAABB(ox,oy,oz,dx,dy,dz,b.x-0.38,b.y-0.02,b.z-0.38,b.x+0.38,b.y+1.95,b.z+0.38,bd);
    if(t>=0&&t<bd){ bd=t; best=b; }
  }
  if(!best) return null;
  return {bot:best,d:bd,hx:ox+dx*bd,hy:oy+dy*bd,hz:oz+dz*bd};
}
function raycastMerchants(ox,oy,oz,dx,dy,dz,maxD){
  let best=null, bd=maxD;
  for(const m of merchants){
    const t=rayAABB(ox,oy,oz,dx,dy,dz,m.x-0.45,m.y-0.02,m.z-0.45,m.x+0.45,m.y+2.15,m.z+0.45,bd);
    if(t>=0&&t<bd){ bd=t; best=m; }
  }
  return best?{m:best,d:bd}:null;
}
function angLerp(a,b,k){ let d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI; return a+d*k; }

/* ---------- Walk grid + A* ---------- */
function gridAt(x,z){ if(!walk) return 0; const ix=x-walk.x0, iz=z-walk.z0; if(ix<0||ix>=walk.w||iz<0||iz>=walk.d) return 0; return walk.data[iz*walk.w+ix]; }
function standYAt(x,z){ const g=gridAt(x,z); return g>0?g:0; }
function buildWalk(){
  const X0=-100,Z0=-102,Wd=221,Dd=221; const data=new Int16Array(Wd*Dd);
  for(let z=0;z<Dd;z++) for(let x=0;x<Wd;x++){
    const wx=X0+x, wz=Z0+z; let sy=0, any=false;
    for(let y=78;y>=68;y--){ if(solidAt(wx,y,wz)){ any=true; if(!solidAt(wx,y+1,wz)&&!solidAt(wx,y+2,wz)&&!solidAt(wx,y+3,wz)) sy=y+1; break; } }
    if(!any){ for(let y=64;y<=86;y++){ if(solidAt(wx,y,wz)){ any=true; break; } } }
    data[z*Wd+x]= sy>0 ? sy : (any ? 0 : -1);
  }
  walk={x0:X0,z0:Z0,w:Wd,d:Dd,data};
}
function nearestWalk(px,pz,maxR){
  const cx=Math.floor(px), cz=Math.floor(pz); let best=null, bd=1e9;
  for(let r=0;r<=maxR;r++){
    for(let dz=-r;dz<=r;dz++) for(let dx=-r;dx<=r;dx++){
      if(Math.max(Math.abs(dx),Math.abs(dz))!==r) continue;
      const x=cx+dx, z=cz+dz; if(standYAt(x,z)>0){ const d=(x+0.5-px)*(x+0.5-px)+(z+0.5-pz)*(z+0.5-pz); if(d<bd){ bd=d; best=[x,z]; } }
    }
    if(best) break;
  }
  return best;
}
let pfG=null,pfCame=null,pfStamp=null,pfClosed=null,pfHeapF=null,pfHeapI=null,pfGen=0;
function findPath(sx,sz,tx,tz){
  const w=walk.w,d=walk.d,data=walk.data,x0=walk.x0,z0=walk.z0,n=w*d;
  if(!pfG||pfG.length!==n){ pfG=new Float32Array(n); pfCame=new Int32Array(n); pfStamp=new Int32Array(n); pfClosed=new Int32Array(n); pfHeapF=new Float32Array(n*2); pfHeapI=new Int32Array(n*2); pfGen=0; }
  pfGen++; const gen=pfGen, cap=n*2;
  const si=(sz-z0)*w+(sx-x0), gi=(tz-z0)*w+(tx-x0);
  if(si<0||si>=n||gi<0||gi>=n) return null;
  if(data[gi]===0) return null;
  let hn=0;
  const push=(f,i)=>{ if(hn>=cap) return; let c=hn++; pfHeapF[c]=f; pfHeapI[c]=i; while(c>0){ const p=(c-1)>>1; if(pfHeapF[p]<=pfHeapF[c]) break; const tf=pfHeapF[p],ti=pfHeapI[p]; pfHeapF[p]=pfHeapF[c]; pfHeapI[p]=pfHeapI[c]; pfHeapF[c]=tf; pfHeapI[c]=ti; c=p; } };
  const pop=()=>{ const ti=pfHeapI[0]; hn--; if(hn){ pfHeapF[0]=pfHeapF[hn]; pfHeapI[0]=pfHeapI[hn]; let p=0; for(;;){ const l=2*p+1,r=l+1; let m=p; if(l<hn&&pfHeapF[l]<pfHeapF[m]) m=l; if(r<hn&&pfHeapF[r]<pfHeapF[m]) m=r; if(m===p) break; const tf=pfHeapF[p],tj=pfHeapI[p]; pfHeapF[p]=pfHeapF[m]; pfHeapI[p]=pfHeapI[m]; pfHeapF[m]=tf; pfHeapI[m]=tj; p=m; } } return ti; };
  const heur=i=>{ const x=(i%w)+x0, z=Math.floor(i/w)+z0; return Math.abs(x-tx)+Math.abs(z-tz); };
  pfG[si]=0; pfStamp[si]=gen; pfCame[si]=-1; push(heur(si),si);
  while(hn){
    const cur=pop(); if(pfClosed[cur]===gen) continue; pfClosed[cur]=gen;
    if(cur===gi) break;
    const cx=cur%w, cz=Math.floor(cur/w), cv=data[cur];
    for(let q=0;q<4;q++){
      const nx=cx+DIRS[q][0], nz=cz+DIRS[q][1]; if(nx<0||nx>=w||nz<0||nz>=d) continue;
      const ni=nz*w+nx; if(pfClosed[ni]===gen) continue;
      const nv=data[ni]; if(nv===0) continue;
      let cost;
      if(nv===-1) cost=2.6;
      else if(cv>0){ const dy=Math.abs(nv-cv); if(dy>1) continue; cost=1+dy*0.5; }
      else cost=1.5;
      const ng=pfG[cur]+cost;
      if(pfStamp[ni]!==gen||ng<pfG[ni]){ pfStamp[ni]=gen; pfG[ni]=ng; pfCame[ni]=cur; push(ng+heur(ni),ni); }
    }
  }
  if(gi!==si && pfStamp[gi]!==gen) return null;
  const out=[]; let c=gi, guard=0;
  while(c!==-1 && guard++<30000){ out.push([(c%w)+x0, Math.floor(c/w)+z0]); if(c===si) break; c=pfCame[c]; }
  out.reverse(); return out;
}

/* ---------- Bots ---------- */
let legGeo=null,armGeo=null,bodyGeo=null,headGeo=null;
function makeBot(team){
  const cfg=BOT_CFG[team]; const cell=nearestWalk(cfg.spawn[0],cfg.spawn[1],8)||cfg.spawn;
  const wool=dynMat(TEAMS[team].tex).clone();
  const dark=new THREE.MeshLambertMaterial({color:0x27303a});
  const skin=new THREE.MeshLambertMaterial({color:0xE7B98B});
  const bladeMat=new THREE.MeshLambertMaterial({color:0xd9dee4});
  const gripMat=new THREE.MeshLambertMaterial({color:0x5a3a28});
  const b={team,label:TEAMS[team].name+' Bot',x:cell[0]+0.5,y:standYAt(cell[0],cell[1]),z:cell[1]+0.5,yaw:0,tyaw:0,hp:20,maxHp:20,alive:true,eliminated:false,respawnT:0,state:'farm',mode:'farm',farmT:cfg.farm,age:0,sword:false,armor:false,swordAt:cfg.swordAt,armorAt:cfg.armorAt,speed:3.6,path:null,pathI:0,pathGoal:null,thinkT:Math.random()*0.25,target:null,atkCd:0,wind:0,strikeT:0,breakT:0,phase:0,action:0,hurtT:0,stagger:0,kx:0,kz:0,phaseStop:0,moveAmt:0,spawnCell:cell,mesh:null,labelCanvas:null,labelTex:null,parts:{},mats:{wool,dark,skin,bladeMat,gripMat}};
  if(!legGeo){
    legGeo=new THREE.BoxGeometry(0.24,0.72,0.26); legGeo.translate(0,-0.36,0);
    armGeo=new THREE.BoxGeometry(0.18,0.66,0.2); armGeo.translate(0,-0.33,0);
    bodyGeo=new THREE.BoxGeometry(0.52,0.66,0.3);
    headGeo=new THREE.BoxGeometry(0.46,0.46,0.46);
  }
  const g=new THREE.Group();
  const legL=new THREE.Mesh(legGeo,dark); legL.position.set(-0.13,0.72,0);
  const legR=new THREE.Mesh(legGeo,dark); legR.position.set(0.13,0.72,0);
  const body=new THREE.Mesh(bodyGeo,wool); body.position.set(0,1.05,0);
  const armL=new THREE.Mesh(armGeo,wool); armL.position.set(-0.35,1.36,0);
  const armR=new THREE.Mesh(armGeo,wool); armR.position.set(0.35,1.36,0);
  const head=new THREE.Mesh(headGeo,wool); head.position.set(0,1.62,0);
  const face=new THREE.Mesh(new THREE.BoxGeometry(0.32,0.16,0.02),skin); face.position.set(0,1.62,0.235);
  g.add(legL,legR,body,armL,armR,head,face);
  // sword in the right hand, shown once the bot "buys" it
  const sword=new THREE.Group();
  const sb=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.62,0.03),bladeMat); sb.position.y=0.3; sword.add(sb);
  const sg=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.06,0.07),gripMat); sg.position.y=0; sword.add(sg);
  const sh=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.18,0.06),gripMat); sh.position.y=-0.1; sword.add(sh);
  sword.position.set(0,-0.6,0.04); sword.rotation.x=0.4; sword.visible=false; armR.add(sword);
  const cv=document.createElement('canvas'); cv.width=256; cv.height=88;
  const tex=new THREE.CanvasTexture(cv); tex.minFilter=THREE.LinearFilter; tex.magFilter=THREE.LinearFilter;
  const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false})); spr.scale.set(1.9,0.66,1); spr.position.set(0,2.32,0); g.add(spr);
  scene.add(g);
  b.mesh=g; b.parts={legL,legR,armL,armR,sword}; b.labelCanvas=cv; b.labelTex=tex;
  b.yaw=b.tyaw=Math.atan2(CENTER_POS[0]-b.x, CENTER_POS[1]-b.z);
  g.position.set(b.x,b.y,b.z); g.rotation.y=b.yaw;
  drawLabel(b); bots.push(b); return b;
}
function drawLabel(b){
  const cv=b.labelCanvas, ctx=cv.getContext('2d'); ctx.clearRect(0,0,256,88);
  ctx.fillStyle='rgba(10,16,20,.66)'; ctx.fillRect(20,2,216,36);
  ctx.font='bold 27px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillStyle=TEAMS[b.team].css; ctx.fillText(b.label,128,21);
  ctx.fillStyle='rgba(10,16,20,.75)'; ctx.fillRect(34,48,188,18);
  const p=Math.max(0,Math.min(1,b.hp/b.maxHp));
  ctx.fillStyle=p>0.5?'#6ee07a':p>0.25?'#ffcc4d':'#ff5d5d'; ctx.fillRect(37,51,182*p,12);
  b.labelTex.needsUpdate=true;
}
function botThink(b){
  const pAlive=player.alive&&!S.over;
  const dist=Math.hypot(player.x-b.x, player.z-b.z);
  const sees=pAlive&&dist<15&&losClear(b.x,b.y+1.55,b.z,player.x,player.y+1.4,player.z);
  if(b.state==='farm'){
    if(sees&&dist<9){ b.state='chase'; }
    else { b.path=null; b.pathGoal=null; return; }
  }
  let mode=null, goal=null;
  if(sees || (pAlive && dist<4.5)){ mode='player'; goal=nearestWalk(player.x,player.z,6)||[Math.floor(player.x),Math.floor(player.z)]; }
  else if(teamState.blue.bedAlive && nextBedCell){ mode='bed'; goal=nextBedCell; }
  else if(pAlive){ mode='player'; goal=nearestWalk(player.x,player.z,6)||[Math.floor(player.x),Math.floor(player.z)]; }
  b.mode=mode||'bed';
  if(!goal){ b.path=null; return; }
  const keep=b.path&&b.pathGoal&&b.pathGoal[0]===goal[0]&&b.pathGoal[1]===goal[1]&&b.pathI<b.path.length;
  if(keep){ b.state=b.mode==='player'?(dist<BOT_REACH+0.5?'attack':'chase'):'bed'; return; }
  const sx=Math.floor(b.x), sz=Math.floor(b.z);
  let path=findPath(sx,sz,goal[0],goal[1]);
  if(!path){ const sc=nearestWalk(b.x,b.z,3); if(sc) path=findPath(sc[0],sc[1],goal[0],goal[1]); }
  if(path&&path.length>1){ b.path=path.slice(1); b.pathI=0; b.pathGoal=goal; } else { b.path=null; b.pathI=0; b.pathGoal=goal; }
  b.state=b.mode==='player'?(dist<BOT_REACH+0.5?'attack':'chase'):'bed';
}
function setBotHurtFx(b){
  const e=Math.max(0,Math.min(1,b.hurtT/0.3))*0.95;
  b.mats.wool.emissive.setRGB(e,e*0.16,e*0.1); b.mats.dark.emissive.setRGB(e,e*0.16,e*0.1); b.mats.skin.emissive.setRGB(e,e*0.16,e*0.1);
}
function respawnBot(b){
  const [cx,cz]=b.spawnCell;
  b.x=cx+0.5; b.z=cz+0.5; b.y=standYAt(cx,cz); b.hp=b.maxHp; b.alive=true; b.eliminated=false; b.mesh.visible=true;
  b.path=null; b.pathI=0; b.pathGoal=null; b.thinkT=0; b.breakT=0; b.target=null; b.mode='farm'; b.state='attack'; b.phase=0; b.atkCd=0;
  b.wind=0; b.strikeT=0; b.hurtT=0; b.stagger=0; b.kx=0; b.kz=0; b.moveAmt=0;
  b.yaw=b.tyaw=Math.atan2(CENTER_POS[0]-b.x, CENTER_POS[1]-b.z);
  setBotHurtFx(b); drawLabel(b);
}
function eliminateBot(b){
  if(b.eliminated) return;
  b.eliminated=true; b.alive=false; b.mesh.visible=false;
  showToast(TEAMS[b.team].name+' team eliminated!',2600,'bed_'+b.team);
  updateHud(); checkEnd();
}
function botDown(b){
  b.alive=false; b.mesh.visible=false; b.path=null; b.pathI=0; b.pathGoal=null; b.breakT=0; b.wind=0; b.atkCd=0;
  Feel.sfx('splash');
  if(teamState[b.team].bedAlive){ b.respawnT=5; b.state='attack'; showToast(TEAMS[b.team].name+' bot is down. Back in 5s.',2200); updateHud(); }
  else eliminateBot(b);
}
function damagePlayer(b){
  if(!player.alive||S.over) return;
  let dmg=(b.sword?4:3)*ARMOR_MUL[player.armorLvl]; if(player.skinT>0) dmg*=0.6;
  player.hp-=dmg; flashHurt(); player.hurtT=0.35;
  const dx=player.x-b.x, dz=player.z-b.z, d=Math.hypot(dx,dz)||1; player.vx+=dx/d*4.5; player.vz+=dz/d*4.5;
  spawnDmg(player.x,player.y+1.9,player.z,'-'+Math.round(dmg),'hurt');
  Feel.sfx('land'); if(navigator.vibrate) Feel.haptic('splash');
  if(player.hp<=0){ player.hp=0; playerDown(); }
  updateHud();
}
function updateBot(b,dt){
  if(!b.alive){
    if(b.eliminated) return;
    b.respawnT-=dt; if(b.respawnT<=0) respawnBot(b); return;
  }
  b.age+=dt; b.action=Math.max(0,b.action-dt*3.2); b.atkCd-=dt;
  if(b.hurtT>0){ b.hurtT=Math.max(0,b.hurtT-dt); setBotHurtFx(b); }
  if(b.strikeT>0) b.strikeT=Math.max(0,b.strikeT-dt*5);
  if(!b.sword&&b.age>b.swordAt){ b.sword=true; b.parts.sword.visible=true; }
  if(!b.armor&&b.age>b.armorAt){ b.armor=true; }
  // knockback: move only into free space that still has a floor under it (slide along an obstacle)
  if(Math.abs(b.kx)>0.01||Math.abs(b.kz)>0.01){
    const fy=Math.floor(b.y-0.5), by1=Math.floor(b.y+0.3), by2=Math.floor(b.y+1.1);
    const free=(nx,nz)=>!solidAt(Math.floor(nx-0.28),by1,Math.floor(nz-0.28))&&!solidAt(Math.floor(nx+0.28),by1,Math.floor(nz+0.28))&&!solidAt(Math.floor(nx-0.28),by2,Math.floor(nz-0.28))&&!solidAt(Math.floor(nx+0.28),by2,Math.floor(nz+0.28))&&solidAt(Math.floor(nx),fy,Math.floor(nz));
    const nx=b.x+b.kx*dt, nz=b.z+b.kz*dt;
    if(free(nx,nz)){ b.x=nx; b.z=nz; }
    else if(free(nx,b.z)){ b.x=nx; b.kz=0; }
    else if(free(b.x,nz)){ b.z=nz; b.kx=0; }
    else { b.kx=0; b.kz=0; }
    const f=Math.exp(-dt*9); b.kx*=f; b.kz*=f;
  }
  if(b.stagger>0) b.stagger-=dt;
  const pAlive=player.alive&&!S.over;
  const dx=player.x-b.x, dz=player.z-b.z, dist=Math.hypot(dx,dz);
  let moving=false;
  if(b.state==='farm'){
    b.farmT-=dt;
    if(b.farmT<=0){ b.state='chase'; b.thinkT=0; showToast(TEAMS[b.team].name+' bot is coming for your bed!',2200); }
    else if(pAlive&&dist<9&&losClear(b.x,b.y+1.55,b.z,player.x,player.y+1.4,player.z)){ b.state='chase'; b.thinkT=0; }
  }
  if(b.state!=='farm' && b.stagger<=0){
    b.thinkT-=dt; if(b.thinkT<=0){ b.thinkT=0.28+Math.random()*0.1; botThink(b); }
    // attack decision: nearby player + inside reach + line of sight + cooldown
    if(pAlive && b.mode==='player' && b.atkCd<=0 && b.wind<=0 && dist<BOT_REACH+0.25 && Math.abs(player.y-b.y)<1.8 && losClear(b.x,b.y+1.35,b.z,player.x,player.y+1.2,player.z)){
      b.wind=0.26; b.atkCd=1.0+Math.random()*0.25; b.action=1;
    }
    // bed breaking
    if(b.mode==='bed'&&teamState.blue.bedAlive&&blueBedCenter&&Math.hypot(blueBedCenter[0]-b.x,blueBedCenter[1]-b.z)<3.6&&Math.abs(b.y-76)<3){
      b.breakT+=dt; if(b.breakT>=8){ b.breakT=0; breakBed('blue'); }
    } else if(b.breakT>0){ b.breakT=Math.max(0,b.breakT-dt*0.6); }
    // follow path
    if(b.path&&b.pathI<b.path.length){
      if(b.mode==='player'&&dist<1.9){ b.tyaw=Math.atan2(dx,dz); }
      else {
        const [cx,cz]=b.path[b.pathI]; const tx=cx+0.5, tz=cz+0.5;
        const px=tx-b.x, pz=tz-b.z, d=Math.hypot(px,pz);
        const gv=gridAt(cx,cz); let floor=b.y;
        if(gv>0) floor=gv;
        else if(gv===-1){ const by=Math.round(b.y)-1; if(!solidAt(cx,by,cz)){ addBridge(cx,by,cz,b.team); floor=by+1; } }   // bots build their own bridge (player never auto-bridges)
        const step=b.speed*dt;
        if(d<=Math.max(0.08,step)){ b.x=tx; b.z=tz; b.pathI++; }
        else { b.x+=px/d*step; b.z+=pz/d*step; b.tyaw=Math.atan2(px,pz); }
        b.y+=Math.max(-8*dt,Math.min(8*dt,floor-b.y)); moving=true;
      }
    } else if(b.mode==='player'&&pAlive){
      b.tyaw=Math.atan2(dx,dz);
      if(dist>2.0&&dist<12&&losClear(b.x,b.y+1.35,b.z,player.x,player.y+1.2,player.z)){
        const step=Math.min(dist-1.8,b.speed*dt);
        if(step>0){ const nx=b.x+dx/dist*step, nz=b.z+dz/dist*step, gy=gridAt(nx,nz); if(gy>0&&Math.abs(gy-b.y)<1.6){ b.x=nx; b.z=nz; b.y+=(gy-b.y)*Math.min(1,dt*12); moving=true; } }
      }
    }
  }
  // attack windup resolves at the strike moment (same clock as the arm animation)
  if(b.wind>0){
    b.wind-=dt;
    if(b.wind<=0){
      b.wind=0; b.strikeT=1;
      if(pAlive && Math.hypot(player.x-b.x,player.z-b.z)<BOT_REACH+0.6 && Math.abs(player.y-b.y)<1.9 && losClear(b.x,b.y+1.35,b.z,player.x,player.y+1.2,player.z)) damagePlayer(b);
    }
  }
  // react to incoming attacks: face the attacker and hold still while staggered
  if(b.stagger>0||b.hurtT>0) b.tyaw=Math.atan2(player.x-b.x,player.z-b.z);
  b.yaw=angLerp(b.yaw,b.tyaw,Math.min(1,dt*11));
  if(moving) b.phase+=dt*9;
  const tgt=moving?1:0; b.moveAmt+=(tgt-b.moveAmt)*Math.min(1,dt*10);
  const sw=Math.sin(b.phase)*0.62*b.moveAmt;
  const g=b.mesh; g.position.set(b.x,b.y+Math.sin(b.age*2.1)*0.012*(1-b.moveAmt),b.z); g.rotation.y=b.yaw;
  const windF=Math.max(0,Math.min(1,b.wind/0.26));
  const hurt=Math.max(0,Math.min(1,b.hurtT/0.3));
  g.rotation.x=-hurt*0.24; g.rotation.z=Math.sin(b.age*40)*0.05*hurt;
  b.parts.legL.rotation.x=sw; b.parts.legR.rotation.x=-sw;
  b.parts.armL.rotation.x=-sw*0.8+windF*0.4;
  b.parts.armR.rotation.x=sw*0.8-windF*2.2-b.strikeT*1.4-hurt*0.8;
}
function updateBots(dt){ for(const b of bots) updateBot(b,dt); }

/* ---------- Merchant NPCs (one at every team base; blocky model, idle animation, interaction area) ---------- */
function makeMerchant(team,x,z,yaw,label){
  const col=team==='blue'?0x2f6fd0:team==='red'?0xa83a3a:team==='green'?0x3a9a4a:0xb08a2a;
  const mats={robe:new THREE.MeshLambertMaterial({color:col}),dark:new THREE.MeshLambertMaterial({color:0x1d2a30}),skin:new THREE.MeshLambertMaterial({color:0xE7B98B}),gold:new THREE.MeshLambertMaterial({color:0xF2B45C,emissive:new THREE.Color(0x3a2508)}),white:new THREE.MeshLambertMaterial({color:0xdfe3e8})};
  const y=standYAt(x,z);
  const g=new THREE.Group();
  const robe=new THREE.Mesh(new THREE.BoxGeometry(0.62,1.06,0.4),mats.robe); robe.position.set(0,0.53,0);
  const belt=new THREE.Mesh(new THREE.BoxGeometry(0.64,0.1,0.42),mats.gold); belt.position.set(0,0.9,0);
  const armL=new THREE.Mesh(armGeo,mats.robe); armL.position.set(-0.41,1.3,0);
  const armR=new THREE.Mesh(armGeo,mats.robe); armR.position.set(0.41,1.3,0);
  const head=new THREE.Mesh(headGeo,mats.skin); head.position.set(0,1.5,0);
  const hat=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.13,0.56),mats.dark); hat.position.set(0,1.78,0);
  const hat2=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.2,0.34),mats.gold); hat2.position.set(0,1.94,0);
  const eyeL=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.07,0.02),mats.dark); eyeL.position.set(-0.1,1.54,0.235);
  const eyeR=eyeL.clone(); eyeR.position.x=0.1;
  const beard=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.16,0.06),mats.white); beard.position.set(0,1.36,0.2);
  g.add(robe,belt,armL,armR,head,hat,hat2,eyeL,eyeR,beard);
  const cv=document.createElement('canvas'); cv.width=256; cv.height=80;
  const tex=new THREE.CanvasTexture(cv); tex.minFilter=THREE.LinearFilter; tex.magFilter=THREE.LinearFilter;
  const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false})); spr.scale.set(2.0,0.62,1); spr.position.set(0,2.5,0); g.add(spr);
  const ctx=cv.getContext('2d'); ctx.clearRect(0,0,256,80);
  ctx.fillStyle='rgba(12,20,22,.84)'; ctx.fillRect(32,8,192,42);
  ctx.strokeStyle='#F2B45C'; ctx.lineWidth=3; ctx.strokeRect(32,8,192,42);
  ctx.font='bold 25px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle='#F2B45C'; ctx.fillText(label,128,30);
  tex.needsUpdate=true;
  const m={team,x:x+0.5,y,z:z+0.5,yaw,mesh:g,parts:{armL,armR,robe,head,hat,hat2},age:Math.random()*3,label};
  g.position.set(m.x,m.y,m.z); g.rotation.y=yaw; scene.add(g); merchants.push(m); return m;
}
function updateMerchants(dt){
  for(const m of merchants){
    m.age+=dt;
    const dx=player.x-m.x, dz=player.z-m.z, d=Math.hypot(dx,dz);
    const near=d<7&&player.alive&&!S.over;
    const want=near?Math.atan2(dx,dz):m.yaw;
    m.mesh.rotation.y=angLerp(m.mesh.rotation.y,want,Math.min(1,dt*5));
    m.mesh.position.y=m.y+Math.sin(m.age*1.9)*0.035;
    m.parts.armL.rotation.x=Math.sin(m.age*1.7)*0.16;
    m.parts.armR.rotation.x=-Math.sin(m.age*1.7)*0.16-(near?0.55:0);
    m.parts.hat.rotation.y=Math.sin(m.age*0.9)*0.25;
    m.parts.hat2.rotation.y=Math.sin(m.age*0.9)*0.25;
    m.parts.head.rotation.y=Math.sin(m.age*0.7)*0.22;
  }
}

/* ---------- Player ---------- */
function collides(x,y,z){
  const x0=Math.floor(x-PR+1e-5), x1=Math.floor(x+PR-1e-5);
  const z0=Math.floor(z-PR+1e-5), z1=Math.floor(z+PR-1e-5);
  const y0=Math.floor(y+1e-5), y1=Math.floor(y+PH-1e-5);
  for(let by=y0;by<=y1;by++) for(let bz=z0;bz<=z1;bz++) for(let bx=x0;bx<=x1;bx++) if(solidAt(bx,by,bz)) return true;
  return false;
}
function moveAxis(o,axis,amt){
  if(amt===0) return;
  if(axis==='x') o.x+=amt; else if(axis==='z') o.z+=amt; else o.y+=amt;
  if(!collides(o.x,o.y,o.z)) return;
  const step=-Math.sign(amt)*0.02; let guard=0;
  if(axis==='x'){ while(collides(o.x,o.y,o.z)&&guard++<80) o.x+=step; o.vx=0; }
  else if(axis==='z'){ while(collides(o.x,o.y,o.z)&&guard++<80) o.z+=step; o.vz=0; }
  else { while(collides(o.x,o.y,o.z)&&guard++<120) o.y+=step; if(amt<0){ o.onGround=true; } o.vy=0; }
}
function respawnPlayer(){
  const [cx,cz]=spawnCell;
  player.x=cx+0.5; player.y=standYAt(cx,cz); player.z=cz+0.5; player.vx=player.vy=player.vz=0;
  player.yaw=Math.atan2(-(teamState.blue.center[0]-player.x), -(teamState.blue.center[1]-player.z)); player.pitch=-0.06; player.cy=player.yaw; player.cp=player.pitch;
  player.hp=player.maxHp; player.alive=true; player.onGround=false; player.atk=null; player.attackCd=0; player.hurtT=0; player.landT=0; player.speedT=0; player.skinT=0; player.fwdT=0; player.moveAmt=0;
  $('dip').classList.remove('on'); applyHand(); updateHud();
}
function playerDown(){
  if(!player.alive||S.over) return;
  if(!teamState.blue.bedAlive){ endGame(false); return; }
  player.alive=false; player.respawnT=3; player.atk=null; hitHeld=false;
  $('dip').classList.add('on'); showToast('You died. Respawning in 3s\u2026',2400,'ui_heart_empty'); Feel.sfx('splash'); updateHud();
}
function updatePlayer(dt){
  const p=player;
  if(!p.alive){ p.respawnT-=dt; if(p.respawnT<=0) respawnPlayer(); return; }
  if(p.attackCd>0) p.attackCd=Math.max(0,p.attackCd-dt);
  if(p.swingT>0) p.swingT=Math.max(0,p.swingT-dt*4);
  if(p.landT>0) p.landT=Math.max(0,p.landT-dt*4.5);
  if(p.hurtT>0) p.hurtT=Math.max(0,p.hurtT-dt*3);
  if(p.swapT>0) p.swapT=Math.max(0,p.swapT-dt*6);
  if(p.speedT>0) p.speedT=Math.max(0,p.speedT-dt);
  if(p.skinT>0) p.skinT=Math.max(0,p.skinT-dt);
  const mv=(keyDown.KeyW||keyDown.ArrowUp||dpad.has('up')?1:0)-(keyDown.KeyS||keyDown.ArrowDown||dpad.has('down')?1:0);
  const sid=(keyDown.KeyD||keyDown.ArrowRight||dpad.has('right')?1:0)-(keyDown.KeyA||keyDown.ArrowLeft||dpad.has('left')?1:0);
  let dx=0,dz=0;
  if(mv||sid){
    const fx=-Math.sin(p.yaw), fz=-Math.cos(p.yaw), rx=Math.cos(p.yaw), rz=-Math.sin(p.yaw);
    dx=fx*mv+rx*sid; dz=fz*mv+rz*sid; const l=Math.hypot(dx,dz); if(l>0){ dx/=l; dz/=l; }
  }
  // sprint: hold forward for a moment, or hold Shift
  const fwdKey=(keyDown.ShiftLeft||keyDown.ShiftRight);
  if(mv>0&&!sid) p.fwdT+=dt; else p.fwdT=Math.max(0,p.fwdT-dt*2.5);
  const sprinting=(fwdKey||p.fwdT>0.4)&&mv>0&&p.onGround;
  p.sprint+=((sprinting?1:0)-p.sprint)*Math.min(1,dt*8);
  const spd=(WALK+(SPRINT-WALK)*p.sprint)*(p.speedT>0?1.35:1);
  const tx=dx*spd, tz=dz*spd;
  const acc=p.onGround?16:6.5;
  p.vx+=(tx-p.vx)*Math.min(1,dt*acc); p.vz+=(tz-p.vz)*Math.min(1,dt*acc);
  // gravity + coyote time + buffered jump
  p.vy=Math.max(-50,p.vy-GRAV*dt);
  if(p.onGround) p.coyoteT=0.1; else if(p.coyoteT>0) p.coyoteT-=dt;
  if(p.jumpBuf>0){ p.jumpBuf-=dt; if(p.coyoteT>0){ p.vy=JUMPV; p.onGround=false; p.coyoteT=0; p.jumpBuf=0; Feel.sfx('jump'); } }
  const wasGround=p.onGround, vyBefore=p.vy, px0=p.x, pz0=p.z;
  p.onGround=false;
  moveAxis(p,'y',p.vy*dt); moveAxis(p,'x',p.vx*dt); moveAxis(p,'z',p.vz*dt);
  if(!wasGround && p.onGround && vyBefore<-6.5){ p.landT=Math.min(1,(-vyBefore-4)/9); Feel.sfx('land'); if(navigator.vibrate) Feel.haptic('land'); }
  const moved=Math.hypot(p.x-px0,p.z-pz0);
  if(p.onGround && (dx||dz) && moved < spd*dt*0.35){ p.vy=JUMPV; p.onGround=false; }       // hop over a one-block step
  if(p.onGround) p.walkPhase += dt*9.5*Math.min(1.25, moved/(spd*dt+1e-6));
  const targetAmt=(p.onGround&&(dx||dz))?Math.min(1,spd/WALK)*0.9:0;
  p.moveAmt+=(targetAmt-p.moveAmt)*Math.min(1,dt*10);
  if(p.y<36){ playerDown(); return; }
  // hold the dedicated attack button to keep swinging (cooldown-limited)
  if(hitHeld && p.attackCd<=0) tryAttack(null);
  // camera: smoothed look + bob + landing dip + hurt shake
  const k=1-Math.exp(-30*dt);
  p.cy+=(p.yaw-p.cy)*k; p.cp+=(p.pitch-p.cp)*k;
  const bobY=p.onGround?Math.abs(Math.sin(p.walkPhase))*0.045*p.moveAmt:0;
  const shake=p.hurtT>0?Math.sin(S.time*68)*0.035*p.hurtT:0;
  camera.position.set(p.x+shake, p.y+1.62+bobY-p.landT*0.09, p.z);
  camera.rotation.set(p.cp+shake*0.5, p.cy, 0);
  const fov=75+p.sprint*4.5;
  if(Math.abs(camera.fov-fov)>0.02){ camera.fov=fov; camera.updateProjectionMatrix(); }
  // attack clock: the hit resolves at the strike moment of the swing
  const a=p.atk;
  if(a){
    a.t+=dt;
    if(!a.done && a.t>=a.hitAt){ a.done=true; resolveImpact(a); }
    if(a.t>=a.dur+0.08) p.atk=null;
  }
}

/* ---------- Combat: one attack pipeline for direct taps, the Hit button, F and clicks ---------- */
const _eyeDir=new THREE.Vector3();
let lastHitInfo={t:0,hit:false,reason:'',bot:null};
function viewDir(){ camera.getWorldDirection(_eyeDir); return _eyeDir; }
function slotProfile(){
  const id=hbItem(HB.sel);
  if(HB.sel===2) return player.pick?WEAPONS.tool_pick_iron:WEAPONS[player.weapon];
  if(HB.sel===3) return player.shears?WEAPONS.tool_shears_iron:WEAPONS[player.weapon];
  return WEAPONS[player.weapon];
}
function pickBotMelee(ox,oy,oz,dx,dy,dz,range){
  let best=null, bd=range;
  for(const b of bots){
    if(!b.alive||b.eliminated) continue;
    const cx=b.x-ox, cz=b.z-oz, dxz=Math.hypot(cx,cz);
    if(dxz>range) continue;
    if((cx*dx+cz*dz)/(dxz||1)<0.2) continue;                 // must be in front of the player
    const chestY=b.y+1.05, d3=Math.hypot(cx,chestY-oy,cz);
    if(d3>range+0.4) continue;
    if(!losClear(ox,oy,oz,b.x,chestY,b.z)) continue;         // no hits through walls
    if(dxz<bd){ bd=dxz; best=b; }
  }
  return best;
}
function nearBed(){
  const ox=player.x, oy=player.y+1.62, oz=player.z, d=viewDir();
  for(const t of ENEMIES){
    const st=teamState[t]; if(!st.bedAlive) continue;
    const cx=st.center[0]-ox, cz=st.center[1]-oz, dxz=Math.hypot(cx,cz);
    if(dxz>REACH+0.4||Math.abs(player.y-76)>4.5) continue;
    if((cx*d.x+cz*d.z)/(dxz||1)<0.05) continue;
    if(losClear(ox,oy,oz,st.center[0],77,st.center[1])) return st;
  }
  return null;
}
function tryAttack(tap){
  // tap = {dx,dy,dz} for a tap/click ray; null for the attack button or F
  if(!S.loaded||!S.running||S.paused||S.shopOpen||S.over||!player.alive) return false;
  if(player.attackCd>0||player.atk) return false;
  const ox=camera.position.x, oy=camera.position.y, oz=camera.position.z;
  let dx,dy,dz;
  if(tap){ dx=tap.dx; dy=tap.dy; dz=tap.dz; } else { const v=viewDir(); dx=v.x; dy=v.y; dz=v.z; }
  // ranged: bow selected (slot 6 / arrows slot 7) -> fires at the target or along the aim
  if(HB.sel===5||HB.sel===6){
    if(!player.bow){ showToast('Buy a bow at the shop first.',1500,'wpn_bow'); return false; }
    if(inv.arrows<=0){ showToast('No arrows. Buy arrows at the shop.',1500,'wpn_arrow'); return false; }
    const pr=WEAPONS.wpn_bow; player.attackCd=pr.cd;
    let tgt=null;
    const ray=raycastBots(ox,oy,oz,dx,dy,dz,32);
    if(ray && (ray.d<=REACH?true:losClear(ox,oy,oz,ray.hx,ray.hy,ray.hz))) tgt=ray.bot;
    if(!tgt){ // light aim assist for the button: nearest bot in the front cone with a clear line
      let bd=30; for(const b of bots){ if(!b.alive||b.eliminated) continue; const cx=b.x-ox, cy=b.y+1.15-oy, cz=b.z-oz, d3=Math.hypot(cx,cy,cz); if(d3<bd && (cx*dx+cy*dy+cz*dz)/(d3||1)>0.22 && losClear(ox,oy,oz,b.x,b.y+1.15,b.z)){ bd=d3; tgt=b; } }
    }
    let ax=dx,ay=dy,az=dz;
    if(tgt){ ax=tgt.x-ox; ay=(tgt.y+1.15)-oy; az=tgt.z-oz; const l=Math.hypot(ax,ay,az)||1; ax/=l; ay/=l; az/=l; }
    player.atk={t:0,dur:pr.swing,hitAt:pr.swing*0.42,profile:pr,target:tgt,kind:'ranged',done:false,ox,oy,oz,dx:ax,dy:ay,dz:az};
    lastHitInfo={t:performance.now(),hit:false,reason:'pending',bot:tgt};
    return true;
  }
  const pr=slotProfile();
  let target=null, kind='none';
  if(tap){
    // 1) direct tap on an enemy (ray through the finger / mouse)
    const ray=raycastBots(ox,oy,oz,dx,dy,dz,60);
    if(ray){
      if(ray.d>REACH+0.45){ lastHitInfo={t:performance.now(),hit:false,reason:'range',bot:ray.bot}; showToast('Too far \u2014 get closer to hit.',1100,'wpn_blade_wood'); return false; }
      if(!losClear(ox,oy,oz,ray.hx,ray.hy,ray.hz)){ lastHitInfo={t:performance.now(),hit:false,reason:'wall',bot:ray.bot}; showToast('Blocked by a wall.',1100,'wpn_blade_wood'); return false; }
      target=ray.bot; kind='bot';
    } else {
      // 2) tap on a bed in reach; a tap on empty scenery does not swing
      const bed=nearBed(); if(bed){ kind='bed'; target=bed; }
      else { lastHitInfo={t:performance.now(),hit:false,reason:'none',bot:null}; return false; }
    }
  } else {
    target=pickBotMelee(ox,oy,oz,dx,dy,dz,REACH);
    if(target) kind='bot'; else { const bed=nearBed(); if(bed){ kind='bed'; target=bed; } }
  }
  player.attackCd=pr.cd;
  player.atk={t:0,dur:pr.swing,hitAt:pr.swing*0.38,profile:pr,target,kind,done:false,ox,oy,oz,dx,dy,dz};
  lastHitInfo={t:performance.now(),hit:false,reason:'pending',bot:kind==='bot'?target:null};
  return true;
}
function resolveImpact(a){
  const pr=a.profile;
  if(a.kind==='ranged'){
    inv.arrows=Math.max(0,inv.arrows-1);
    spawnProjectile(a.ox,a.oy,a.oz,a.dx,a.dy,a.dz,pr);
    refreshHotbar();
    return;
  }
  if(a.kind==='bot'){
    const b=a.target; if(!b||!b.alive||b.eliminated) return;
    const ox=camera.position.x, oy=camera.position.y, oz=camera.position.z;
    const d2=Math.hypot(b.x-ox,b.z-oz);
    if(d2>REACH+0.9||!losClear(ox,oy,oz,b.x,b.y+1.05,b.z)) return;   // target left range or stepped behind a wall during the swing
    const dx=b.x-ox, dz=b.z-oz, l=Math.hypot(dx,dz)||1;
    applyHit(b, pr.dmg, dx/l, dz/l, pr.knock, true);
    return;
  }
  if(a.kind==='bed'){
    const st=a.target; if(!st||!st.bedAlive) return;
    if(Math.hypot(st.center[0]-player.x, st.center[1]-player.z)>REACH+0.9) return;
    st.prog=(st.prog||0)+pr.bed;
    Feel.sfx('tap'); if(navigator.vibrate) Feel.haptic('land');
    if(st.prog>=8){ st.prog=0; breakBed(st.team); }
    else showToast('Breaking '+TEAMS[st.team].name+' bed\u2026 '+Math.round(st.prog/8*100)+'%', 650, 'bed_'+st.team);
  }
}
function applyHit(b, dmg, dirx, dirz, knock, melee){
  if(!b.alive||b.eliminated) return;
  const final=Math.max(1,Math.round(dmg*(b.armor?0.8:1)));
  b.hp-=final; b.hurtT=0.3; b.stagger=0.24; b.kx+=dirx*knock*3.2; b.kz+=dirz*knock*3.2; b.thinkT=0; b.tyaw=Math.atan2(player.x-b.x,player.z-b.z); b.path=null; b.pathI=0;
  drawLabel(b);
  spawnDmg(b.x, b.y+1.95, b.z, '-'+final, final>=7?'big':'');
  showHitMark(b.hp<=0);
  Feel.sfx(melee?'tap':'land'); if(navigator.vibrate) Feel.haptic('checkpoint');
  lastHitInfo={t:performance.now(),hit:true,reason:'hit',bot:b,hp:b.hp,dmg:final};
  if(b.hp<=0){ b.hp=0; S.kills++; botDown(b); }
}

/* ---------- Projectiles (pooled meshes, sub-stepped rays) ---------- */
const projPool=[];
function spawnProjectile(ox,oy,oz,dx,dy,dz,pr){
  let mesh=projPool.pop();
  if(!mesh){ mesh=new THREE.Mesh(unitBoxGeo,new THREE.MeshBasicMaterial({color:0xf2e6c8})); scene.add(mesh); }
  mesh.visible=true; mesh.scale.set(0.085,0.085,0.7);
  const x=ox+dx*0.4, y=oy+dy*0.4, z=oz+dz*0.4;
  mesh.position.set(x,y,z); mesh.lookAt(x+dx,y+dy,z+dz);
  projs.push({mesh,x,y,z,dx,dy,dz,speed:pr.speed,dmg:pr.dmg,knock:pr.knock,life:2.4});
}
function updateProjectiles(dt){
  for(let i=projs.length-1;i>=0;i--){
    const p=projs[i]; p.life-=dt;
    let dead=p.life<=0;
    if(!dead){
      const step=p.speed*dt, sub=Math.max(1,Math.min(8,Math.ceil(step/0.45))), s=step/sub;
      for(let k=0;k<sub&&!dead;k++){
        const nx=p.x+p.dx*s, ny=p.y+p.dy*s, nz=p.z+p.dz*s;
        if(solidAt(Math.floor(nx),Math.floor(ny),Math.floor(nz))){ dead=true; break; }
        for(const b of bots){
          if(!b.alive||b.eliminated) continue;
          const cy=b.y+1.0;
          if(Math.abs(nx-b.x)<0.45&&Math.abs(nz-b.z)<0.45&&ny>cy-0.85&&ny<cy+0.95){
            const h=Math.hypot(p.dx,p.dz)||1; applyHit(b,p.dmg,p.dx/h,p.dz/h,p.knock,false); dead=true; break;
          }
        }
        p.x=nx; p.y=ny; p.z=nz;
      }
    }
    if(dead){ p.mesh.visible=false; projPool.push(p.mesh); projs.splice(i,1); }
    else { p.mesh.position.set(p.x,p.y,p.z); p.mesh.lookAt(p.x+p.dx,p.y+p.dy,p.z+p.dz); }
  }
}

/* ---------- Manual block placement (the player never bridges automatically) ---------- */
function boxHitsBody(x,y,z){
  const p=player;
  if(x < p.x+PR && x+1 > p.x-PR && y < p.y+PH && y+1 > p.y && z < p.z+PR && z+1 > p.z-PR) return true;
  for(const b of bots){ if(!b.alive||b.eliminated) continue; if(x<b.x+0.36&&x+1>b.x-0.36&&z<b.z+0.36&&z+1>b.z-0.36&&y<b.y+1.95&&y+1>b.y) return true; }
  for(const m of merchants){ if(x<m.x+0.42&&x+1>m.x-0.42&&z<m.z+0.42&&z+1>m.z-0.42&&y<m.y+2.15&&y+1>m.y) return true; }
  return false;
}
function placeBlock(){
  if(!S.loaded||!S.running||S.paused||S.shopOpen||S.over||!player.alive) return false;
  const def=BLOCK_DEF[player.blockSel];
  if(HB.sel!==1){ showToast('Select the block slot (slot 2) to place blocks.',1400,def.icon); return false; }
  if(blockCount(player.blockSel)<=0){ showToast('No '+def.name.toLowerCase()+' left.',1300,def.icon); return false; }
  const ox=camera.position.x, oy=camera.position.y, oz=camera.position.z, d=viewDir();
  if(!rayVoxelCell(ox,oy,oz,d.x,d.y,d.z,PLACE_REACH)) return false;
  const x=_rv.x+_rv.nx, y=_rv.y+_rv.ny, z=_rv.z+_rv.nz;
  if(y<40||y>110||x<-100||x>100||z<-102||z>102) return false;       // inside the arena
  if(solidAt(x,y,z)) return false;                                   // only empty cells
  if(boxHitsBody(x,y,z)){ showToast('Too close \u2014 you cannot place a block inside a body.',1300,def.icon); return false; }
  if(!addDynamicBlock(x,y,z,def.tex)) return false;
  addBlocks(player.blockSel,-1);
  player.swapT=0.7; Feel.sfx('tap');
  refreshHotbar(); updateHud();
  lastPlace={x,y,z,block:player.blockSel,t:performance.now()};
  return true;
}
let lastPlace={x:0,y:0,z:0,block:'',t:0};

/* ---------- Generators ---------- */
function updateGen(dt){
  if(!player.alive) return;
  const dB=Math.hypot(player.x-blueBedCenter[0], player.z-blueBedCenter[1]);
  if(dB<9 && player.y>70){
    gen.iron+=dt; if(gen.iron>=1.3){ gen.iron-=1.3; if(player.iron<64) player.iron++; }
    gen.gold+=dt; if(gen.gold>=5){ gen.gold-=5; if(player.gold<16) player.gold++; }
  }
  const dC=Math.hypot(player.x-CENTER_POS[0], player.z-CENTER_POS[1]);
  if(dC<7.5 && player.y>66){
    gen.center+=dt; if(gen.center>=2.2){ gen.center-=2.2; if(player.gold<16) player.gold++; }
    gen.crystal+=dt; if(gen.crystal>=9){ gen.crystal-=9; if((player.crystal||0)<8) player.crystal=(player.crystal||0)+1; }
  }
}

/* ---------- HUD / UI ---------- */
let toastTimer=0;
function showToast(msg,ms,iconId){
  const t=$('toast'); t.innerHTML=(iconId?atHTML(iconId,22):'')+'<span>'+msg+'</span>'; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('on'), ms||2000);
}
let hurtTimer=0;
function flashHurt(){ const h=$('hurt'); h.classList.add('on'); clearTimeout(hurtTimer); hurtTimer=setTimeout(()=>h.classList.remove('on'),160); HB.flashT=0.45; HB.flashI=Math.min(9,Math.max(0,Math.floor(player.hp/2))); refreshHotbar(); }
/* floating damage numbers (pool of 6 DOM nodes, projected from world space) */
const dmgPool=[];
const _pv=new THREE.Vector3();
function screenOf(x,y,z){ _pv.set(x,y,z).project(camera); return [(_pv.x+1)*0.5*innerWidth, (1-_pv.y)*0.5*innerHeight, _pv.z]; }
function spawnDmg(x,y,z,text,cls){
  if(!text) return;
  let d=dmgPool.find(n=>!n.on);
  if(!d){ if(dmgPool.length>=6) return; const el=document.createElement('div'); el.className='dn'; $('dmg').appendChild(el); d={el,on:false}; dmgPool.push(d); }
  d.on=true; d.t=0; d.life=0.75; d.x=x; d.y=y; d.z=z; d.el.textContent=text; d.el.className='dn'+(cls?' '+cls:'');
}
function updateDmgNums(dt){
  if(!dmgPool.length) return;
  for(const d of dmgPool){
    if(!d.on) continue;
    d.t+=dt; if(d.t>=d.life){ d.on=false; d.el.style.opacity='0'; continue; }
    const k=d.t/d.life, sc=screenOf(d.x, d.y+k*0.9, d.z);
    const s=k<0.18?(0.6+k/0.18*0.55):1.15-(k-0.18)*0.15;
    d.el.style.opacity=String(k>0.75?(1-k)/0.25:1);
    d.el.style.transform='translate('+(sc[0]|0)+'px,'+(sc[1]|0)+'px) translate(-50%,-50%) scale('+s.toFixed(2)+')';
  }
}
let hitMarkT=0;
function showHitMark(kill){ const h=$('hitMark'); h.classList.toggle('kill',!!kill); h.classList.add('on'); clearTimeout(hitMarkT); hitMarkT=setTimeout(()=>h.classList.remove('on'),150); }
function bedChip(alive){ return alive ? '<span class="bstate ok">'+ic('ok',13)+'Bed</span>' : '<span class="bstate bad">'+ic('no',13)+'Bed</span>'; }
function nearestMerchant(){
  let best=null, bd=1e9;
  for(const m of merchants){ const d=Math.hypot(m.x-player.x,m.z-player.z); if(d<bd){ bd=d; best=m; } }
  return best?{m:best,d:bd}:null;
}
function updateHud(){
  if(!S.loaded) return;
  $('resIron').textContent=player.iron; $('resGold').textContent=player.gold; $('resCrystal').textContent=player.crystal||0; $('resEmerald').textContent=player.emerald||0;
  refreshHotbar();
  const t=Math.max(0,S.time), mm=Math.floor(t/60), ss=Math.floor(t%60);
  $('timerTxt').textContent=mm+':'+String(ss).padStart(2,'0');
  let rows='<div class="brow"><span class="bico">'+atHTML('bed_blue',16)+'</span><span class="bname">Blue (You)</span>'+bedChip(teamState.blue.bedAlive)+(player.alive?'':'<span class="bstate bad">Down</span>')+'</div>';
  for(const tm of ENEMIES){
    const b=bots.find(x=>x.team===tm), st=teamState[tm];
    let s;
    if(!b||b.eliminated) s='<span class="bstate bad">Eliminated</span>';
    else if(!b.alive) s='<span class="bstate">'+(st.bedAlive?'Respawning':'Down')+'</span>';
    else s='<span class="bstate">'+(b.state==='farm'?'Farming':'Fighting')+'</span>';
    rows+='<div class="brow"><span class="bico">'+atHTML('bed_'+tm,16)+'</span><span class="bname">'+TEAMS[tm].name+'</span>'+bedChip(st.bedAlive)+s+'</div>';
  }
  $('boardRows').innerHTML=rows;
  const nm=(player.alive&&!S.over)?nearestMerchant():null;
  const nearMerchant=!!nm && nm.d<=MERCHANT_R;
  S.nearMerchant=nearMerchant;
  $('shopBtn').hidden=!(nearMerchant&&!S.over);
  const pr=$('prompt');
  if(nearMerchant&&!S.shopOpen&&!S.over){ pr.hidden=false; pr.innerHTML=atHTML('ui_bag',20)+'<span>Open shop</span><kbd>E</kbd>'; } else pr.hidden=true;
  let hint='Destroy all 3 enemy beds, then beat their bots.';
  if(!player.alive) hint='Respawning\u2026';
  else if(nearMerchant) hint='Merchant: tap the merchant, press E or tap SHOP.';
  else if(Math.hypot(player.x-CENTER_POS[0], player.z-CENTER_POS[1])<7.5) hint='Centre generator: stand here for gold and diamonds.';
  else if(Math.hypot(player.x-blueBedCenter[0], player.z-blueBedCenter[1])<9) hint='Base generator: iron and gold collect here.';
  else if(HB.sel===1&&blockCount(player.blockSel)>0) hint='Place '+BLOCK_DEF[player.blockSel].name+': tap PLACE, press R or right-click.';
  else {
    for(const tm of ENEMIES){
      const st=teamState[tm];
      if(st.bedAlive && Math.hypot(st.center[0]-player.x, st.center[1]-player.z)<REACH+0.9){ hint='Hit the '+TEAMS[tm].name+' bed to break it.'; break; }
    }
  }
  $('hint').innerHTML=ic('info',14)+'<span>'+hint+'</span>';
}
function setShopMsg(text,cls){ const el=$('shopMsg'); el.className='shopMsg'+(cls?' '+cls:''); el.innerHTML=(cls==='ok'?ic('ok',14):cls==='no'?ic('no',14):'')+'<span>'+(text||'')+'</span>'; }
function shopCurHtml(){ return ['iron','gold','crystal'].map(k=>'<span>'+atHTML(CURR_IC[k],15)+'<b>'+player[k]+'</b></span>').join(''); }
function renderShop(){
  $('shopTabs').innerHTML=SHOP_CATS.map(c=>'<button class="stab'+(c.id===S.shopCat?' on':'')+'" type="button" role="tab" aria-selected="'+(c.id===S.shopCat)+'" data-cat="'+c.id+'">'+atHTML(c.ic,16)+'<span>'+c.name+'</span></button>').join('');
  $('shopCur').innerHTML=shopCurHtml();
  let html='';
  for(const it of SHOP){
    if(it.cat!==S.shopCat) continue;
    const owned=!!(it.own&&it.own());
    let price='', poor=false;
    for(const k in it.cost){ price+=atHTML(CURR_IC[k],15)+'<span>'+it.cost[k]+'</span>'; if((player[k]||0)<it.cost[k]) poor=true; }
    const btn=owned?'<button class="buy own" type="button" disabled>Owned</button>':'<button class="buy'+(poor?' poor':'')+'" data-id="'+it.id+'" type="button">Buy</button>';
    html+='<div class="sitem"><span class="sic">'+atHTML(it.ic,30)+'</span><div class="info"><div class="nm">'+it.name+'</div><div class="ds">'+it.desc+'</div></div><div class="buycol"><div class="price">'+price+'</div>'+btn+'</div></div>';
  }
  $('shopList').innerHTML=html||'<p style="color:var(--muted);font-size:13px;margin:10px 2px">No items in this category.</p>';
  const listEl = $('shopList');
  if (listEl) {
    listEl.style.overflowY = 'auto';
    listEl.style.maxHeight = '50vh';
  }
}
function buyItem(id){
  const it=SHOP.find(x=>x.id===id); if(!it) return false;
  if(it.own&&it.own()){ setShopMsg('You already own this item.','no'); return false; }
  for(const k in it.cost){ if((player[k]||0)<it.cost[k]){ setShopMsg('Not enough '+CURR_NAME[k]+' \u2014 you need '+it.cost[k]+' and have '+(player[k]||0)+'.','no'); Feel.sfx('land'); return false; } }
  for(const k in it.cost) player[k]-=it.cost[k];
  it.buy(); Feel.sfx('checkpoint');
  setShopMsg('Bought '+it.name+'!','ok');
  updateHud(); renderShop();
  Feel.unlock();
  return true;
}
function openShop(){ if(!S.running||S.over) return; if(!S.shopCat) S.shopCat='blocks'; S.shopOpen=true; setShopMsg('',''); renderShop(); $('shop').hidden=false; hitHeld=false; player.atk=null; Feel.unlock(); }
function closeShop(){ S.shopOpen=false; $('shop').hidden=true; hitHeld=false; updateHud(); }
function openMenu(){ if(!S.running||S.over) return; S.paused=true; $('menu').hidden=false; }
function closeMenu(){ S.paused=false; $('menu').hidden=true; }
function checkEnd(){
  if(S.over) return;
  if(bots.length && bots.every(b=>b.eliminated)) endGame(true);
}
function endGame(win){
  if(S.over) return;
  S.over=true; S.running=false; S.shopOpen=false; S.paused=false;
  $('menu').hidden=true; $('shop').hidden=true; $('hud').hidden=true; $('end').hidden=false;
  const t=Math.max(0,S.time), mm=Math.floor(t/60), ss=Math.floor(t%60);
  $('endIcon').innerHTML=atHTML(win?'ui_chip':'ui_heart_empty',72);
  $('endTitle').textContent=win?'Victory':'Defeat';
  $('endSub').textContent=(win?'All three teams are out. ':'Your bed broke and you went down. ')+'Time '+mm+':'+String(ss).padStart(2,'0')+' · Beds broken '+S.bedsBroken+' · Bots defeated '+S.kills;
  Feel.sfx(win?'clear':'splash');
}
/* Audio fix: ensure Feel is initialized */
(function(){
  const F = (typeof Feel !== 'undefined') ? Feel : (typeof window !== 'undefined' && window.Feel);
  if (F && F.ctx) return;
  const obj={
    ctx:null,
    sfx:(id)=>{ 
      if (obj.ctx && obj.ctx.state === 'suspended') obj.ctx.resume();
      const a=new Audio('sounds/'+id+'.mp3'); 
      a.volume=0.5; 
      a.play().catch(e=>console.warn('Audio play failed:', e)); 
    },
    unlock:()=>{
      if (typeof window !== 'undefined' && window.AudioContext && !obj.ctx) {
        obj.ctx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (obj.ctx && obj.ctx.state === 'suspended') obj.ctx.resume();
    }
  };
  if (typeof window !== 'undefined') window.Feel = obj;
})();

/* ---------- World boot ---------- */
function initWorld(data){
  W=data; pal=W.pal; keyDefs=W.keys;
  solidSet.clear();
  buildWorldMesh();
  buildWalk();
  // beds after walk grid so the bed footprint stays a flat obstacle in the grid
  buildBeds();
  nextBedCell=nearestWalk(12.5,81.5,2)||[12,81];
  spawnCell=nearestWalk(15.5,77.5,4)||[15,77];
  for(const t of ENEMIES) makeBot(t);
  // a merchant at every base (blue = player's base, near the old sign)
  merchants.length=0;
  const bc=nearestWalk(SHOP_POS[0],SHOP_POS[1],6)||nearestWalk(blueBedCenter[0]+2,blueBedCenter[1]+3,4)||[12,87];
  makeMerchant('blue',bc[0],bc[1],Math.atan2(blueBedCenter[0]-(bc[0]+0.5),blueBedCenter[1]-(bc[1]+0.5)),'Merchant');
  for(const t of ENEMIES){
    const cfg=BOT_CFG[t], mc=nearestWalk(cfg.spawn[0]+2.5,cfg.spawn[1]+2.5,5)||nearestWalk(cfg.spawn[0],cfg.spawn[1],6);
    if(mc) makeMerchant(t,mc[0],mc[1],Math.atan2(teamState[t].center[0]-(mc[0]+0.5),teamState[t].center[1]-(mc[1]+0.5)),'Merchant');
  }
  const [cx,cz]=spawnCell; player.x=cx+0.5; player.y=standYAt(cx,cz); player.z=cz+0.5;
  player.yaw=Math.atan2(-(teamState.blue.center[0]-player.x), -(teamState.blue.center[1]-player.z)); player.pitch=-0.06; player.hp=player.maxHp; player.alive=true;
  camera.position.set(player.x,player.y+1.62,player.z); camera.rotation.set(player.pitch,player.yaw,0);
  updateHud();
}
function boot(){
  if(location.protocol==='file:'){
    // APK / offline build: no fetch on file://, so the map comes from bedwars/world.js
    const sc=document.createElement('script'); sc.src='bedwars/world.js';
    sc.onload=()=>{ try{ initWorld(window.BW_WORLD); S.loaded=true; $('load').hidden=true; $('start').hidden=false; }catch(e){ $('loadTxt').textContent='World did not load ('+(e&&e.message||e)+').'; } };
    sc.onerror=()=>{ $('loadTxt').textContent='World did not load (bedwars/world.js missing).'; };
    document.head.appendChild(sc); return;
  }
  fetch('bedwars/world.json').then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); }).then(data=>{
    initWorld(data); S.loaded=true; $('load').hidden=true; $('start').hidden=false;
  }).catch(e=>{
    $('loadTxt').textContent='World did not load ('+(e&&e.message||e)+'). Serve the blockman folder and try again.';
  });
}

/* ---------- Input: look drag, tap-to-attack, buttons ---------- */
addEventListener('keydown',e=>{
  if(e.repeat){ if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault(); return; }
  keyDown[e.code]=true;
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
  const live=S.running&&!S.paused&&!S.over;
  if(e.code==='Space' && live && !S.shopOpen){ player.jumpBuf=0.14; Feel.unlock(); }
  if(e.code==='KeyF' && live && !S.shopOpen){ tryAttack(null); }
  if(e.code==='KeyR' && live && !S.shopOpen){ placeBlock(); }
  if(e.code==='KeyE' && live){ if(S.shopOpen) closeShop(); else if(S.nearMerchant) openShop(); }
  if(e.code==='Escape'){ if(!$('shop').hidden) closeShop(); else if(!$('menu').hidden) closeMenu(); else if(S.running&&!S.over) openMenu(); }
  if(/^Digit[1-9]$/.test(e.code) && live && !S.shopOpen){ hbSelect(+e.code.slice(5)-1); }
});
// Fix: ensure shop buttons are accessible
document.getElementById('shopList').addEventListener('click', e => {
  const b = e.target.closest('.buy');
  if (b) { e.stopPropagation(); buyItem(b.dataset.id); }
});
addEventListener('keyup',e=>{ keyDown[e.code]=false; });
addEventListener('blur',()=>{ for(const k in keyDown) keyDown[k]=false; dpad.clear(); hitHeld=false; dragId=null; });

document.querySelectorAll('.dbtn[data-dir]').forEach(btn=>{
  const d=btn.dataset.dir;
  const on=e=>{ e.preventDefault(); Feel.unlock(); dpad.add(d); btn.classList.add('on'); if(btn.setPointerCapture&&e.pointerId!=null){ try{ btn.setPointerCapture(e.pointerId); }catch(err){} } };
  const off=()=>{ dpad.delete(d); btn.classList.remove('on'); };
  btn.addEventListener('pointerdown',on); btn.addEventListener('pointerup',off); btn.addEventListener('pointercancel',off); btn.addEventListener('pointerleave',off);
  btn.addEventListener('contextmenu',e=>e.preventDefault());
});
const jumpBtn=$('jumpBtn');
jumpBtn.addEventListener('pointerdown',e=>{ e.preventDefault(); Feel.unlock(); jumpBtn.classList.add('on'); player.jumpBuf=0.14; if(jumpBtn.setPointerCapture&&e.pointerId!=null){ try{ jumpBtn.setPointerCapture(e.pointerId); }catch(err){} } });
const jOff=()=>jumpBtn.classList.remove('on');
jumpBtn.addEventListener('pointerup',jOff); jumpBtn.addEventListener('pointercancel',jOff); jumpBtn.addEventListener('pointerleave',jOff);
// dedicated attack button: same combat pipeline as tap / F
const hitBtn=$('hitBtn');
hitBtn.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); Feel.unlock(); hitHeld=true; hitBtn.classList.add('on'); tryAttack(null); if(hitBtn.setPointerCapture&&e.pointerId!=null){ try{ hitBtn.setPointerCapture(e.pointerId); }catch(err){} } });
const hOff=()=>{ hitHeld=false; hitBtn.classList.remove('on'); };
hitBtn.addEventListener('pointerup',hOff); hitBtn.addEventListener('pointercancel',hOff); hitBtn.addEventListener('pointerleave',hOff);
hitBtn.addEventListener('contextmenu',e=>e.preventDefault());
// manual block placement button
const placeBtn=$('placeBtn');
placeBtn.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); Feel.unlock(); placeBtn.classList.add('on'); placeBlock(); if(placeBtn.setPointerCapture&&e.pointerId!=null){ try{ placeBtn.setPointerCapture(e.pointerId); }catch(err){} } });
const pOff=()=>placeBtn.classList.remove('on');
placeBtn.addEventListener('pointerup',pOff); placeBtn.addEventListener('pointercancel',pOff); placeBtn.addEventListener('pointerleave',pOff);
placeBtn.addEventListener('contextmenu',e=>e.preventDefault());

// canvas: drag = look, short still tap = attack / merchant, right-click = place
const _tapDir=new THREE.Vector3();
let dragId=null, lastX=0, lastY=0, downX=0, downY=0, downT=0, dragMoved=false;
function tapAt(cx,cy,pointerType){
  if(!S.running||S.paused||S.over||!player.alive||S.shopOpen) return;
  camera.updateMatrixWorld();
  _tapDir.set((cx/innerWidth)*2-1, -(cy/innerHeight)*2+1, 0.5).unproject(camera).sub(camera.position).normalize();
  const ox=camera.position.x, oy=camera.position.y, oz=camera.position.z, dx=_tapDir.x, dy=_tapDir.y, dz=_tapDir.z;
  if(HB.sel===5||HB.sel===6){ tryAttack({dx,dy,dz}); return; }                 // bow: any tap fires
  const rb=raycastBots(ox,oy,oz,dx,dy,dz,60);
  if(rb){ tryAttack({dx,dy,dz}); return; }                                      // 1) enemy under the finger
  const rm=raycastMerchants(ox,oy,oz,dx,dy,dz,14);
  if(rm){                                                                       // 2) merchant under the finger
    const dm=Math.hypot(rm.m.x-player.x, rm.m.z-player.z);
    if(dm<=MERCHANT_R+0.8){ Feel.sfx('tap'); openShop(); }
    else showToast('Walk closer to the merchant to trade.',1300,'ui_bag');
    return;
  }
  if(nearBed()){ tryAttack({dx,dy,dz}); return; }                               // 3) bed in reach
  if(pointerType==='mouse') tryAttack(null);                                    // 4) mouse click on scenery = normal swing
}
cvs.addEventListener('pointerdown',e=>{
  Feel.unlock();
  if(e.button===2){ e.preventDefault(); placeBlock(); return; }
  if(dragId!==null) return;
  dragId=e.pointerId; lastX=downX=e.clientX; lastY=downY=e.clientY; downT=performance.now(); dragMoved=false;
  try{ cvs.setPointerCapture(e.pointerId); }catch(err){}
});
cvs.addEventListener('pointermove',e=>{
  if(e.pointerId!==dragId) return;
  const dx=e.clientX-lastX, dy=e.clientY-lastY; lastX=e.clientX; lastY=e.clientY;
  if(!dragMoved && Math.hypot(e.clientX-downX,e.clientY-downY)>9) dragMoved=true;
  if(!dragMoved) return;                                                        // small finger jitter never turns the camera
  player.yaw-=dx*0.0042; player.pitch=Math.max(-1.35,Math.min(1.35,player.pitch-dy*0.0038));
  FPI.swayVX-=dx*9; FPI.swayVY-=dy*9;
});
cvs.addEventListener('pointerup',e=>{
  if(e.pointerId!==dragId) return; dragId=null;
  if(!dragMoved && performance.now()-downT<420) tapAt(e.clientX,e.clientY,e.pointerType);
});
cvs.addEventListener('pointercancel',e=>{ if(e.pointerId===dragId) dragId=null; });
cvs.addEventListener('contextmenu',e=>e.preventDefault());

$('startBtn').addEventListener('click',()=>{ Feel.unlock(); Feel.sfx('tap'); $('start').hidden=true; $('hud').hidden=false; S.running=true; S.paused=false; S.over=false; updateHud(); showToast('Protect your bed. Break Red, Green and Yellow beds!',3200); });
$('shopBtn').addEventListener('click',()=>{ Feel.sfx('tap'); openShop(); });
$('prompt').addEventListener('click',()=>{ Feel.sfx('tap'); openShop(); });
$('shopClose').addEventListener('click',e=>{ e.stopPropagation(); Feel.sfx('tap'); closeShop(); });
$('shopTabs').addEventListener('click',e=>{ e.stopPropagation(); const b=e.target.closest('.stab'); if(!b) return; S.shopCat=b.dataset.cat; setShopMsg('',''); Feel.sfx('tap'); renderShop(); });
$('shopList').addEventListener('click',e=>{ e.stopPropagation(); const b=e.target.closest('.buy'); if(!b||b.disabled) return; buyItem(b.dataset.id); });
$('menuBtn').addEventListener('click',e=>{ e.stopPropagation(); Feel.sfx('tap'); openMenu(); });
$('menuResume').addEventListener('click',()=>{ Feel.sfx('tap'); closeMenu(); });
$('menuRestart').addEventListener('click',()=>{ location.reload(); });
$('menuExit').addEventListener('click',()=>{ if(location.protocol==='file:'){ location.reload(); return; } location.href='games.html'; });
$('endAgain').addEventListener('click',()=>{ location.reload(); });
$('endExit').addEventListener('click',()=>{ if(location.protocol==='file:'){ location.reload(); return; } location.href='games.html'; });
addEventListener('resize',()=>{ camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth,innerHeight); layoutHotbar(); });

/* ---------- Main loop ---------- */
let last=0;
function loop(now){
  requestAnimationFrame(loop);
  const dt=Math.min(0.05,(now-last)/1000||0.016); last=now;
  if(!S.loaded) return;
  skyU.uTime.value=now/1000;
  if(S.running && !S.paused && !S.over){
    S.time+=dt;
    if(!S.shopOpen) updatePlayer(dt);        // the world keeps running while the shop is open
    updateBots(dt); updateMerchants(dt); updateGen(dt); updateProjectiles(dt); updateDmgNums(dt); updateHand(dt); hbTick(dt);
    hudT-=dt; if(hudT<=0){ hudT=0.2; updateHud(); }
  }
  renderer.render(scene,camera);
  // draw the first-person item overlay (separate 2D scene) on top of the world
  renderer.autoClear=false; renderer.clearDepth(); renderer.render(fpScene,fpCam); renderer.autoClear=true;
}
requestAnimationFrame(loop);
boot();

/* ---------- Test / preview API ---------- */
window.__BW={
  player, S, bots:()=>bots, merchants:()=>merchants, teams:()=>teamState, shopItems:SHOP, shopCats:SHOP_CATS,
  start:()=>$('startBtn').click(), hit:()=>tryAttack(null), attack:tryAttack, place:placeBlock, jump:()=>{ player.jumpBuf=0.14; },
  hurt:(n)=>{ player.hp=Math.max(0,player.hp-n); flashHurt(); updateHud(); },
  shop:openShop, closeShop, buy:buyItem, breakBed, addBridge, addDynamicBlock,
  lastHit:()=>({t:lastHitInfo.t,hit:lastHitInfo.hit,reason:lastHitInfo.reason,team:lastHitInfo.bot?lastHitInfo.bot.team:null,hp:lastHitInfo.hp,dmg:lastHitInfo.dmg}), lastPlace:()=>({...lastPlace}), los:(ax,ay,az,bx,by,bz)=>losClear(ax,ay,az,bx,by,bz),
  screenOf:(x,y,z)=>{ camera.updateMatrixWorld(); return screenOf(x,y,z); },
  projectiles:()=>projs.map(p=>({x:+p.x.toFixed(2),y:+p.y.toFixed(2),z:+p.z.toFixed(2),life:+p.life.toFixed(2)})),
  teleport:(x,y,z,yaw,pitch)=>{ player.x=x; player.y=y; player.z=z; if(yaw!=null){player.yaw=yaw;player.cy=yaw;} if(pitch!=null){player.pitch=pitch;player.cp=pitch;} player.vx=player.vy=player.vz=0; player.onGround=false; },
  standYAt, nearestWalk, gridAt, findPath, nextBed:()=>nextBedCell, spawn:()=>spawnCell, blueBed:()=>blueBedCenter, world:()=>W,
  give:(iron,gold,wool,crystal)=>{ if(iron!=null) player.iron=iron; if(gold!=null) player.gold=gold; if(wool!=null) player.wool=wool; if(crystal!=null) player.crystal=crystal; updateHud(); },
  inv, blocks:(k,n)=>{ if(k==='wool') player.wool=n; else player.blocks[k]=n; refreshHotbar(); },
  hb:{ select:hbSelect, activate:hbActivate, item:hbItem, layout:layoutHotbar, refresh:refreshHotbar, setLow:hbSetLow, use:inv,
       cool:(i,sec)=>{ HB.cd[i]={end:performance.now()+sec*1000,dur:sec*1000}; refreshHotbar(); },
       hasVM:id=>!!HB_ATLAS.icons[id], vm:()=>FPI.id,
       state:()=>({sel:HB.sel,vm:FPI.id,slot:HB.slot,items:Array.from({length:9},(_,i)=>hbItem(i)),counts:Array.from({length:9},(_,i)=>hbCount(i)),blocked:Array.from({length:9},(_,i)=>hbBlocked(i)),noVM:[]}) },
  info:()=>({x:player.x,y:player.y,z:player.z,yaw:player.yaw,pitch:player.pitch,hp:player.hp,iron:player.iron,gold:player.gold,crystal:player.crystal,wool:player.wool,blocks:{...player.blocks},blockSel:player.blockSel,weapon:player.weapon,armorLvl:player.armorLvl,pick:player.pick,shears:player.shears,bow:player.bow,speedT:+player.speedT.toFixed(2),attackCd:+player.attackCd.toFixed(3),atk:player.atk?{t:+player.atk.t.toFixed(3),done:player.atk.done,kind:player.atk.kind}:null,time:+S.time.toFixed(2),over:S.over,kills:S.kills,beds:S.bedsBroken,shopOpen:S.shopOpen,nearMerchant:!!S.nearMerchant,projs:projs.length,bots:bots.map(b=>({team:b.team,x:+b.x.toFixed(2),y:+b.y.toFixed(2),z:+b.z.toFixed(2),hp:b.hp,alive:b.alive,state:b.state,mode:b.mode,elim:b.eliminated,kx:+b.kx.toFixed(2),kz:+b.kz.toFixed(2),hurtT:+b.hurtT.toFixed(2),stagger:+b.stagger.toFixed(2),wind:+b.wind.toFixed(2),pathI:b.pathI,pathLen:b.path?b.path.length:0,target:b.target})),merchants:merchants.map(m=>({team:m.team,x:+m.x.toFixed(2),y:+m.y.toFixed(2),z:+m.z.toFixed(2)})),beds:Object.fromEntries(ENEMIES.concat(['blue']).map(t=>[t,teamState[t].bedAlive]))})
};
})();