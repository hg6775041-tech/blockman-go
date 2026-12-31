
(function(){
'use strict';
const $=id=>document.getElementById(id);
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x8fd0ff);
scene.fog=new THREE.Fog(0x9fd6ff,60,140);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,0.1,300);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1));
renderer.setSize(innerWidth,innerHeight);
$('game').appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff,0.62));
const sun=new THREE.DirectionalLight(0xfff3d6,0.95);
sun.position.set(40,80,25); scene.add(sun);
scene.add(new THREE.HemisphereLight(0xbfeaff,0x4d7a3a,0.5));

// ---------- Arena ----------
const platforms=[]; // {x,z,w,d,y,tex}
function addPlatform(x,z,w,d,y,tex){ platforms.push({x,z,w,d,y,tex}); }
const COL={grass:'grass_top',stone:'stone',wood:'planks_oak',red:'tnt_side',blue:'stonebrick',gold:'sand',pink:'planks_birch'};
// Minecraft-style pixel textures: nearest filter, no mipmaps.
const texLoader=new THREE.TextureLoader();
const texCache={};
function tex(name){
  if(texCache[name]) return texCache[name];
  const t=texLoader.load('textures/'+name+'.png');
  t.magFilter=THREE.NearestFilter; t.minFilter=THREE.NearestFilter; t.generateMipmaps=false;
  texCache[name]=t; return t;
}
const blockGeo=new THREE.BoxGeometry(1,1,1);
const matCache={};
// Textures are grayscale; these colors give Minecraft block tints.
const TINT={grass_top:0x6fbf4a,stone:0x9aa0a6,planks_oak:0xb07a45,tnt_side:0xffffff,stonebrick:0x9aa0a6,sand:0xe8d8a0,planks_birch:0xe0d6b8};
function blockMat(name){ if(!matCache[name]) matCache[name]=new THREE.MeshLambertMaterial({map:tex(name),color:TINT[name]||0xffffff}); return matCache[name]; }
// main deck
addPlatform(0,0,34,34,0,COL.grass);
// spawn ring
addPlatform(0,0,10,10,0.02,COL.stone);
// parkour lanes
const lane=[
  [-12,0,5,5,1.2,COL.wood],[-12,-8,5,5,2.4,COL.wood],[-12,-16,5,5,3.6,COL.gold],
  [12,0,5,5,1.2,COL.wood],[12,-8,5,5,2.4,COL.wood],[12,-16,5,5,3.6,COL.gold],
  [0,-12,6,6,1.6,COL.blue],[0,-20,6,6,3.0,COL.blue],
  [-5,8,4,4,1.0,COL.pink],[5,8,4,4,1.0,COL.pink],
  [-5,14,4,4,2.2,COL.pink],[5,14,4,4,2.2,COL.pink]
];
lane.forEach(p=>addPlatform(p[0],p[1],p[2],p[3],p[4],p[5]));
// low walls to juke around
[[-8,0],[8,0],[0,8],[0,-8]].forEach(p=>addPlatform(p[0],p[1],1.2,4,1.0,COL.stone));

