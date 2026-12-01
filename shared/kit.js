/* Brand Z shared helpers for /neon and /world (needs shared/data.js first). */
(function(){
  const B = window.BZ;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const fmtV = n => n >= 1000 ? (n/1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "") + "K" : String(n);
  const yt = id => [`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${id}/hqdefault.jpg`];
  const ytShort = id => [`https://i.ytimg.com/vi/${id}/oardefault.jpg`, `https://i.ytimg.com/vi/${id}/hq720.jpg`, `https://i.ytimg.com/vi/${id}/hqdefault.jpg`];
  const drive = id => [`https://drive.google.com/thumbnail?id=${id}&sz=w1280`];

  /* Load the first image that exists (YouTube returns a 120px grey image for missing sizes). */
  function bgImg(el, list){
    const urls = (list || []).filter(Boolean);
    const next = i => {
      if (i >= urls.length) { el.classList.add("noimg"); return; }
      const im = new Image(); im.referrerPolicy = "no-referrer"; im.decoding = "async";
      im.onload = () => { if (im.naturalWidth <= 120) return next(i+1); el.style.backgroundImage = `url("${urls[i]}")`; el.classList.add("loaded"); };
      im.onerror = () => next(i+1);
      im.src = urls[i];
    };
    next(0);
  }
  /* Hydrate every [data-img] element: data-img holds a JSON list or one URL. */
  function hydrate(root){
    (root || document).querySelectorAll("[data-img]").forEach(el => {
      if (el.dataset.done) return; el.dataset.done = 1;
      let v = el.dataset.img; try { v = JSON.parse(v); } catch(e) {}
      bgImg(el, Array.isArray(v) ? v : [v]);
    });
  }
  const imgAttr = list => esc(JSON.stringify(list));

  function mediaUrl(m){
    if (m.kind === "yt") return `https://www.youtube.com/watch?v=${m.id}${m.t ? "&t=" + m.t + "s" : ""}`;
    if (m.kind === "drive") return `https://drive.google.com/file/d/${m.id}/view`;
    if (m.kind === "folder") return `https://drive.google.com/drive/folders/${B.FOLDERS[m.id] || m.id}`;
    return m.url || "#";
  }
  function casePoster(c){
    const list = [];
    if (B.CASE_POSTERS[c.key]) list.push(B.CASE_POSTERS[c.key]);
    const m = (c.media || [])[0];
    if (m && m.kind === "yt") list.push(...yt(m.id));
    if (m && m.kind === "drive") list.push(...drive(m.id));
    return list;
  }
  const catLabel = k => (B.CATS.find(c => c.k === k) || {}).l || k;

  /* Case detail HTML (the page supplies the shell and styles). */
  function caseHTML(c){
    const media = (c.media || []).map(m => `<a class="k-btn" href="${esc(mediaUrl(m))}" target="_blank" rel="noopener noreferrer">▶ ${esc(m.label || "Watch")} ↗</a>`).join("");
    const isClient = c.client === B.CLIENT.name;
    return `
      <div class="k-cover" data-img="${imgAttr(casePoster(c))}"></div>
      <div class="k-body">
        <p class="k-cats">${(c.cats||[]).map(k => `<span>${esc(catLabel(k))}</span>`).join("")}</p>
        <h2>${esc(c.title)}</h2>
        <p class="k-line">${esc(c.line)}</p>
        <div class="k-media">${media}</div>
        <dl class="k-facts">
          <div><dt>${isClient ? "Client" : "Project"}</dt><dd>${isClient ? `<button type="button" class="k-client" data-client>${esc(c.client)} →</button>` : esc(c.client)}</dd></div>
          <div><dt>Format</dt><dd>${esc(c.format)}</dd></div>
          <div><dt>Tools</dt><dd>${esc(c.tools)}</dd></div>
        </dl>
        ${c.brief ? `<h3>The brief</h3><p>${esc(c.brief)}</p>` : ""}
        ${c.challenge ? `<h3>The challenge</h3><p>${esc(c.challenge)}</p>` : ""}
        ${c.did && c.did.length ? `<h3>What I did</h3><ul>${c.did.map(d => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
        ${c.result ? `<h3>Result</h3><p>${esc(c.result)}</p>` : ""}
      </div>`;
  }

  /* Client page HTML: every episode and Short for E-bike Explorers. */
  function clientHTML(){
    const eps = [...B.EBX_LONG].sort((a,b) => b.v - a.v), sh = [...B.EBX_SHORTS].sort((a,b) => b.v - a.v);
    const total = eps.reduce((a,v) => a + v.v, 0) + sh.reduce((a,v) => a + v.v, 0);
    return `
      <div class="k-body">
        <p class="k-cats"><span>Client · YouTube channel</span><span>${esc(B.CLIENT.handle)}</span></p>
        <h2>${esc(B.CLIENT.name)}</h2>
        <p class="k-line">${esc(B.CLIENT.about)}</p>
        <div class="k-stats"><div><b>${eps.length}</b><span>Long episodes</span></div><div><b>${sh.length}</b><span>Shorts</span></div><div><b>${fmtV(total)}+</b><span>Views on my edits</span></div></div>
        <div class="k-media"><a class="k-btn" href="${esc(B.CLIENT.url)}" target="_blank" rel="noopener noreferrer">Visit the channel ↗</a></div>
        <h3>Long episodes · most watched first</h3>
        <div class="k-eps">${eps.map(v => `<a class="k-ep" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer"><span class="k-th" data-img="${imgAttr(yt(v.id))}"><i>${esc(v.len)}</i></span><b>${esc(v.title)}</b><small>${esc(v.place)} · ${fmtV(v.v)} views</small></a>`).join("")}</div>
        <h3>Shorts · most watched first</h3>
        <div class="k-shorts">${sh.map(v => `<a class="k-sh" href="https://www.youtube.com/shorts/${v.id}" target="_blank" rel="noopener noreferrer"><span class="k-th" data-img="${imgAttr(ytShort(v.id))}"></span><i>${fmtV(v.v)} views</i><b>${esc(v.title)}</b><small>${esc(v.ep)}</small></a>`).join("")}</div>
      </div>`;
  }

  /* Modal: a page provides <dialog id="modal"><div class="m-inner"></div></dialog>-like markup. */
  function openModal(html){
    const d = document.getElementById("modal"), inner = d.querySelector(".m-inner");
    inner.innerHTML = html; inner.scrollTop = 0; hydrate(inner);
    if (!d.open) { d.showModal(); document.documentElement.classList.add("m-open"); }
    d.querySelector(".m-close")?.focus({preventScroll:true});
  }
  function initModal(){
    const d = document.getElementById("modal"); if (!d) return;
    d.addEventListener("click", e => { if (e.target === d || e.target.closest(".m-close")) d.close(); });
    d.addEventListener("close", () => document.documentElement.classList.remove("m-open"));
    document.addEventListener("click", e => {
      const cl = e.target.closest("[data-client]"); if (cl) { e.preventDefault(); openModal(clientHTML()); return; }
      const cs = e.target.closest("[data-case]"); if (cs) { e.preventDefault(); const c = B.CASES.find(x => x.key === cs.dataset.case); if (c) openModal(caseHTML(c)); }
    });
  }

  /* Reveal on scroll. */
  function reveal(){
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), {rootMargin: "0px 0px -8% 0px"});
    els.forEach(e => io.observe(e));
  }

  window.KIT = {B, esc, fmtV, yt, ytShort, drive, bgImg, hydrate, imgAttr, mediaUrl, casePoster, catLabel, caseHTML, clientHTML, openModal, initModal, reveal};
})();
