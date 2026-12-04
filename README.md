# CBS S6 ArcGIS Pro Deneme Sınavı

CBS Uzmanı (Seviye 6) ArcGIS Pro uygulama sınavı için çalışma sitesi. Girişte test seçilir; her soruda akış Soru > Cevap (sonucu yaz, kontrol et) > Çözüm (en fazla 3 yöntem, sekmeli) şeklindedir. İlerleme kaydedilmez; sadece tema tercihi (Açık / Koyu / Sakura) saklanır.

## Yapı

- `index.html`, `ortak.js`, `ortak.css`: tek sayfalık uygulama (`#/` test seçimi, `#/test1` özet, `#/test1/3` soru)
- `testler.js`: test listesi. Yeni test için `testler/testN/` klasörüne `sorular.js` (gerekirse `cevap.js`) ekleyip buraya bir satır yazmak yeterli.
- `testler/test1/`, `testler/test2/`: testlerin soru, yöntem ve cevap verisi
- `marka/`: GeoRehber logoları
- `soru01.html` ... `soru10.html`: eski adresler için yönlendirme

Site: https://georehber.com/cbs-s6-arcgispro/

## İndirme

- Test 1 verisi: [indir/CBS_S6_ArcGISPro_deneme_veri.zip](indir/CBS_S6_ArcGISPro_deneme_veri.zip), soru soru zipler `indir/` klasöründe
- Test 2 verisi: [indir/test2/CBS_S6_ArcGISPro_deneme2_veri.zip](indir/test2/CBS_S6_ArcGISPro_deneme2_veri.zip), soru soru zipler `indir/test2/` klasöründe

Açılmış dosyalar `veri/` klasöründe de duruyor. Test 2 verileri açık kaynaklıdır: OpenStreetMap, geoBoundaries, Copernicus DEM GLO-30, TÜİK ADNKS 2025, ÇŞB hasar tespit (16 Şubat 2023).