// Build every platform from 1x1x1 Minecraft-style blocks.
const byTex={};
platforms.forEach(p=>{
  const x0=Math.round(p.x-p.w/2), x1=Math.round(p.x+p.w/2);
  const z0=Math.round(p.z-p.d/2), z1=Math.round(p.z+p.d/2);
  (byTex[p.tex]=byTex[p.tex]||[]).push({x0,x1,z0,z1,y:p.y});
});
const dummy=new THREE.Object3D();
Object.keys(byTex).forEach(name=>{
  const rects=byTex[name];
  let count=0; rects.forEach(r=>{ count+=(r.x1-r.x0)*(r.z1-r.z0); });
  const inst=new THREE.InstancedMesh(blockGeo,blockMat(name),count);
  let i=0;
  rects.forEach(r=>{
    for(let bx=r.x0;bx<r.x1;bx++) for(let bz=r.z0;bz<r.z1;bz++){
      dummy.position.set(bx+0.5,r.y-0.5,bz+0.5);
      dummy.rotation.set(0,0,0); dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      inst.setMatrixAt(i++,dummy.matrix);
    }
  });
  inst.instanceMatrix.needsUpdate=true;
  scene.add(inst);
});
// Minecraft-style sun and clouds.
const sunBlock=new THREE.Mesh(new THREE.PlaneGeometry(14,14),new THREE.MeshBasicMaterial({color:0xfff4b0,fog:false}));
sunBlock.position.set(-70,90,-90); sunBlock.lookAt(0,0,0); scene.add(sunBlock);
const cloudMat=new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:0.9});
const cloudGeo=new THREE.BoxGeometry(8,2,14);
for(let i=0;i<14;i++){
  const c=new THREE.Mesh(cloudGeo,cloudMat);
  c.position.set((Math.random()-0.5)*180,60+Math.random()*20,(Math.random()-0.5)*180);
  scene.add(c);
}

function topAt(x,z,feetY){
  let best=null;
  for(const p of platforms){
    if(x>=p.x-p.w/2 && x<=p.x+p.w/2 && z>=p.z-p.d/2 && z<=p.z+p.d/2){
      if(feetY>=p.y-0.35 && (best===null||p.y>best)) best=p.y;
    }
  }
  return best;
}
function supported(x,z,feetY){
  for(const p of platforms){
    if(x>=p.x-p.w/2 && x<=p.x+p.w/2 && z>=p.z-p.d/2 && z<=p.z+p.d/2){
      if(Math.abs(feetY-p.y)<0.45) return true;
    }
  }
  return false;
}
function platformUnder(x,z,feetY){
  let best=null;
  for(const p of platforms){
    if(x>=p.x-p.w/2 && x<=p.x+p.w/2 && z>=p.z-p.d/2 && z<=p.z+p.d/2 && p.y<=feetY+0.4){
      if(best===null||p.y>best.y) best=p;
    }
  }
  return best;
}

// ---------- Actors ----------
const actorMeshes=[];
function makeActor(color,shirt){
  const g=new THREE.Group();
  const fallback=new THREE.Group();
  const skin=new THREE.MeshLambertMaterial({color:0xf5c9a0});
  const sh=new THREE.MeshLambertMaterial({color:shirt});
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.9,0.45),sh); body.position.y=1.0; fallback.add(body);
  const head=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.55,0.55),skin); head.position.y=1.75; fallback.add(head);
  const armGeo=new THREE.BoxGeometry(0.22,0.8,0.22);
  const la=new THREE.Mesh(armGeo,sh); la.position.set(-0.48,1.05,0); fallback.add(la);
  const ra=new THREE.Mesh(armGeo,sh); ra.position.set(0.48,1.05,0); fallback.add(ra);
  const legGeo=new THREE.BoxGeometry(0.26,0.8,0.26);
  const ll=new THREE.Mesh(legGeo,new THREE.MeshLambertMaterial({color:0x24314d})); ll.position.set(-0.18,0.4,0); fallback.add(ll);
  const rl=new THREE.Mesh(legGeo,new THREE.MeshLambertMaterial({color:0x24314d})); rl.position.set(0.18,0.4,0); fallback.add(rl);
  g.add(fallback);
  // TNT marker above the head
  const tnt=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.5,0.5),new THREE.MeshLambertMaterial({map:tex('tnt_side')}));
  tnt.position.set(0,2.35,0); tnt.visible=false; g.add(tnt);
  scene.add(g);
  actorMeshes.push({group:g,fallback});
  return {group:g,leftArm:la,rightArm:ra,leftLeg:ll,rightLeg:rl,tnt,fallback};
}
const actors=[];
function makeBot(name,color,shirt,x,z,slot){
  const a={name,isPlayer:false,pos:new THREE.Vector3(x,0.1,z),vel:new THREE.Vector3(),yaw:Math.random()*6.28,onGround:true,hasTNT:false,alive:true,tagCooldown:0,think:0,dir:new THREE.Vector3(),mesh:makeActor(color,shirt),jumpCd:0,eliminated:false,
    skill:0.72+Math.random()*0.24,slot:slot||0,react:0,jitter:0,hesitate:0,roam:Math.random()*6};
  actors.push(a); return a;
}
const player={name:'You',isPlayer:true,pos:new THREE.Vector3(0,0.1,4),vel:new THREE.Vector3(),yaw:0,onGround:true,hasTNT:false,alive:true,tagCooldown:0,mesh:makeActor(0xffffff,0x3b82f6),eliminated:false};
actors.push(player);
makeBot('Rex',0xffcc99,0xe0503a,-8,6,1);
makeBot('Milo',0xffcc99,0x30b37a,8,6,-1);
makeBot('Nova',0xffcc99,0xb45de0,-6,-9,0);

