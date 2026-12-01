/* Brand Z · Neon v2 · shared page chrome, languages and motion. Needs data.js, kit.js, i18n.js first. */
(function(){
const LANGS=[["en","EN"],["ar","ع"],["de","DE"]];
const PAGES=[["index.html","nav.home"],["work.html","nav.work"],["client.html","nav.clients"],["ai.html","nav.ai"],["ads.html","nav.ads"],["about.html","nav.about"],["contact.html","nav.contact"]];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const qs=new URLSearchParams(location.search);
/* Default English. Visitors in Germany (German time zone) get German, unless they chose a language themselves. */
const tz=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){return ""}})();
const auto=/^Europe\/(Berlin|Busingen)$/.test(tz)?"de":"en";
let lang=qs.get("lang")||store.get("bz-lang-choice")||auto; if(!window.I18N[lang]) lang="en";
const D=window.I18N[lang], EN=window.I18N.en;
const t=k=>D[k]??EN[k]??k;
const html=document.documentElement; html.lang=lang; html.dir=lang==="ar"?"rtl":"ltr";
const here=(location.pathname.split("/").pop()||"index.html");
const withLang=href=>{ if(lang===auto||!href||/^(https?:|mailto:|#)/.test(href)) return href; const [p,h]=href.split("#"); return p+(p.includes("?")?"&":"?")+"lang="+lang+(h!==undefined?"#"+h:""); };
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- chrome ---------- */
const crown=`<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M3 26 L7 6 L15 16 L20 3 L25 16 L33 6 L37 26 Z" fill="none" stroke="#ffb627" stroke-width="3" stroke-linejoin="round"/></svg>`;
const langBtns=()=>`<div class="lang" role="group" aria-label="Language">${LANGS.map(([k,l])=>`<button type="button" data-lang="${k}" aria-pressed="${k===lang}" lang="${k}">${l}</button>`).join("")}</div>`;
const navLinks=cls=>PAGES.map(([h,k])=>`<li><a href="${withLang(h)}"${h===here?' class="on" aria-current="page"':""}>${t(k)}</a></li>`).join("");
document.body.insertAdjacentHTML("afterbegin",`
<div class="bg-grid" aria-hidden="true"></div><div class="grain" aria-hidden="true"></div>
<div class="cur" aria-hidden="true"><span></span></div><div class="cur-dot" aria-hidden="true"></div>
<div class="wipe" aria-hidden="true"><i></i><i></i><i></i><b>Brand Z</b></div>
<header class="site" id="hdr"><div class="wrap nav">
  <a class="logo" href="${withLang("index.html")}" aria-label="Brand Z home">${crown}Brand<b>Z</b></a>
  <ul class="links">${navLinks()}</ul>
  <div class="nav-r">${langBtns()}<button class="menu" id="menuBtn" aria-label="${t("nav.menu")}" aria-expanded="false"><span></span></button></div>
</div></header>
<nav class="drawer" id="drawer" aria-label="${t("nav.menu")}"><button class="x" id="drawerX" aria-label="Close">✕</button><ul>${navLinks()}</ul>${langBtns()}</nav>`);
const words=t("marquee").split("|");
document.body.insertAdjacentHTML("beforeend",`
<footer class="site"><div class="f-big" aria-hidden="true">${(`<span>${t("hero.bubble")} ✦</span><span>BRAND Z ✦</span>`).repeat(4)}</div>
<div class="wrap"><div class="f-row"><ul class="f-links">${navLinks()}</ul><span class="stay">${t("foot.stay")} ♛</span></div>
<div class="f-row"><span>© ${new Date().getFullYear()} Zain Rahjeh · Brand Z</span><span>${t("foot.made")}</span></div></div></footer>`);

/* static text: data-i (text), data-ih (html), data-iph (placeholder) */
$$("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
$$("[data-ih]").forEach(e=>e.innerHTML=t(e.dataset.ih));
$$("[data-iph]").forEach(e=>e.placeholder=t(e.dataset.iph));
$$("a[href]").forEach(a=>{const h=a.getAttribute("href"); if(/\.html/.test(h)) a.setAttribute("href",withLang(h));});

/* language switch */
document.addEventListener("click",e=>{const b=e.target.closest("[data-lang]"); if(!b||b.dataset.lang===lang) return;
  store.set("bz-lang-choice",b.dataset.lang); const u=new URL(location.href); u.searchParams.set("lang",b.dataset.lang); go(u.toString(),e);});

/* header: scrolled + hide on scroll down */
const hdr=$("#hdr"); let lastY=0;
addEventListener("scroll",()=>{const y=scrollY; hdr.classList.toggle("scrolled",y>30); hdr.classList.toggle("hide",y>lastY&&y>400&&!$("#drawer").classList.contains("open")); lastY=y;},{passive:true});
const dr=$("#drawer"), mb=$("#menuBtn");
const setDr=o=>{dr.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);html.classList.toggle("lock",o);
  $$("li",dr).forEach((li,i)=>li.style.transitionDelay=o?(i*.05+.08)+"s":"0s");};
mb.onclick=()=>setDr(true); $("#drawerX").onclick=()=>setDr(false);
addEventListener("keydown",e=>{if(e.key==="Escape")setDr(false)});

/* ---------- page transitions ---------- */
const wipe=$(".wipe");
function go(href,ev){
  if(reduce){location.href=href;return;}
  if(ev&&ev.clientX!==undefined){wipe.style.setProperty("--x",ev.clientX+"px");wipe.style.setProperty("--y",ev.clientY+"px");}
  wipe.classList.remove("out"); wipe.classList.add("on"); setTimeout(()=>location.href=href,620);
}
document.addEventListener("click",e=>{
  const a=e.target.closest("a[href]"); if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank") return;
  const u=new URL(a.href,location.href); if(u.origin!==location.origin||!/\.html$|\/$/.test(u.pathname)) return;
  if(u.pathname===location.pathname&&u.search===location.search&&u.hash){ setDr(false); return; }
  e.preventDefault(); setDr(false); go(u.toString(),e);
});
addEventListener("pageshow",()=>{ wipe.classList.remove("on"); });
/* entrance: start covered, then open */
if(!reduce){ const is=$$("i,b",wipe); is.forEach(i=>i.style.transition="none"); wipe.classList.add("on"); void wipe.offsetWidth;
  is.forEach(i=>i.style.transition=""); requestAnimationFrame(()=>requestAnimationFrame(()=>{wipe.classList.add("out");wipe.classList.remove("on");})); }

/* ---------- cursor ---------- */
const cur=$(".cur"), dot=$(".cur-dot");
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduce){
  html.classList.add("has-cursor");
  let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
  addEventListener("pointermove",e=>{x=e.clientX;y=e.clientY;dot.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;},{passive:true});
  (function loop(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;cur.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`;requestAnimationFrame(loop)})();
  document.addEventListener("pointerover",e=>{const el=e.target.closest("a,button,[data-cursor],input,textarea,select");cur.classList.toggle("hover",!!el);$("span",cur).textContent=el?.dataset?.cursor||"";});
}

/* ---------- motion helpers ---------- */
function splitText(root=document){
  $$("[data-split]",root).forEach(el=>{ if(el.dataset.done) return; el.dataset.done=1;
    const walk=n=>{[...n.childNodes].forEach(c=>{ if(c.nodeType===3){ const frag=document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w=>{ if(!w) return; if(/^\s+$/.test(w)){frag.append(w);return;} const o=document.createElement("span");o.className="w";const i=document.createElement("span");i.textContent=w;o.append(i);frag.append(o);});
        c.replaceWith(frag);} else if(c.nodeType===1&&c.tagName!=="BR") walk(c); });};
    walk(el); el.classList.add("split");
    $$(".w>span",el).forEach((s,i)=>s.style.transitionDelay=(i*.06)+"s");
    el.setAttribute("data-reveal","");
  });
}
function reveal(root=document){
  const els=$$("[data-reveal],[data-stagger]",root).filter(e=>!e.classList.contains("in"));
  $$("[data-stagger]",root).forEach(g=>[...g.children].forEach((c,i)=>c.style.transitionDelay=Math.min(i*.07,.8)+"s"));
  if(reduce||!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return;}
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}}),{rootMargin:"0px 0px -8% 0px"});
  els.forEach(e=>io.observe(e));
}
function counters(root=document){
  const els=$$("[data-count]",root);
  const run=el=>{const end=+el.dataset.count,suf=el.dataset.suffix||"",k=el.dataset.k; const t0=performance.now(),dur=1600;
    const f=now=>{const p=Math.min(1,(now-t0)/dur),v=Math.round(end*(1-Math.pow(1-p,3)));
      el.textContent=(k?(v>=1000?(v/1000).toFixed(v>=10000?0:1).replace(/\.0$/,"")+"K":v):v)+suf; if(p<1) requestAnimationFrame(f);};
    requestAnimationFrame(f);};
  if(reduce||!("IntersectionObserver" in window)){els.forEach(run);return;}
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){run(en.target);io.unobserve(en.target);}}),{threshold:.4});
  els.forEach(e=>io.observe(e));
}
function tilt(root=document){
  if(reduce||!matchMedia("(hover:hover)").matches) return;
  $$("[data-tilt]",root).forEach(el=>{ if(el.dataset.tiltOn) return; el.dataset.tiltOn=1; const m=+el.dataset.tilt||8;
    el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
      el.style.transform=`perspective(900px) rotateY(${px*m}deg) rotateX(${-py*m}deg) translateZ(0)`;});
    el.addEventListener("pointerleave",()=>el.style.transform="");});
}
function magnetic(root=document){
  if(reduce||!matchMedia("(hover:hover)").matches) return;
  $$(".btn,[data-mag]",root).forEach(el=>{ if(el.dataset.magOn) return; el.dataset.magOn=1;
    el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`;});
    el.addEventListener("pointerleave",()=>el.style.transform="");});
}
function parallax(){
  const els=$$("[data-par]"); if(!els.length||reduce) return;
  const f=()=>{const h=innerHeight; els.forEach(el=>{const r=el.getBoundingClientRect(); if(r.bottom<0||r.top>h) return; const p=(r.top+r.height/2-h/2)/h; el.style.translate=`0 ${p*(+el.dataset.par)*-100}px`;});};
  addEventListener("scroll",f,{passive:true}); f();
}
function marquee(el,list){ const s=list.map(w=>`<span>${KIT.esc(w)}</span>`).join(""); el.innerHTML=`<div class="track">${s}${s}</div>`; }

window.APP={lang,t,withLang,$,$$,splitText,reveal,counters,tilt,magnetic,parallax,marquee,words,
  caseLine:c=>(window.I18N_CASES[lang]||{})[c.key]||c.line,
  catLabel:k=>t("cat."+k),
  refresh(root){KIT.hydrate(root);splitText(root);reveal(root);tilt(root);magnetic(root);counters(root);}
};
document.addEventListener("DOMContentLoaded",()=>{APP.refresh();parallax();});
})();
