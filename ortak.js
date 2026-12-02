/* CBS S6 deneme sayfalari - ortak betik */
(function(){
"use strict";
const KEY = "cbsS6Deneme1";
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const low = s => String(s || "").toLocaleLowerCase("tr").trim();
const fmtN = n => Number(n).toLocaleString("tr-TR");
const fmtD = (n, d) => Number(n).toLocaleString("tr-TR", {minimumFractionDigits: d, maximumFractionDigits: d});
const pad = n => String(n).padStart(2, "0");
const mmss = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); };
const Q = window.SORULAR, G = window.GEO;

/* ---------- Kayit ---------- */
let ST;
function load(){
  try{ ST = JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ ST = {}; }
  ST.q = ST.q || {}; ST.sinav = ST.sinav || {el: 0, run: false, t0: 0};
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(ST)); }catch(e){} }
const qs = n => (ST.q[n] = ST.q[n] || {durum: "", adim: 0, not: "", liste: [], acik: false, el: 0, run: false, t0: 0});

/* ---------- Tema ---------- */
const THEMES = [
  {id: "", ad: "Otomatik", sw: "linear-gradient(135deg,#f2f2f7 50%,#1c1c1e 50%)"},
  {id: "light", ad: "Açık", sw: "linear-gradient(135deg,#e5f0ff,#f2f2f7)"},
  {id: "dark", ad: "Koyu", sw: "linear-gradient(135deg,#000,#2c2c2e)"},
  {id: "bej", ad: "Bej", sw: "linear-gradient(135deg,#e9dcc6,#fffaf2)"}
];
function applyTheme(){
  if(ST.theme) document.documentElement.setAttribute("data-theme", ST.theme);
  else document.documentElement.removeAttribute("data-theme");
}

/* ---------- Kopyalama / bildirim ---------- */
function copySync(text){
  const ta = document.createElement("textarea");
  ta.value = text; ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0";
  document.body.appendChild(ta); ta.select();
  let ok = false; try{ ok = document.execCommand("copy"); }catch(_){}
  ta.remove(); return ok;
}
async function copyText(t){
  if(copySync(t)) return true;
  try{ await navigator.clipboard.writeText(t); return true; }catch(e){ return false; }
}
let toastT;
function toast(msg){
  let t = $("toast");
  if(!t){ t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 1500);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-copy]"); if(!b) return;
  copyText(b.dataset.copy).then(ok => {
    toast(ok ? "Kopyalandı" : "Kopyalanamadı");
    if(ok){ b.classList.add("hit"); setTimeout(() => b.classList.remove("hit"), 700); }
  });
});
const copyBtn = t => `<button class="copy" data-copy="${esc(t)}" title="Kopyala">${esc(t).replace(/\n/g, "<br>")}</button>`;

/* ---------- Ikonlar ---------- */
const IC = {
  soru: '<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5zM7 12h10v2H7zm0 4h10v2H7zm0-8h5v2H7z"/></svg>',
  cozum: '<svg viewBox="0 0 24 24"><path d="M3 5h2v2H3zm4 0h14v2H7zm-4 6h2v2H3zm4 0h14v2H7zm-4 6h2v2H3zm4 0h14v2H7z"/></svg>',
  cevap: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1.2 13.6 6.5-6.5-1.4-1.4-5.1 5.1-2.4-2.4-1.4 1.4z"/></svg>',
  not: '<svg viewBox="0 0 24 24"><path d="M4 17.25V20h2.75L17.8 8.94l-2.75-2.75zM20.7 6.04a1 1 0 0 0 0-1.41l-1.34-1.34a1 1 0 0 0-1.41 0l-1.05 1.05 2.75 2.75z"/></svg>',
  kilit: '<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M12 2a5 5 0 0 1 5 5v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v3h6V7a3 3 0 0 0-3-3z"/></svg>'
};
const DURUM = {"": "Çözülmedi", dogru: "Doğru", yanlis: "Yanlış", tekrar: "Tekrar bak"};

/* ---------- Harita yardimcilari ---------- */
const TRW = G.tr.w, TRH = G.tr.h, K = Math.cos(39 * Math.PI / 180), SX = TRW / ((45 - 25.5) * K);
const pxy = (lon, lat) => [(lon - 25.5) * K * SX, (42.2 - lat) * SX];
function tipOn(mapEl){
  if(!mapEl || mapEl.dataset.tipOn) return;
  mapEl.dataset.tipOn = "1";
  const getTip = () => {
    let tip = mapEl.querySelector(".tip");
    if(!tip){ tip = document.createElement("div"); tip.className = "tip"; mapEl.appendChild(tip); }
    return tip;
  };
  mapEl.addEventListener("mouseleave", () => getTip().classList.remove("on"));
  mapEl.addEventListener("mousemove", e => {
    const tip = getTip(), t = e.target.closest("[data-tip]");
    if(!t){ tip.classList.remove("on"); return; }
    const r = mapEl.getBoundingClientRect();
    tip.textContent = t.dataset.tip; tip.style.left = (e.clientX - r.left) + "px"; tip.style.top = (e.clientY - r.top) + "px";
    tip.classList.add("on");
  });
}
const ilBase = (fill) => G.il.map(p => `<path class="land" d="${p.d}"${fill ? ` data-tip="${esc(p.ad)}"` : ""}/>`).join("");

/* ---------- Basliklar ---------- */
function header(q){
  return `<header class="hdr">
    <div class="hrow" style="align-items:flex-start;row-gap:10px">
      <div style="flex:1;min-width:260px">
        <h1 class="htitle">Soru ${q.n} · ${esc(q.ad)}</h1>
        <div class="hrow" style="margin-top:6px">
          ${q.kritik ? '<span class="tag krit">KRİTİK ADIM</span>' : '<span class="tag gray">Kritik değil</span>'}
          <span class="tag by">${esc(q.by)}</span><span class="tag gray">Hedef ${q.dk} dk</span>
          <span class="tag gray" id="qDurumTag"></span>
        </div>
      </div>
      <div class="hrow qtime"><span class="timer" id="qTimer" title="Bu soruda geçen süre">00:00</span>
      <button class="chip" id="qGo">Başlat</button><button class="chip" id="qReset" title="Süreyi sıfırla">Sıfırla</button></div>
    </div>
    <div class="toptabs">${tabBtns()}</div>
  </header>`;
}
const tabBtns = () => `<button class="tab" data-go="soru">${IC.soru}Soru</button>
    <button class="tab" data-go="cozum">${IC.cozum}Çözüm</button>
    <button class="tab" data-go="cevap">${IC.cevap}Cevap</button>
    <button class="tab" data-go="not">${IC.not}Sonucum</button>`;