// Replace the box actors with the Blockman Go GLB model when it loads.
new THREE.GLTFLoader().load('models/player.glb', gltf=>{
  const src=gltf.scene;
  const box=new THREE.Box3().setFromObject(src);
  const size=new THREE.Vector3(); box.getSize(size);
  const s=1.9/Math.max(0.001,size.y);
  src.scale.setScalar(s);
  src.updateMatrixWorld(true);
  const b2=new THREE.Box3().setFromObject(src);
  const c=new THREE.Vector3(); b2.getCenter(c);
  actorMeshes.forEach(rec=>{
    rec.fallback.visible=false;
    const clone=src.clone(true);
    const holder=new THREE.Group();
    holder.rotation.y=Math.PI; // model faces +Z; turn it to face forward (-Z)
    clone.position.set(-c.x,-b2.min.y,-c.z);
    holder.add(clone);
    rec.group.add(holder);
  });
}, undefined, e=>{ console.warn('player model failed',e); });

// ---------- State ----------
const state={
  started:false, running:false, timer:20, carrier:null, tags:0, bestOneTap:null,
  mode:'movements', cps:0, tapTimes:[], round:1, blastTimer:0, msgTimer:0,
  receiveTime:0, spawnY:0.1, passCd:0
};
const MODES={
  movements:{timer:22,botSpeed:4.0,tip:'Movement > aim. Strafe, juke, cut corners. Do not run straight.',tagCd:1.0},
  parkour:{timer:28,botSpeed:3.6,tip:'Parkour: jump early, land center. Falling = respawn and lost time.',tagCd:1.1},
  onetap:{timer:20,botSpeed:3.2,tip:'One Tap: TNT milne ke 1 second ke andar kisi ko tag karo.',tagCd:0.7},
  spam:{timer:16,botSpeed:4.2,tip:'Spam: TAG button fast dabao. CPS meter dekho. 6+ CPS = good.',tagCd:0.35}
};

// ---------- Input ----------
const keys={};
addEventListener('keydown',e=>{ keys[e.code]=true; if(e.code==='Space'){e.preventDefault(); tryJump();} if(e.code==='KeyF'||e.code==='KeyE') tryTag(); });
addEventListener('keyup',e=>{ keys[e.code]=false; });

