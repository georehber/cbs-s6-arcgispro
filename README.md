# CBS S6 ArcGIS Pro Deneme Sınavı

CBS Uzmanı (Seviye 6) ArcGIS Pro uygulama sınavı için çalışma sitesi. Girişte test seçilir; her soruda akış Soru > Cevap (sonucu yaz, kontrol et) > Çözüm (en fazla 3 yöntem, sekmeli) şeklindedir. İlerleme kaydedilmez; sadece tema tercihi (Açık / Koyu / Sakura) saklanır.

## Yapı

- `index.html`, `ortak.js`, `ortak.css`: tek sayfalık uygulama (`#/` test seçimi, `#/test1` özet, `#/test1/3` soru)
- `testler.js`: test listesi. Yeni test için `testler/testN/` klasörüne `sorular.js` (gerekirse `cevap.js`) ekleyip buraya bir satır yazmak yeterli.
- `testler/test1/`, `testler/test2/`, `testler/test3/`: testlerin soru, yöntem ve cevap verisi
- `marka/`: GeoRehber logoları
- `soru01.html` ... `soru10.html`: eski adresler için yönlendirme

Site: https://georehber.com/cbs-s6-arcgispro/

## İndirme

- Test 1 verisi: [indir/CBS_S6_ArcGISPro_deneme_veri.zip](indir/CBS_S6_ArcGISPro_deneme_veri.zip), soru soru zipler `indir/` klasöründe
- Test 2 verisi: [indir/test2/CBS_S6_ArcGISPro_deneme2_veri.zip](indir/test2/CBS_S6_ArcGISPro_deneme2_veri.zip), soru soru zipler `indir/test2/` klasöründe
- Test 3 verisi: [indir/test3/CBS_S6_ArcGISPro_deneme3_veri.zip](indir/test3/CBS_S6_ArcGISPro_deneme3_veri.zip), soru soru zipler `indir/test3/` klasöründe

Açılmış dosyalar `veri/` klasöründe de duruyor.

## Veri kaynakları

Tüm veriler açık kaynaklardan eğitim amacıyla kesilip sadeleştirildi.

- OpenStreetMap (ODbL 1.0), © OpenStreetMap katkıda bulunanlar
- geoBoundaries gbOpen TUR ADM1 (CC BY-SA 2.0) ve ADM2 (ODbL 1.0)
- GEM Global Active Faults Database (CC BY-SA 4.0)
- Natural Earth 10m (kamu malı)
- Copernicus DEM GLO-30: © DLR e.V. 2010-2014 ve © Airbus Defence and Space GmbH 2014-2018, Avrupa Birliği ve ESA tarafından COPERNICUS kapsamında sağlanmıştır
- GEBCO Grid WMS, GEBCO Compilation Group
- terrestris OSM-WMS (veri: OpenStreetMap, ODbL 1.0)
- USGS ANSS ComCat deprem kataloğu (kamu malı)
- TÜİK ADNKS 2023, 2024 ve 2025
- ÇŞB hasar tespit açıklaması, 16 Şubat 2023
