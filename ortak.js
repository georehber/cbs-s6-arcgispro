/* CBS S6 calisma sitesi - ortak motor
   Akis: test secimi (#/) > test ozeti (#/test1) > soru (#/test1/3): Soru > Cevap > Cozum.
   Ilerleme kaydedilmez: yenileyince ya da kapatinca her sey bastan baslar. Sadece tema saklanir. */
(function(){
"use strict";
const V = "32";
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const low = s => String(s ?? "").toLocaleLowerCase("tr").trim();
const fold = s => low(s).replace(/[ıİ]/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/\s+/g, " ");
const fmtN = n => Number(n).toLocaleString("tr-TR");
const fmtD = (n, d) => Number(n).toLocaleString("tr-TR", {minimumFractionDigits: d, maximumFractionDigits: d});
const pad = n => String(n).padStart(2, "0");
const mmss = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); };

/* ---------- Eski kayitlari temizle (adim / sekme / durum hatirlanmaz) ---------- */
try{
  localStorage.removeItem("cbsS6Deneme1");
  for(let i = sessionStorage.length - 1; i >= 0; i--){ const k = sessionStorage.key(i); if(/^tab\d+$/.test(k)) sessionStorage.removeItem(k); }
}catch(e){}

/* ---------- Tema (tek saklanan tercih) ---------- */
const TEMA_KEY = "cbsTema";
const TEMALAR = [
  {id: "acik", ad: "Açık", sw: "linear-gradient(135deg,#004aad 50%,#c5ddff 50%)"},
  {id: "koyu", ad: "Koyu", sw: "linear-gradient(135deg,#0e1420 50%,#4895df 50%)"},
  {id: "sakura", ad: "Sakura", sw: "linear-gradient(135deg,#e0507c 50%,#fde3eb 50%)"}
];
function temaAl(){
  let t = ""; try{ t = localStorage.getItem(TEMA_KEY) || ""; }catch(e){}
  if(!TEMALAR.some(x => x.id === t)) t = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "koyu" : "acik";
  return t;
}
function temaUygula(t){ document.documentElement.setAttribute("data-theme", t); }
temaUygula(temaAl());
const temaSecici = () => `<div class="temalar" role="group" aria-label="Tema">${TEMALAR.map(t =>
  `<button data-tema="${t.id}" class="${temaAl() === t.id ? "on" : ""}" style="background:${t.sw}" title="${t.ad} tema" aria-label="${t.ad} tema"></button>`).join("")}</div>`;
document.addEventListener("click", e => {
  const b = e.target.closest("[data-tema]"); if(!b) return;
  try{ localStorage.setItem(TEMA_KEY, b.dataset.tema); }catch(err){}
  temaUygula(b.dataset.tema);
  document.querySelectorAll("[data-tema]").forEach(x => x.classList.toggle("on", x.dataset.tema === b.dataset.tema));
});

/* ---------- Test menusu ---------- */
document.addEventListener("click", e => {
  const btn = e.target.closest("#tmBtn"), list = $("tmList");
  if(!list) return;
  if(btn){ list.hidden = !list.hidden; btn.setAttribute("aria-expanded", String(!list.hidden)); return; }
  if(!e.target.closest("#tmList") || e.target.closest("a")){ list.hidden = true; const b = $("tmBtn"); if(b) b.setAttribute("aria-expanded", "false"); }
});
document.addEventListener("keydown", e => { if(e.key === "Escape" && $("tmList")) $("tmList").hidden = true; });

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

/* ---------- Harita ipucu ---------- */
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

/* Test dosyalarinin kullandigi yardimcilar */
window.CBS = {$, esc, low, fold, fmtN, fmtD, pad, copyBtn, sortTable, tipOn};