function sideList(cur){
  return `<nav class="topnav"><div class="in">
    <a class="brand" href="index.html"><b>CBS S6</b><span>ArcGIS Pro Denemesi</span></a>
    <div class="qnav">` +
    Q.map(q => {
      const d = qs(q.n).durum || "yok";
      return `<a class="st-${d}${q.n === cur ? " cur" : ""}" href="soru${pad(q.n)}.html" title="Soru ${q.n}: ${esc(q.ad)}">${q.n}</a>`;
    }).join("") + `</div></div></nav>`;
}

function navOrtala(){
  const nv = document.querySelector(".qnav"), c = nv && nv.querySelector(".cur");
  if(c) nv.scrollLeft = c.offsetLeft - nv.offsetLeft - (nv.clientWidth - c.offsetWidth) / 2;
}

/* ---------- Soru sayfasi ---------- */
function soruSayfasi(n){
  const q = Q.find(x => x.n === n), s = qs(n);
  document.title = `Soru ${n} · CBS S6`;
  const prev = Q.find(x => x.n === n - 1), next = Q.find(x => x.n === n + 1);
  const dosya = q.dosyalar.length
    ? q.dosyalar.map(d => `<div class="li"><span class="n" style="font-size:10px">${esc(d.split(".").pop().toUpperCase())}</span><span class="m"><b>${esc(d)}</b></span></div>`).join("")
    : `<div class="li"><span class="m"><small>Bu soru için hazır veri dosyası yok.</small></span></div>`;
  document.body.innerHTML = `${sideList(n)}<div class="app"><div class="main-col">${header(q)}
  <main>
    <section class="pane" data-p="soru"><div class="cols">
      <div><div class="title">Soru</div><div class="group pad"><div class="soru-metni">${esc(q.soru)}</div></div>${q.ek ? EK[q.n]() : ""}</div>
      <div><div class="title">Veri</div>
      <div class="group">${dosya}
        <a class="li" href="indir/${q.klasor}.zip" download><span class="m"><b style="color:var(--blue)">Klasörü indir (zip)</b><small>${esc(q.klasor)}.zip</small></span><span class="arr">›</span></a>
      </div>
      <div class="box ok"><b class="bt">Hedef</b><p>${q.dk} dakika · ${q.adimlar.length} adım · ${q.kritik ? "Kritik adım sorusu: yanlış olursa sınav geçilemez." : "Kritik değil."}</p></div>
      <button class="btn blue" data-goto="cozum">Çözüme başla</button></div>
    </div></section>
    <section class="pane" data-p="cozum"><div class="cols">
      <div><details class="sm"><summary>Soru metnini göster</summary><div class="soru-metni" style="font-size:14px">${esc(q.soru)}</div></details>
      <div class="prog"><div class="bar"><i id="progBar"></i></div><span id="progTxt"></span></div>
      <ul class="steps" id="steps"></ul>
      <div class="hint">Klavye: → ya da Boşluk sonraki adım · ← geri</div>
      <div id="cozumEk" style="display:flex;flex-direction:column;gap:12px"></div></div>
    </div></section>
    <section class="pane" data-p="cevap"><div id="cevapBox" style="display:flex;flex-direction:column;gap:12px"></div></section>
    <section class="pane" data-p="not"><div class="cols">
      <div><div class="title">Sonucum</div>
      <div class="seg" id="durumSeg">${Object.entries(DURUM).map(([k, v]) => `<button data-v="${k}">${v}</button>`).join("")}</div>
      <div class="hint">Cevabı kontrol ettikten sonra işaretle. Ana sayfadaki ilerleme ve geçme durumu buna göre hesaplanır.</div></div>
      <div><div class="title">Notlarım</div>
      <textarea id="qNot" rows="8" placeholder="Bu soruda takıldığın yer, hatırlaman gereken ayar..."></textarea>
      <div class="hint">Notlar sadece bu tarayıcıda saklanır.</div></div>
    </div></section>
    <div class="pager">
      ${prev ? `<a class="btn" href="soru${pad(prev.n)}.html">‹ Soru ${prev.n}</a>` : `<span style="flex:1"></span>`}
      ${next ? `<a class="btn" href="soru${pad(next.n)}.html">Soru ${next.n} ›</a>` : `<a class="btn" href="index.html">Bitti: Özet ›</a>`}
    </div>
  </main></div>
  <nav class="tabbar">${tabBtns()}</nav></div>`;
  navOrtala();

  /* sekmeler */
  const setTab = name => {
    document.querySelectorAll(".pane").forEach(p => p.classList.toggle("on", p.dataset.p === name));
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("on", t.dataset.go === name));
    try{ sessionStorage.setItem("tab" + n, name); }catch(e){}
    if(name === "cevap") renderCevap(q);
    window.scrollTo(0, 0);
  };
  document.querySelectorAll(".tab").forEach(t => t.onclick = () => setTab(t.dataset.go));
  document.querySelectorAll("[data-goto]").forEach(b => b.onclick = () => setTab(b.dataset.goto));
  let t0 = "soru"; try{ t0 = sessionStorage.getItem("tab" + n) || "soru"; }catch(e){}
  setTab(t0);

  /* sure */
  const tick = () => {
    const el = s.el + (s.run ? Date.now() - s.t0 : 0);
    const t = $("qTimer"); t.textContent = mmss(el); t.classList.toggle("over", el > q.dk * 60000);
    $("qGo").textContent = s.run ? "Durdur" : (el ? "Devam" : "Başlat");
  };
  $("qGo").onclick = () => {
    if(s.run){ s.el += Date.now() - s.t0; s.run = false; } else { s.t0 = Date.now(); s.run = true; }
    save(); tick();
  };
  $("qReset").onclick = () => { if(!confirm("Bu sorunun süresi sıfırlansın mı?")) return; s.el = 0; s.run = false; save(); tick(); };
  tick(); setInterval(tick, 1000);

  /* adimlar */
  const renderSteps = () => {
    const ul = $("steps"); ul.innerHTML = "";
    const N = q.adimlar.length;
    q.adimlar.forEach((a, i) => {
      const li = document.createElement("li");
      li.className = "step" + (i === s.adim ? " now" : "") + (i < s.adim ? " done" : "") + (a.uyari ? " warn" : "");
      let b = `<div class="s">${a.s}</div>`;
      if(a.kv) b += `<dl class="kv">${a.kv.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
      if(a.alanlar && q.alanlar) b += `<dl class="kv">${q.alanlar.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${copyBtn(v)}</dd>`).join("")}</dl>`;
      if(a.kopya) b += `<div class="row">${a.kopya.map(copyBtn).join("")}</div>`;
      if(a.uyari) b += `<div class="warnbox">${esc(a.uyari)}</div>`;
      if(a.h) b += `<div class="h">${esc(a.h)}</div>`;
      b += i < N - 1 ? `<button class="btn blue" data-next>Sonraki adım →</button>`
                     : `<button class="btn green" data-bitti>Bitirdim, cevabı kontrol et</button>`;
      li.innerHTML = `<div class="t"><span class="num">${i < s.adim ? "✓" : i + 1}</span><span class="lbl">${esc(a.t)}</span></div><div class="body">${i === s.adim ? b : ""}</div>`;
      li.addEventListener("click", e => { if(!e.target.closest("button,input,a,textarea")){ s.adim = i; save(); renderSteps(); } });
      ul.appendChild(li);
    });
    $("progBar").style.width = ((s.adim + 1) / N * 100) + "%";
    $("progTxt").textContent = `Adım ${s.adim + 1} / ${N}`;
    const nb = ul.querySelector("[data-next]"); if(nb) nb.onclick = () => { s.adim++; save(); renderSteps(); };
    const bb = ul.querySelector("[data-bitti]"); if(bb) bb.onclick = () => setTab("cevap");
  };
  renderSteps();
  document.addEventListener("keydown", e => {
    if(e.target.closest("input,textarea") || !document.querySelector('.pane.on[data-p="cozum"]')) return;
    if(e.key === "ArrowRight" || e.key === " "){ e.preventDefault(); if(s.adim < q.adimlar.length - 1){ s.adim++; save(); renderSteps(); } }
    if(e.key === "ArrowLeft"){ e.preventDefault(); if(s.adim > 0){ s.adim--; save(); renderSteps(); } }
  });

  /* cozum ekleri */
  const ek = $("cozumEk");
  if(q.liste){
    ek.innerHTML = `<div class="title">Teslim öncesi kontrol listesi</div><div class="group cl" id="cl"></div>`;
    const cl = $("cl");
    const drawCl = () => {
      cl.innerHTML = q.liste.map((t, i) => `<label class="${s.liste[i] ? "on" : ""}"><input type="checkbox" data-i="${i}" ${s.liste[i] ? "checked" : ""}><span>${esc(t)}</span></label>`).join("");
      cl.querySelectorAll("input").forEach(c => c.onchange = () => { s.liste[c.dataset.i] = c.checked; save(); drawCl(); });
    };
    drawCl();
  }
  if(n === 8) ek.innerHTML = ndviCalc();
  if(n === 8) wireNdvi();
  if(n === 10) ek.insertAdjacentHTML("beforeend", paftaTaslak());

  /* durum + not */
  const seg = $("durumSeg");
  const drawSeg = () => {
    seg.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.v === (s.durum || "")));
    const tg = $("qDurumTag"); tg.textContent = DURUM[s.durum || ""];
    tg.className = "tag " + ({dogru: "ok", yanlis: "bad", tekrar: "krit"}[s.durum] || "gray");
  };
  seg.querySelectorAll("button").forEach(b => b.onclick = () => {
    s.durum = b.dataset.v; save(); drawSeg(); toast("Kaydedildi: " + DURUM[s.durum]);
    const sd = document.querySelector(".topnav"); if(sd) sd.outerHTML = sideList(n); navOrtala();
  });
  drawSeg();
  const nt = $("qNot"); nt.value = s.not || "";
  nt.addEventListener("input", () => { s.not = nt.value; save(); });
}

