<script>
(function(){
'use strict';
const T=window.PK_TOKENS, icon=window.PKIcon, Feel=window.PKFeel;
const $=id=>document.getElementById(id);
const TOTAL=100;

/* ---------- static icons ---------- */
document.querySelectorAll('[data-icon]').forEach(el=>{ el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon, +(el.dataset.size||24))); });

/* ================= Design config (theme names, world palettes, star thresholds) ================= */
const WORLD_DEFAULTS=[
  {name:'First Light',color:'#E8C766',skyTop:'#5C93B8',skyBottom:'#F0D5A8',sun:'#FFF1D0',waterDeep:'#2F6A6A',waterShallow:'#7DB7A6',hemiSky:'#FFF3E0',hemiGround:'#6B6A5A',sunLight:'#FFF6E6'},
  {name:'Moss Steps',color:'#8FBF6A',skyTop:'#6FA3A0',skyBottom:'#DCE3B8',sun:'#FFF6D8',waterDeep:'#2E6468',waterShallow:'#86B79C',hemiSky:'#F4F7E4',hemiGround:'#5E6450',sunLight:'#FFF8E8'},
  {name:'Cedar Walk',color:'#4F9D82',skyTop:'#4E8A8C',skyBottom:'#CFE0CF',sun:'#FFF3DA',waterDeep:'#285C62',waterShallow:'#78AE9E',hemiSky:'#EAF3EA',hemiGround:'#4F5C4A',sunLight:'#FFF6E4'},
  {name:'Warm Rooftops',color:'#D98F62',skyTop:'#C98A6A',skyBottom:'#F4D7B0',sun:'#FFE6B8',waterDeep:'#356468',waterShallow:'#86B2A0',hemiSky:'#FFEEDC',hemiGround:'#6A594C',sunLight:'#FFE9CC'},
  {name:'Harbor Bells',color:'#6FA8C9',skyTop:'#5E8FB0',skyBottom:'#D9E2E0',sun:'#FFF4E2',waterDeep:'#2A5E6C',waterShallow:'#7FB4B2',hemiSky:'#EDF4F6',hemiGround:'#56606A',sunLight:'#FFF5E8'},
  {name:'Amber Quarry',color:'#D9A441',skyTop:'#B07A4A',skyBottom:'#F0CC96',sun:'#FFE2AE',waterDeep:'#3A6160',waterShallow:'#8FB49A',hemiSky:'#FFEED8',hemiGround:'#6B5A48',sunLight:'#FFE4C0'},
  {name:'Wind Terraces',color:'#A3B87A',skyTop:'#7FA6A0',skyBottom:'#DDE4C6',sun:'#FFF5DC',waterDeep:'#2F6566',waterShallow:'#84B6A4',hemiSky:'#F2F5E6',hemiGround:'#5E6250',sunLight:'#FFF7E6'},
  {name:'Sunset Foundry',color:'#E0795E',skyTop:'#B36A5E',skyBottom:'#F2B98A',sun:'#FFD9A6',waterDeep:'#3B5A62',waterShallow:'#93AD9E',hemiSky:'#FFE6D4',hemiGround:'#66544C',sunLight:'#FFDDBB'},
  {name:'Ember Ridge',color:'#C96A5A',skyTop:'#9C4F4A',skyBottom:'#E89A72',sun:'#FFCE96',waterDeep:'#3D525C',waterShallow:'#9BA79A',hemiSky:'#FFDDCF',hemiGround:'#5F4C48',sunLight:'#FFD3AE'},
  {name:'Last Horizon',color:'#B08BC9',skyTop:'#5B4E7A',skyBottom:'#D9A7B0',sun:'#FFE0C4',waterDeep:'#3A4A66',waterShallow:'#9A98B0',hemiSky:'#F0E2EE',hemiGround:'#544C62',sunLight:'#FFE8D6'}
];
let CFG={levelsPerWorld:10,unlock:'sequential',par:{base:1.6,spanPerSec:5.6,perBlock:0.18,three:1.22,two:1.85},worlds:WORLD_DEFAULTS,fromFile:false};
function normalizeCfg(c){
  const out={levelsPerWorld:10,unlock:'sequential',par:Object.assign({},CFG.par),worlds:[],fromFile:true};
  if(c&&typeof c==='object'){
    if(+c.levelsPerWorld>0) out.levelsPerWorld=+c.levelsPerWorld;
    if(c.unlock==='all'||c.unlock==='sequential') out.unlock=c.unlock;
    if(c.par) for(const k in out.par){ if(+c.par[k]>0) out.par[k]=+c.par[k]; }
    if(Array.isArray(c.worlds)&&c.worlds.length){ c.worlds.forEach((w,i)=>{ out.worlds.push(Object.assign({},WORLD_DEFAULTS[i%WORLD_DEFAULTS.length],w)); }); }
  }
  if(!out.worlds.length) out.worlds=WORLD_DEFAULTS.slice();
  return out;
}
function worldFor(n){ return CFG.worlds[Math.min(CFG.worlds.length-1, Math.floor((n-1)/CFG.levelsPerWorld))]; }
function worldCount(){ return Math.ceil(TOTAL/CFG.levelsPerWorld); }
function parSeconds(n){ const L=WORLD&&WORLD.levels[n-1]; if(!L) return 10; const span=L.x1-L.x0+1; return CFG.par.base + span/CFG.par.spanPerSec + L.nb*CFG.par.perBlock; }
function starTimes(n){ const p=parSeconds(n); return {three:Math.round(p*CFG.par.three*1000), two:Math.round(p*CFG.par.two*1000)}; }
function starsFor(n,ms){ if(ms==null) return 0; const t=starTimes(n); return ms<=t.three?3:ms<=t.two?2:1; }

/* ================= Renderer / scene ================= */
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,0.08,420);
camera.rotation.order='YXZ';
const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1));
renderer.setSize(innerWidth,innerHeight);
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.0;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
$('game').appendChild(renderer.domElement);
const cvs=renderer.domElement;

const hemi=new THREE.HemisphereLight(0xfff3e0,0x6b6a5a,0.55); scene.add(hemi);
const sunLight=new THREE.DirectionalLight(0xfff6e6,0.62); sunLight.position.set(0.5,1,0.35);
sunLight.castShadow=true;
sunLight.shadow.mapSize.width=1024; sunLight.shadow.mapSize.height=1024;
sunLight.shadow.camera.near=0.5; sunLight.shadow.camera.far=140;
sunLight.shadow.camera.left=-70; sunLight.shadow.camera.right=70;
sunLight.shadow.camera.top=70; sunLight.shadow.camera.bottom=-70;
sunLight.shadow.bias=-0.0004;
scene.add(sunLight);
scene.add(new THREE.AmbientLight(0xffffff,0.20));

/* ================= Bloom / post-processing (medium+ quality) ================= */
let bloomEnabled=false, bloomStrength=0.35;
let rtScene=null, rtBlurH=null, rtBlurV=null;
const postScene=new THREE.Scene();
const postCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const postQuad=new THREE.Mesh(new THREE.PlaneGeometry(2,2), new THREE.MeshBasicMaterial());
postQuad.frustumCulled=false; postScene.add(postQuad);
const bloomExtractMat=new THREE.ShaderMaterial({
  uniforms:{tDiffuse:{value:null}, threshold:{value:0.55}},
  vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,1.0); }',
  fragmentShader:'precision highp float; uniform sampler2D tDiffuse; uniform float threshold; varying vec2 vUv; void main(){ vec3 c=texture2D(tDiffuse,vUv).rgb; float l=dot(c,vec3(0.2126,0.7152,0.0722)); float k=smoothstep(threshold,threshold+0.25,l); gl_FragColor=vec4(c*k,1.0); }',
  depthTest:false,depthWrite:false
});
const bloomBlurMat=new THREE.ShaderMaterial({
  uniforms:{tDiffuse:{value:null}, resolution:{value:new THREE.Vector2(1,1)}, dir:{value:0}},
  vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,1.0); }',
  fragmentShader:'precision highp float; uniform sampler2D tDiffuse; uniform vec2 resolution; uniform float dir; varying vec2 vUv; void main(){ vec2 off = (dir<0.5)? vec2(1.0/resolution.x,0.0) : vec2(0.0,1.0/resolution.y); vec3 c=vec3(0.0); float w[5]; w[0]=0.227;w[1]=0.195;w[2]=0.122;w[3]=0.054;w[4]=0.016; c+=texture2D(tDiffuse,vUv).rgb*w[0]; for(int i=1;i<5;i++){ c+=texture2D(tDiffuse,vUv+off*float(i)).rgb*w[i]; c+=texture2D(tDiffuse,vUv-off*float(i)).rgb*w[i]; } gl_FragColor=vec4(c,1.0); }',
  depthTest:false,depthWrite:false
});
const bloomCompositeMat=new THREE.ShaderMaterial({
  uniforms:{tDiffuse:{value:null}, tBloom:{value:null}, strength:{value:0.35}},
  vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,1.0); }',
  fragmentShader:'precision highp float; uniform sampler2D tDiffuse; uniform sampler2D tBloom; uniform float strength; varying vec2 vUv; void main(){ vec3 base=texture2D(tDiffuse,vUv).rgb; vec3 bloom=texture2D(tBloom,vUv).rgb; gl_FragColor=vec4(base+bloom*strength,1.0); }',
  depthTest:false,depthWrite:false
});
function initBloom(){
  const w=renderer.domElement.width||innerWidth, h=renderer.domElement.height||innerHeight;
  if(rtScene) rtScene.dispose(); if(rtBlurH) rtBlurH.dispose(); if(rtBlurV) rtBlurV.dispose();
  rtScene=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat});
  const hw=Math.max(1,Math.floor(w/2)), hh=Math.max(1,Math.floor(h/2));
  rtBlurH=new THREE.WebGLRenderTarget(hw,hh,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat});
  rtBlurV=new THREE.WebGLRenderTarget(hw,hh,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat});
  bloomBlurMat.uniforms.resolution.value.set(hw,hh);
}
initBloom();