/* ---------- Ikonlar ---------- */
const IC = {
  soru: '<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5zM7 12h10v2H7zm0 4h10v2H7zm0-8h5v2H7z"/></svg>',
  cevap: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1.2 13.6 6.5-6.5-1.4-1.4-5.1 5.1-2.4-2.4-1.4 1.4z"/></svg>',
  cozum: '<svg viewBox="0 0 24 24"><path d="M3 5h2v2H3zm4 0h14v2H7zm-4 6h2v2H3zm4 0h14v2H7zm-4 6h2v2H3zm4 0h14v2H7z"/></svg>'
};
const SEKMELER = [["soru", "Soru"], ["cevap", "Cevap"], ["cozum", "Çözüm"]];

/* ---------- Bellekteki durum (kaydedilmez) ---------- */
const BELLEK = {};
const tDurum = id => (BELLEK[id] = BELLEK[id] || {q: {}, sinav: {el: 0, run: false, t0: 0}});
const qDurum = (id, n) => { const t = tDurum(id); return (t.q[n] = t.q[n] || {durum: "", sonuc: {}}); };

/* ---------- Test yukleme ---------- */
const yuklenen = {};
function scriptYukle(src){
  return new Promise((ok, hata) => {
    const s = document.createElement("script");
    s.src = src + "?v=" + V; s.onload = ok; s.onerror = () => hata(new Error(src + " yüklenemedi"));
    document.head.appendChild(s);
  });
}
async function testYukle(id){
  const kayit = (window.TESTLER || []).find(t => t.id === id);
  if(!kayit) return null;
  if(!yuklenen[id]){
    yuklenen[id] = (async () => { for(const f of kayit.dosyalar) await scriptYukle(f); })();
  }
  await yuklenen[id];
  const T = window.TESTLER_VERI && window.TESTLER_VERI[id];
  if(T){ T.id = id; T.kayit = kayit; }
  return T;
}

/* ---------- Iskelet parcalari ---------- */
function ustNav(T, cur){
  const sorular = T ? T.sorular.map(q => {
    const d = qDurum(T.id, q.n).durum || "yok";
    return `<a class="st-${d}${q.n === cur ? " cur" : ""}" href="#/${T.id}/${q.n}" title="Soru ${q.n}: ${esc(q.ad)}">${q.n}</a>`;
  }).join("") : "";
  return `<nav class="topnav"><div class="in">
    <div class="tmenu"><button class="brand" id="tmBtn" aria-haspopup="true" aria-expanded="false" title="Test değiştir"><b>${T ? esc(T.kayit.ad) : "CBS S6"} <i class="car">▾</i></b><span>${T ? "Test değiştir" : "Çalışma sitesi"}</span></button>
      <div class="tmlist" id="tmList" hidden>
        <a href="#/"><b>Tüm testler</b><small>Test seçim ekranı</small></a>
        ${(window.TESTLER || []).map(t => `<a href="#/${t.id}"${T && T.id === t.id ? ' class="on"' : ""}><b>${esc(t.ad)}</b><small>${esc(t.baslik)}</small></a>`).join("")}
      </div></div>
    ${T ? `<div class="qnav">${sorular}</div>` : `<span class="navsp"></span>`}
    ${T ? `<span class="navtimer" id="navTimer" hidden></span>` : ""}
    ${temaSecici()}
  </div></nav>`;
}
const altBilgi = () => `<footer class="foot"><div class="in">
  <a href="https://georehber.com" target="_blank" rel="noopener" title="GeoRehber">
    <img class="logo-acik" src="marka/logo-acik.png" alt="GeoRehber" width="159" height="34">
    <img class="logo-koyu" src="marka/logo-koyu.png" alt="GeoRehber" width="159" height="34"></a>
  <span>CBS eğitim içerikleri · İlerleme kaydedilmez, sayfa yenilenince baştan başlar.</span>
</div></footer>`;
function navOrtala(){
  const nv = document.querySelector(".qnav"), c = nv && nv.querySelector(".cur");
  if(c) nv.scrollLeft = c.offsetLeft - nv.offsetLeft - (nv.clientWidth - c.offsetWidth) / 2;
}

