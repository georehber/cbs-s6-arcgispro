/* Test 1 - soruya ozel cevap gorselleri (harita, tablo, hesaplayici) */
(function(){
"use strict";
const T = window.TESTLER_VERI.test1, G = window.GEO, C = window.CBS;
const {$, esc, fmtN, fmtD, copyBtn, sortTable} = C;

/* ---------- Harita yardimcilari ---------- */
const TRW = G.tr.w, TRH = G.tr.h, K = Math.cos(39 * Math.PI / 180), SX = TRW / ((45 - 25.5) * K);
const pxy = (lon, lat) => [(lon - 25.5) * K * SX, (42.2 - lat) * SX];
const ilBase = (fill) => G.il.map(p => `<path class="land" d="${p.d}"${fill ? ` data-tip="${esc(p.ad)}"` : ""}/>`).join("");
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
  <div class="box warn"><b class="bt">Hangisi doğru?</b><p>Soru "komşu" tanımını vermiyor. Intersect (16 il) köşeden değen İstanbul ve Siirt'i de alır; Share a line segment with (14 il) sadece sınır paylaşanları alır. Sınavda hangi ilişkiyi seçtiğini not etmen iyi olur.</p></div>`;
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
    ${T.sorular[5].alanlar.map(([k, v]) => `<tr><td>${esc(k)}</td><td style="white-space:normal">${esc(v)}</td></tr>`).join("")}
    <tr><td>Contact</td><td>GeoRehber</td></tr><tr><td>Spatial reference</td><td>WGS 1984 / EPSG 4326</td></tr></table></div>
  <div class="box ok"><b class="bt">Hızlı kontrol</b><p>cevap.xml'i not defterinde aç, Ctrl+F ile <code>MD_Metadata</code>, <code>GeoRehber</code> ve <code>4326</code> ara. Üçü de bulunmalı.</p></div>`;

CEVAP[9] = () => {
  const top = G.s9.slice(0, 15), mx = top[0][1];
  return `<div class="title">En çok fay geçen 15 il</div>
  <div class="group bars">${top.map(r => `<div class="br"><span title="${esc(r[0])}">${esc(r[0])}</span><i style="width:${r[1] / mx * 100}%"></i><b>${r[1]}</b></div>`).join("")}</div>
  <div class="box ok"><b class="bt">Özet</b><p>Toplam ${G.s9_toplam_fay} fay parçası. Hiç fay geçmeyen ${G.s9.filter(r => r[1] === 0).length} il: ${G.s9.filter(r => r[1] === 0).map(r => esc(r[0])).join(", ")}. Uzunluklar ArcGIS'in hesaplama yöntemine göre ~%1 farklı çıkabilir; sıralama aynı olmalı.</p></div>
  <div class="title">81 il</div>
  <input id="s9Q" placeholder="İl ara" autocomplete="off" style="background:var(--panel);box-shadow:var(--shadow)">
  <div class="tbl-wrap"><table id="s9T"></table></div>`;
};
WIRE[9] = () => sortTable($("s9T"), [["Sıra", "n"], ["İl", "s"], ["Fay sayısı", "n"], ["Uzunluk (km)", "n"]],
  G.s9.map((r, i) => [i + 1, r[0], r[1], r[2]]), [0, 1],
  (c, v) => c >= 3 ? fmtD(v, 1) : esc(v), $("s9Q"));

CEVAP[10] = () => `<div class="title">Örnek yerleşim</div>${paftaTaslak()}
  <div class="box ok"><b class="bt">Değerlendirme</b><p>Sabit sayısal cevap yok. Yukarıdaki kontrol listesinin 9 maddesi de işaretliyse pafta tamamdır.</p></div>`;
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

T.cevap = {
  CEVAP, WIRE, EK,
  COZUM_EK: {8: {html: () => ndviCalc(), wire: () => wireNdvi()}}
};
})();