/* ================= Sky: gradient, sun disc and code-drawn clouds ================= */
const SUN_DIR=new THREE.Vector3(0.62,0.42,0.30).normalize();
function makeBlankCube(){
  const c=document.createElement('canvas'); c.width=c.height=2;
  const t=new THREE.CubeTexture([c,c,c,c,c,c]); t.needsUpdate=true; return t;
}
let nebulaReady=false;
const blankCube=makeBlankCube();
const skyU={uTop:{value:new THREE.Color('#5C93B8')},uBottom:{value:new THREE.Color('#F0D5A8')},uSunCol:{value:new THREE.Color('#FFF1D0')},uSunDir:{value:SUN_DIR.clone()},uTime:{value:0},uClouds:{value:1},uNebula:{value:blankCube},uNebulaMix:{value:0},uSunProc:{value:1}};
const nebulaCube=new THREE.CubeTextureLoader().setPath('./sky/nebula/').load(
  ['cubemap_1.png','cubemap_3.png','cubemap_4.png','cubemap_5.png','cubemap_0.png','cubemap_2.png'],
  ()=>{ nebulaReady=true; skyU.uNebula.value=nebulaCube; applySkyPack(); },
  undefined,
  ()=>{ nebulaReady=false; skyU.uNebula.value=blankCube; UI.nebulaSky=false; saveUI(); applySkyPack(); }
);
if('encoding' in nebulaCube) nebulaCube.encoding=THREE.sRGBEncoding;
const sky=new THREE.Mesh(new THREE.SphereGeometry(280,24,14),new THREE.ShaderMaterial({
  side:THREE.BackSide, depthWrite:false, fog:false, uniforms:skyU,
  vertexShader:'varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:[
    'precision highp float;',
    'uniform vec3 uTop,uBottom,uSunCol,uSunDir; uniform float uTime,uClouds,uSunProc,uNebulaMix; uniform samplerCube uNebula;',
    'varying vec3 vDir;',
    'float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }',
    'float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x), mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x), f.y); }',
    'float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<4;i++){ s+=a*noise(p); p*=2.03; a*=0.5; } return s; }',
    'void main(){',
    '  vec3 d=normalize(vDir);',
    '  float t=pow(clamp(d.y,0.0,1.0),0.55);',
    '  vec3 col=mix(uBottom,uTop,t);',
    '  vec3 sd=normalize(uSunDir); float sdot=max(dot(d,sd),0.0);',
    '  col+=uSunCol*(smoothstep(0.9986,0.9993,sdot)*0.85+pow(sdot,72.0)*0.24+pow(sdot,6.0)*0.07)*uSunProc;',
    '  if(uClouds>0.5&&d.y>0.02){',
    '    vec2 uv=d.xz/(d.y+0.24)*1.25+vec2(uTime*0.006,uTime*0.002);',
    '    float c=fbm(uv); float cover=smoothstep(0.50,0.76,c)*smoothstep(0.02,0.24,d.y);',
    '    vec3 cc=mix(vec3(0.88,0.87,0.84),uSunCol,0.35);',
    '    col=mix(col,cc,cover*0.5);',
    '  }',
    '  if(uNebulaMix>0.001){ vec4 nb=textureCube(uNebula,d); col=mix(col,nb.rgb,clamp(nb.a*uNebulaMix,0.0,1.0)); }',
    '  gl_FragColor=vec4(col,1.0);',
    '}'
  ].join('\n')
}));
sky.frustumCulled=false; sky.renderOrder=-2; scene.add(sky);
const nebulaSunTex=new THREE.TextureLoader().load('sky/nebula/sun.png');
if('encoding' in nebulaSunTex) nebulaSunTex.encoding=THREE.sRGBEncoding;
const nebulaSun=new THREE.Sprite(new THREE.SpriteMaterial({map:nebulaSunTex,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:0.95}));
nebulaSun.scale.set(110,110,1); nebulaSun.visible=false; nebulaSun.frustumCulled=false; scene.add(nebulaSun);

/* ================= Water: muted, shallow band, foam, soft reflection and contact shadow ================= */
const maskCv=document.createElement('canvas'); maskCv.width=2; maskCv.height=2;
const maskCtx0=maskCv.getContext('2d'); maskCtx0.fillStyle='#000'; maskCtx0.fillRect(0,0,2,2);
const maskTex=new THREE.CanvasTexture(maskCv);
maskTex.magFilter=THREE.LinearFilter; maskTex.minFilter=THREE.LinearMipmapLinearFilter; maskTex.generateMipmaps=true; maskTex.flipY=false;
const waterU={
  uTime:{value:0}, uShadow:{value:1}, uDeep:{value:new THREE.Color('#2F6A6A')}, uShallow:{value:new THREE.Color('#7DB7A6')},
  uSkyTop:{value:new THREE.Color('#5C93B8')}, uSkyBottom:{value:new THREE.Color('#F0D5A8')}, uSunCol:{value:new THREE.Color('#FFF1D0')},
  uSunDir:{value:SUN_DIR.clone()}, uCam:{value:new THREE.Vector3()}, uMask:{value:maskTex}, uMaskRect:{value:new THREE.Vector4(0,0,1,1)}
};
const waterMesh=new THREE.Mesh(new THREE.PlaneGeometry(700,700,1,1),new THREE.ShaderMaterial({
  uniforms:waterU, fog:false,
  vertexShader:'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
  fragmentShader:[
    'precision highp float;',
    'uniform float uTime,uShadow; uniform vec3 uDeep,uShallow,uSkyTop,uSkyBottom,uSunCol,uSunDir,uCam;',
    'uniform sampler2D uMask; uniform vec4 uMaskRect; varying vec3 vW;',
    'float mk(vec2 p){ vec2 uv=(p-uMaskRect.xy)*uMaskRect.zw; if(uv.x<0.0||uv.x>1.0||uv.y<0.0||uv.y>1.0) return 0.0; return texture2D(uMask,uv).r; }',
    'void main(){',
    '  vec3 V=normalize(uCam-vW); float dist=length(uCam-vW);',
    '  float w1=sin(vW.x*0.55+uTime*0.9)+sin(vW.z*0.42-uTime*0.7);',
    '  float w2=sin(vW.z*0.60+uTime*0.8)+sin(vW.x*0.37-uTime*0.5);',
    '  vec3 N=normalize(vec3(0.035*w1,1.0,0.035*w2));',
    '  float m=mk(vW.xz);',
    '  float band=smoothstep(0.02,0.10,m)*(1.0-smoothstep(0.10,0.55,m));',
    '  vec3 col=mix(uDeep,uShallow,clamp(band*0.85+0.08,0.0,1.0));',
    '  col*=1.0-0.32*uShadow*smoothstep(0.45,0.92,m);',
    '  float fres=pow(1.0-max(dot(N,V),0.0),3.0);',
    '  vec3 R=reflect(-V,N); vec3 skyc=mix(uSkyBottom,uSkyTop,clamp(R.y,0.0,1.0));',
    '  col=mix(col,skyc,0.16+0.42*fres);',
    '  col+=uSunCol*pow(max(dot(R,normalize(uSunDir)),0.0),120.0)*0.45;',
    '  float wob=0.035*sin(uTime*0.7+vW.x*1.3+vW.z*1.1);',
    '  float foam=smoothstep(0.02,0.06,m)*(1.0-smoothstep(0.10+wob,0.19+wob,m));',
    '  col=mix(col,vec3(0.92,0.95,0.93),foam*0.42);',
    '  col=mix(col,uSkyBottom,smoothstep(110.0,240.0,dist));',
    '  gl_FragColor=vec4(col,1.0);',
    '}'
  ].join('\n')
}));
waterMesh.rotation.x=-Math.PI/2; waterMesh.frustumCulled=false; waterMesh.renderOrder=-1; scene.add(waterMesh);
let waterY=100, maskW=1, maskD=1, maskX0=0, maskZ0=0;
function setWaterMask(rows,b){
  const pad=6; maskW=(b.x1-b.x0+1)+pad*2; maskD=(b.z1-b.z0+1)+pad*2; maskX0=b.x0-pad; maskZ0=b.z0-pad;
  const N=256; maskCv.width=N; maskCv.height=N;
  const ctx=maskCv.getContext('2d'); ctx.fillStyle='#000'; ctx.fillRect(0,0,N,N); ctx.fillStyle='#fff';
  const cols=new Set(), rx=Math.max(1.8,N/maskW*1.5), rz=Math.max(1.8,N/maskD*1.5);
  for(const r of rows){ const k=r[0]+','+r[2]; if(cols.has(k)) continue; cols.add(k); ctx.fillRect((r[0]-maskX0)/maskW*N-rx/2,(r[2]-maskZ0)/maskD*N-rz/2,rx,rz); }
  maskTex.image=maskCv; maskTex.needsUpdate=true;
  waterU.uMaskRect.value.set(maskX0,maskZ0,1/maskW,1/maskD);
}

/* ================= Textures / materials (project-owned files, untouched) ================= */
const TL=new THREE.TextureLoader(); const texCache={}, matCache={};
function getTex(file){
  if(texCache[file]) return texCache[file];
  const t=TL.load('textures/'+file+'.png');
  t.magFilter=THREE.NearestFilter; t.minFilter=THREE.NearestFilter; t.generateMipmaps=false;
  texCache[file]=t; return t;
}
function texEntry(key){
  if(TEX[key]) return TEX[key];
  const b=baseName(key);
  if(TEX[b]) return TEX[b];
  return ['concrete_white','#ff00ff'];
}
function matFor(key){
  if(matCache[key]) return matCache[key];
  const [file,tint]=texEntry(key);
  const m=new THREE.MeshLambertMaterial({map:getTex(file),color:new THREE.Color(tint),vertexColors:true});
  matCache[key]=m; return m;
}

/* ================= Block textures ================= */
const BUILTIN={
  lime_concrete:['concrete_lime','#ffffff'], yellow_concrete:['concrete_yellow','#ffffff'],
  orange_concrete:['concrete_orange','#ffffff'], red_concrete:['concrete_red','#ffffff'],
  start_pad:['pkr_start_pad_top','#ffffff'], finish_pad:['pkr_finish_pad_top','#ffffff']
};
const TEX=Object.assign({},BUILTIN,window.PK_TEX||{});
const baseName=k=>String(k).split('@')[0];