let yaw=0, pitch=-0.25;
const PITCH_MIN=-1.2, PITCH_MAX=1.1;
let dragging=false,lastX=0,lastY=0;
const cvs=renderer.domElement;
cvs.addEventListener('touchstart',e=>{
  for(const t of e.changedTouches){
    if(t.clientX>innerWidth*0.42 && !dragging){ dragging=true; lastX=t.clientX; lastY=t.clientY; }
  }
},{passive:true});
cvs.addEventListener('touchmove',e=>{
  if(!dragging) return;
  for(const t of e.changedTouches){
    const dx=t.clientX-lastX, dy=t.clientY-lastY;
    lastX=t.clientX; lastY=t.clientY;
    yaw-=dx*0.006*SENS.k; pitch=Math.max(PITCH_MIN,Math.min(PITCH_MAX,pitch-dy*0.005*SENS.k));
  }
},{passive:true});
cvs.addEventListener('touchend',()=>{ dragging=false; },{passive:true});
cvs.addEventListener('mousedown',e=>{ if(e.clientX>innerWidth*0.42){ dragging=true; lastX=e.clientX; lastY=e.clientY; } });
addEventListener('mousemove',e=>{ if(!dragging) return; const dx=e.movementX||0, dy=e.movementY||0; yaw-=dx*0.004*SENS.k; pitch=Math.max(PITCH_MIN,Math.min(PITCH_MAX,pitch-dy*0.004*SENS.k)); });
addEventListener('mouseup',()=>{ dragging=false; });

// ---------- Settings ----------
const SENS={k:Math.max(0.4,Math.min(2.5,Number(localStorage.getItem('tnt_sens'))||1))};
let firstPerson=localStorage.getItem('tnt_cam')==='first';
const sensEl=$('sens'), sensVal=$('sensVal');
function applySens(){
  sensEl.value=Math.round(SENS.k*100);
  sensVal.textContent=SENS.k.toFixed(1)+'×';
  localStorage.setItem('tnt_sens',SENS.k);
}
function applyCam(){
  const is1st = firstPerson;
  document.querySelectorAll('[data-cam]').forEach(b=>{
    const on = (b.dataset.cam === 'first') === is1st;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  localStorage.setItem('tnt_cam', is1st ? 'first' : 'third');
}
sensEl.addEventListener('input',()=>{ SENS.k=Math.max(0.4,Math.min(2.5,sensEl.value/100)); applySens(); });
document.querySelectorAll('[data-cam]').forEach(b=>{
  b.addEventListener('click',()=>{ firstPerson=b.dataset.cam==='first'; applyCam(); });
});
$('gear').addEventListener('click',()=>{ $('setPanel').classList.toggle('open'); });
$('setClose').addEventListener('click',()=>{ $('setPanel').classList.remove('open'); });
applySens(); applyCam();
// dpadDirs already defined above
document.querySelectorAll('.dbtn[data-dir]').forEach(btn=>{
  const d=btn.dataset.dir;
  const on=e=>{
    e.preventDefault();
    dpadDirs.add(d); btn.classList.add('on');
    if(btn.setPointerCapture && e.pointerId!=null){ try{ btn.setPointerCapture(e.pointerId); }catch(err){} }
  };
  const off=()=>{ dpadDirs.delete(d); btn.classList.remove('on'); };
  btn.addEventListener('pointerdown',on);
  btn.addEventListener('pointerup',off);
  btn.addEventListener('pointercancel',off);
  btn.addEventListener('pointerleave',off);
});

function tryJump(){ if(!state.started) return; if(player.onGround){ player.vel.y=7.6; player.onGround=false; } }
function tryTag(){
  if(!state.started||!state.running) return;
  state.tapTimes.push(performance.now());
  if(state.tapTimes.length>10) state.tapTimes.shift();
  // find nearest actor within 2.4
  let best=null,bd=1e9;
  for(const a of actors){
    if(a===player||!a.alive) continue;
    const d=a.pos.distanceTo(player.pos);
    if(d<2.6 && d<bd){ bd=d; best=a; }
  }
  if(!best) return;
  if(player.hasTNT){
    passTNT(player,best);
  } else if(best.hasTNT){
    // risky: hitting the carrier gives you TNT
    passTNT(best,player);
  }
}
$('jumpBtn').addEventListener('touchstart',e=>{ e.preventDefault(); tryJump(); },{passive:false});
$('jumpBtn').addEventListener('mousedown',e=>{ e.preventDefault(); tryJump(); });
$('tagBtn').addEventListener('touchstart',e=>{ e.preventDefault(); tryTag(); },{passive:false});
$('tagBtn').addEventListener('mousedown',e=>{ e.preventDefault(); tryTag(); });

// ---------- TNT logic ----------
function setCarrier(a){
  actors.forEach(x=>{ x.hasTNT=false; x.mesh.tnt.visible=false; });
  if(a){ a.hasTNT=true; a.mesh.tnt.visible=true; state.carrier=a; state.timer=MODES[state.mode].timer; state.receiveTime=performance.now(); }
  else state.carrier=null;
  // Human reaction time: bots do not turn instantly.
  actors.forEach(x=>{ if(!x.isPlayer) x.react=(x===a?0.05:0.12)+Math.random()*0.26; });
  updateHUD();
}
function passTNT(from,to){
  if(!from.hasTNT||!to.alive||state.blastTimer>0) return;
  const now=performance.now();
  if(now < state.passCd) return;
  state.passCd=now+900;
  // passing
  if(from===player){
    const dt=now-state.receiveTime;
    if(!state.bestOneTap||dt<state.bestOneTap) state.bestOneTap=dt;
    state.tags++; toast('TAG! '+ (dt<1000?'ONE TAP!':''));
  }
  from.hasTNT=false; from.mesh.tnt.visible=false;
  setCarrier(to);
  if(to===player) toast('TNT! Run!');
  else if(from===player) toast('Passed to '+to.name);
}
function toast(t){ const el=$('toast'); el.textContent=t; el.style.opacity='1'; state.msgTimer=1.1; }

function explode(a){
  state.running=false; state.blastTimer=2.0;
  spawnBurst(a.pos.x,a.pos.y+1,a.pos.z);
  if(a===player) toast('BLAST! You are out.');
  else toast('BLAST! '+a.name+' is out.');
  a.eliminated=true; a.alive=false;
  a.mesh.group.visible=false;
}

// particles
const parts=[];
function spawnBurst(x,y,z){
  for(let i=0;i<26;i++){
    const m=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.22,0.22),new THREE.MeshLambertMaterial({color:i%3===0?0xffd36e:(i%3===1?0xff6b4a:0x6b7280)}));
    m.position.set(x+(Math.random()-0.5),y+(Math.random()-0.5),z+(Math.random()-0.5));
    scene.add(m);
    parts.push({m,v:new THREE.Vector3((Math.random()-0.5)*10,Math.random()*9,(Math.random()-0.5)*10),life:1.1});
  }
}
function updateParts(dt){
  for(let i=parts.length-1;i>=0;i--){
    const p=parts[i]; p.life-=dt;
    p.v.y-=22*dt;
    p.m.position.addScaledVector(p.v,dt);
    p.m.rotation.x+=dt*6; p.m.rotation.y+=dt*5;
    if(p.life<=0){ scene.remove(p.m); parts.splice(i,1); }
  }
}