/* ---------- Sinav sayaci (bellekte) ---------- */
let sayacTest = null;
function sayacMetni(T){
  const ex = tDurum(T.id).sinav, LIM = T.sinav.dk * 60000;
  const el = ex.el + (ex.run ? Date.now() - ex.t0 : 0), kalan = LIM - el;
  return {el, kalan, txt: kalan >= 0 ? mmss(kalan) : "-" + mmss(-kalan)};
}
setInterval(() => {
  if(!sayacTest) return;
  const T = sayacTest, ex = tDurum(T.id).sinav, s = sayacMetni(T);
  const nt = $("navTimer");
  if(nt){ nt.hidden = !ex.run && !ex.el; nt.textContent = "Sınav " + s.txt; nt.classList.toggle("over", s.kalan < 0); }
  const t = $("exTimer");
  if(t){ t.textContent = s.txt; t.classList.toggle("over", s.kalan < 0); }
}, 1000);

/* ---------- 1) Test secimi ---------- */
function testSecimi(){
  sayacTest = null;
  document.title = "CBS Uzmanı Seviye 6 · Test seçimi";
  const L = window.TESTLER || [];
  document.body.innerHTML = `${ustNav(null)}<div class="app">
  <header class="hdr"><h1 class="htitle">CBS Uzmanı Seviye 6</h1>
    <div class="hsub">ArcGIS Pro uygulama sınavına hazırlık. Çalışmak istediğin testi seç.</div></header>
  <main>
    <div class="tcards">${L.map((t, i) => `<a class="tcard" href="#/${t.id}"><span class="ic">T${i + 1}</span>
      <span class="m"><b>${esc(t.ad)}</b><small>${esc(t.aciklama)}</small></span><span class="arr">›</span></a>`).join("")}</div>
    <div class="box info"><b class="bt">Nasıl çalışır</b><p>Her soruda önce soruyu oku, ArcGIS Pro'da çöz, sonra Cevap sekmesinde sonucunu yazıp kontrol et. Yapamazsan en son Çözüm sekmesine bak. Bazı soruların birden fazla çözüm yöntemi var.</p></div>
  </main></div>${altBilgi()}`;
}