/* ---------- Cevap bolumu ---------- */
function renderCevap(q){
  const box = $("cevapBox"), s = qs(q.n);
  if(!s.acik){
    box.innerHTML = `<div class="group lock"><div class="ic" style="color:var(--muted)">${IC.kilit}</div>
      <h3>Cevap kilitli</h3><p>Gerçek sınav gibi çalışmak için önce soruyu çöz. Hazır olduğunda cevabı aç.</p>
      <button class="btn blue sm" id="acBtn" style="padding:0 22px">Cevabı göster</button></div>
      <div class="box fix"><b class="bt">Cevap anahtarı kontrol edildi</b><p>Bu sorunun cevabı Python (GeoPandas) ile yeniden hesaplanıp kontrol edildi. Düzeltme ve eklemeler cevabın altında.</p></div>`;
    $("acBtn").onclick = () => { s.acik = true; save(); renderCevap(q); };
    return;
  }
  let sag = "";
  if(q.kontrol) sag += kontrolHtml(q);
  sag += `<div class="title">Düzeltmeler ve eklemeler</div><div class="box fix"><ul>${q.duzeltme.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>
        <button class="btn" id="kapatBtn">Cevabı tekrar gizle</button>`;
  box.innerHTML = `<div class="cols wide-l"><div>${(CEVAP[q.n] || (() => ""))()}</div><div>${sag}</div></div>`;
  $("kapatBtn").onclick = () => { s.acik = false; save(); renderCevap(q); window.scrollTo(0, 0); };
  if(q.kontrol) wireKontrol(q);
  (WIRE[q.n] || (() => {}))();
  box.querySelectorAll(".map").forEach(tipOn);
}

function kontrolHtml(q){
  const k = q.kontrol;
  const ph = k.tip === "il" || k.tip === "il9" ? "ör. Konya" : "Sonucunu yaz";
  const dl = k.tip === "il" || k.tip === "il9" ? ` list="ilList"` : ` inputmode="decimal"`;
  return `<div class="title">Kendini kontrol et</div>
    <div class="group pad" style="display:flex;flex-direction:column;gap:8px">
      <div style="font-weight:600">${esc(k.soru)}</div>
      <div class="check"><input id="kIn" placeholder="${ph}"${dl} autocomplete="off"><button class="btn blue" id="kBtn">Kontrol et</button></div>
      <div class="res idle" id="kRes">Değeri yazıp Kontrol et'e bas.</div>
      ${k.tip === "il" || k.tip === "il9" ? `<datalist id="ilList">${G.il.map(p => `<option value="${esc(p.ad)}">`).join("")}</datalist>` : ""}
    </div>`;
}
function wireKontrol(q){
  const k = q.kontrol, inp = $("kIn"), res = $("kRes");
  const run = () => {
    const v = inp.value.trim(); if(!v){ inp.focus(); return; }
    if(k.tip === "il" || k.tip === "il9"){
      const name = G.il.map(p => p.ad).find(a => low(a) === low(v)) || G.il.map(p => p.ad).find(a => low(a).startsWith(low(v)));
      if(!name){ res.className = "res bad"; res.textContent = "Bu adla il bulunamadı."; return; }
      res.className = "res ok";
      if(k.tip === "il"){
        const r = G.s3.il[name];
        res.textContent = `${name}: endeks ${fmtD(r[2], 2)} · Sınıf ${r[3] + 1} (${fmtD(G.s3.br[r[3]], 2)} - ${fmtD(G.s3.br[r[3] + 1], 2)}) · 2023: ${fmtN(r[0])} → 2025: ${fmtN(r[1])}`;
      } else {
        const r = G.s9.find(x => x[0] === name), sira = G.s9.indexOf(r) + 1;
        res.textContent = `${name}: ${r[1]} fay · il içinde ${fmtD(r[2], 1)} km · sırada ${sira}. il`;
      }
      return;
    }
    const x = parseFloat(v.replace(",", "."));
    const hit = k.dogru.find(d => Math.abs(d - x) <= (k.tol || 0));
    if(hit !== undefined){ res.className = "res ok"; res.textContent = typeof k.ok === "object" ? k.ok[hit] : k.ok; }
    else { res.className = "res bad"; res.textContent = k.yanlis; }
  };
  $("kBtn").onclick = run;
  inp.addEventListener("keydown", e => { if(e.key === "Enter") run(); });
}

