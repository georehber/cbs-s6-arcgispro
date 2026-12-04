# CBS S6 ArcGIS Pro Deneme Sınavı

CBS Uzmanı (Seviye 6) ArcGIS Pro uygulama sınavı için çalışma sitesi. Girişte test seçilir; her soruda akış Soru > Cevap (sonucu yaz, kontrol et) > Çözüm (en fazla 3 yöntem, sekmeli) şeklindedir. İlerleme kaydedilmez; sadece tema tercihi (Açık / Koyu / Sakura) saklanır.

## Yapı

- `index.html`, `ortak.js`, `ortak.css`: tek sayfalık uygulama (`#/` test seçimi, `#/test1` özet, `#/test1/3` soru)
- `testler.js`: test listesi. Yeni test için `testler/testN/` klasörüne `sorular.js` (gerekirse `cevap.js`) ekleyip buraya bir satır yazmak yeterli.
- `testler/test1/`: Test 1'in soru, yöntem ve cevap verisi
- `marka/`: GeoRehber logoları
- `soru01.html` ... `soru10.html`: eski adresler için yönlendirme

Site: https://georehber.com/cbs-s6-arcgispro/

## İndirme

- Tüm deneme verisi: [indir/CBS_S6_ArcGISPro_deneme_veri.zip](indir/CBS_S6_ArcGISPro_deneme_veri.zip)
- Cevap anahtarı: [indir/CBS_S6_cevap_anahtari.zip](indir/CBS_S6_cevap_anahtari.zip)
- Soru soru klasörler: `indir/` klasöründe (soru01_fay.zip ... soru10_pafta.zip)

Açılmış dosyalar `veri/` klasöründe de duruyor.
