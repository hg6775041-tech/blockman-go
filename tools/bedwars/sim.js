#!/usr/bin/env node
/* Isleward Phase 1 headless simulation.
   Usage: node tools/bedwars/sim.js --level normal --policy average --matches 200 --seed 1000 [--dt 0.05] [--json out.json] [--debug 1] */
'use strict';
const path=require('path');
const CORE=require(path.join(__dirname,'../../blockman/bedwars/core.js'));

function arg(name, def){ const i=process.argv.indexOf('--'+name); return i>=0 && process.argv[i+1]!=null ? process.argv[i+1] : def; }
const LEVEL=arg('level','normal'), POLICY=arg('policy','average');
const MATCHES=parseInt(arg('matches','200'),10);
const DT=parseFloat(arg('dt','0.05'));
const SEED_BASE=parseInt(arg('seed','1000'),10);
const DEBUG=arg('debug',null);

const LEVELS=['easy','normal','hard'], POLICIES=['idle','average','good'];

function fmt(t){ if(t==null) return '  -  '; const m=Math.floor(t/60), s=Math.floor(t%60); return m+':'+String(s).padStart(2,'0'); }
function avg(a){ return a.length? a.reduce((x,y)=>x+y,0)/a.length : 0; }
function pct(a,p){ if(!a.length) return 0; const s=a.slice().sort((x,y)=>x-y); return s[Math.min(s.length-1, Math.floor((s.length-1)*p))]; }

function runOne(seed, level, policy){
  const M=CORE.createMatch({seed, level, policy});
  let steps=0; const maxSteps=Math.ceil(CORE.CFG.maxTime/DT)+10;
  while(!M.over && steps<maxSteps){ CORE.step(M, DT); steps++; }
  const s=CORE.summary(M);
  for(const ev of M.events) if(ev.type==='end') s.endWin=ev.win;
  s.steps=steps;
  // extra per-team bookkeeping for the sim
  s.blueBought=M.teams.blue.stats.bought;
  s.blocksPlaced=M.teams.blue.stats.blocksPlaced+M.teams.red.stats.blocksPlaced+M.teams.green.stats.blocksPlaced+M.teams.yellow.stats.blocksPlaced;
  s.hits=M.agents.reduce((x,a)=>x+M.teams[a.team].stats.hits,0);
  s.misses=M.agents.reduce((x,a)=>x+M.teams[a.team].stats.misses,0);
  return s;
}

function debugOne(seed, level, policy){
  const M=CORE.createMatch({seed, level, policy});
  let t=0, nextLog=0;
  const log=[]; let counts={};
  while(!M.over && t<CORE.CFG.maxTime+1){
    CORE.step(M, DT); t+=DT;
    for(const ev of M.events){ counts[ev.type]=(counts[ev.type]||0)+1; }
    M.events.length=0;
    if(t>=nextLog){
      nextLog+=30;
      const line=Math.floor(t)+'s '+M.agents.map(a=>{
        const st=a.eliminated?'X':(a.alive?'A':'D');
        const pl=a.plan?(' '+a.plan.goal+(a.plan.team?('>'+a.plan.team):(a.plan.gen?('>'+a.plan.gen):''))):'';
        const Tm=M.teams[a.team];
        return a.team[0]+':'+st+' hp'+Math.round(a.hp)+' w'+Tm.weapon+' a'+Tm.armor+' g'+Tm.genTier+' blk'+CORE.blockTotal(Tm)+' res'+Object.values(Tm.res).join('/')+pl+' @'+a.x.toFixed(1)+','+a.z.toFixed(1);
      }).join(' | ');
      log.push(line+' || beds '+Object.values(M.beds).map(b=>b.team[0]+(b.alive?'+':'-')+Math.round(b.hp)).join(' ')+' blkMap '+M.blocks.size);
    }
  }
  console.log('--- debug one match seed='+seed+' level='+level+' policy='+policy+' dt='+DT+' ---');
  for(const l of log) console.log(l);
  const s=CORE.summary(M);
  console.log('END', JSON.stringify({over:M.over, win:M.win, reason:M.endReason, time:+M.time.toFixed(1), firstBedBreak:s.firstBedBreak, bedBreaks:s.bedBreaks, playerDeaths:s.playerDeaths}));
  console.log('EVENTS', JSON.stringify(counts));
  console.log('TEAMS', JSON.stringify(s.teams));
}