/* ---------- Sorulara ozel cevaplar ---------- */
const CEVAP = {}, WIRE = {};

CEVAP[1] = () => {
  const s1 = G.s1;
  return `<div class="title">Etkilenmeyen iller (4)</div>
  <div class="tbl-wrap"><table><tr><th>İl</th><th class="num">En yakın faya uzaklık</th></tr>
    ${s1.etkilenmeyen.map(r => `<tr><td>${esc(r[0])}</td><td class="num">${fmtD(r[1], 1)} km</td></tr>`).join("")}</table></div>
  <div class="title">Harita</div>
  <div class="seg" id="s1Seg"><button data-v="i" class="on">Intersect · 16 il</button><button data-v="k">Kenar komşusu · 14 il</button></div>
  <div class="map" id="s1Map"></div>
  <div class="legend"><span><i style="background:var(--orange)"></i>Etkilenmeyen il</span><span><i style="background:var(--blue)"></i>Komşu (cevap.shp)</span><span><i style="background:rgba(255,59,48,.18)"></i>25 km fay tamponu</span><span><i class="ln" style="background:var(--red)"></i>Fay</span></div>
  <div class="title">cevap.shp</div>
  <div class="group pad" id="s1List"></div>
  <div class="box warn"><b class="bt">Hangisi doğru?</b><p>Soru "komşu" tanımını vermiyor. Intersect (16 il) köşeden değen İstanbul ve Siirt'i de alır; Share a line segment with (14 il) sadece sınır paylaşanları alır. Sınavda hangi ilişkiyi seçtiğini not etmen iyi olur.</p></div>
  <div class="box ok"><b class="bt">Alternatif yol (Buffer)</b><p>Buffer: faylar, 25 Kilometers, Method = <b>Geodesic</b>, Dissolve = Dissolve all. Select By Location: il_sinirlari Intersect tampon → Switch → 4 il. Sonra 4. adımdan devam.</p></div>`;
};
WIRE[1] = () => {
  const s1 = G.s1, un = new Set(s1.etkilenmeyen.map(r => r[0]));
  const draw = mode => {
    const sel = new Set(mode === "k" ? s1.kenar : s1.intersect);
    $("s1Map").innerHTML = `<svg viewBox="0 0 ${TRW} ${TRH}">
      ${G.il.map(p => {
        const f = un.has(p.ad) ? "var(--orange)" : sel.has(p.ad) ? "var(--blue)" : "";
        return `<path class="land" d="${p.d}" data-tip="${esc(p.ad)}"${f ? ` style="fill:${f}"` : ""}/>`;
      }).join("")}
      <path d="${s1.tampon}" fill="rgba(255,59,48,.16)" stroke="none" pointer-events="none"/>
      <path d="${G.fay}" fill="none" stroke="var(--red)" stroke-width="1.3" pointer-events="none"/></svg>`;
    const list = [...sel];
    $("s1List").innerHTML = `<div style="font-weight:700;margin-bottom:6px">${list.length} il</div><div class="row">${list.map(a => `<span class="tag ${un.has(a) ? "krit" : "by"}">${esc(a)}</span>`).join("")}</div>`;
  };
  $("s1Seg").querySelectorAll("button").forEach(b => b.onclick = () => {
    $("s1Seg").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); draw(b.dataset.v);
  });
  draw("i");
};

const EK = {};
EK[2] = () => `<div class="box warn"><b class="bt">Sorudaki servis şu an boş</b>
  <p>Yukarıdaki trk_hgk_idari_sinir_wms adresi yanıt veriyor ama içinde hiç katman yok (GetCapabilities ile 2 Aralık 2026'da kontrol edildi). ArcGIS'te hiçbir şey görünmemesi bundan; senin ayarlarınla ilgili değil.</p>
  <p>Pratik için aynı sunucudaki çalışan İzmir-Manisa Çevre Düzeni Planı servisini kullan:</p>
  ${copyBtn("https://tucbs-public-api.csb.gov.tr/csb_cdp_im_wms")}
  <p style="margin-top:6px"><a href="https://tucbs-public-api.csb.gov.tr/csb_cdp_im_wms?service=WMS&request=GetCapabilities" target="_blank" rel="noopener" style="color:var(--blue)">Katman listesini tarayıcıda gör (GetCapabilities)</a></p></div>`;

CEVAP[2] = () => `<div class="group pad" style="display:flex;flex-direction:column;gap:8px">
    <b>Sabit sayısal cevap yok.</b>
    <p>cevap.jpg'de servisin tüm alt katmanları açık ve servisin kapsadığı alanın tamamı kadrajda olmalı. İzmir-Manisa servisiyle pratik yapıyorsan kadraj İzmir ve Manisa'yı kapsamalı.</p>
    <p>Gri ya da boş görünen katman varsa ölçek aralığını kontrol et; katman o ölçekte çizilmiyordur.</p></div>
  <div class="box warn"><b class="bt">Sık hatalar</b><ul>
    <li>Sadece bir alt katmanı eklemek (servis düğümünü değil).</li>
    <li>Ekran görüntüsünde ArcGIS arayüzünün haritayı kesmesi; Export Map daha temiz sonuç verir.</li>
    <li>Dosyayı PNG olarak kaydetmek; istenen JPG.</li></ul></div>`;