// ---------- Round ----------
function resetRound(){
  state.running=true; state.round++;
  actors.forEach(a=>{
    a.alive=true; a.eliminated=false; a.hasTNT=false; a.mesh.tnt.visible=false;
    a.mesh.group.visible=true;
    a.pos.set(a.isPlayer?0:(Math.random()*16-8), 0.15, a.isPlayer?4:(Math.random()*16-8));
    if(!a.isPlayer){ a.pos.set(Math.random()>0.5?10:-10, 0.15, Math.random()*10-5); }
    a.vel.set(0,0,0); a.onGround=true; a.tagCooldown=0;
    a.jitter=0; a.hesitate=0; a.react=0.1+Math.random()*0.25; a.jumpCd=0; a.think=0;
  });
  // random carrier, avoid player first sometimes
  state.blastTimer=0;
  const pool=actors.filter(a=>a.alive);
  setCarrier(pool[Math.floor(Math.random()*pool.length)]);
  if(state.carrier===player) toast('You have TNT. Run!');
  else toast(state.carrier.name+' has TNT. Chase!');
}
async function lockLandscape(){
  try{
    if(document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    if(screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape');
  }catch(e){}
  setTimeout(()=>{ if(innerHeight>innerWidth) $('rot').style.display='flex'; },400);
}
function startGame(){
  $('start').style.display='none';
  state.started=true;
  lockLandscape();
  resetRound();
}
$('startBtn').onclick=startGame;

document.querySelectorAll('.mode').forEach(b=>{
  b.onclick=()=>{
    document.querySelectorAll('.mode').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    state.mode=b.dataset.mode;
    $('tips').textContent=MODES[state.mode].tip;
    if(state.started) resetRound();
  };
});

// ---------- Physics ----------
const GRAV=24;
function updateActor(a,dt,moveX,moveZ,jump){
  a.vel.y-=GRAV*dt;
  if(jump && a.onGround){ a.vel.y=7.6; a.onGround=false; }
  const sp=a.isPlayer?5.6:(MODES[state.mode].botSpeed);
  const px=a.pos.x, pz=a.pos.z;
  const nx=a.pos.x+moveX*sp*dt;
  const nz=a.pos.z+moveZ*sp*dt;
  // keep horizontal move; no wall collision (arena is open)
  a.pos.x=nx; a.pos.z=nz;
  if(dt>0.0001){ a.vel.x=(a.pos.x-px)/dt; a.vel.z=(a.pos.z-pz)/dt; }
  a.pos.y+=a.vel.y*dt;
  const ground=topAt(a.pos.x,a.pos.z,a.pos.y);
  if(ground!==null && a.vel.y<=0 && a.pos.y<=ground+0.15){
    a.pos.y=ground; a.vel.y=0; a.onGround=true;
  } else {
    a.onGround=false;
  }
  // fell off
  if(a.pos.y<-12){
    a.pos.set(a.isPlayer?0:10,0.2,a.isPlayer?4:5);
    a.vel.set(0,0,0);
    if(a.isPlayer) toast('Respawn');
  }
  // animation
  const moving=Math.hypot(moveX,moveZ)>0.1;
  const t=performance.now()/1000;
  const sw=moving?Math.sin(t*10)*0.6:0;
  a.mesh.leftLeg.rotation.x=sw; a.mesh.rightLeg.rotation.x=-sw;
  a.mesh.leftArm.rotation.x=-sw*0.8; a.mesh.rightArm.rotation.x=sw*0.8;
  a.mesh.group.position.set(a.pos.x,a.pos.y,a.pos.z);
  a.mesh.group.rotation.y=a.yaw;
}

function distXZ(a,b){ return Math.hypot(a.pos.x-b.pos.x,a.pos.z-b.pos.z); }

function botThink(b,dt){
  if(!b.alive) return {x:0,z:0,jump:false};
  b.react=Math.max(0,(b.react||0)-dt);
  b.jumpCd=Math.max(0,(b.jumpCd||0)-dt);
  b.hesitate=Math.max(0,(b.hesitate||0)-dt);
  b.think=(b.think||0)-dt;
  if(b.think<=0){
    b.think=0.22+Math.random()*0.4;
    b.jitter=(Math.random()-0.5)*(0.5+0.7*(1-b.skill));
    b.hesitate=Math.random()<0.10?0.16:0;
  }
  // Reaction time after the TNT changes hands.
  if(b.react>0) return {x:0,z:0,jump:false};

  const carrier=state.carrier;
  let fx=0,fz=0,jump=false;

  if(b.hasTNT){
    // Flee from the closest players. Closer players push harder.
    const threats=actors.filter(a=>a!==b&&a.alive)
      .map(a=>({a,d:distXZ(b,a.pos)})).sort((p,q)=>p.d-q.d);
    threats.forEach((t,i)=>{
      const w=(i===0?3.2:1.6)/(Math.max(1.6,t.d)*Math.max(1.6,t.d));
      fx+=(b.pos.x-t.a.pos.x)*w; fz+=(b.pos.z-t.a.pos.z)*w;
    });
    // Stay near the middle so the bot does not get cornered.
    fx-=b.pos.x*0.05; fz-=b.pos.z*0.05;
    // Low timer: turn back and hand the TNT to the nearest player.
    const near=threats[0];
    if(state.timer<5.2 && near && near.d<9){
      fx=near.a.pos.x-b.pos.x; fz=near.a.pos.z-b.pos.z;
      jump=true;
    }
    if(b.onGround && b.jumpCd<=0 && Math.random()<dt*1.1){ jump=true; b.jumpCd=0.9; }
  } else if(carrier && carrier.alive && carrier!==b){
    // Chase the carrier. Lead the target a little, like a human player.
    const lead=0.18+0.22*b.skill;
    const tx=carrier.pos.x+(carrier.vel.x||0)*lead;
    const tz=carrier.pos.z+(carrier.vel.z||0)*lead;
    fx=tx-b.pos.x; fz=tz-b.pos.z;
    // Separate lanes so the bots do not stack on one line.
    if(b.slot && distXZ(b,carrier.pos)>3){
      const px=-fz, pz=fx, m=Math.hypot(px,pz)||1;
      fx+=px/m*0.55*b.slot; fz+=pz/m*0.55*b.slot;
    }
  } else {
    // Nobody has TNT: roam in a natural way.
    b.roam=(b.roam||0)+dt;
    fx=Math.sin(b.roam*0.8)*7-b.pos.x;
    fz=Math.cos(b.roam*1.05)*7-b.pos.z;
  }

  let m=Math.hypot(fx,fz)||1; fx/=m; fz/=m;
  // Imperfect steering makes the bots look human.
  const j=b.jitter||0, ca=Math.cos(j), sa=Math.sin(j);
  let mx=fx*ca-fz*sa, mz=fx*sa+fz*ca;
  if(b.hesitate>0){ mx=0; mz=0; }

  // Ledge sense: jump before a gap.
  if(b.onGround && b.jumpCd<=0 && (mx||mz)){
    const look=0.75+(b.hasTNT?0.4:0.15);
    if(topAt(b.pos.x+mx*look,b.pos.z+mz*look,b.pos.y+0.35)===null){ jump=true; b.jumpCd=0.55; }
  }
  // Height sense: hop up to a higher block on the path.
  if(b.onGround && b.jumpCd<=0){
    const h=topAt(b.pos.x+mx*1.1,b.pos.z+mz*1.1,b.pos.y+1.4);
    if(h!==null && h>b.pos.y+0.5){ jump=true; b.jumpCd=0.7; }
  }

  // Model looks along -Z.
  b.yaw=Math.atan2(-mx,-mz);
  return {x:mx,z:mz,jump};
}

// ---------- Camera ----------
function updateCamera(dt){
  const head=new THREE.Vector3(player.pos.x,player.pos.y+1.55,player.pos.z);
  if(player.alive) player.mesh.group.visible=!firstPerson;
  if(firstPerson){
    const eye=player.pos.y+1.58;
    camera.position.lerp(new THREE.Vector3(player.pos.x,eye,player.pos.z),Math.min(1,dt*20));
    const cp=Math.cos(pitch), sp=Math.sin(pitch);
    camera.lookAt(player.pos.x-Math.sin(yaw)*cp*8,eye+sp*8,player.pos.z-Math.cos(yaw)*cp*8);
    return;
  }
  // Wider chase distance on narrow screens so the player does not fill the view.
  const p=Math.max(-1.05,Math.min(0.55,pitch));
  const back=camera.aspect<1?12.5:5.6;
  const tx=player.pos.x+Math.sin(yaw)*back*Math.cos(p);
  const ty=player.pos.y+1.8+Math.sin(p)*back*-1;
  const tz=player.pos.z+Math.cos(yaw)*back*Math.cos(p);
  camera.position.lerp(new THREE.Vector3(tx,ty,tz),Math.min(1,dt*9));
  camera.lookAt(head.x,head.y,head.z);
}

// ---------- HUD ----------
let hudT=0;
const dpadDirs=new Set();
function updateHUD(){
  const el=$('timer');
  el.textContent=state.timer.toFixed(1);
  el.classList.toggle('danger',state.timer<5.5);
  const c=state.carrier;
  $('carrier').textContent='TNT: '+(c?(c.isPlayer?'YOU':c.name):'—');
  $('stats').innerHTML='Tags: '+state.tags+'<br>Best one-tap: '+(state.bestOneTap?Math.round(state.bestOneTap)+' ms':'—')+'<br>CPS: '+state.cps;
}

// ---------- Main loop ----------
let last=performance.now();
function loop(now){
  requestAnimationFrame(loop);
  const dt=Math.min(0.05,(now-last)/1000); last=now;
  if(state.started){
    if(state.running){
      // player movement
      let mx=0,mz=0;
      if(keys['KeyW']||keys['ArrowUp']) mz-=1;
      if(keys['KeyS']||keys['ArrowDown']) mz+=1;
      if(keys['KeyA']||keys['ArrowLeft']) mx-=1;
      if(keys['KeyD']||keys['ArrowRight']) mx+=1;
      if(dpadDirs.has('up')) mz-=1;
      if(dpadDirs.has('down')) mz+=1;
      if(dpadDirs.has('left')) mx-=1;
      if(dpadDirs.has('right')) mx+=1;
      const ml=Math.hypot(mx,mz);
      if(ml>1){ mx/=ml; mz/=ml; }
      // Camera-relative: forward is (-sin yaw, -cos yaw).
      const cy=Math.cos(yaw), sy=Math.sin(yaw);
      const wx=mx*cy + mz*sy;
      const wz=-mx*sy + mz*cy;
      // Smoothly interpolate player yaw towards movement direction if moving
      if (ml > 0.1) {
        const targetYaw = Math.atan2(wx, wz);
        let diff = targetYaw - player.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        player.yaw += diff * dt * 10; // Smooth rotation
      }
      updateActor(player,dt,wx,wz,false);
      // bots
      for(const b of actors){
        if(b===player||!b.alive) continue;
        const m=botThink(b,dt);
        updateActor(b,dt,m.x,m.z,m.jump);
      }
      // tag by contact
      for(let i=0;i<actors.length;i++){
        const a=actors[i]; if(!a.alive) continue;
        for(let j=i+1;j<actors.length;j++){
          const b=actors[j]; if(!b.alive) continue;
          const dx=a.pos.x-b.pos.x, dz=a.pos.z-b.pos.z, dy=Math.abs(a.pos.y-b.pos.y);
          if(dx*dx+dz*dz<1.2 && dy<1.4){
            if(a.hasTNT&&!b.hasTNT) passTNT(a,b);
            else if(b.hasTNT&&!a.hasTNT) passTNT(b,a);
          }
        }
      }
      // timer
      if(state.carrier && state.carrier.alive){
        state.timer=Math.max(0, state.timer-dt);
        if(state.timer===0){ explode(state.carrier); }
      }
      // CPS
      state.tapTimes=state.tapTimes.filter(t=>now-t<1000);
      state.cps=state.tapTimes.length;
    } else {
      state.blastTimer-=dt;
      if(state.blastTimer<=0) resetRound();
    }
    if(state.msgTimer>0){ state.msgTimer-=dt; if(state.msgTimer<=0) $('toast').style.opacity='0'; }
    updateParts(dt);
    updateCamera(dt);
  }
  // billboard TNT spin
  actors.forEach(a=>{ if(a.mesh.tnt.visible) a.mesh.tnt.rotation.y+=dt*3; });
  hudT-=dt; if(hudT<=0){ hudT=0.1; updateHUD(); }
  renderer.render(scene,camera);
}
requestAnimationFrame(loop);

addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
});
})();