/* ================= Voxel mesher: vertex tint = lighter top, darker sides, darker bottom edge ================= */
const FACE=[
  {d:[1,0,0],  v:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},
  {d:[-1,0,0], v:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},
  {d:[0,1,0],  v:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},
  {d:[0,-1,0], v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},
  {d:[0,0,1],  v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},
  {d:[0,0,-1], v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}
];
const FUV=[[0,1],[1,1],[1,0],[0,0]];
function hash3(x,y,z){ const s=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453; return s-Math.floor(s); }
function buildBlockGroup(rows,setForCull){
  const G=new Map();
  for(let r=0;r<rows.length;r++){
    const x=rows[r][0], y=rows[r][1], z=rows[r][2], id=rows[r][3];
    const full=WORLD.pal[id]; const key=full.split(':').pop();
    const vary=0.95+0.08*hash3(x,y,z);
    for(let f=0;f<6;f++){
      const F=FACE[f]; if(setForCull.has((x+F.d[0])+','+(y+F.d[1])+','+(z+F.d[2]))) continue;
      let g=G.get(key); if(!g){ g={p:[],u:[],nrm:[],c:[],i:[],n:0}; G.set(key,g); }
      for(let k=0;k<4;k++){
        const v=F.v[k];
        g.p.push(x+v[0],y+v[1],z+v[2]); g.u.push(FUV[k][0],FUV[k][1]); g.nrm.push(F.d[0],F.d[1],F.d[2]);
        let sh; if(f===2) sh=1.07; else if(f===3) sh=0.55; else sh=(v[1]>0.5?1.0:0.76);
        const c=Math.min(1.25, sh*vary); g.c.push(c,c,c);
      }
      g.i.push(g.n,g.n+1,g.n+2,g.n,g.n+2,g.n+3); g.n+=4;
    }
  }
  const group=new THREE.Group();
  G.forEach((g,key)=>{
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(g.p,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(g.u,2));
    geo.setAttribute('normal',new THREE.Float32BufferAttribute(g.nrm,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(g.c,3));
    geo.setIndex(g.i);
    const mesh=new THREE.Mesh(geo,matFor(key));
    mesh.userData.key=key;
    mesh.castShadow=true; mesh.receiveShadow=true;
    mesh.matrixAutoUpdate=false; mesh.updateMatrix();
    group.add(mesh);
  });
  return group;
}
function disposeGroup(g){
  if(!g) return;
  g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); });
  g.parent&&g.parent.remove(g);
}
function disposeObj(o,disposeMats){
  if(!o) return;
  o.parent&&o.parent.remove(o);
  o.traverse&&o.traverse(n=>{ if(n.geometry) n.geometry.dispose(); if(disposeMats&&n.material){ if(Array.isArray(n.material)) n.material.forEach(m=>m.dispose()); else n.material.dispose(); } });
}

/* ================= Particles (landing dust, splash, world) ================= */
const PMAX=72;
const pPos=new Float32Array(PMAX*3), pCol=new Float32Array(PMAX*3);
pPos.fill(-9999);
const pGeo=new THREE.BufferGeometry();
pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
pGeo.setAttribute('color',new THREE.BufferAttribute(pCol,3));
const pMat=new THREE.PointsMaterial({size:0.17,vertexColors:true,transparent:true,opacity:0.9,depthWrite:false,sizeAttenuation:true});
const pMesh=new THREE.Points(pGeo,pMat); pMesh.frustumCulled=false; scene.add(pMesh);
const parts=[];
function addPart(x,y,z,vx,vy,vz,life,r,g,b){
  if(parts.length>=PMAX) parts.shift();
  parts.push({x,y,z,vx,vy,vz,life,max:life,r,g,b});
}
function spawnDust(x,y,z,n){
  for(let i=0;i<n;i++){ const a=Math.random()*6.283, sp=0.5+Math.random()*0.8; addPart(x+Math.cos(a)*0.2,y+0.06,z+Math.sin(a)*0.2,Math.cos(a)*sp,0.5+Math.random()*0.7,Math.sin(a)*sp,0.35+Math.random()*0.2,0.86,0.83,0.74); }
}
function spawnSplash(x,y,z){
  for(let i=0;i<12;i++){ const a=Math.random()*6.283, sp=0.6+Math.random()*1.3; addPart(x+Math.cos(a)*0.2,y+0.05,z+Math.sin(a)*0.2,Math.cos(a)*sp,1.6+Math.random()*1.8,Math.sin(a)*sp,0.45+Math.random()*0.25,0.78,0.90,0.88); }
}
function clearParts(){ parts.length=0; for(let i=0;i<PMAX;i++){ pPos[i*3+1]=-9999; } pGeo.attributes.position.needsUpdate=true; }
function updateParts(dt){
  if(!parts.length) return;
  for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.life-=dt; if(p.life<=0){ parts.splice(i,1); } else { p.vy-=5.5*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.z+=p.vz*dt; } }
  for(let i=0;i<PMAX;i++){
    if(i<parts.length){ const p=parts[i]; const k=Math.min(1,p.life/(p.max*0.6)); pPos[i*3]=p.x; pPos[i*3+1]=p.y; pPos[i*3+2]=p.z; pCol[i*3]=p.r*k; pCol[i*3+1]=p.g*k; pCol[i*3+2]=p.b*k; }
    else { pPos[i*3+1]=-9999; }
  }
  pGeo.attributes.position.needsUpdate=true; pGeo.attributes.color.needsUpdate=true;
}

/* ================= Game state ================= */
const S={mode:'boot',level:1,running:false,won:false,time:0,timerOn:false,paused:false,respawning:false,splashed:false,attempts:0,checkpoint:null,camYaw:0,camPitch:0};
let WORLD=null, worldGroup=null, levelGroup=null, beacon=null, cpMarker=null, levelMeta=null, solidSet=null, rowsByLevel=null;
let fogObj=null, particlesOn=true;
const BEST={}; try{ Object.assign(BEST, JSON.parse(localStorage.getItem('pk_best100')||'{}')); }catch(e){}
const SET={sens:Math.max(0.4,Math.min(2.5,Number(localStorage.getItem('pk_sens'))||1))};

/* UI settings live under their own key; the old keys (pk_best100, pk_sens, pk_cur) are unchanged. */
const UI_DEFAULT={padSize:1,padOpacity:0.92,padSide:'left',quality:'medium',fps:false,nebulaSky:true,music:35,sfx:70,mute:false,haptics:true,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches,bigHud:false,firstRunDone:Object.keys(BEST).length>0};
let UI=Object.assign({},UI_DEFAULT);
try{ Object.assign(UI, JSON.parse(localStorage.getItem('pk_ui')||'{}')); }catch(e){}
function saveUI(){ try{ localStorage.setItem('pk_ui',JSON.stringify(UI)); }catch(e){} }

/* ================= Player ================= */
const P={x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,onGround:false,lastGround:0,jumpBuf:0};
const keys={}; const dpadDirs=new Set();
function wantMove(){ return (keys.KeyW||keys.ArrowUp||dpadDirs.has('up')?1:0)-(keys.KeyS||keys.ArrowDown||dpadDirs.has('down')?1:0); }
function wantStrafe(){ return (keys.KeyD||keys.ArrowRight||dpadDirs.has('right')?1:0)-(keys.KeyA||keys.ArrowLeft||dpadDirs.has('left')?1:0); }

/* ---- collision (real converted map blocks) — unchanged ---- */
function solidAt(bx,by,bz){ return solidSet?solidSet.has(bx+','+by+','+bz):false; }
const PR=0.3, PH=1.8;
function collides(x,y,z){
  const x0=Math.floor(x-PR+1e-5), x1=Math.floor(x+PR-1e-5);
  const z0=Math.floor(z-PR+1e-5), z1=Math.floor(z+PR-1e-5);
  const y0=Math.floor(y+1e-5), y1=Math.floor(y+PH-1e-5);
  for(let by=y0;by<=y1;by++) for(let bz=z0;bz<=z1;bz++) for(let bx=x0;bx<=x1;bx++) if(solidAt(bx,by,bz)) return true;
  return false;
}
function moveAxis(axis,amt){
  if(amt===0) return;
  const p=P;
  if(axis==='x') p.x+=amt; else if(axis==='z') p.z+=amt; else p.y+=amt;
  if(!collides(p.x,p.y,p.z)) return;
  const step=-Math.sign(amt)*0.02; let guard=0;
  if(axis==='x'){ while(collides(p.x,p.y,p.z)&&guard++<80) p.x+=step; p.vx=0; }
  else if(axis==='z'){ while(collides(p.x,p.y,p.z)&&guard++<80) p.z+=step; p.vz=0; }
  else { while(collides(p.x,p.y,p.z)&&guard++<120) p.y+=step; if(amt<0){ p.onGround=true; P.lastGround=performance.now(); } p.vy=0; }
}
function queueJump(){
  P.jumpBuf=0.13; if(S.mode==='level'&&S.running&&!S.won) S.timerOn=true;
  Feel.unlock(); Feel.sfx('jump');
  if(COACH.step===1) coachAdvance();
}
function doJump(){
  P.vy=8.8; P.onGround=false; P.lastGround=0; P.jumpBuf=0;
  if(S.mode==='level'&&S.running&&!S.won) S.timerOn=true;
}