CEVAP[3] = () => {
  const s3 = G.s3, cnt = [0, 0, 0, 0, 0, 0, 0];
  Object.values(s3.il).forEach(r => cnt[r[3]]++);
  const byC = c => Object.entries(s3.il).filter(([, r]) => r[3] === c).sort((a, b) => a[1][2] - b[1][2]).map(([a]) => a);
  return `<div class="title">Equal Interval · 7 sınıf</div>
  <div class="map" id="s3Map"></div>
  <div class="legend">${cnt.map((c, i) => `<span><i style="background:var(--c${i + 1})"></i>${fmtD(s3.br[i], 2)} - ${fmtD(s3.br[i + 1], 2)} (${c})</span>`).join("")}</div>
  <div class="tbl-wrap" style="max-height:none"><table>
    <tr><th>Sınıf</th><th>Aralık</th><th class="num">İl</th><th>İller (düşükten yükseğe)</th></tr>
    ${cnt.map((c, i) => `<tr><td><span class="tag" style="background:var(--c${i + 1});color:${i > 3 ? "#fff" : "#3a0a20"}">${i + 1}</span></td><td>${fmtD(s3.br[i], 2)} - ${fmtD(s3.br[i + 1], 2)}</td><td class="num">${c}</td><td style="white-space:normal;min-width:260px">${byC(i).map(esc).join(", ")}</td></tr>`).join("")}
  </table></div>
  <div class="box ok"><b class="bt">Kontrol değerleri</b><p>En düşük Gümüşhane ${fmtD(s3.il["Gümüşhane"][2], 2)}, en yüksek Tekirdağ ${fmtD(s3.il["Tekirdağ"][2], 2)}. İstanbul 100,63 · Hatay 102,13 · Kahramanmaraş 102,66 · Malatya 101,77. Toplamlar: ${fmtN(s3.top23)} → ${fmtN(s3.top25)}.</p></div>
  <div class="title">81 il</div>
  <input id="s3Q" placeholder="İl ara" autocomplete="off" style="background:var(--panel);box-shadow:var(--shadow)">
  <div class="tbl-wrap"><table id="s3T"></table></div>`;
};
WIRE[3] = () => {
  const s3 = G.s3;
  $("s3Map").innerHTML = `<svg viewBox="0 0 ${TRW} ${TRH}">${G.il.map(p => {
    const r = s3.il[p.ad]; return `<path class="land" d="${p.d}" style="fill:var(--c${r[3] + 1})" data-tip="${esc(p.ad)}: ${fmtD(r[2], 2)}"/>`;
  }).join("")}</svg>`;
  sortTable($("s3T"), [["İl", "s"], ["2023", "n"], ["2025", "n"], ["Endeks", "n"], ["Sınıf", "n"]],
    Object.entries(s3.il).map(([a, r]) => [a, r[0], r[1], r[2], r[3] + 1]), [3, -1],
    (c, v) => c === 1 || c === 2 ? fmtN(v) : c === 3 ? fmtD(v, 2) : esc(v), $("s3Q"));
};

CEVAP[4] = () => `<div class="title">14 nokta · WGS 1984</div>
  <div class="map" id="s4Map"></div>
  <div class="tbl-wrap"><table><tr><th>No</th><th>Ad</th><th class="num">Y_saga</th><th class="num">X_yukari</th><th class="num">Boylam</th><th class="num">Enlem</th></tr>
    ${G.s4.map(p => `<tr><td>${esc(p.no)}</td><td>${esc(p.ad)}</td><td class="num">${fmtD(p.Y, 3)}</td><td class="num">${fmtD(p.X, 3)}</td><td class="num"><b>${p.lon.toFixed(5)}</b></td><td class="num"><b>${p.lat.toFixed(5)}</b></td></tr>`).join("")}
  </table></div>
  <div class="box warn"><b class="bt">X / Y ters girilirse</b><p>Örneğin N10 Istanbul boylam ${G.s4[9].ters[0]}, enlem ${G.s4[9].ters[1]} gibi anlamsız bir yere düşer. Noktalar Türkiye'de değilse önce alan eşlemesini kontrol et.</p></div>`;
WIRE[4] = () => {
  const pts = G.s4.map(p => [p, ...pxy(p.lon, p.lat)]);
  const xs = pts.map(p => p[1]), ys = pts.map(p => p[2]);
  const x0 = Math.min(...xs) - 40, y0 = Math.min(...ys) - 30, w = Math.max(...xs) - x0 + 40, h = Math.max(...ys) - y0 + 30;
  const u = w / 700;   /* yakinlastirilmis gorunumde sabit ekran boyutu */
  $("s4Map").innerHTML = `<svg viewBox="${x0} ${y0} ${w} ${h}">${ilBase(true)}
    ${pts.map(([p, x, y]) => {
      const left = p.no === "N12", dy = left ? 12 * u : 4 * u;
      return `<g data-tip="${esc(p.no + " " + p.ad)}: ${p.lon.toFixed(5)}, ${p.lat.toFixed(5)}"><circle cx="${x}" cy="${y}" r="${5 * u}" fill="var(--blue)" stroke="#fff" stroke-width="${1.5 * u}"/><text x="${x + (left ? -8 : 8) * u}" y="${y + dy}" text-anchor="${left ? "end" : "start"}" font-size="${12 * u}" font-weight="700" fill="var(--ink)">${esc(p.no + " " + p.ad)}</text></g>`;
    }).join("")}</svg>`;
};

CEVAP[5] = () => `<div class="title">4 çakışma (Must Not Overlap)</div>
  <div class="map" id="s5Map"></div>
  <div class="legend"><span><i style="background:var(--red)"></i>Çakışma alanı (yerini gösteren halka)</span></div>
  <div class="tbl-wrap"><table><tr><th>#</th><th>İlçe çifti</th><th class="num">Çakışma alanı</th></tr>
    ${G.s5.ov.map((o, i) => `<tr><td>${i + 1}</td><td>${esc(o.a)} - ${esc(o.b)}</td><td class="num">~${fmtD(o.ha, 1)} ha</td></tr>`).join("")}</table></div>
  <div class="title">Örnek cevap.txt</div>
  <div class="row">${copyBtn("Hata sayısı: 4\n" + G.s5.ov.map(o => o.a + " - " + o.b).join("\n"))}</div>`;
WIRE[5] = () => {
  const d = G.s5;
  $("s5Map").innerHTML = `<svg viewBox="0 0 ${d.w} ${d.h}">
    ${d.ilce.map(p => `<path class="land" d="${p.d}" data-tip="${esc(p.ad)}"/>`).join("")}
    ${d.ov.map((o, i) => `<g data-tip="${esc(o.a)} - ${esc(o.b)}: ${fmtD(o.ha, 1)} ha"><path d="${o.d}" fill="var(--red)"/><circle cx="${o.x}" cy="${o.y}" r="11" fill="rgba(255,59,48,.15)" stroke="var(--red)" stroke-width="2"/><text x="${o.x + 14}" y="${o.y + 4}" font-size="12" font-weight="800" fill="var(--red)">${i + 1}</text></g>`).join("")}</svg>`;
};

CEVAP[7] = () => `<div class="title">Etkileşimli sorgu</div>
  <div class="group pad" style="display:flex;flex-direction:column;gap:10px">
    <label style="font-size:13px;font-weight:600">Ana yola mesafe: <span id="s7Dv"></span> km</label>
    <input type="range" id="s7D" min="1" max="120" value="15" style="padding:0;background:none">
    <label style="font-size:13px;font-weight:600">Nüfus eşiği (büyük)</label>
    <select id="s7N" style="background:var(--fill)">${[100000, 250000, 500000, 750000, 1000000].map(v => `<option value="${v}"${v === 500000 ? " selected" : ""}>${fmtN(v)}</option>`).join("")}</select>
    <div class="res ok" id="s7Res"></div>
    <button class="btn soft sm" id="s7Reset">Soru değerlerine dön (15 km, 500.000)</button>
  </div>
  <div class="map" id="s7Map"></div>
  <div class="legend"><span><i class="dot" style="background:var(--green)"></i>Seçilen</span><span><i class="dot" style="background:var(--red)"></i>Nüfus uygun, yola uzak</span><span><i class="dot" style="background:var(--muted)"></i>Nüfus eşiğin altında</span><span><i class="ln" style="background:var(--orange)"></i>Ana yol</span></div>
  <div class="tbl-wrap"><table id="s7T"></table></div>
  <div class="box warn"><b class="bt">Sık hata</b><p>Select By Location'da "Select subset from the current selection" seçilmezse nüfus filtresi kaybolur ve ana yola yakın tüm yerleşimler seçilir.</p></div>`;
WIRE[7] = () => {
  const d = G.s7;
  const draw = () => {
    const km = +$("s7D").value, th = +$("s7N").value;
    $("s7Dv").textContent = km;
    const big = d.yer.filter(y => y.n > th), sel = big.filter(y => y.km <= km);
    $("s7Res").textContent = `${big.length} yerleşim nüfus şartını sağlıyor, ${sel.length} tanesi ana yola ${km} km içinde.` + (km === 15 && th === 500000 ? " (Sorunun cevabı)" : "");
    $("s7Map").innerHTML = `<svg viewBox="0 0 ${TRW} ${TRH}">${ilBase(false)}
      <path d="${d.ana}" fill="none" stroke="var(--orange)" stroke-width="1.4" pointer-events="none"/>
      ${d.yer.map(y => {
        const c = y.n <= th ? "var(--muted)" : y.km <= km ? "var(--green)" : "var(--red)", r = y.n > th ? 5 : 2.5;
        return `<circle cx="${y.x}" cy="${y.y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="${y.n > th ? 1.2 : 0}" data-tip="${esc(y.ad)} · ${fmtN(y.n)} · ana yola ${fmtD(y.km, 1)} km"/>`;
      }).join("")}</svg>`;
    const T = $("s7T");
    T.innerHTML = `<tr><th>Yerleşim</th><th class="num">Nüfus</th><th class="num">Ana yola</th><th>Durum</th></tr>` +
      big.sort((a, b) => b.n - a.n).map(y => `<tr class="${y.km <= km ? "hl" : "bad"}"><td>${esc(y.ad)}</td><td class="num">${fmtN(y.n)}</td><td class="num">${fmtD(y.km, 1)} km</td><td>${y.km <= km ? "Seçildi" : "Elendi"}</td></tr>`).join("");
  };
  $("s7D").oninput = draw; $("s7N").onchange = draw;
  $("s7Reset").onclick = () => { $("s7D").value = 15; $("s7N").value = 500000; draw(); };
  draw();
};

CEVAP[8] = () => `<div class="group pad" style="display:flex;flex-direction:column;gap:8px">
    <b>Veri sende indirildiği için sabit cevap yok.</b> Sonucun mantıklı mı, şu değerlerle kontrol et:</div>
  <div class="tbl-wrap" style="max-height:none"><table><tr><th>Yüzey</th><th>Beklenen NDVI</th></tr>
    <tr><td>Su</td><td>Negatif</td></tr><tr><td>Çıplak toprak / şehir</td><td>~0 - 0,2</td></tr><tr><td>Mayıs ayında tarla / orman</td><td>0,4 - 0,8</td></tr></table></div>
  <div class="box warn"><b class="bt">Hata belirtileri</b><ul>
    <li>Değerler sadece 0 ve 1: Float unutulmuş (tam sayı bölmesi).</li>
    <li>Değerler 0 - 200 arası: NDVI raster fonksiyonunda "Scientific Output" kapalı.</li>
    <li>Bitki örtüsü bile 0,3'ün altında: +1000 ofset çıkarılmamış olabilir.</li>
    <li>Sentinel-2 ile sonuç 100 km²'den büyük: 10 x 10 km kutuda bu imkansız; hücre boyutunu ve birimi kontrol et.</li>
    <li>Sonuç milyonlarca km²: Count (hücre sayısı) km²'ye çevrilmemiş.</li>
    <li>Landsat 8 / 9'da B8 kullanılmış: B8 pankromatik, yakın kızılötesi B5.</li>
    <li>Landsat'ta 0,3'ten küçük alan beklenenden çok büyük: sahne kenarındaki 0 değerli dolgu NoData yapılmamış.</li></ul></div>
  ${ndviCalc("2")}`;
WIRE[8] = () => wireNdvi("2");
function ndviCalc(sfx = ""){
  return `<div class="title">km² hesaplayıcı</div>
  <div class="group pad" style="display:flex;flex-direction:column;gap:8px">
    <div class="seg" id="ndU${sfx}"><button data-s="10" class="on">Sentinel-2 (10 m)</button><button data-s="30">Landsat (30 m)</button></div>
    <div class="row"><input id="ndC${sfx}" inputmode="numeric" placeholder="Value = 1 satırındaki Count" style="flex:2;min-width:160px"><input id="ndS${sfx}" inputmode="decimal" value="10" title="Hücre boyutu (m)" style="flex:1;min-width:80px"></div>
    <div class="hint">İkinci kutu hücre boyutu (m). Üstteki düğmeler doldurur; farklıysa elle yaz.</div>
    <div class="res idle" id="ndR${sfx}">Hücre sayısını yaz.</div></div>`;
}
function wireNdvi(sfx = ""){
  const c = $("ndC" + sfx), sz = $("ndS" + sfx), r = $("ndR" + sfx); if(!c) return;
  const f = () => {
    const n = parseFloat(c.value.replace(/\./g, "").replace(",", ".")), s = parseFloat(sz.value.replace(",", "."));
    if(!(n >= 0) || !(s > 0)){ r.className = "res idle"; r.textContent = "Hücre sayısını yaz."; return; }
    const km = n * s * s / 1e6, lim = s >= 30 ? 40000 : 100;
    r.className = "res " + (km <= lim ? "ok" : "bad");
    r.textContent = `${fmtN(n)} x ${fmtN(s * s)} m² = ${fmtD(km, 3)} km²` + (km > lim ? (s >= 30 ? " · bir Landsat sahnesinden (~33.000 km²) büyük, kontrol et" : " · 10 x 10 km kutu için çok büyük, kontrol et") : "");
  };
  const u = $("ndU" + sfx);
  const mark = () => u && u.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.s === sz.value.trim()));
  if(u) u.querySelectorAll("button").forEach(b => b.onclick = () => { sz.value = b.dataset.s; mark(); f(); });
  c.oninput = f; sz.oninput = () => { mark(); f(); };
}

CEVAP[6] = () => `<div class="title">cevap.xml içinde aranacaklar</div>
  <div class="tbl-wrap" style="max-height:none"><table><tr><th>Alan</th><th>Beklenen metin</th></tr>
    ${window.SORULAR[5].alanlar.map(([k, v]) => `<tr><td>${esc(k)}</td><td style="white-space:normal">${esc(v)}</td></tr>`).join("")}
    <tr><td>Contact</td><td>GeoRehber</td></tr><tr><td>Spatial reference</td><td>WGS 1984 / EPSG 4326</td></tr></table></div>
  <div class="box ok"><b class="bt">Hızlı kontrol</b><p>cevap.xml'i not defterinde aç, Ctrl+F ile <code>MD_Metadata</code>, <code>GeoRehber</code> ve <code>4326</code> ara. Üçü de bulunmalı.</p></div>`;

