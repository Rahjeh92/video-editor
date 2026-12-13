/* Brand Z · shared render helpers for the Neon v2 pages. */
window.RENDER=(function(){
const {B,esc,fmtV,imgAttr,casePoster,ytShort,yt}=KIT, {t,withLang}=APP;

const caseCard=(c,extra="")=>`<a class="card ${extra}" href="${withLang("project.html?k="+c.key)}" data-tilt="7" data-cursor="VIEW" data-cats="${c.cats.join(" ")}">
  <span class="th"><span class="img" data-img="${imgAttr(casePoster(c))}"></span><span class="cat">${esc(APP.catLabel(c.cats[0]))}</span><span class="go"><span class="arr">↗</span></span></span>
  <span class="meta"><b>${esc(c.title)}</b><small>${esc(APP.caseLine(c))}</small></span></a>`;

const shortCard=v=>`<a class="sh" href="https://www.youtube.com/shorts/${v.id}" target="_blank" rel="noopener noreferrer" data-cursor="PLAY" data-img="${imgAttr([v.cover,...ytShort(v.id)].filter(Boolean))}"><i>${fmtV(v.v)} ${esc(t("views"))}</i><b>${esc(v.title)}</b><small>${esc(v.ep)}</small></a>`;

const epCard=v=>`<a class="ep" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer" data-cursor="PLAY"><span class="th" data-img="${imgAttr(yt(v.id))}"><i>${esc(v.len)}</i></span><div><b>${esc(v.title)}</b><small>${esc(v.place)} · ${fmtV(v.v)} ${esc(t("views"))}</small></div></a>`;

const adCard=v=>`<a class="ad" href="https://drive.google.com/file/d/${v.id}/view" target="_blank" rel="noopener" data-cursor="PLAY" data-img="${imgAttr([v.poster])}"><b>${esc(v.title)}</b><small>${esc(v.sub)}</small></a>`;

/* tools with their original logos, all tiles on one baseline */
function tools(){
  return (window.TOOLS||[]).map(x=>{
    let bg=x.c||"#222", glyph="";
    if(x.d){ const dark=/^#F7DF1E$/i.test(x.c); glyph=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${dark?"#111":"#fff"}" d="${x.d}"/></svg>`; }
    if(x.s==="davinciresolve") bg="linear-gradient(145deg,#2d4a66,#16263a)";
    if(x.s==="canva"){ bg="linear-gradient(135deg,#00c4cc,#6a35ff 70%,#7d2ae8)"; glyph=`<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="17.5" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="17" fill="#fff">C</text></svg>`; }
    if(x.s==="higgsfield"){ bg="#d4ff2e"; glyph=`<img src="${esc(B.GEN.hfLogo)}" alt="" loading="lazy">`; }
    return `<div class="tool"><i style="background:${bg}">${glyph}</i><span>${esc(x.l)}</span></div>`;
  }).join("");
}

/* 3D rotating ring of Shorts covers: drag, arrows, auto spin */
function ring(el,stage,list,ctl={}){
  const n=list.length, step=360/n;
  el.innerHTML=list.map((v,i)=>`<a href="https://www.youtube.com/shorts/${v.id}" target="_blank" rel="noopener noreferrer" data-cursor="PLAY" draggable="false" data-img="${imgAttr([v.cover,...ytShort(v.id)].filter(Boolean))}" aria-label="${esc(v.title)}"><i>${fmtV(v.v)} ${esc(t("views"))}</i></a>`).join("");
  const items=[...el.children];
  let rot=0, target=0, drag=null, moved=0, idle=0, R=0;
  const radius=()=>Math.round((el.offsetWidth/2)/Math.tan(Math.PI/n))+40;
  const place=()=>{const r=R=radius(); items.forEach((a,i)=>a.style.transform=`rotateY(${i*step}deg) translateZ(${r}px)`); el.style.transform=`translateZ(${-r}px) rotateY(${rot}deg)`;};
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  stage.addEventListener("pointerdown",e=>{drag={x:e.clientX,r:target};moved=0;idle=performance.now();});
  addEventListener("pointermove",e=>{if(!drag) return; const dx=e.clientX-drag.x; moved=Math.max(moved,Math.abs(dx)); target=drag.r+dx*.35;});
  addEventListener("pointerup",()=>{ if(drag){ target=Math.round(target/step)*step; drag=null; idle=performance.now(); } });
  el.addEventListener("click",e=>{ if(moved>6){e.preventDefault();e.stopPropagation();} },true);
  /* pause only while the pointer is on a card; everywhere else the ring keeps spinning */
  let hov=false; items.forEach(a=>{a.addEventListener("pointerenter",()=>hov=true); a.addEventListener("pointerleave",()=>{hov=false; idle=performance.now()-2000;});});
  ctl.prev&&(ctl.prev.onclick=()=>{target+=step;idle=performance.now();});
  ctl.next&&(ctl.next.onclick=()=>{target-=step;idle=performance.now();});
  addEventListener("resize",place); place();
  let vis=true; if("IntersectionObserver" in window) new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(stage);
  (function loop(now){ requestAnimationFrame(loop); if(!vis) return;
    if(!drag&&!reduce&&!hov&&now-idle>2500) target-=.12;
    rot+=(target-rot)*.08; el.style.transform=`translateZ(${-R}px) rotateY(${rot}deg)`;
  })(0);
}
return {caseCard,shortCard,epCard,adCard,tools,ring};
})();