/* ================= World loading (real progress) ================= */
let booting=false;
function setProgress(p,label){
  p=Math.max(0,Math.min(100,p)); $('loadFill').style.width=p+'%';
  $('loadTxt').textContent=(label||'Loading world')+' · '+Math.round(p)+'%';
}
function loadConfig(){
  return fetch('parkour/theme_names.json').then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); })
    .then(c=>normalizeCfg(c)).catch(e=>{ console.warn('theme_names.json not loaded, using built-in names',e); return normalizeCfg(null); });
}
function loadWorldXHR(){
  return new Promise((res,rej)=>{
    const x=new XMLHttpRequest(); x.open('GET','parkour/world.json'); x.responseType='json';
    x.onprogress=e=>{ if(e.lengthComputable) setProgress(8+58*(e.loaded/e.total),'Loading world'); };
    x.onload=()=>{ if(x.status>=200&&x.status<300&&x.response) res(x.response); else rej(new Error('HTTP '+x.status)); };
    x.onerror=()=>rej(new Error('Network error'));
    x.send();
  });
}
function raf2(){ return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))); }
function showError(e){
  console.warn('Load failed',e);
  $('loadBox').hidden=true; $('errBox').hidden=false;
  $('loading').hidden=false;
  $('errMsg').textContent=(e&&e.message?e.message+'. ':'')+'Check that parkour/world.json is there, then try again.';
}
function loadWorld(){
  if(WORLD) return Promise.resolve(true);
  return boot().then(()=>!!WORLD);
}
async function boot(){
  if(booting) return; booting=true;
  $('loading').hidden=false; $('loadBox').hidden=false; $('errBox').hidden=true;
  setProgress(3,'Loading world');
  try{
    CFG=await loadConfig();
    setProgress(8,'Loading world');
    const w=await loadWorldXHR();
    WORLD=w;
    rowsByLevel=[]; for(let i=0;i<TOTAL;i++) rowsByLevel.push([]);
    for(const r of w.blocks){ const li=(r[2]+4)>>3; if(rowsByLevel[li]) rowsByLevel[li].push(r); }
    setProgress(72,'Building platforms');
    await raf2();
    if(worldGroup){ disposeGroup(worldGroup); worldGroup=null; }
    worldGroup=buildBlockGroup(WORLD.blocks, setRows(WORLD.blocks));
    setProgress(92,'Preparing sky and water');
    await raf2();
    buildLevels();
    setProgress(100,'Ready');
    await raf2();
    $('loading').hidden=true;
    booting=false;
    gotoHub();
  }catch(e){
    booting=false; WORLD=null; showError(e);
  }
}
function setRows(rows){
  const st=new Set();
  for(const r of rows) st.add(r[0]+','+r[1]+','+r[2]);
  solidSet=st; return st;
}

/* ================= World look helpers ================= */
function applyWorldLook(W, wy, rows, b, near, far){
  skyU.uTop.value.set(W.skyTop); skyU.uBottom.value.set(W.skyBottom); skyU.uSunCol.value.set(W.sun);
  waterU.uDeep.value.set(W.waterDeep); waterU.uShallow.value.set(W.waterShallow);
  waterU.uSkyTop.value.set(W.skyTop); waterU.uSkyBottom.value.set(W.skyBottom); waterU.uSunCol.value.set(W.sun);
  hemi.color.set(W.hemiSky); hemi.groundColor.set(W.hemiGround); sunLight.color.set(W.sunLight);
  waterY=wy; waterMesh.position.y=wy;
  setWaterMask(rows,b);
  fogObj=new THREE.Fog(new THREE.Color(W.skyBottom).lerp(new THREE.Color(W.skyTop),0.3), near, far);
  refreshFog();
}
function refreshFog(){
  const low=UI.quality==='low';
  if(scene.fog!==(low?null:fogObj)){
    scene.fog=low?null:fogObj;
    for(const k in matCache) matCache[k].needsUpdate=true;
  }
  waterU.uShadow.value=low?0:1;
  particlesOn=!low;
  if(low) clearParts();
  pMesh.visible=!low;
  applySkyPack();
}
function applySkyPack(){
  const on=!!UI.nebulaSky && nebulaReady;
  skyU.uNebulaMix.value=on?1:0;
  skyU.uSunProc.value=on?0:1;
  skyU.uClouds.value=(UI.quality==='low'||on)?0:1;
  nebulaSun.visible=on;
  if(on) nebulaSun.position.copy(camera.position).addScaledVector(SUN_DIR,250);
}
function applyQuality(){
  const q=UI.quality;
  if(q==='low') renderer.setPixelRatio(0.66);
  else if(q==='high') renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  else renderer.setPixelRatio(Math.min(devicePixelRatio||1,1));
  renderer.setSize(innerWidth,innerHeight);
  initBloom();
  bloomEnabled = q!=='low';
  bloomStrength = (q==='high')?0.5:0.35;
  bloomCompositeMat.uniforms.strength.value=bloomStrength;
  const shadowsOn = q!=='low';
  renderer.shadowMap.enabled=shadowsOn;
  sunLight.castShadow=shadowsOn;
  scene.traverse(o=>{ if(o.isMesh && o!==sky && o!==waterMesh){ o.castShadow=shadowsOn; o.receiveShadow=shadowsOn; } });
  $('fps').hidden=!UI.fps;
  refreshFog();
}

/* ================= Level build ================= */
function setWaterBoundsFromMeta(L){ return {x0:L.x0,x1:L.x1,z0:L.z0,z1:L.z1}; }
function buildCpMarker(cp){
  const g=new THREE.Group();
  const ringMat=new THREE.MeshBasicMaterial({color:0x74BDB4,transparent:true,opacity:0.9,depthWrite:false});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.07,8,28),ringMat); ring.rotation.x=Math.PI/2; ring.position.y=0.08; g.add(ring);
  const inner=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.05,8,20),ringMat); inner.rotation.x=Math.PI/2; inner.position.y=0.08; g.add(inner);
  const postMat=new THREE.MeshBasicMaterial({color:0x74BDB4});
  const post=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,1.15,8),postMat); post.position.set(0.92,0.62,0); g.add(post);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(0.13,10,8),postMat); knob.position.set(0.92,1.28,0); g.add(knob);
  g.position.set(cp.x,cp.y+0.02,cp.z);
  scene.add(g);
  cpMarker={group:g,ring,inner,post,knob,ringMat,postMat,mats:[ringMat,postMat]};
}
function buildBeacon(goal){
  const g=new THREE.Group();
  const beamMat=new THREE.MeshBasicMaterial({color:0xF2B45C,transparent:true,opacity:0.26,depthWrite:false});
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.22,8,10,1,true),beamMat); beam.position.y=4.0; g.add(beam);
  const solidMat=new THREE.MeshBasicMaterial({color:0xF2B45C});
  const gem=new THREE.Mesh(new THREE.OctahedronGeometry(0.34,0),solidMat); gem.position.y=2.2; g.add(gem);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(0.74,0.06,8,28),solidMat); ring.rotation.x=Math.PI/2; ring.position.y=0.08; g.add(ring);
  const ring2=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.05,8,24),solidMat); ring2.rotation.x=Math.PI/2; ring2.position.y=0.08; g.add(ring2);
  g.position.set(goal.x,goal.y+0.02,goal.z);
  scene.add(g);
  beacon={group:g,gem,beam,ring,ring2,mats:[beamMat,solidMat]};
}
function buildLevel(n){
  const L=WORLD.levels[n-1]; const W=worldFor(n);
  disposeObj(levelGroup); levelGroup=null; disposeObj(cpMarker&&cpMarker.group,true); cpMarker=null; disposeObj(beacon&&beacon.group,true); beacon=null;
  if(worldGroup&&worldGroup.parent) scene.remove(worldGroup);
  const rows=rowsByLevel[n-1]; const st=setRows(rows);
  levelGroup=buildBlockGroup(rows,st); scene.add(levelGroup);
  applyWorldLook(W, L.minY-1.4, rows, setWaterBoundsFromMeta(L), 45, 135);
  const start={x:L.start[0],y:L.start[1],z:L.start[2]}, goal={x:L.finish[0],y:L.finish[1],z:L.finish[2]}, cp={x:L.cp[0],y:L.cp[1],z:L.cp[2]};
  levelMeta={level:n,goal,cp,cpset:false,minY:L.minY,tier:L.tier,block:L.block,nb:rows.length,waterY:L.minY-1.4};
  buildBeacon(goal); buildCpMarker(cp);
  S.checkpoint={x:start.x,y:start.y,z:start.z};
  clearParts();
  hudLevel(n);
}
function applyHubLook(){
  const b={x0:0,x1:76,z0:-1,z1:794};
  applyWorldLook(CFG.worlds[0], 95, WORLD.blocks, b, 60, 230);
}

/* ================= Mode switching ================= */
function resetPlayerAt(x,y,z,yaw,pitch){ P.x=x; P.y=y; P.z=z; P.vx=P.vy=P.vz=0; P.yaw=yaw; P.pitch=pitch; P.onGround=false; P.jumpBuf=0; }
const SCREENS=['hub','levels','pause','settings','clear','confirm','credits'];
function closeAllScreens(){ SCREENS.forEach(id=>Feel.hideNow($(id))); hidePop(); }
function showHud(v){ $('hud').hidden=!v; }