CEVAP[9] = () => {
  const top = G.s9.slice(0, 15), mx = top[0][1];
  return `<div class="title">En çok fay geçen 15 il</div>
  <div class="group bars">${top.map(r => `<div class="br"><span title="${esc(r[0])}">${esc(r[0])}</span><i style="width:${r[1] / mx * 100}%"></i><b>${r[1]}</b></div>`).join("")}</div>
  <div class="box ok"><b class="bt">Özet</b><p>Toplam ${G.s9_toplam_fay} fay parçası. Hiç fay geçmeyen ${G.s9.filter(r => r[1] === 0).length} il: ${G.s9.filter(r => r[1] === 0).map(r => esc(r[0])).join(", ")}. Uzunluklar ArcGIS'in hesaplama yöntemine göre ~%1 farklı çıkabilir; sıralama aynı olmalı.</p></div>
  <div class="title">81 il · anahtar ve bağımsız hesap</div>
  <input id="s9Q" placeholder="İl ara" autocomplete="off" style="background:var(--panel);box-shadow:var(--shadow)">
  <div class="tbl-wrap"><table id="s9T"></table></div>`;
};
WIRE[9] = () => sortTable($("s9T"), [["Sıra", "n"], ["İl", "s"], ["Fay sayısı", "n"], ["Uzunluk (km)", "n"], ["Bağımsız hesap (km)", "n"]],
  G.s9.map((r, i) => [i + 1, r[0], r[1], r[2], r[4]]), [0, 1],
  (c, v) => c >= 3 ? fmtD(v, 1) : esc(v), $("s9Q"));