function runConfig(level, policy, matches, seedBase){
  const list=[]; const t0=Date.now();
  for(let i=0;i<matches;i++){
    const seed=(seedBase + LEVELS.indexOf(level)*100000 + POLICIES.indexOf(policy)*10000 + i)>>>0;
    list.push(runOne(seed, level, policy));
  }
  const ms=Date.now()-t0;
  const lens=list.map(r=>r.len);
  const fbb=list.filter(r=>r.firstBedBreak!=null).map(r=>r.firstBedBreak);
  const wins=list.filter(r=>r.win).length;
  const winsTrue=list.filter(r=>r.win===true).length;
  const timeout=list.filter(r=>r.endReason==='Time limit').length;
  const reasons={}; for(const r of list) reasons[r.endReason||'none']=(reasons[r.endReason||'none']||0)+1;
  let voidAll=0, combatAll=0, fallAll=0, voidBot=0, combatBot=0;
  for(const r of list) for(const t of Object.keys(r.teams)){ const x=r.teams[t]; if(t==='blue') continue; voidAll+=x.void; combatAll+=x.combat; voidBot+=x.void; combatBot+=x.combat; }
  let pVoid=0,pCombat=0,pFall=0; for(const r of list) for(const d of r.playerDeaths){ if(d.cause==='void')pVoid++; else if(d.cause==='combat')pCombat++; else pFall++; }
  const resAvg={iron:0,gold:0,diamond:0,emerald:0}; for(const r of list){ for(const k of Object.keys(resAvg)) resAvg[k]+=r.teams.blue.res[k]||0; } for(const k of Object.keys(resAvg)) resAvg[k]=+(resAvg[k]/list.length).toFixed(1);
  const resAll={iron:0,gold:0,diamond:0,emerald:0}; for(const r of list) for(const t of Object.keys(r.teams)) for(const k of Object.keys(resAll)) resAll[k]+=r.teams[t].res[k]||0; for(const k of Object.keys(resAll)) resAll[k]=+(resAll[k]/(list.length*4)).toFixed(1);
  const buckets=[['<150s',0,150],['150-180s',150,180],['180-240s',180,240],['240-300s',240,300],['300-420s',300,420],['420-600s',420,600],['>600s',600,1e9]];
  const dist={}; for(const b of buckets) dist[b[0]]=0; dist['no break']=0;
  for(const r of list){ if(r.firstBedBreak==null){ dist['no break']++; continue; } for(const b of buckets) if(r.firstBedBreak>=b[1] && r.firstBedBreak<b[2]){ dist[b[0]]++; break; } }
  const avgBeds=avg(list.map(r=>r.bedBreaks.length));
  const avgKillsBlue=avg(list.map(r=>r.teams.blue.kills));
  const avgOwnDeathsBlue=avg(list.map(r=>r.teams.blue.deaths));
  const out={
    level, policy, matches, dt:DT, seedBase, wallMs:ms,
    avgLen:+avg(lens).toFixed(1), p10:+pct(lens,0.10).toFixed(1), p50:+pct(lens,0.50).toFixed(1), p90:+pct(lens,0.90).toFixed(1),
    winRate:+(wins/matches).toFixed(4),
    firstBedBreak:{avg:fbb.length?+avg(fbb).toFixed(1):null, median:fbb.length?+pct(fbb,0.5).toFixed(1):null, count:fbb.length},
    timeouts:timeout, reasons, distribution:dist,
    deaths:{voidAll, combatAll, fallAll, pVoid, pCombat, pFall, voidPct: voidAll+combatAll? +(voidAll/(voidAll+combatAll)).toFixed(3):0, combatPct: voidAll+combatAll? +(combatAll/(voidAll+combatAll)).toFixed(3):0},
    resourcesBlueAvg:resAvg, resourcesAllAvg:resAll,
    avgBedsBroken:avgBeds, blueAvgKills:avgKillsBlue, blueAvgDeaths:avgOwnDeathsBlue,
    totals:{blueBought:avg(list.map(r=>r.blueBought)), blocksPlaced:avg(list.map(r=>r.blocksPlaced)), hits:avg(list.map(r=>r.hits)), misses:avg(list.map(r=>r.misses))},
    perTeam:Object.fromEntries(CORE.TEAMS.map(t=>[t, {
      win:+(list.filter(r=>r.win && t==='blue').length/matches).toFixed(4),
      weapon:+(avg(list.map(r=>r.teams[t].weapon))).toFixed(2), armor:+(avg(list.map(r=>r.teams[t].armor))).toFixed(2),
      genTier:+(avg(list.map(r=>r.teams[t].genTier))).toFixed(2), kills:+(avg(list.map(r=>r.teams[t].kills))).toFixed(2),
      void:+(avg(list.map(r=>r.teams[t].void))).toFixed(2), combat:+(avg(list.map(r=>r.teams[t].combat))).toFixed(2),
      alive:+(list.filter(r=>r.teams[t].alive).length/matches).toFixed(3), bedAlive:+(list.filter(r=>r.teams[t].bed).length/matches).toFixed(3)
    }]))
  };
  return out;
}