function startLevel(n){
  if(!WORLD){ boot(); return; }
  n=Math.max(1,Math.min(TOTAL,n|0));
  closeAllScreens();
  S.mode='level'; S.level=n; S.running=true; S.won=false; S.time=0; S.timerOn=false; S.paused=false; S.respawning=false; S.splashed=false; S.attempts=0;
  buildLevel(n);
  const st=S.checkpoint; resetPlayerAt(st.x, st.y+0.02, st.z, -Math.PI/2, -0.10);
  S.camYaw=-Math.PI/2; S.camPitch=-0.10;
  showHud(true);
  $('dip').classList.remove('is-on');
  try{ localStorage.setItem('pk_cur',String(n)); }catch(e){}
  updateHudTime(); updateTries();
  const touch=matchMedia('(pointer:coarse)').matches;
  showHint(n===1&&!UI.firstRunDone?'':(touch?'Pad to move · Drag to look · Hold jump to keep moving':'WASD move · Space jump · Drag to look · R respawn'),4200);
  refreshLevels();
  maybeStartCoach();
}
function startWorld(){
  if(!WORLD){ boot(); return; }
  closeAllScreens();
  disposeObj(levelGroup); levelGroup=null; disposeObj(cpMarker&&cpMarker.group,true); cpMarker=null; disposeObj(beacon&&beacon.group,true); beacon=null;
  const st=setRows(WORLD.blocks);
  if(!worldGroup) worldGroup=buildBlockGroup(WORLD.blocks,st);
  if(worldGroup.parent!==scene) scene.add(worldGroup);
  S.mode='world'; S.running=true; S.won=false; S.time=0; S.timerOn=false; S.paused=false; S.respawning=false; S.splashed=false; S.attempts=0;
  applyWorldLook(CFG.worlds[0], 95, WORLD.blocks, {x0:0,x1:76,z0:-1,z1:794}, 70, 260);
  const sp=WORLD.spawn; resetPlayerAt(sp[0],sp[1]+0.02,sp[2],-Math.PI/2,-0.10);
  S.camYaw=-Math.PI/2; S.camPitch=-0.10;
  showHud(true);
  $('hLv').textContent='Map'; $('hOf').textContent='100 levels'; $('hWorld').textContent='Whole map world';
  $('hTime').textContent='Free'; $('hBest').textContent='No timer'; $('hTries').hidden=true;
  showHint('Pad to move · Drag to look · Fall sends you to the start',3600);
  refreshLevels();
}
function gotoHub(){
  if(!WORLD){ boot(); return; }
  closeAllScreens();
  S.mode='hub'; S.running=false; S.paused=false; S.won=false; S.respawning=false;
  disposeObj(levelGroup); levelGroup=null; disposeObj(cpMarker&&cpMarker.group,true); cpMarker=null; disposeObj(beacon&&beacon.group,true); beacon=null;
  clearParts();
  if(worldGroup&&worldGroup.parent!==scene) scene.add(worldGroup);
  applyHubLook();
  showHud(false);
  updateHub();
  Feel.show($('hub'));
}
function nextLevelToPlay(){ let n=1; while(n<TOTAL&&BEST[n]) n++; return n; }
function clearedCount(){ let c=0; for(let n=1;n<=TOTAL;n++) if(BEST[n]) c++; return c; }
function totalStars(){ let s=0; for(let n=1;n<=TOTAL;n++) if(BEST[n]) s+=starsFor(n,BEST[n]); return s; }

/* ================= HUD ================= */
let hintTimer=0;
function showHint(text,ms){
  const el=$('hintCap'); if(!text){ el.classList.remove('is-on'); return; }
  el.textContent=text; el.classList.add('is-on'); clearTimeout(hintTimer);
  if(ms) hintTimer=setTimeout(()=>el.classList.remove('is-on'),ms);
}
function fmt(ms){ const s=Math.max(0,ms)/1000; const m=Math.floor(s/60); const r=(s-m*60); return m+':'+(r<10?'0':'')+r.toFixed(1); }
function hudLevel(n){
  const L=levelMeta, W=worldFor(n);
  $('hLv').textContent=String(n); $('hOf').textContent='of '+TOTAL; $('hWorld').textContent=W.name;
  const b=BEST[n]; $('hBest').textContent='Best '+(b?fmt(b):'—'); $('hTime').textContent='0:00.0';
  updateTries();
}
function updateTries(){ const el=$('hTries'); if(S.attempts>0){ el.hidden=false; el.textContent='Tries '+S.attempts; } else el.hidden=true; }
function updateHudTime(){ if(S.mode==='level') $('hTime').textContent=fmt(S.time); }
function updateHub(){
  const c=clearedCount(), stars=totalStars(), next=nextLevelToPlay();
  $('hubSub').textContent=TOTAL+' levels · '+worldCount()+' worlds';
  $('hubCleared').textContent=c+' of '+TOTAL+' cleared';
  $('hubStars').textContent=stars+' / '+(TOTAL*3);
  $('hubBar').style.width=(c/TOTAL*100)+'%';
  $('hubPlayTxt').textContent=(c===0?'Play level 1':'Continue level '+next);
  $('hubVer').textContent='v'+T.version; $('aboutVer').textContent=T.version; $('crVer').textContent=T.version;
}

/* ================= First-run coach (3 steps, level 1 only, remembered) ================= */
const COACH={step:-1, target:null};
const COACH_STEPS=[
  {target:'dpadWrap', cls:'coach--pad', txt:'Move with the pad', sub:'Tap and hold an arrow to walk. On a keyboard use WASD or the arrow keys.'},
  {target:'jumpWrap', cls:'coach--jump', txt:'Jump with this button', sub:'Tap to jump. Hold a direction while jumping to cross gaps. Keyboard: Space.'},
  {target:null, cls:'coach--beacon', txt:'Reach the amber beacon', sub:'The teal ring is your checkpoint. If you fall, you restart from it.'}
];
function maybeStartCoach(){ if(UI.firstRunDone||S.level!==1||S.mode!=='level') return; COACH.step=0; renderCoach(); }
function renderCoach(){
  const el=$('coach'), st=COACH_STEPS[COACH.step]; if(!st){ hideCoach(true); return; }
  if(COACH.target) COACH.target.classList.remove('coach-target');
  el.className='coach '+st.cls; el.hidden=false;
  $('coachStep').textContent='Step '+(COACH.step+1)+' of 3';
  $('coachTxt').textContent=st.txt; $('coachSub').textContent=st.sub;
  if(st.target){ COACH.target=$(st.target); COACH.target.classList.add('coach-target'); }
  void el.offsetWidth; el.classList.add('is-open');
}
function coachAdvance(){
  if(COACH.step<0||UI.firstRunDone||S.mode!=='level') return;
  COACH.step++;
  if(COACH.step>=COACH_STEPS.length){ finishCoach(); return; }
  renderCoach();
}
function finishCoach(){ UI.firstRunDone=true; saveUI(); hideCoach(true); }
function hideCoach(markDone){
  if(COACH.target){ COACH.target.classList.remove('coach-target'); COACH.target=null; }
  COACH.step=-1; Feel.hideNow($('coach'));
  if(markDone&&!UI.firstRunDone&&S.mode==='level'&&S.level===1){ /* only Skip marks it done */ }
}

/* ================= Levels screen (10 worlds x 10 levels, virtualized) ================= */
const LV={built:false, refs:[]};
let popTimer=0, popSuppress=false;
function buildLevels(){
  if(LV.built) return; LV.built=true;
  const list=$('lvlList'); list.innerHTML=''; LV.refs=[];
  for(let wi=0;wi<worldCount();wi++){
    const W=worldFor(wi*CFG.levelsPerWorld+1);
    const a=wi*CFG.levelsPerWorld+1, b=Math.min(TOTAL,a+CFG.levelsPerWorld-1);
    const sec=document.createElement('section'); sec.className='wsec'; sec.dataset.world=wi;
    sec.innerHTML='<div class="wsec__head"><span class="wsec__chip" style="background:'+W.color+'"></span><h3 class="wsec__name"></h3><span class="wsec__range">Levels '+a+'–'+b+'</span><div class="wsec__prog"><div class="bar"><i></i></div><span class="wsec__stars"></span></div></div><div class="lgrid"></div>';
    sec.querySelector('.wsec__name').textContent=W.name;
    const grid=sec.querySelector('.lgrid');
    grid.style.gridTemplateColumns='repeat('+CFG.levelsPerWorld+',minmax(0,1fr))';
    list.appendChild(sec);
    LV.refs.push({sec,grid,wi,rendered:false,tiles:[],bar:sec.querySelector('.bar>i'),stars:sec.querySelector('.wsec__stars')});
  }
  const sc=$('lvlScroll');
  let ticking=false;
  sc.addEventListener('scroll',()=>{ if(ticking) return; ticking=true; requestAnimationFrame(()=>{ ticking=false; updateVisibleTiles(); hidePop(); }); },{passive:true});
}
function renderTiles(wi){
  const r=LV.refs[wi]; if(r.rendered) return; r.rendered=true;
  const a=wi*CFG.levelsPerWorld+1, b=Math.min(TOTAL,a+CFG.levelsPerWorld-1);
  for(let n=a;n<=b;n++){
    const btn=document.createElement('button'); btn.type='button'; btn.className='tile'; btn.dataset.n=n;
    btn.addEventListener('click',e=>{ if(popSuppress){ popSuppress=false; return; } onTileClick(n,btn); });
    btn.addEventListener('pointerdown',e=>{ clearTimeout(popTimer); popSuppress=false; const sx=e.clientX, sy=e.clientY; popTimer=setTimeout(()=>{ popSuppress=true; openPop(btn,n); },450); btn.__sx=sx; btn.__sy=sy; });
    const cancel=()=>clearTimeout(popTimer);
    btn.addEventListener('pointerup',cancel); btn.addEventListener('pointercancel',cancel); btn.addEventListener('pointerleave',cancel);
    btn.addEventListener('contextmenu',e=>{ e.preventDefault(); openPop(btn,n); });
    r.grid.appendChild(btn); r.tiles.push(btn);
  }
  updateTileStates(r);
}
function updateVisibleTiles(){
  const sc=$('lvlScroll'); if(!sc.clientHeight) return;
  const top=sc.scrollTop, bot=top+sc.clientHeight;
  LV.refs.forEach(r=>{ const t=r.sec.offsetTop, h=r.sec.offsetHeight; if(t<bot+700&&t+h>top-700) renderTiles(r.wi); });
}
function tileHTML(n){
  const best=BEST[n], locked=isLocked(n);
  if(locked) return icon('lock',16)+'<span class="tile__n">'+n+'</span>';
  const stars=starsFor(n,best); let s='<span class="tile__n">'+n+'</span><span class="tile__stars">';
  for(let i=0;i<3;i++) s+=icon('star',12,i<stars?'on':'');
  return s+'</span>';
}
function isLocked(n){ if(CFG.unlock!=='sequential'||n<=1) return false; return n>highestUnlocked(); }
function highestUnlocked(){ let m=1; for(let n=1;n<=TOTAL;n++) if(BEST[n]) m=Math.max(m,n+1); return Math.min(TOTAL,m); }
function updateTileStates(r){
  const a=r.wi*CFG.levelsPerWorld+1; let starsW=0, done=0, tot=Math.min(CFG.levelsPerWorld,TOTAL-a+1);
  for(const btn of r.tiles){
    const n=+btn.dataset.n, best=BEST[n], locked=isLocked(n), stars=starsFor(n,best);
    if(best){ starsW+=stars; done++; }
    btn.classList.toggle('tile--locked',locked);
    btn.classList.toggle('tile--done',!locked&&!!best);
    btn.classList.toggle('tile--cur',S.mode==='level'&&n===S.level);
    if(locked) btn.setAttribute('aria-disabled','true'); else btn.removeAttribute('aria-disabled');
    btn.setAttribute('aria-label','Level '+n+(locked?', locked':(best?', best '+fmt(best)+', '+stars+' of 3 stars':', not cleared')));
    const html=tileHTML(n); if(btn.__html!==html){ btn.innerHTML=html; btn.__html=html; }
  }
  r.bar.style.width=(starsW/(tot*3)*100)+'%';
  r.stars.textContent=starsW+' / '+(tot*3);
}
function refreshLevels(){
  if(!LV.built) return;
  LV.refs.forEach(r=>{ if(r.rendered) updateTileStates(r); else { r.bar.style.width='0%'; r.stars.textContent='0 / '+(CFG.levelsPerWorld*3); } });
  const st=totalStars(); $('lvlStars').textContent=st+' / '+(TOTAL*3);
  updateHub();
}
function onTileClick(n,btn){
  if(isLocked(n)){ openPop(btn,n); return; }
  Feel.unlock(); Feel.sfx('tap'); startLevel(n);
}
function openPop(btn,n){
  const pop=$('tilePop'); const locked=isLocked(n), best=BEST[n], t=starTimes(n);
  let html;
  if(locked){ html='<b>Level '+n+'</b><small>Clear level '+(n-1)+' first to unlock it.</small>'; }
  else if(best){ html='<b>Level '+n+' · Best '+fmt(best)+'</b><small>3 stars under '+fmt(t.three)+'</small><small>2 stars under '+fmt(t.two)+'</small>'; }
  else { html='<b>Level '+n+' · No best yet</b><small>3 stars under '+fmt(t.three)+'</small><small>2 stars under '+fmt(t.two)+'</small>'; }
  pop.innerHTML=html; pop.hidden=false;
  const r=btn.getBoundingClientRect(), w=232, h=pop.offsetHeight||70;
  let left=Math.max(8,Math.min(innerWidth-w-8, r.left+r.width/2-w/2));
  let top=r.bottom+8; if(top+h>innerHeight-8) top=r.top-h-8;
  pop.style.left=left+'px'; pop.style.top=Math.max(8,top)+'px';
  clearTimeout(pop.__t); pop.__t=setTimeout(hidePop,3200);
}
function hidePop(){ const p=$('tilePop'); if(!p.hidden){ p.hidden=true; } }
function openLevels(from){
  SCR.levelsFrom=from; buildLevels(); refreshLevels();
  if(from==='pause') Feel.hideNow($('pause')); else if(from==='hub') Feel.hide($('hub'));
  Feel.show($('levels'));
  requestAnimationFrame(()=>{ updateVisibleTiles(); scrollToCurrent(); });
}
function closeLevels(){
  Feel.hide($('levels')); hidePop();
  const f=SCR.levelsFrom;
  if(f==='pause') Feel.show($('pause')); else if(f==='hub') Feel.show($('hub'));
}
function scrollToCurrent(){
  const sc=$('lvlScroll');
  const n=(S.mode==='level'?S.level:nextLevelToPlay());
  const wi=Math.min(LV.refs.length-1,Math.floor((n-1)/CFG.levelsPerWorld));
  const r=LV.refs[wi]; if(!r) return;
  const top=Math.max(0,r.sec.offsetTop-8);
  if('scrollBehavior' in document.documentElement.style && !Feel.isReduced()) sc.scrollTo({top,behavior:'smooth'}); else sc.scrollTop=top;
  setTimeout(updateVisibleTiles,60);
}