CEVAP[10] = () => `<div class="title">Örnek yerleşim</div>${paftaTaslak()}
  <div class="box ok"><b class="bt">Değerlendirme</b><p>Sabit sayısal cevap yok. Çözüm sekmesindeki kontrol listesinin 9 maddesi de işaretliyse pafta tamamdır.</p></div>`;
function paftaTaslak(){
  const s3 = G.s3;
  return `<div class="pafta"><svg viewBox="0 0 297 210" style="width:100%;height:100%;display:block">
    <rect x="6" y="6" width="285" height="198" fill="none" stroke="#c7c7cc" stroke-width=".6"/>
    <text x="148.5" y="20" text-anchor="middle" font-size="9" font-weight="700" fill="#1c1c1e">Türkiye'de İllere Göre Nüfus Değişimi (2023-2025)</text>
    <g transform="translate(14,28) scale(0.205)">
      <rect width="${TRW}" height="${TRH}" fill="#f7f9fc"/>
      ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="${TRH}" stroke="#c7c7cc" stroke-width="2"/>`).join("")}
      ${[1, 2, 3].map(i => `<line x1="0" y1="${i * 100}" x2="${TRW}" y2="${i * 100}" stroke="#c7c7cc" stroke-width="2"/>`).join("")}
      ${G.il.map(p => `<path d="${p.d}" fill="var(--c${s3.il[p.ad][3] + 1})" stroke="#fff" stroke-width="1.5"/>`).join("")}
    </g>
    <text x="14" y="26" font-size="4" fill="#8a8a8e">Koordinat ızgarası</text>
    <g transform="translate(228,36)"><text font-size="5" font-weight="700" fill="#1c1c1e">Nüfus değişim endeksi</text><text y="6" font-size="5" font-weight="700" fill="#1c1c1e">(2023=100)</text>
      ${s3.br.slice(0, 7).map((b, i) => `<rect x="0" y="${11 + i * 7}" width="8" height="5" fill="var(--c${i + 1})"/><text x="11" y="${15 + i * 7}" font-size="4.2" fill="#1c1c1e">${fmtD(b, 2)} - ${fmtD(s3.br[i + 1], 2)}</text>`).join("")}</g>
    <g transform="translate(262,130)"><path d="M0 -12 L5 4 L0 0 L-5 4Z" fill="#1c1c1e"/><text y="11" text-anchor="middle" font-size="6" font-weight="700" fill="#1c1c1e">K</text></g>
    <g transform="translate(14,154)"><rect width="20" height="2.5" fill="#1c1c1e"/><rect x="20" width="20" height="2.5" fill="#fff" stroke="#1c1c1e" stroke-width=".4"/><rect x="40" width="20" height="2.5" fill="#1c1c1e"/>
      <text y="8" font-size="4" fill="#1c1c1e">0</text><text x="60" y="8" font-size="4" text-anchor="middle" fill="#1c1c1e">300 km</text></g>
    <text x="14" y="198" font-size="4.5" fill="#3a3a3c">Kaynak: TÜİK ADNKS 2023 ve 2025, geoBoundaries</text>
    <text x="283" y="198" text-anchor="end" font-size="4" fill="#8a8a8e">A4 yatay · 300 dpi PDF</text>
  </svg></div>`;
}

/* ---------- Siralanabilir tablo ---------- */
function sortTable(T, cols, rows, def, fmt, search){
  let [sc, dir] = def;
  const draw = () => {
    const q = search ? low(search.value) : "";
    const rs = rows.filter(r => !q || r.some(v => low(v).includes(q)))
      .sort((a, b) => (cols[sc][1] === "n" ? a[sc] - b[sc] : String(a[sc]).localeCompare(String(b[sc]), "tr")) * dir);
    T.innerHTML = `<tr>${cols.map((c, i) => `<th class="${c[1] === "n" ? "num" : ""}" data-c="${i}">${esc(c[0])}${i === sc ? (dir > 0 ? " ▲" : " ▼") : ""}</th>`).join("")}</tr>` +
      rs.map(r => `<tr>${r.map((v, i) => `<td class="${cols[i][1] === "n" ? "num" : ""}">${fmt(i, v)}</td>`).join("")}</tr>`).join("");
    T.querySelectorAll("th").forEach(th => th.onclick = () => { const c = +th.dataset.c; dir = c === sc ? -dir : (cols[c][1] === "n" ? -1 : 1); sc = c; draw(); });
  };
  if(search) search.addEventListener("input", draw);
  draw();
}

/* ---------- Ana sayfa ---------- */
function anaSayfa(){
  document.title = "CBS S6 ArcGIS Pro Denemesi";
  document.body.innerHTML = `${sideList(0)}<div class="app">
  <header class="hdr">
    <div class="hrow" style="align-items:flex-start;row-gap:10px">
    <div style="flex:1;min-width:260px"><h1 class="htitle">ArcGIS Pro Uygulama Denemesi</h1><div class="hsub">CBS Uzmanı (Seviye 6) · 10 soru · 150 dakika · Geçme: 8 doğru + tüm kritik adımlar</div></div>
    <div class="hrow qtime"><span class="timer" id="exTimer" title="Kalan sınav süresi">150:00</span>
      <button class="btn green sm" id="exGo">Sınavı başlat</button><button class="chip" id="exReset">Sıfırla</button></div></div>
  </header>
  <main><div class="cols">
    <div>
    <div class="prog"><div class="bar"><i id="pBar"></i></div><span id="pTxt"></span></div>
    <div class="box" id="gecme"></div>
    <div class="title">Sorular</div>
    <div class="group" id="qList"></div>
    </div><div>
    <div class="title">Veri</div>
    <div class="group">
      <a class="li" href="indir/CBS_S6_ArcGISPro_deneme_veri.zip" download><span class="m"><b style="color:var(--blue)">Tüm deneme verisini indir (zip, 14 MB)</b><small>CBS_S6_ArcGISPro_deneme_veri.zip</small></span><span class="arr">›</span></a>
      <a class="li" href="indir/CBS_S6_cevap_anahtari.zip" download><span class="m"><b style="color:var(--blue)">Cevap anahtarını indir (zip)</b><small>CBS_S6_cevap_anahtari.zip</small></span><span class="arr">›</span></a>
      <a class="li" href="${KOK}BENI_OKU.txt"><span class="m"><b style="color:var(--blue)">BENI_OKU.txt</b><small>Veri kaynakları ve kurallar</small></span><span class="arr">›</span></a>
    </div>
    <div class="title">Görünüm</div>
    <div class="themes" id="themes"></div>
    <button class="btn" id="resetAll" style="color:var(--red)">Tüm ilerlemeyi sıfırla</button>
  </div></div></main></div>`;

  const draw = () => {
    let dogru = 0, cozulen = 0, kritikYanlis = [], kritikBos = [];
    $("qList").innerHTML = Q.map(q => {
      const s = qs(q.n);
      if(s.durum) cozulen++;
      if(s.durum === "dogru") dogru++;
      if(q.kritik && (s.durum === "yanlis" || s.durum === "tekrar")) kritikYanlis.push(q.n);
      if(q.kritik && !s.durum) kritikBos.push(q.n);
      const tg = {dogru: '<span class="tag ok">Doğru</span>', yanlis: '<span class="tag bad">Yanlış</span>', tekrar: '<span class="tag krit">Tekrar</span>'}[s.durum] || "";
      const el = s.el + (s.run ? Date.now() - s.t0 : 0);
      return `<a class="li st-${s.durum || "yok"}" href="soru${pad(q.n)}.html"><span class="n">${s.durum === "dogru" ? "✓" : q.n}</span>
        <span class="m"><b>${esc(q.ad)}</b><small>${esc(q.by)} · ${q.dk} dk${el ? " · " + mmss(el) + " çalışıldı" : ""}</small></span>
        ${q.kritik ? '<span class="tag krit">KRİTİK</span>' : ""}${tg}<span class="arr">›</span></a>`;
    }).join("");
    $("pBar").style.width = (cozulen / Q.length * 100) + "%";
    $("pTxt").textContent = `${cozulen} / ${Q.length} işaretlendi · ${dogru} doğru`;
    const g = $("gecme");
    if(!cozulen){ g.className = "box"; g.style.background = "var(--panel)"; g.innerHTML = `<b class="bt" style="color:var(--muted)">Geçme durumu</b><p>Soruları çözüp her sorunun "Sonucum" sekmesinden işaretle; geçme durumu burada hesaplanır.</p>`; }
    else if(kritikYanlis.length){ g.className = "box warn"; g.style.background = ""; g.innerHTML = `<b class="bt">Şu an geçmiyor</b><p>Kritik adım sorusu yanlış: Soru ${kritikYanlis.join(", ")}. Kritik adımların hepsi doğru olmalı.</p>`; }
    else if(dogru >= SINAV.gecme && !kritikBos.length){ g.className = "box ok"; g.style.background = ""; g.innerHTML = `<b class="bt">Geçiyorsun</b><p>${dogru} doğru, tüm kritik adımlar tamam.</p>`; }
    else { g.className = "box"; g.style.background = "var(--bluebg)"; g.innerHTML = `<b class="bt" style="color:var(--blue)">Devam</b><p>${dogru} doğru. Geçmek için en az ${SINAV.gecme} doğru ve 1-8 arası tüm kritik soruların doğru olması gerekir.${kritikBos.length ? " İşaretlenmemiş kritik: Soru " + kritikBos.join(", ") + "." : ""}</p>`; }
  };

  /* sinav sayaci */
  const ex = ST.sinav, LIM = SINAV.dk * 60000;
  const tick = () => {
    const el = ex.el + (ex.run ? Date.now() - ex.t0 : 0), kalan = LIM - el;
    const t = $("exTimer"); t.textContent = kalan >= 0 ? mmss(kalan).replace(/^(\d+):/, (m, a) => a + ":") : "-" + mmss(-kalan);
    t.classList.toggle("over", kalan < 0);
    const b = $("exGo"); b.textContent = ex.run ? "Durdur" : (el ? "Devam et" : "Sınavı başlat"); b.className = "btn sm " + (ex.run ? "red" : "green");
  };
  $("exGo").onclick = () => { if(ex.run){ ex.el += Date.now() - ex.t0; ex.run = false; } else { ex.t0 = Date.now(); ex.run = true; } save(); tick(); };
  $("exReset").onclick = () => { if(!confirm("Sınav süresi sıfırlansın mı?")) return; ex.el = 0; ex.run = false; save(); tick(); };
  tick(); setInterval(tick, 1000);

  const th = $("themes");
  const drawTh = () => {
    th.innerHTML = THEMES.map(t => `<button class="theme${(ST.theme || "") === t.id ? " on" : ""}" data-t="${t.id}"><i style="background:${t.sw}"></i>${t.ad}</button>`).join("");
    th.querySelectorAll("button").forEach(b => b.onclick = () => { ST.theme = b.dataset.t; save(); applyTheme(); drawTh(); });
  };
  drawTh();
  $("resetAll").onclick = () => {
    if(!confirm("Tüm sorulardaki durum, not, süre ve adım ilerlemesi silinsin mi? Bu geri alınamaz.")) return;
    const theme = ST.theme; ST = {q: {}, sinav: {el: 0, run: false, t0: 0}, theme}; save(); location.reload();
  };
  draw();
}

/* ---------- Baslat ---------- */
load(); applyTheme();
window.addEventListener("storage", e => { if(e.key === KEY){ load(); applyTheme(); } });
document.addEventListener("DOMContentLoaded", () => {
  const n = parseInt(document.body.dataset.soru, 10);
  if(n) soruSayfasi(n); else anaSayfa();
});
})();
