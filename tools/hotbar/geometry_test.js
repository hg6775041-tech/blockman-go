/* Geometry test for the compact hotbar + combat HUD (page: blockman/bedwars.html)
 *
 * Run with Playwright (preview_playwright):
 *   await page.addScriptTag({path:'tools/hotbar/geometry_test.js'});
 *   const res = await page.evaluate(()=>window.__hbGeoTest());
 * The page must be loaded (window.__BW.S.loaded) and the match started (__BW.start()).
 * It checks from the real DOM rects: icon centring, clipping / padding, icon-to-slot ratio,
 * tap target size, safe area, stack-count size / outline / contrast, hearts, armor pips,
 * selection highlight on each slot, hint / prompt above the bar and the action buttons.
 */
window.__hbGeoTest = function(){
  const B=window.__BW, hb=document.getElementById('hb');
  const rows=[]; const R=e=>e.getBoundingClientRect();
  const hr=R(hb);
  const add=(name,ok,detail)=>{ rows.push({name,ok:!!ok,detail}); };
  const pr=document.createElement('div');
  pr.style.cssText='position:fixed;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
  document.body.appendChild(pr); const ps=getComputedStyle(pr);
  const safe={t:parseFloat(ps.paddingTop)||0,r:parseFloat(ps.paddingRight)||0,b:parseFloat(ps.paddingBottom)||0,l:parseFloat(ps.paddingLeft)||0};
  pr.remove();
  const btns=[...document.querySelectorAll('.hbs')];
  add('9 slots', btns.length===9, btns.length);
  add('hotbar inside the viewport', hr.left>=0&&hr.right<=innerWidth+0.01&&hr.top>=safe.t&&hr.bottom<=innerHeight-safe.b+0.01, {rect:[+hr.left.toFixed(1),+hr.top.toFixed(1),+hr.right.toFixed(1),+hr.bottom.toFixed(1)], vp:[innerWidth,innerHeight]});
  add('hotbar compact: width <= 58% of viewport, height <= 110 px', hr.width<=innerWidth*0.58+0.5&&hr.height<=110, {w:+hr.width.toFixed(1),h:+hr.height.toFixed(1),ratio:+(hr.width/innerWidth).toFixed(3)});
  const noAnim=document.createElement('style'); noAnim.textContent='.hbs,.hbs .hic{transition:none!important}.hbs.bump{animation:none!important}'; document.head.appendChild(noAnim);
  const cntInfo=[], slots=[];
  btns.forEach((btn,i)=>{
    const slot=R(btn), ic=R(btn.querySelector('.hic'));
    const dx=(ic.left+ic.right)/2-(slot.left+slot.right)/2, dy=(ic.top+ic.bottom)/2-(slot.top+slot.bottom)/2;
    const ic0=btn.querySelector('.hic');
    const padX=(slot.width-ic0.offsetWidth)/2, padY=(slot.height-ic0.offsetHeight)/2, ratio=ic0.offsetWidth/btn.offsetWidth;
    const clip=ic.left>=slot.left-0.01&&ic.right<=slot.right+0.01&&ic.top>=slot.top-0.01&&ic.bottom<=slot.bottom+0.01;
    const inSafe=slot.left>=safe.l-0.01&&slot.right<=innerWidth-safe.r+0.01&&slot.top>=safe.t-0.01&&slot.bottom<=innerHeight-safe.b+0.01;
    slots.push({slot:i+1,label:btn.getAttribute('aria-label'),dx:+dx.toFixed(2),dy:+dy.toFixed(2),ratio:+ratio.toFixed(3),tap:[+slot.width.toFixed(1),+slot.height.toFixed(1)]});
    add('slot '+(i+1)+' icon centred', Math.abs(dx)<=0.75&&Math.abs(dy)<=0.75, {dx:+dx.toFixed(2),dy:+dy.toFixed(2)});
    add('slot '+(i+1)+' no clipping, padding >= 4 px', clip&&padX>=4&&padY>=4, {padX:+padX.toFixed(1),padY:+padY.toFixed(1)});
    add('slot '+(i+1)+' icon ~64% of slot', Math.abs(ratio-0.64)<=0.02, +ratio.toFixed(3));
    add('slot '+(i+1)+' tap target >= 46 px', slot.width>=46-0.01&&slot.height>=46-0.01, [+slot.width.toFixed(1),+slot.height.toFixed(1)]);
    add('slot '+(i+1)+' inside safe area', inSafe, true);
    const cnt=btn.querySelector('.cnt');
    if(cnt.textContent.trim()){
      const cs=getComputedStyle(cnt);
      cntInfo.push({slot:i+1,text:cnt.textContent,fontPx:+parseFloat(cs.fontSize).toFixed(1),bold:+cs.fontWeight>=700,outlineShadows:(cs.textShadow.match(/rgb\(/g)||[]).length,color:cs.color,insideSlot:R(cnt).right<=slot.right+4&&R(cnt).bottom<=slot.bottom+2});
    }
  });
  add('stack count shown for wool (64) and arrows/apples when owned', cntInfo.some(c=>c.text==='64'), cntInfo.map(c=>c.slot+':'+c.text));
  add('stack count font >= 12 px, bold', cntInfo.length>0&&cntInfo.every(c=>c.fontPx>=12&&c.bold), cntInfo.map(c=>c.fontPx));
  add('stack count outlined (>= 8 shadow dirs) + white fill', cntInfo.every(c=>c.outlineShadows>=8&&c.color==='rgb(255, 255, 255)'), cntInfo.map(c=>c.outlineShadows));
  add('stack count sits in the slot bottom-right', cntInfo.every(c=>c.insideSlot), true);
  const hs=[...document.querySelectorAll('.hbh')].map(R), pp=[...document.querySelectorAll('.hbp')].map(R);
  const slotTop=Math.min(...btns.map(b=>R(b).top));
  add('10 hearts above the bar', hs.length===10&&hs.every(r=>r.width>0&&r.top>=hr.top-0.5&&r.bottom<=slotTop+0.5&&r.left>=hr.left-0.5&&r.right<=hr.right+0.5), {n:hs.length,px:hs[0]?+hs[0].width.toFixed(1):0});
  add('6 armor pips right-aligned above the bar', pp.length===6&&pp.every(r=>r.width>0&&r.bottom<=slotTop+0.5&&r.right<=hr.right+0.5&&r.right>=hr.right-3*136), {n:pp.length,px:pp[0]?+pp[0].width.toFixed(1):0});
  // selection highlight: exactly one .sel, it is the selected slot, raised by 3 px
  let selOk=true, selDetail=[];
  for(let i=0;i<9;i++){
    B.hb.select(i,true);
    const on=btns.filter(b=>b.classList.contains('sel'));
    const raised=R(btns[i]).top - (R(btns[i===0?1:0]).top);
    const ok=on.length===1&&on[0]===btns[i]&&Math.abs(raised+3)<=0.6;
    if(!ok){ selOk=false; selDetail.push({i,on:on.length,raised:+raised.toFixed(2)}); }
  }
  add('selection highlight moves to each slot (single .sel, raised 3 px)', selOk, selDetail.length?selDetail:'all 9 ok');
  B.hb.select(0,true);
  document.head.removeChild(noAnim);
  // hint and prompt sit above the hotbar
  const hint=R(document.getElementById('hint'));
  add('hint sits above the hotbar', hint.bottom<=hr.top+0.5, {hintBottom:+hint.bottom.toFixed(1), hbTop:+hr.top.toFixed(1)});
  // action buttons do not overlap the hotbar
  const hit=R(document.getElementById('hitBtn')), pl=R(document.getElementById('placeBtn'));
  const overlap=(a,b)=>!(a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom);
  add('Hit / Place buttons do not overlap the hotbar', !overlap(hit,hr)&&!overlap(pl,hr), {hit:[+hit.left.toFixed(0),+hit.top.toFixed(0),+hit.width.toFixed(0)], hb:[+hr.left.toFixed(0),+hr.right.toFixed(0)]});
  add('Hit button >= 66 px, Place button >= 56 px', hit.width>=66&&pl.width>=56, [+hit.width.toFixed(0),+pl.width.toFixed(0)]);
  const fail=rows.filter(r=>!r.ok);
  return {viewport:[innerWidth,innerHeight], dpr:+(window.devicePixelRatio||1).toFixed(2), hotbar:[+hr.width.toFixed(1),+hr.height.toFixed(1)], slot:B.hb.state().slot, safeArea:safe,
    atlas:getComputedStyle(document.documentElement).getPropertyValue('--atlas').trim(), pass:rows.length-fail.length, total:rows.length, fail:fail.length, failed:fail, slots, counts:cntInfo, rows};
};