/* ================= Pause / settings / dialogs ================= */
const SCR={levelsFrom:'hub',settingsFrom:'hub',creditsFrom:'settings'};
function pauseGame(){
  if(!(S.mode==='level'||S.mode==='world')||!S.running||S.won||S.paused) return;
  S.paused=true; hidePop();
  if(S.mode==='level'){ const n=S.level; $('pauseSub').textContent='Level '+n+' · '+worldFor(n).name; }
  else $('pauseSub').textContent='Whole map world';
  $('pRestart').hidden=(S.mode!=='level');
  Feel.unlock(); Feel.sfx('tap'); Feel.show($('pause'));
}
function resumeGame(){ S.paused=false; Feel.hide($('pause')); }
function openSettings(from){
  SCR.settingsFrom=from; syncSettings();
  if(from==='pause') Feel.hideNow($('pause'));
  Feel.show($('settings'));
}
function closeSettings(){
  Feel.hide($('settings'));
  const f=SCR.settingsFrom; if(f==='pause'){ Feel.show($('pause')); }
}
function openCredits(from){ SCR.creditsFrom=from; Feel.show($('credits')); }
function closeCredits(){ Feel.hide($('credits')); }

/* ================= Settings UI ================= */
function setSwitch(el,v){ el.setAttribute('aria-checked',v?'true':'false'); }
function setSeg(el,v){ el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.v===String(v)?'true':'false')); }
function syncSettings(){
  $('rngSens').value=Math.round(SET.sens*100); $('valSens').textContent=SET.sens.toFixed(1)+'x';
  setSeg($('segPad'),UI.padSize);
  $('rngPadOp').value=Math.round(UI.padOpacity*100); $('valPadOp').textContent=Math.round(UI.padOpacity*100)+'%';
  setSeg($('segSide'),UI.padSide);
  setSeg($('segQ'),UI.quality);
  setSwitch($('swNebula'),UI.nebulaSky);
  setSwitch($('swFps'),UI.fps);
  $('rngMusic').value=UI.music; $('valMusic').textContent=UI.music+'%';
  $('rngSfx').value=UI.sfx; $('valSfx').textContent=UI.sfx+'%';
  setSwitch($('swMute'),UI.mute); setSwitch($('swHaptics'),UI.haptics);
  setSwitch($('swReduced'),UI.reducedMotion); setSwitch($('swBig'),UI.bigHud);
}
function applyPad(){
  const cells=[48,52,60], jumps=[80,90,106]; const i=Math.max(0,Math.min(2,UI.padSize|0));
  const st=document.documentElement.style;
  st.setProperty('--pad-cell',cells[i]+'px'); st.setProperty('--jump-size',jumps[i]+'px');
  st.setProperty('--pad-op',String(UI.padOpacity));
  $('hud').classList.toggle('pad-right',UI.padSide==='right');
  $('hud').classList.toggle('big',!!UI.bigHud);
}
function applyFeel(){ Feel.setReduced(UI.reducedMotion); Feel.setVolumes({music:UI.music/100,sfx:UI.sfx/100,mute:UI.mute}); }
function bindSettings(){
  const rngSens=$('rngSens');
  rngSens.addEventListener('input',()=>{ SET.sens=Math.max(0.4,Math.min(2.5,rngSens.value/100)); $('valSens').textContent=SET.sens.toFixed(1)+'x'; try{ localStorage.setItem('pk_sens',String(SET.sens)); }catch(e){} });
  $('segPad').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; UI.padSize=+b.dataset.v; saveUI(); applyPad(); syncSettings(); Feel.sfx('tap'); });
  $('rngPadOp').addEventListener('input',e=>{ UI.padOpacity=Math.max(0.35,Math.min(1,e.target.value/100)); $('valPadOp').textContent=Math.round(UI.padOpacity*100)+'%'; saveUI(); applyPad(); });
  $('segSide').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; UI.padSide=b.dataset.v; saveUI(); applyPad(); syncSettings(); Feel.sfx('tap'); });
  $('segQ').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; UI.quality=b.dataset.v; saveUI(); applyQuality(); syncSettings(); Feel.sfx('tap'); });
  $('swNebula').addEventListener('click',()=>{ UI.nebulaSky=!UI.nebulaSky; saveUI(); applySkyPack(); syncSettings(); Feel.sfx('tap'); });
  $('swFps').addEventListener('click',()=>{ UI.fps=!UI.fps; saveUI(); applyQuality(); syncSettings(); Feel.sfx('tap'); });
  $('rngMusic').addEventListener('input',e=>{ UI.music=+e.target.value; $('valMusic').textContent=UI.music+'%'; saveUI(); applyFeel(); });
  $('rngSfx').addEventListener('input',e=>{ UI.sfx=+e.target.value; $('valSfx').textContent=UI.sfx+'%'; saveUI(); applyFeel(); });
  $('swMute').addEventListener('click',()=>{ UI.mute=!UI.mute; saveUI(); applyFeel(); syncSettings(); });
  $('swHaptics').addEventListener('click',()=>{ UI.haptics=!UI.haptics; saveUI(); syncSettings(); if(UI.haptics){ Feel.haptic('checkpoint'); Feel.sfx('tap'); } });
  $('swReduced').addEventListener('click',()=>{ UI.reducedMotion=!UI.reducedMotion; saveUI(); applyFeel(); syncSettings(); Feel.sfx('tap'); });
  $('swBig').addEventListener('click',()=>{ UI.bigHud=!UI.bigHud; saveUI(); applyPad(); syncSettings(); Feel.sfx('tap'); });
  $('btnCredits').addEventListener('click',()=>{ Feel.sfx('tap'); openCredits('settings'); });
  $('crClose').addEventListener('click',()=>{ Feel.hide($('credits')); });
  $('btnReset').addEventListener('click',()=>{ Feel.sfx('tap'); Feel.show($('confirm')); });
  $('cfCancel').addEventListener('click',()=>Feel.hide($('confirm')));
  $('cfOk').addEventListener('click',()=>{
    for(const k in BEST) delete BEST[k];
    try{ localStorage.removeItem('pk_best100'); }catch(e){}
    Feel.hide($('confirm')); refreshLevels(); if(S.mode==='level'){ $('hBest').textContent='Best —'; }
  });
}