function report(o){
  const L=[];
  L.push('================ Isleward headless simulation ================');
  L.push('config: level='+o.level+'  player='+o.policy+'  matches='+o.matches+'  dt='+o.dt+' s fixed step  seedBase='+o.seedBase+'  ('+o.wallMs+' ms wall)');
  L.push('match length     avg '+fmt(o.avgLen)+'  ('+o.avgLen+' s)   p10 '+fmt(o.p10)+'  p50 '+fmt(o.p50)+'  p90 '+fmt(o.p90)+'   target 8:00-12:00');
  L.push('first bed break  avg '+(o.firstBedBreak.avg==null?'n/a':fmt(o.firstBedBreak.avg)+'  ('+o.firstBedBreak.avg+' s)')+'  median '+(o.firstBedBreak.median==null?'n/a':fmt(o.firstBedBreak.median))+'  breaks in '+o.firstBedBreak.count+'/'+o.matches+' matches   target avg >= 3:00');
  L.push('win rate (blue)  '+o.winRate+'  ('+(o.winRate*100).toFixed(1)+'%)');
  L.push('end reasons      '+JSON.stringify(o.reasons)+'   timeouts='+o.timeouts);
  L.push('time-to-first-bed-break distribution: '+JSON.stringify(o.distribution));
  L.push('deaths (all bots+player)  void='+o.deaths.voidAll+'  combat='+o.deaths.combatAll+'  (void '+(o.deaths.voidPct*100).toFixed(1)+'% / combat '+(o.deaths.combatPct*100).toFixed(1)+'% of bot deaths)   fall dmg='+o.deaths.fallAll);
  L.push('player deaths (blue)      void='+o.deaths.pVoid+'  combat='+o.deaths.pCombat+'  fall='+o.deaths.pFall);
  L.push('resources collected / match  blue avg '+JSON.stringify(o.resourcesBlueAvg)+'   all teams avg '+JSON.stringify(o.resourcesAllAvg));
  L.push('avg beds broken / match '+o.avgBedsBroken+'   blue avg kills '+o.blueAvgKills+'   blue avg own deaths '+o.blueAvgDeaths);
  L.push('avg per match: bought(blue) '+o.totals.blueBought+'  placed blocks(all) '+o.totals.blocksPlaced+'  hits '+o.totals.hits+'  misses '+o.totals.misses);
  L.push('per team:');
  for(const t of CORE.TEAMS) L.push('  '+t.padEnd(7)+JSON.stringify(o.perTeam[t]));
  L.push('PASS/FAIL:');
  const ck=(name,ok,detail)=>L.push('  '+(ok?'PASS':'FAIL')+'  '+name+'  '+detail);
  ck('match length 8-12 min', o.avgLen>=480 && o.avgLen<=720, 'avg '+fmt(o.avgLen));
  ck('first bed break avg >= 3:00', o.firstBedBreak.avg!=null && o.firstBedBreak.avg>=180, 'avg '+(o.firstBedBreak.avg==null?'n/a':fmt(o.firstBedBreak.avg)));
  if(o.policy==='idle') ck('idle win rate = 0%', o.winRate===0, (o.winRate*100).toFixed(1)+'%');
  if(o.policy==='average' && o.level==='normal') ck('average player win rate ~35% on Normal (28-42%)', o.winRate>=0.28 && o.winRate<=0.42, (o.winRate*100).toFixed(1)+'%');
  return L.join('\n');
}

if(DEBUG!=null){ debugOne(parseInt(DEBUG,10)||1, LEVEL, POLICY); process.exit(0); }
const out=runConfig(LEVEL, POLICY, MATCHES, SEED_BASE);
console.log(report(out));
if(arg('json',null)){ require('fs').writeFileSync(arg('json',null), JSON.stringify(out,null,2)); }