/* ---------- 2) Test ozeti ---------- */
function testOzeti(T){
  sayacTest = T;
  const S = T.sinav;
  document.title = `${T.kayit.ad} · ${S.ad}`;
  document.body.innerHTML = `${ustNav(T, 0)}<div class="app">
  <header class="hdr">
    <div class="hrow" style="align-items:flex-start;row-gap:10px">
      <div style="flex:1;min-width:240px"><h1 class="htitle">${esc(T.kayit.ad)} · ${esc(T.kayit.baslik)}</h1>
        <div class="hsub">${T.sorular.length} soru · ${S.dk} dakika · Geçme: ${S.gecme} doğru + tüm kritik sorular</div></div>
      <div class="hrow"><span class="timer" id="exTimer">${S.dk}:00</span>
        <button class="btn green sm" id="exGo">Sınavı başlat</button><button class="btn sm" id="exReset">Sıfırla</button></div>
    </div>
  </header>
  <main>
    <div class="prog"><div class="bar"><i id="pBar"></i></div><span id="pTxt"></span></div>
    <div class="box" id="gecme"></div>
    <div class="title">Sorular</div>
    <div class="group" id="qList"></div>
    <div class="title">Veri</div>
    <div class="group">
      <a class="li" href="${T.indir}${T.tumZip.dosya}" download><span class="m"><b style="color:var(--blue)">Tüm deneme verisini indir (zip, ${esc(T.tumZip.boyut)})</b><small>${esc(T.tumZip.dosya)}</small></span><span class="arr">›</span></a>
    </div>
    ${T.kaynaklar ? `<div class="title">Veri kaynakları</div><div class="group">${T.kaynaklar.map(([ad, ne, lis, url]) => `<a class="li" href="${esc(url)}" target="_blank" rel="noopener"><span class="m"><b>${esc(ad)}</b><small>${esc(ne)} · Lisans: ${esc(lis)}</small></span><span class="arr">›</span></a>`).join("")}</div>
    <div class="hint">Veriler eğitim amacıyla kesilip sadeleştirildi; özgün kaynaklara atıf yukarıdadır.</div>` : ""}
    <div class="hint">Doğru / yanlış durumu Cevap sekmesindeki kontrolden gelir. Sayfayı yenileyince ya da kapatınca her şey baştan başlar.</div>
  </main></div>${altBilgi()}`;

  let dogru = 0, cozulen = 0; const kritikYanlis = [], kritikBos = [];
  $("qList").innerHTML = T.sorular.map(q => {
    const s = qDurum(T.id, q.n);
    if(s.durum) cozulen++;
    if(s.durum === "dogru") dogru++;
    if(q.kritik && s.durum === "yanlis") kritikYanlis.push(q.n);
    if(q.kritik && !s.durum) kritikBos.push(q.n);
    const tg = {dogru: '<span class="tag ok">Doğru</span>', yanlis: '<span class="tag bad">Yanlış</span>'}[s.durum] || "";
    const yc = (q.yontemler || []).length;
    return `<a class="li st-${s.durum || "yok"}" href="#/${T.id}/${q.n}"><span class="n">${s.durum === "dogru" ? "✓" : q.n}</span>
      <span class="m"><b>${esc(q.ad)}</b><small>${esc(q.by)} · ${q.dk} dk${yc > 1 ? ` · ${yc} yöntem` : ""}</small></span>
      ${q.kritik ? '<span class="tag krit">KRİTİK</span>' : ""}${tg}<span class="arr">›</span></a>`;
  }).join("");
  $("pBar").style.width = (cozulen / T.sorular.length * 100) + "%";
  $("pTxt").textContent = `${cozulen} / ${T.sorular.length} kontrol edildi · ${dogru} doğru`;
  const g = $("gecme");
  if(!cozulen){ g.innerHTML = `<b class="bt" style="color:var(--muted)">Geçme durumu</b><p>Soruları çözüp Cevap sekmesinde kontrol et; geçme durumu burada hesaplanır.</p>`; }
  else if(kritikYanlis.length){ g.className = "box warn"; g.innerHTML = `<b class="bt">Şu an geçmiyor</b><p>Kritik soru yanlış: Soru ${kritikYanlis.join(", ")}. Kritik soruların hepsi doğru olmalı.</p>`; }
  else if(dogru >= S.gecme && !kritikBos.length){ g.className = "box ok"; g.innerHTML = `<b class="bt">Geçiyorsun</b><p>${dogru} doğru, tüm kritik sorular tamam.</p>`; }
  else { g.className = "box info"; g.innerHTML = `<b class="bt">Devam</b><p>${dogru} doğru. Geçmek için en az ${S.gecme} doğru ve tüm kritik soruların doğru olması gerekir.${kritikBos.length ? " Kontrol edilmemiş kritik: Soru " + kritikBos.join(", ") + "." : ""}</p>`; }

  const ex = tDurum(T.id).sinav;
  const btn = () => { const b = $("exGo"); b.textContent = ex.run ? "Durdur" : (ex.el ? "Devam et" : "Sınavı başlat"); b.className = "btn sm " + (ex.run ? "red" : "green"); $("exTimer").textContent = sayacMetni(T).txt; };
  $("exGo").onclick = () => { if(ex.run){ ex.el += Date.now() - ex.t0; ex.run = false; } else { ex.t0 = Date.now(); ex.run = true; } btn(); };
  $("exReset").onclick = () => { ex.el = 0; ex.run = false; btn(); };
  btn();
}

/* ---------- 3) Soru sayfasi ---------- */
function adimListesi(q, yi){
  const Y = q.yontemler || [{ad: "", adimlar: q.adimlar}];
  const cok = Y.length > 1;
  return [
    ...(q.once || []).map(a => ({...a, ortak: cok})),
    ...Y[yi].adimlar,
    ...(q.sonra || []).map(a => ({...a, ortak: cok}))
  ];
}