/* ================= Win / progression ================= */
let burstRAF=0;
function burst(){
  if(Feel.isReduced()) return;
  const cv=$('fxCanvas'), dpr=Math.min(devicePixelRatio||1,2);
  const w=cv.clientWidth, h=cv.clientHeight; cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr);
  const ctx=cv.getContext('2d'); ctx.setTransform(dpr,0,0,dpr,0,0);
  const cols=[T.colors.primary,T.colors.secondary,T.colors.success,T.ink.text];
  const cx=w/2, cy=h/2-20, ps=[];
  for(let i=0;i<20;i++){ const a=-Math.PI/2+(Math.random()-0.5)*2.6, sp=180+Math.random()*360; ps.push({x:cx,y:cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:2+Math.random()*3,c:cols[i%cols.length],life:0.7}); }
  cancelAnimationFrame(burstRAF); let last=performance.now();
  function step(now){
    const dt=Math.min(0.04,(now-last)/1000); last=now; ctx.clearRect(0,0,w,h); let alive=false;
    for(const p of ps){ p.life-=dt; if(p.life<=0) continue; alive=true; p.vy+=520*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; ctx.globalAlpha=Math.max(0,Math.min(1,p.life/0.45)); ctx.fillStyle=p.c; ctx.fillRect(p.x-p.r/2,p.y-p.r/2,p.r,p.r); }
    ctx.globalAlpha=1;
    if(alive) burstRAF=requestAnimationFrame(step); else ctx.clearRect(0,0,w,h);
  }
  burstRAF=requestAnimationFrame(step);
}
function winLevel(){
  if(S.won||S.mode!=='level') return;
  S.won=true; S.running=false; S.timerOn=false; S.paused=false;
  const n=S.level, t=Math.round(S.time); const prev=BEST[n]; const isBest=prev==null||t<prev;
  if(isBest){ BEST[n]=t; try{ localStorage.setItem('pk_best100',JSON.stringify(BEST)); }catch(e){} }
  const stars=starsFor(n,t), thr=starTimes(n), W=worldFor(n);
  $('cEyebrow').textContent=W.name+' · Level '+n;
  $('cTitle').textContent=n>=TOTAL?'All 100 levels clear':'Level '+n+' clear';
  let s=''; for(let i=0;i<3;i++) s+=icon('starFill',28,i<stars?'on':''); $('cStars').innerHTML=s;
  $('cStars').setAttribute('aria-label',stars+' of 3 stars');
  $('cThr').textContent='3 stars under '+fmt(thr.three)+' · 2 stars under '+fmt(thr.two)+' · 1 star for finishing';
  $('cTime').textContent=fmt(t);
  const diff=$('cDiff');
  if(prev==null){ diff.textContent='First clear'; diff.className='clear__diff flat'; }
  else { const d=(t-prev)/1000; diff.textContent=(d>0?'+':'')+d.toFixed(1)+'s'; diff.className='clear__diff '+(d<0?'good':'flat'); }
  $('cTag').hidden=!isBest;
  $('cNextTxt').textContent=n>=TOTAL?'Play level 1 again':'Next level';
  if(COACH.step>=0) finishCoach(); showHint('');
  showHud(false);
  Feel.show($('clear'));
  refreshLevels();
  Feel.sfx('clear'); if(UI.haptics) Feel.haptic('clear');
  burst();
}
function fallRespawn(){
  if(S.respawning||S.won) return;
  S.respawning=true;
  if(!S.splashed){ S.splashed=true; S.attempts++; updateTries(); if(particlesOn&&levelMeta) spawnSplash(P.x,levelMeta.waterY,P.z); Feel.sfx('splash'); if(UI.haptics) Feel.haptic('splash'); }
  $('dip').classList.add('is-on');
  setTimeout(()=>{ const c=S.checkpoint||{x:0.5,y:101,z:0.5}; resetPlayerAt(c.x,c.y+0.02,c.z,-Math.PI/2,-0.10); S.splashed=false; S.respawning=false; $('dip').classList.remove('is-on'); },320);
}

/* ================= Controls ================= */
function anyScreenOpen(){ return SCREENS.some(id=>{ const el=$(id); return el&&!el.hidden&&el.classList.contains('is-open'); }); }
addEventListener('keydown',e=>{
  Feel.unlock();
  if(e.repeat){ if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault(); return; }
  keys[e.code]=true;
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
  if(!$('confirm').hidden) return;
  if(e.code==='Escape'){
    if(!$('credits').hidden){ closeCredits(); return; }
    if(!$('confirm').hidden) return;
    if(!$('settings').hidden){ closeSettings(); return; }
    if(!$('levels').hidden){ closeLevels(); return; }
    if(!$('pause').hidden){ if(SCR.settingsFrom){} resumeGame(); return; }
    if(!$('clear').hidden) return;
    if(S.running&&!S.won) pauseGame();
    return;
  }
  if(!$('settings').hidden||!$('levels').hidden||!$('pause').hidden||!$('hub').hidden||!$('clear').hidden) return;
  if(e.code==='Space'){ queueJump(); }
  if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)&&COACH.step===0) coachAdvance();
  if(e.code==='KeyR'&&S.running&&!S.paused) respawn();
  if(e.code==='Enter'&&!$('clear').hidden){ startLevel(S.level>=TOTAL?1:S.level+1); }
});
addEventListener('keyup',e=>{ keys[e.code]=false; });
addEventListener('blur',()=>{ for(const k in keys) keys[k]=false; dpadDirs.clear(); });

// D-pad (same behaviour as before)
document.querySelectorAll('.dbtn[data-dir]').forEach(btn=>{
  const d=btn.dataset.dir;
  const on=e=>{
    e.preventDefault(); Feel.unlock(); dpadDirs.add(d); btn.classList.add('on');
    if(btn.setPointerCapture&&e.pointerId!=null){ try{ btn.setPointerCapture(e.pointerId); }catch(err){} }
    if(COACH.step===0) coachAdvance();
  };
  const off=()=>{ dpadDirs.delete(d); btn.classList.remove('on'); };
  btn.addEventListener('pointerdown',on); btn.addEventListener('pointerup',off); btn.addEventListener('pointercancel',off); btn.addEventListener('pointerleave',off);
  btn.addEventListener('contextmenu',e=>e.preventDefault());
});
const jumpBtn=$('jumpBtn');
jumpBtn.addEventListener('pointerdown',e=>{ e.preventDefault(); HaveTouched(); jumpBtn.classList.add('on'); queueJump(); if(jumpBtn.setPointerCapture&&e.pointerId!=null){ try{ jumpBtn.setPointerCapture(e.pointerId); }catch(err){} } });
function HaveTouched(){}
const jOff=()=>jumpBtn.classList.remove('on');
jumpBtn.addEventListener('pointerup',jOff); jumpBtn.addEventListener('pointercancel',jOff); jumpBtn.addEventListener('pointerleave',jOff);

// look by dragging anywhere on the canvas (unchanged)
let dragId=null, lastX=0, lastY=0;
cvs.addEventListener('pointerdown',e=>{ Feel.unlock(); if(dragId!==null) return; dragId=e.pointerId; lastX=e.clientX; lastY=e.clientY; try{ cvs.setPointerCapture(e.pointerId); }catch(err){} });
cvs.addEventListener('pointermove',e=>{
  if(e.pointerId!==dragId) return;
  const dx=e.clientX-lastX, dy=e.clientY-lastY; lastX=e.clientX; lastY=e.clientY;
  P.yaw-=dx*0.0042*SET.sens; P.pitch=Math.max(-1.35,Math.min(1.35,P.pitch-dy*0.0038*SET.sens));
});
const endDrag=e=>{ if(e.pointerId===dragId) dragId=null; };
cvs.addEventListener('pointerup',endDrag); cvs.addEventListener('pointercancel',endDrag);
cvs.addEventListener('contextmenu',e=>e.preventDefault());

// buttons
$('pauseBtn').addEventListener('click',pauseGame);
$('pResume').addEventListener('click',resumeGame);
$('pRestart').addEventListener('click',()=>{ Feel.hideNow($('pause')); S.paused=false; startLevel(S.level); });
$('pSettings').addEventListener('click',()=>openSettings('pause'));
$('pLevels').addEventListener('click',()=>openLevels('pause'));
$('pHub').addEventListener('click',()=>{ S.paused=false; gotoHub(); });
$('pExit').addEventListener('click',()=>{ location.href='games.html'; });
$('pause').addEventListener('click',e=>{ if(e.target===$('pause')) resumeGame(); });
$('setBack').addEventListener('click',closeSettings);
$('lvlBack').addEventListener('click',closeLevels);
$('lvlScroll').addEventListener('pointerdown',()=>{ hidePop(); clearTimeout(popTimer); },{passive:true});
$('hubPlay').addEventListener('click',()=>{ Feel.unlock(); Feel.sfx('tap'); startLevel(nextLevelToPlay()); });
$('hubLevels').addEventListener('click',()=>{ Feel.unlock(); Feel.sfx('tap'); openLevels('hub'); });
$('hubSettings').addEventListener('click',()=>{ Feel.unlock(); Feel.sfx('tap'); openSettings('hub'); });
$('hubExplore').addEventListener('click',()=>{ Feel.unlock(); Feel.sfx('tap'); startWorld(); });
$('hubCredits').addEventListener('click',()=>{ Feel.sfx('tap'); openCredits('hub'); });
$('cNext').addEventListener('click',()=>{ Feel.sfx('tap'); startLevel(S.level>=TOTAL?1:S.level+1); });
$('cRetry').addEventListener('click',()=>{ Feel.sfx('tap'); startLevel(S.level); });
$('cLevels').addEventListener('click',()=>{ Feel.sfx('tap'); gotoHub(); openLevels('hub'); });
$('coachSkip').addEventListener('click',()=>{ finishCoach(); Feel.sfx('tap'); });
$('errRetry').addEventListener('click',()=>{ $('errBox').hidden=true; $('loadBox').hidden=false; boot(); });

// Parkour Customizer Buttons
document.querySelectorAll('.seg button').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const parent = e.target.closest('.seg');
    if (parent && parent.id === 'segPad') {
      UI.padSize = +e.target.dataset.v;
      saveUI(); applyPad(); syncSettings(); Feel.sfx('tap');
    }
  });
});

/* ================= Respawn (R key) ================= */
function respawn(){
  if(S.mode==='world'){ const sp=WORLD.spawn; resetPlayerAt(sp[0],sp[1]+0.02,sp[2],-Math.PI/2,-0.10); showHint('Back at the start of the map',1600); return; }
  if(S.mode!=='level'||S.won) return;
  const c=S.checkpoint||{x:0.5,y:101,z:0.5};
  resetPlayerAt(c.x, c.y+0.02, c.z, -Math.PI/2, -0.10); showHint('Back to checkpoint',1400);
}

/* ================= Camera shake (visual only) ================= */
const shake={t:0,dur:0.22,amp:0};
function addShake(amp){ if(Feel.isReduced()||!particlesOn) return; shake.t=shake.dur; shake.amp=amp; }

/* ================= Physics update — movement, collision and jump unchanged ================= */
function updatePlayer(dt){
  if(!S.running) return;
  if(S.mode==='level'&&S.timerOn&&!S.won) S.time+=dt*1000;
  if(P.jumpBuf>0){ P.jumpBuf-=dt; const grounded=P.onGround||(performance.now()-P.lastGround<100); if(grounded&&P.jumpBuf>0) doJump(); }
  let f=wantMove(), s=wantStrafe();
  const active=(f!==0||s!==0);
  if(active&&S.mode==='level'&&S.running&&!S.won) S.timerOn=true;
  const sy=Math.sin(P.yaw), cy=Math.cos(P.yaw);
  let mx=f*(-sy)+s*cy, mz=f*(-cy)+s*(-sy);
  const len=Math.hypot(mx,mz); if(len>0){ mx/=len; mz/=len; }
  const SPEED=4.8; const k=Math.min(1,(P.onGround?36:15)*dt);
  P.vx+=(mx*SPEED-P.vx)*k; P.vz+=(mz*SPEED-P.vz)*k;
  if(!active&&P.onGround){ P.vx*=Math.max(0,1-22*dt); P.vz*=Math.max(0,1-22*dt); if(Math.abs(P.vx)<0.02)P.vx=0; if(Math.abs(P.vz)<0.02)P.vz=0; }
  P.vy-=26*dt; if(P.vy<-32)P.vy=-32;
  const wasGround=P.onGround;
  moveAxis('x',P.vx*dt); moveAxis('z',P.vz*dt);
  const vyBefore=P.vy;
  moveAxis('y',P.vy*dt);
  if(!collides(P.x,P.y-0.03,P.z)&&P.vy<=0){ if(P.onGround){ P.lastGround=performance.now(); } P.onGround=false; }
  else if(P.vy<=0){ P.onGround=true; P.lastGround=performance.now(); }
  if(P.onGround===false&&wasGround) P.lastGround=performance.now();
  /* landing juice (visual + sound only) */
  if(P.onGround&&!wasGround&&vyBefore<-3.5){
    Feel.sfx('land');
    if(particlesOn&&levelMeta) spawnDust(P.x,P.y,P.z,6);
    if(vyBefore<-7&&UI.haptics) Feel.haptic('land');
    if(vyBefore<-13) addShake(0.55);
  }
  // bounds / kill planes
  if(S.mode==='level'&&levelMeta){
    const wy=levelMeta.waterY;
    if(!S.splashed&&P.vy<0&&P.y<wy+0.05){ S.splashed=true; S.attempts++; updateTries(); if(particlesOn) spawnSplash(P.x,wy,P.z); Feel.sfx('splash'); if(UI.haptics) Feel.haptic('splash'); }
    if(P.y<levelMeta.minY-5){ fallRespawn(); return; }
    const c=levelMeta.cp; if(!levelMeta.cpset&&Math.abs(P.x-c.x)<0.95&&Math.abs(P.z-c.z)<0.95&&Math.abs(P.y-c.y)<0.8){
      levelMeta.cpset=true; S.checkpoint={x:c.x,y:c.y,z:c.z};
      if(cpMarker){ cpMarker.ringMat.color.set(0x8FD694); cpMarker.postMat.color.set(0x8FD694); }
      Feel.sfx('checkpoint'); if(UI.haptics) Feel.haptic('checkpoint'); showHint('Checkpoint saved',1600);
      if(COACH.step===2) finishCoach();
    }
    const g=levelMeta.goal; if(Math.abs(P.x-g.x)<0.6&&Math.abs(P.z-g.z)<0.6&&P.y>g.y-0.4&&P.y<g.y+1.6){ winLevel(); return; }
  } else if(S.mode==='world'){
    if(P.y<94){ respawn(); }
  }
}

/* ================= Main loop ================= */
let last=performance.now(), tSec=0, fpsN=0, fpsT=0;
function updateFlyover(now){
  const t=now/1000, z=(t*3.2)%760+10;
  const x=28+Math.sin(t*0.11)*9, y=127+Math.sin(t*0.17)*1.6;
  camera.position.set(x,y,z);
  camera.lookAt(32,y-15,z+36);
}
function updateBeacon(now,dt){
  if(!beacon) return;
  const t=now/1000;
  beacon.gem.rotation.y+=dt*2.2; beacon.gem.position.y=2.0+Math.sin(t*2.4)*0.18;
  const s=1+Math.sin(t*1.8)*0.06; beacon.ring.scale.set(s,s,1);
  if(cpMarker){ const k=1+Math.sin(t*2.2)*0.05; cpMarker.inner.scale.set(k,k,1); }
}
function loop(now){
  requestAnimationFrame(loop);
  const dt=Math.min(0.045,(now-last)/1000); last=now; tSec+=dt;
  if(S.mode==='hub'||S.mode==='boot'){
    if(S.mode==='hub') updateFlyover(now);
  } else {
    if(S.running&&!S.paused&&!S.won) updatePlayer(dt);
    if(S.mode==='level') updateHudTime();
    camera.position.set(P.x,P.y+1.62,P.z);
    camera.rotation.y=P.yaw; camera.rotation.x=P.pitch;
    if(shake.t>0){ shake.t-=dt; const k=Math.max(0,shake.t/shake.dur); camera.position.y+=Math.sin(now*0.06)*0.05*k*shake.amp; camera.position.x+=Math.cos(now*0.08)*0.04*k*shake.amp; }
  }
  sky.position.copy(camera.position);
  if(nebulaSun.visible) nebulaSun.position.copy(camera.position).addScaledVector(SUN_DIR,250);
  skyU.uTime.value=tSec; waterU.uTime.value=tSec; waterU.uCam.value.copy(camera.position);
  waterMesh.position.x=Math.round(camera.position.x/16)*16; waterMesh.position.z=Math.round(camera.position.z/16)*16;
  updateBeacon(now,dt); updateParts(dt);
  if(UI.fps){ fpsN++; fpsT+=dt; if(fpsT>=0.5){ $('fps').textContent=Math.round(fpsN/fpsT)+' FPS'; fpsN=0; fpsT=0; } }
  if(bloomEnabled && rtScene){
    renderer.setRenderTarget(rtScene);
    renderer.render(scene,camera);
    // extract bright
    postQuad.material=bloomExtractMat;
    bloomExtractMat.uniforms.tDiffuse.value=rtScene.texture;
    renderer.setRenderTarget(rtBlurH);
    renderer.render(postScene,postCam);
    // blur horizontal
    postQuad.material=bloomBlurMat;
    bloomBlurMat.uniforms.tDiffuse.value=rtBlurH.texture;
    bloomBlurMat.uniforms.dir.value=0;
    renderer.setRenderTarget(rtBlurV);
    renderer.render(postScene,postCam);
    // blur vertical
    bloomBlurMat.uniforms.tDiffuse.value=rtBlurV.texture;
    bloomBlurMat.uniforms.dir.value=1;
    renderer.setRenderTarget(rtBlurH);
    renderer.render(postScene,postCam);
    // composite
    postQuad.material=bloomCompositeMat;
    bloomCompositeMat.uniforms.tDiffuse.value=rtScene.texture;
    bloomCompositeMat.uniforms.tBloom.value=rtBlurH.texture;
    renderer.setRenderTarget(null);
    renderer.render(postScene,postCam);
  } else {
    renderer.render(scene,camera);
  }
}
requestAnimationFrame(loop);

addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
  initBloom();
  if(!$('levels').hidden) requestAnimationFrame(updateVisibleTiles);
});

/* ================= Boot ================= */
window.__PK={
  startLevel, startWorld, respawn, gotoHub, state:S, player:P, scene, camera, renderer, THREE,
  get meta(){ return levelMeta; }, get best(){ return BEST; }, get world(){ return WORLD; },
  get worldGroup(){ return worldGroup; }, get levelGroup(){ return levelGroup; }, get nebula(){ return { ready:nebulaReady, cube:nebulaCube, sun:nebulaSun }; },
  wantMove, solidAt, TEX, matFor, texEntry, get solidSet(){ return solidSet; }, loadWorld,
  worldFor, starTimes, starsFor, fmt,
  ui:{ UI, get CFG(){ return CFG; }, SCR, COACH, Feel, T,
    openLevels, closeLevels, openSettings, closeSettings, pauseGame, resumeGame, refreshLevels, syncSettings,
    setProgress, applyQuality, applyPad, applyFeel, buildLevels, updateVisibleTiles,
    showError(e){ showError(e||new Error('HTTP 404')); },
    showLoading(p){ $('errBox').hidden=true; $('loadBox').hidden=false; $('loading').hidden=false; setProgress(p==null?62:p,'Loading world'); },
    hideLoading(){ $('loading').hidden=true; },
    dev:{ openClear(){ Feel.hideNow($('clear')); } }
  }
};
function initUI(){
  buildLevels(); syncSettings(); applyPad(); applyFeel(); applyQuality(); applySkyPack(); bindSettings();
  $('hubVer').textContent='v'+T.version; $('aboutVer').textContent='v'+T.version;
  updateHub();
}
initUI();
boot();
})();
</script>