function soruSayfasi(T, n){
  sayacTest = T;
  const q = T.sorular.find(x => x.n === n);
  if(!q){ location.hash = "#/" + T.id; return; }
  const CV = T.cevap || {}, s = qDurum(T.id, n);
  const Y = q.yontemler || [{ad: "", adimlar: q.adimlar}];
  /* gorunum durumu: her acilista bastan */
  const G = {tab: "soru", yontem: 0, adim: 0, acik: !!q.gorsel};
  document.title = `Soru ${n} · ${T.kayit.ad}`;
  const prev = T.sorular.find(x => x.n === n - 1), next = T.sorular.find(x => x.n === n + 1);
  const dosya = q.dosyalar.length
    ? q.dosyalar.map(d => `<div class="li"><span class="n" style="font-size:10px">${esc(d.split(".").pop().toUpperCase())}</span><span class="m"><b>${esc(d)}</b></span></div>`).join("")
    : `<div class="li"><span class="m"><small>${esc(q.veriNot || "Bu soru için veri dosyası yok.")}</small></span></div>`;
  const tabBtns = () => SEKMELER.map(([k, ad], i) => `<button class="tab" data-go="${k}">${IC[k]}<span>${ad}</span></button>`).join("");

  document.body.innerHTML = `${ustNav(T, n)}<div class="app">
  <header class="hdr">
    <h1 class="htitle">Soru ${q.n} · ${esc(q.ad)}</h1>
    <div class="hrow">
      ${q.kritik ? '<span class="tag krit">KRİTİK</span>' : '<span class="tag gray">Kritik değil</span>'}
      <span class="tag by">${esc(q.by)}</span><span class="tag gray">Hedef ${q.dk} dk</span>
      ${Y.length > 1 ? `<span class="tag teal">${Y.length} yöntem</span>` : ""}
      <span class="tag" id="qDurumTag" hidden></span>
    </div>
    <div class="toptabs">${tabBtns()}</div>
  </header>
  <main>
    <section class="pane" data-p="soru">
      <div class="title">Soru</div>
      <div class="group pad"><div class="soru-metni">${esc(q.soru)}</div></div>
      ${q.ek && CV.EK && CV.EK[q.n] ? CV.EK[q.n]() : ""}
      <div class="title">Veri</div>
      <div class="group">${dosya}
        ${q.klasor ? `<a class="li" href="${T.indir}${q.klasor}.zip" download><span class="m"><b style="color:var(--blue)">Klasörü indir (zip)</b><small>${esc(q.klasor)}.zip</small></span><span class="arr">›</span></a>` : ""}
      </div>
      <div class="box info"><b class="bt">Hedef</b><p>${q.dk} dakika · ${q.kritik ? "Kritik soru: yanlış olursa sınav geçilemez." : "Kritik değil."}${Y.length > 1 ? ` · ${Y.length} farklı çözüm yöntemi var.` : ""}</p></div>
      <div class="btns"><button class="btn blue wide-m" data-goto="cevap">Çözdüm, cevabımı gir →</button><button class="btn line wide-m" data-goto="cozum">Çözüme bak</button></div>
    </section>
    <section class="pane" data-p="cevap"><div class="col" id="cevapBox"></div></section>
    <section class="pane" data-p="cozum">
      <details class="sm"><summary>Soru metnini göster</summary><div class="soru-metni">${esc(q.soru)}</div></details>
      <div id="yBox"></div>
      <div class="prog"><div class="bar"><i id="progBar"></i></div><span id="progTxt"></span></div>
      <ul class="steps" id="steps"></ul>
      <div class="hint">Klavye: → ya da Boşluk sonraki adım · ← geri</div>
      <div class="col" id="cozumEk"></div>
    </section>
    <div class="pager">
      ${prev ? `<a class="btn line" href="#/${T.id}/${prev.n}">‹ Soru ${prev.n}</a>` : `<a class="btn line" href="#/${T.id}">‹ Özet</a>`}
      ${next ? `<a class="btn line" href="#/${T.id}/${next.n}">Soru ${next.n} ›</a>` : `<a class="btn line" href="#/${T.id}">Bitti: Özet ›</a>`}
    </div>
  </main></div>
  <nav class="tabbar">${tabBtns()}</nav>${altBilgi()}`;
  navOrtala();

  /* durum etiketi + ust gezinme noktasi */
  const durumCiz = () => {
    const tg = $("qDurumTag");
    tg.hidden = !s.durum;
    tg.textContent = s.durum === "dogru" ? "Doğru" : "Yanlış";
    tg.className = "tag " + (s.durum === "dogru" ? "ok" : "bad");
    const a = document.querySelector(`.qnav a[href="#/${T.id}/${n}"]`);
    if(a) a.className = `st-${s.durum || "yok"} cur`;
  };
  durumCiz();

  /* sekmeler */
  const setTab = name => {
    G.tab = name;
    document.querySelectorAll(".pane").forEach(p => p.classList.toggle("on", p.dataset.p === name));
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("on", t.dataset.go === name));
    window.scrollTo(0, 0);
  };
  document.querySelectorAll(".tab").forEach(t => t.onclick = () => setTab(t.dataset.go));
  document.querySelectorAll("[data-goto]").forEach(b => b.onclick = () => setTab(b.dataset.goto));

  /* ---- Cevap sekmesi ---- */
  const K = q.kontroller || [];
  const durumGuncelle = () => {
    if(!K.length) return;
    const sn = K.map((_, i) => s.sonuc[i]);
    s.durum = sn.some(v => v === false) ? "yanlis" : sn.every(v => v === true) ? "dogru" : "";
    durumCiz();
  };
  const cevapCiz = () => {
    const box = $("cevapBox");
    let h = "";
    if(K.length){
      h += `<div class="title">Sonucunu yaz, kontrol et</div><div class="group kontrol">${K.map((k, i) => `
        <div class="kitem"><label for="k${i}">${esc(k.soru)}${k.birim ? ` <span class="birim">(${esc(k.birim)})</span>` : ""}</label>
          <div class="check"><input id="k${i}" data-i="${i}" autocomplete="off" placeholder="${esc(k.yer || (k.tip === "sayi" ? "sayı" : "cevabın"))}"${k.tip === "sayi" ? ' inputmode="decimal"' : ""}>
          <button class="btn blue" data-k="${i}">Kontrol et</button></div>
          <div class="res" id="kr${i}"></div></div>`).join("")}</div>
        <div class="hint">Ondalık için virgül ya da nokta kullanabilirsin. Küçük yuvarlama farkları doğru sayılır.</div>`;
    }
    if(q.liste){
      h += `<div class="title">Kendi çıktını kontrol et</div><div class="group cl" id="cl">${q.liste.map((t, i) =>
        `<label><input type="checkbox" data-i="${i}"><span>${esc(t)}</span></label>`).join("")}</div>`;
    }
    h += `<div class="title">Beklenen sonuç</div><div class="reveal" id="beklenen"></div>`;
    h += `<div class="btns" style="margin-top:4px"><button class="btn soft wide-m" data-goto2="cozum">Yapamadım, çözüme bak →</button></div>`;
    box.innerHTML = h;
    box.querySelectorAll("[data-goto2]").forEach(b => b.onclick = () => setTab("cozum"));
    if(q.liste) box.querySelectorAll("#cl input").forEach(c => c.onchange = () => c.closest("label").classList.toggle("on", c.checked));
    K.forEach((k, i) => {
      const inp = $("k" + i), btn = box.querySelector(`[data-k="${i}"]`);
      const run = () => { kontrolEt(k, i, inp.value); durumGuncelle(); };
      btn.onclick = run;
      inp.addEventListener("keydown", e => { if(e.key === "Enter") run(); });
    });
    beklenenCiz();
  };
  const kontrolEt = (k, i, ham) => {
    const res = $("kr" + i), v = String(ham || "").trim();
    if(!v){ $("k" + i).focus(); return; }
    let ok = false, msg = "";
    if(k.tip === "sayi"){
      let t = v.replace(/\s/g, "");
      if(t.includes(",") && t.includes(".")) t = t.replace(/\./g, "").replace(",", ".");
      else t = t.replace(",", ".");
      const x = parseFloat(t);
      if(isNaN(x)){ res.className = "res bad"; res.textContent = "Sayı olarak yaz."; return; }
      const hit = k.dogru.find(d => Math.abs(d - x) <= (k.tol || 0) + 1e-9);
      ok = hit !== undefined;
      if(ok) msg = typeof k.ok === "object" && k.ok ? k.ok[hit] : (k.ok || "Doğru.");
    } else if(k.tip === "metin"){
      ok = k.dogru.some(d => fold(d) === fold(v));
      if(ok) msg = k.ok || "Doğru.";
    } else if(k.tip === "liste"){
      const giris = [...new Set(v.split(/[,;\n]+/).map(fold).filter(Boolean))];
      const hedef = k.dogru.map(fold);
      const isabet = giris.filter(g => hedef.includes(g)).length;
      ok = isabet === hedef.length && giris.length === hedef.length;
      if(ok) msg = k.ok || "Doğru, hepsi tamam.";
      else msg = `${hedef.length} adın ${isabet} tanesi doğru` + (giris.length > isabet ? `, ${giris.length - isabet} fazla ad var` : "") + ".";
    }
    if(!ok) msg = (msg ? msg + " " : "Olmadı. ") + (k.ipucu || "Adımlarını gözden geçir ya da Çözüm sekmesine bak.");
    s.sonuc[i] = ok;
    res.className = "res " + (ok ? "ok" : "bad"); res.textContent = msg;
  };
  const beklenenCiz = () => {
    const el = $("beklenen");
    if(!G.acik){
      el.innerHTML = `<div class="group pad" style="display:flex;flex-direction:column;gap:10px;align-items:flex-start">
        <p style="color:var(--muted)">Önce kendi sonucunu kontrol et. Beklenen sonucu (harita, tablo, değerler) görmek istersen aç.</p>
        <button class="btn line" id="acBtn">Beklenen sonucu göster</button></div>`;
      $("acBtn").onclick = () => { G.acik = true; beklenenCiz(); };
      return;
    }
    let h = CV.CEVAP && CV.CEVAP[q.n] ? CV.CEVAP[q.n]() : "";
    if(q.gorsel) h += `<div class="group pad ozdeg"><b style="flex:1;min-width:200px">Kendi sonucun buna uyuyor mu?</b>
      <button class="btn green sm" data-oz="dogru">Uyuyor</button><button class="btn red sm" data-oz="yanlis">Uymuyor</button></div>`;
    if(!q.gorsel) h += `<div class="btns"><button class="btn line sm" id="kapatBtn">Beklenen sonucu gizle</button></div>`;
    el.innerHTML = h;
    if($("kapatBtn")) $("kapatBtn").onclick = () => { G.acik = false; beklenenCiz(); };
    el.querySelectorAll("[data-oz]").forEach(b => b.onclick = () => { s.durum = b.dataset.oz; durumCiz(); toast(s.durum === "dogru" ? "Doğru olarak işaretlendi" : "Yanlış olarak işaretlendi"); });
    if(CV.WIRE && CV.WIRE[q.n]) CV.WIRE[q.n]();
    el.querySelectorAll(".map").forEach(tipOn);
  };
  cevapCiz();

  /* ---- Cozum sekmesi ---- */
  const yCiz = () => {
    const yb = $("yBox");
    if(Y.length < 2){ yb.innerHTML = ""; return; }
    yb.innerHTML = `<div class="ywrap"><div class="ylead">Bu soru ${Y.length} yöntemle çözülebilir. Birini seç; hepsi aynı sonuca götürür.</div>
      <div class="ytabs">${Y.map((m, i) => `<button class="ytab${i === G.yontem ? " on" : ""}" data-y="${i}"><b>${i + 1}. Yöntem</b><span>${esc(m.ad)}</span><small>${adimListesi(q, i).length} adım</small></button>`).join("")}</div>
      ${Y[G.yontem].not ? `<div class="ynot"><b>${G.yontem + 1}. Yöntem:</b> ${esc(Y[G.yontem].not)}</div>` : ""}</div>`;
    yb.querySelectorAll(".ytab").forEach(b => b.onclick = () => { G.yontem = +b.dataset.y; G.adim = 0; yCiz(); adimCiz(); });
  };
  const adimCiz = () => {
    const A = adimListesi(q, G.yontem), N = A.length, ul = $("steps");
    if(G.adim >= N) G.adim = N - 1;
    ul.innerHTML = "";
    A.forEach((a, i) => {
      const li = document.createElement("li");
      li.className = "step" + (i === G.adim ? " now" : "") + (i < G.adim ? " done" : "") + (a.uyari ? " warn" : "");
      let b = `<div class="s">${a.s}</div>`;
      if(a.kv) b += `<dl class="kv">${a.kv.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
      if(a.alanlar && q.alanlar) b += `<dl class="kv">${q.alanlar.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${copyBtn(v)}</dd>`).join("")}</dl>`;
      if(a.kopya) b += `<div class="row">${a.kopya.map(copyBtn).join("")}</div>`;
      if(a.uyari) b += `<div class="warnbox">${esc(a.uyari)}</div>`;
      if(a.h) b += `<div class="h">${esc(a.h)}</div>`;
      b += i < N - 1 ? `<button class="btn blue" data-next>Sonraki adım →</button>`
                     : `<button class="btn green" data-bitti>Bitti, cevabımı kontrol et</button>`;
      li.innerHTML = `<div class="t"><span class="num">${i < G.adim ? "✓" : i + 1}</span><span class="lbl">${esc(a.t)}</span>${a.ortak ? '<span class="ort">her yöntemde</span>' : ""}</div><div class="body">${i === G.adim ? b : ""}</div>`;
      li.addEventListener("click", e => { if(!e.target.closest("button,input,a,textarea")){ G.adim = i; adimCiz(); } });
      ul.appendChild(li);
    });
    $("progBar").style.width = ((G.adim + 1) / N * 100) + "%";
    $("progTxt").textContent = `Adım ${G.adim + 1} / ${N}`;
    const nb = ul.querySelector("[data-next]"); if(nb) nb.onclick = () => { G.adim++; adimCiz(); };
    const bb = ul.querySelector("[data-bitti]"); if(bb) bb.onclick = () => setTab("cevap");
  };
  yCiz(); adimCiz();
  klavye = e => {
    if(e.target.closest("input,textarea") || G.tab !== "cozum") return;
    const N = adimListesi(q, G.yontem).length;
    if(e.key === "ArrowRight" || e.key === " "){ e.preventDefault(); if(G.adim < N - 1){ G.adim++; adimCiz(); } }
    if(e.key === "ArrowLeft"){ e.preventDefault(); if(G.adim > 0){ G.adim--; adimCiz(); } }
  };
  const ekz = CV.COZUM_EK && CV.COZUM_EK[q.n];
  if(ekz){ $("cozumEk").innerHTML = ekz.html(); ekz.wire(); }

  setTab("soru");
}

/* tek klavye dinleyicisi; soru sayfasi kendi isleyicisini atar */
let klavye = null;
document.addEventListener("keydown", e => { if(klavye) klavye(e); });

/* ---------- Yonlendirme ---------- */
async function yonlendir(){
  klavye = null;
  const p = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if(!p.length){ testSecimi(); window.scrollTo(0, 0); return; }
  let T;
  try{ T = await testYukle(p[0]); }
  catch(err){ document.body.innerHTML = `${ustNav(null)}<div class="app"><main><div class="box warn"><b class="bt">Yüklenemedi</b><p>${esc(err.message)}</p></div></main></div>`; return; }
  if(!T){ location.hash = "#/"; return; }
  if(p[1]) soruSayfasi(T, parseInt(p[1], 10)); else testOzeti(T);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", yonlendir);
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", yonlendir); else yonlendir();
})();
