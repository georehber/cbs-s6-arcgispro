/* Test 3: CBS Uzmani (Seviye 6) ArcGIS Pro deneme 3 - soru, yontem ve cevap verisi
   Yapi Test 1 ve 2 ile ayni: once + yontemler[{ad, not, adimlar}] + sonra; tek yontemde sadece adimlar.
   Calisma alani Izmir. Veriler acik kaynaklardan (OSM, geoBoundaries, GEM, Copernicus DEM, USGS, TUIK) hazirlandi. */
window.TESTLER_VERI = window.TESTLER_VERI || {};
window.TESTLER_VERI.test3 = {
kok: "veri/CBS_S6_ArcGISPro_deneme3_veri/",
indir: "indir/test3/",
tumZip: {dosya: "CBS_S6_ArcGISPro_deneme3_veri.zip", boyut: "13 MB"},
kaynaklar: [
  ["OpenStreetMap", "Parklar, konut alanları, dereler, yollar, köyler · © OpenStreetMap katkıda bulunanlar", "ODbL 1.0", "https://www.openstreetmap.org/copyright"],
  ["terrestris OSM-WMS", "Soru 2'deki harita servisi · © OpenStreetMap katkıda bulunanlar, servis: terrestris GmbH", "ODbL 1.0 (veri)", "https://www.terrestris.de"],
  ["geoBoundaries gbOpen TUR ADM1 / ADM2", "İl ve ilçe sınırları (OpenStreetMap tabanlı)", "CC BY-SA 2.0 / ODbL 1.0", "https://www.geoboundaries.org"],
  ["GEM Global Active Faults", "Aktif fay hatları · GEM Foundation", "CC BY-SA 4.0", "https://github.com/GEMScienceTools/gem-global-active-faults"],
  ["Copernicus DEM GLO-30", "Yükseklik rasterları bu veriden kesildi · © DLR e.V. 2010-2014 ve © Airbus Defence and Space GmbH 2014-2018, Avrupa Birliği ve ESA tarafından COPERNICUS kapsamında sağlanmıştır", "Copernicus DEM lisansı (ücretsiz, atıf zorunlu)", "https://dataspace.copernicus.eu"],
  ["USGS ANSS ComCat", "Deprem kataloğu (M4 ve üstü, 2000-2025) · U.S. Geological Survey", "Kamu malı (public domain)", "https://earthquake.usgs.gov/earthquakes/search/"],
  ["TÜİK ADNKS 2024 / 2025", "İlçe nüfusları", "TÜİK açık istatistik", "https://data.tuik.gov.tr"]
],
sinav: {ad: "CBS Uzmanı (Seviye 6) ArcGIS Pro Uygulama Denemesi 3", dk: 150, gecme: 8},
sorular: [
{
  n: 1, ad: "Deprem toplanma alanı seçimi", by: "BY.6 / BY.7", kritik: true, dk: 15, klasor: "soru01_toplanma",
  dosyalar: ["parklar.shp", "faylar.shp", "dereler.shp", "konut_alanlari.shp"],
  soru: `İzmir kent merkezinde deprem sonrası toplanma alanı olarak kullanılacak parklar belirlenecektir. parklar.shp içinden aşağıdaki dört koşulu birlikte sağlayanları bulunuz:
  - Aktif faylara 2 km'den yakın olmayacak,
  - Dere yataklarına 100 m'den yakın olmayacak,
  - Konut alanlarından en az birine 500 m veya daha yakın olacak,
  - Alanı 2 hektardan büyük olacak.
Sonucu cevap.shp adıyla kaydediniz.

Koordinat sistemi: TUREF / TM27 (EPSG:5253), birim metre.`,
  once: [
    {t: "Verileri aç", s: "Map sekmesi > <b>Add Data</b> ile dört katmanı ekle.", h: "Hepsi TUREF / TM27 (metre) sisteminde; mesafeleri doğrudan metre olarak girebilirsin."}
  ],
  yontemler: [
    {ad: "Select By Location (art arda)", not: "Ara katman üretmeden, seçimi adım adım daraltır.", adimlar: [
      {t: "Faya uzak olanları seç", s: "Map > <b>Select By Location</b>", kv: [["Input Features", "parklar"], ["Relationship", "Within a distance"], ["Selecting Features", "faylar"], ["Search Distance", "2000 Meters"], ["Selection type", "New selection"], ["Invert spatial relationship", "işaretli"]], h: "Invert kutusu, faya 2 km içinde olmayanları seçer: 518 park. Kutuyu unutursan seçimi sonra tablodan <b>Switch</b> ile tersine çevirebilirsin."},
      {t: "Dereye yakın olanları çıkar", s: "<b>Select By Location</b>", kv: [["Input Features", "parklar"], ["Relationship", "Within a distance"], ["Selecting Features", "dereler"], ["Search Distance", "100 Meters"], ["Selection type", "Remove from the current selection"], ["Invert spatial relationship", "işareti kaldır"]], h: "Kalan: 485 park.", uyari: "Önceki adımdaki Invert kutusu açık kalırsa tam tersini çıkarırsın."},
      {t: "Konuta yakın olanlarla daralt", s: "<b>Select By Location</b>", kv: [["Input Features", "parklar"], ["Relationship", "Within a distance"], ["Selecting Features", "konut_alanlari"], ["Search Distance", "500 Meters"], ["Selection type", "Select subset from the current selection"]], h: "Kalan: 256 park."}
    ]},
    {ad: "Buffer + Select By Location", not: "Önce tampon katmanlarını üretir; tamponları haritada görmek istersen bu yol.", adimlar: [
      {t: "Tamponları oluştur", s: "Analysis > <b>Buffer</b> üç kez:", kv: [["faylar", "2000 Meters, Dissolve all > fay_2km"], ["dereler", "100 Meters, Dissolve all > dere_100m"], ["konut_alanlari", "500 Meters, Dissolve all > konut_500m"]], h: "Dissolve Type her seferinde Dissolve all output features into a single feature."},
      {t: "Konut tamponuna değenleri seç", s: "<b>Select By Location</b>: parklar, <b>Intersect</b>, konut_500m, New selection."},
      {t: "Fay tamponuna değenleri çıkar", s: "<b>Select By Location</b>: parklar, <b>Intersect</b>, fay_2km, <b>Remove from the current selection</b>."},
      {t: "Dere tamponuna değenleri çıkar", s: "<b>Select By Location</b>: parklar, <b>Intersect</b>, dere_100m, <b>Remove from the current selection</b>.", h: "Kalan: 256 park."}
    ]}
  ],
  sonra: [
    {t: "Alanı hesapla", s: "parklar tablosunda <b>Add Field</b>: alan_m2, Double. Sütuna sağ tık > <b>Calculate Geometry</b>: Property <b>Area</b>, Area Unit <b>Square meters</b>.", h: "Seçim varken sadece seçili kayıtlar hesaplanır; bize de onlar lazım."},
    {t: "2 hektar koşulunu ekle", s: "<b>Select By Attributes</b>, Selection type <b>Select subset from the current selection</b>. Where satırında: alan_m2, <b>is greater than</b>, 20000.", h: "1 hektar = 10.000 m². Kalan: 11 park."},
    {t: "cevap.shp olarak kaydet", s: "parklar > Data > <b>Export Features</b> > <b>cevap.shp</b>."}
  ],
  kontroller: [
    {soru: "Faya 2 km'den uzak park sayısı", tip: "sayi", dogru: [518], ipucu: "Faya yakın olanları seçip tersine çevir."},
    {soru: "cevap.shp kaç kayıt içeriyor?", tip: "sayi", dogru: [11], ipucu: "Her adımda Selection type'a dikkat et."},
    {soru: "Seçilen parkların toplam alanı", tip: "sayi", dogru: [97.77], tol: 1, birim: "hektar", ipucu: "alan_m2 sütununa sağ tık > Statistics; Sum değerini 10.000'e böl."}
  ]
},
{
  n: 2, ad: "WMS servisinden koordinatlı görüntü üretme", by: "BY.8", kritik: true, dk: 10, klasor: null, veriNot: "Bu soru çevrimiçi servisle çözülür; veri dosyası yok.",
  dosyalar: [],
  soru: `https://ows.terrestris.de/osm/service adresindeki WMS servisini haritaya ekleyiniz. Servisin katmanlarından sadece "OpenStreetMap WMS - by terrestris" açık kalsın.
Haritanın koordinat sistemi TUREF / TM27 (EPSG:5253) olsun. İzmir Konak Meydanı çevresini 1:25.000 ölçekte görüntüleyiniz.
Görüntüyü 254 dpi çözünürlükte, koordinat bilgisi gömülü bir TIFF (GeoTIFF) olarak cevap.tif adıyla dışa aktarınız.
Ürettiğiniz rasterın hücre boyutunu (metre) ve koordinat sisteminin EPSG kodunu cevap.txt dosyasına yazınız.`,
  adimlar: [
    {t: "Haritanın koordinat sistemini ayarla", s: "Contents'te Map'e sağ tık > <b>Properties</b> > <b>Coordinate Systems</b>. Arama kutusuna 5253 yaz, <b>TUREF TM27</b>'yi seç > OK.", h: "Haritaya ilk eklenen katman sistemi belirler; önceden ayarlarsan servis bu sisteme göre çizilir."},
    {t: "WMS bağlantısı oluştur", s: "Insert > Connections > Server > <b>New WMS Server</b>. Server URL:", kopya: ["https://ows.terrestris.de/osm/service"], h: "Bağlantı Catalog panelinde Servers altında görünür."},
    {t: "Sadece istenen alt katmanı bırak", s: "Bağlantıyı haritaya sürükle. Contents'te servis katmanını genişlet; <b>OpenStreetMap WMS - by terrestris</b> dışındaki alt katmanların kutularını kaldır.", h: "Servis topografik, gölgeli ve eş yükselti gibi birçok alt katmanla gelir; hepsi açıkken üst üste biner."},
    {t: "Konak'a git ve ölçeği sabitle", s: "Map > <b>Go To XY</b>: boylam 27.1287, enlem 38.4189 (derece). Sonra harita altındaki ölçek kutusuna <b>1:25000</b> yaz.", h: "Ölçek kutusu harita penceresinin sol altındadır."},
    {t: "GeoTIFF olarak dışa aktar", s: "Share > <b>Export Map</b>", kv: [["File Type", "TIFF"], ["Name", "cevap.tif"], ["Resolution (DPI)", "254"], ["GeoTIFF etiketleri", "Write GeoTIFF Tags kutusu işaretli"]], h: "Görüntüyü koordinatlı yapan GeoTIFF etiketleridir; kutu kapalıysa dosya haritaya yerine oturmaz.", uyari: "Export Layout değil Export Map kullan; layout dışa aktarımı sayfanın tamamını basar."},
    {t: "Rasterı kontrol et", s: "cevap.tif'i haritaya ekle. Sağ tık > <b>Properties</b> > <b>Source</b>: Raster Information altında <b>Cell Size</b>, Spatial Reference altında WKID.", h: "Hücre boyutu = ölçek paydası x 0,0254 / dpi. Ekranın boyutu sadece görüntünün genişliğini değiştirir, hücre boyutunu değiştirmez."},
    {t: "cevap.txt'ye yaz", s: "İki değeri yaz.", kopya: ["Hücre boyutu: ___ m, EPSG: ____"]}
  ],
  kontroller: [
    {soru: "cevap.tif hücre boyutu", tip: "sayi", dogru: [2.5], tol: 0.01, birim: "m", ipucu: "25.000 x 0,0254 / 254. Farklı çıktıysa ölçek ya da dpi farklı ayarlanmış."},
    {soru: "cevap.tif koordinat sisteminin EPSG kodu", tip: "sayi", dogru: [5253], ipucu: "Haritanın koordinat sistemi neyse dışa aktarılan raster da odur."}
  ]
},
{
  n: 3, ad: "Kişi başı yeşil alan endeksi", by: "BY.4 + BY.10", kritik: true, dk: 15, klasor: "soru03_yesil",
  dosyalar: ["ilceler.shp", "parklar.shp", "nufus_2025.xlsx"],
  soru: `İzmir'in ilçeleri (ilceler.shp), parkları (parklar.shp) ve 2025 ilçe nüfusları (nufus_2025.xlsx) verilmiştir.
Her ilçe için kişi başına düşen park alanını (m²/kişi) hesaplayınız. İki ilçeye taşan parkların alanı ilçelere bölünerek hesaba katılmalıdır.
Değeri en yüksek ve en düşük ilçeyi, değeri 1 m²/kişi'nin altında kalan ilçe sayısını bulunuz.
İlçeleri bu değere göre 5 sınıflı tematik haritada gösteriniz.`,
  once: [
    {t: "Verileri aç", s: "Map > <b>Add Data</b> ile ilceler.shp ve parklar.shp'yi ekle. nufus_2025.xlsx'i de ekle ve <b>nufus$</b> sayfasını seç."}
  ],
  yontemler: [
    {ad: "Intersect + Summary Statistics", not: "Parkları ilçe sınırında böler, sonra ilçe başına toplar.", adimlar: [
      {t: "Parkları ilçelere böl", s: "Analysis > <b>Pairwise Intersect</b> (ya da Intersect)", kv: [["Input Features", "parklar, ilceler"], ["Output Feature Class", "park_ilce"]], h: "Çıktı adını uzantısız yaz (proje geodatabase'ine gider); Shape_Area alanı otomatik gelir. Shapefile'a yazarsan alanı Calculate Geometry ile sen eklemelisin."},
      {t: "İlçe başına topla", s: "Analysis > <b>Summary Statistics</b>", kv: [["Input Table", "park_ilce"], ["Output Table", "park_ozet"], ["Statistics Field(s)", "Shape_Area, Sum"], ["Case field", "ilce_adi"]], h: "park_ozet'te SUM_Shape_Area her ilçenin park alanıdır (m²). 30 ilçenin hepsinde park var."}
    ]},
    {ad: "Tabulate Intersection", not: "Tek araçla ilçe başına kesişen park alanını tablo olarak verir.", adimlar: [
      {t: "Kesişen alanı tablola", s: "Analysis > Tools > <b>Tabulate Intersection</b>", kv: [["Input Zone Features", "ilceler"], ["Zone Fields", "ilce_adi"], ["Input Class Features", "parklar"], ["Output Table", "park_ozet"], ["Output Units", "Square meters"]], h: "AREA alanı her ilçedeki park alanıdır (m²). Sonuç birinci yolla aynıdır."}
    ]}
  ],
  sonra: [
    {t: "Tabloları ilçelere bağla", s: "ilceler'e sağ tık > Joins and Relates > <b>Add Join</b> iki kez: önce park_ozet (ilce_adi - ilce_adi), sonra nufus$ (ilce_adi - ilce_adi).", h: "30 ilçenin hepsinde iki tablonun değerleri dolu olmalı."},
    {t: "Endeksi hesapla", s: "Katmanı <b>Export Features</b> ile ilce_yesil olarak kaydet. Tabloda <b>Add Field</b>: m2_kisi, Double > <b>Calculate Field</b>. Birinci yolda ilk ifadeyi, ikinci yolda ikinciyi kullan:", kopya: ["!SUM_Shape_Area! / !nufus_2025!", "!AREA! / !nufus_2025!"], h: "Dışa aktarınca alan adları kısalabilir; ifade kutusunda listeden çift tıklayarak eklemek en güvenlisi.", uyari: "Alanı Long / Short seçersen ondalıklar kaybolur; Double seç."},
    {t: "Sırala ve say", s: "m2_kisi sütununa sağ tık > <b>Sort Descending</b>. Sonra <b>Select By Attributes</b>: m2_kisi <b>is less than</b> 1.", h: "Seçili kayıt sayısı 1'in altındaki ilçe sayısıdır."},
    {t: "5 sınıflı tematik harita", s: "<b>Symbology</b>: Graduated Colors, Field <b>m2_kisi</b>, Natural Breaks, Classes <b>5</b>.", h: "Yeşil tonlu bir renk rampası seç; yüksek değer koyu olsun."}
  ],
  kontroller: [
    {soru: "Kişi başı park alanı en yüksek ilçe", tip: "metin", dogru: ["Güzelbahçe"]},
    {soru: "Bu ilçenin değeri", tip: "sayi", dogru: [17.61], tol: 0.05, birim: "m²/kişi"},
    {soru: "En düşük ilçe", tip: "metin", dogru: ["Foça"]},
    {soru: "1 m²/kişi'nin altındaki ilçe sayısı", tip: "sayi", dogru: [9], ipucu: "Kemalpaşa (0,96) ve Seferihisar (0,93) sınıra yakın; ondalıkları kaybetmediğinden emin ol."}
  ]
},
{
  n: 4, ad: "ED50 verisini dönüştürme ve kaymayı ölçme", by: "BY.2 + BY.3", kritik: true, dk: 15, klasor: "soru04_datum",
  dosyalar: ["noktalar_ed50.xlsx"],
  soru: `noktalar_ed50.xlsx, İzmir ilçe merkezlerinin eski paftalardan alınmış ED50 / UTM zone 35N (EPSG:23035) koordinatlarını içerir (x_ed50, y_ed50).
Noktaları haritaya ekleyiniz ve WGS 1984 / UTM zone 35N (EPSG:32635) sistemine dönüştürünüz. Dönüşümde ArcGIS Pro'nun önerdiği ilk coğrafi dönüşümü kullanınız.
Konak noktası için dönüşümden sonraki ve önceki koordinatların farkını (X ve Y, metre) ve toplam kayma mesafesini cevap.txt dosyasına yazınız.`,
  adimlar: [
    {t: "Tablodan nokta üret", s: "Data Management Tools > Layers and Table Views > <b>XY Table To Point</b>", kv: [["Input Table", "noktalar_ed50.xlsx > noktalar$"], ["Output Feature Class", "nokta_ed50"], ["X Field", "x_ed50"], ["Y Field", "y_ed50"], ["Coordinate System", "ED 1950 UTM Zone 35N (23035)"]], h: "Coordinate System kutusuna 23035 yazarak bulabilirsin.", uyari: "Koordinat sistemini boş bırakırsan haritanın sistemi atanır ve noktalar yanlış yere düşer."},
    {t: "WGS 84 UTM 35N'e dönüştür", s: "Data Management Tools > Projections and Transformations > <b>Project</b>", kv: [["Input Dataset or Feature Class", "nokta_ed50"], ["Output Dataset or Feature Class", "nokta_wgs"], ["Output Coordinate System", "WGS 1984 UTM Zone 35N (32635)"], ["Geographic Transformation", "listedeki ilk öneri"]], h: "Datum değiştiği için Pro bir coğrafi dönüşüm ister ve listeyi bölgeye göre sıralar. İlk sıradaki ED_1950_To_WGS_1984 ile başlayan dönüşümü bırak."},
    {t: "Yeni koordinatları alana yaz", s: "nokta_wgs tablosunda <b>Add Field</b> iki kez: x_wgs ve y_wgs, Double. x_wgs > <b>Calculate Geometry</b>: Property <b>Point x-coordinate</b>, Coordinate System katmanın kendi sistemi. y_wgs için Point y-coordinate.", h: "x_ed50 ve y_ed50 alanları Project sonrası da tabloda durur; iki koordinat yan yana olur."},
    {t: "Farkı ve kaymayı hesapla", s: "<b>Add Field</b> üç kez: dx, dy, kayma (Double). Calculate Field:", kopya: ["!x_wgs! - !x_ed50!", "!y_wgs! - !y_ed50!", "(!dx!**2 + !dy!**2) ** 0.5"], h: "Üçüncü ifade dx ve dy'den Pisagor ile toplam kaymayı verir. Calculate Field'da Expression Type Python olmalı."},
    {t: "cevap.txt'ye yaz", s: "Konak satırındaki değerleri yaz.", kopya: ["Konak dX: ___ m, dY: ___ m, kayma: ___ m"]}
  ],
  kontroller: [
    {soru: "Konak X farkı (WGS - ED50)", tip: "sayi", dogru: [-41.2], tol: 8, birim: "m", ipucu: "Eksi işaret noktanın batıya kaydığını gösterir."},
    {soru: "Konak Y farkı (WGS - ED50)", tip: "sayi", dogru: [-186.2], tol: 8, birim: "m", ipucu: "Fark sıfır çıktıysa Project sırasında koordinat sistemi değişmemiştir. Yüz binlerce metre çıktıysa XY Table To Point'te sistem yanlış seçilmiştir."},
    {soru: "Konak toplam kayma", tip: "sayi", dogru: [190.7], tol: 6, birim: "m", ipucu: "Farklı dönüşüm seçersen birkaç metre değişir; ED50 ile WGS 84 arasında Türkiye'de kayma 150-200 m civarındadır."}
  ]
},
{
  n: 5, ad: "Kıyı taşkını senaryosu", by: "BY.3", kritik: true, dk: 15, klasor: "soru05_deniz",
  dosyalar: ["yukseklik.tif", "ilceler.shp", "yollar.shp", "koyler.shp"],
  soru: `yukseklik.tif, İzmir Körfezi'nin kuzeyindeki Gediz deltasına ait 30 m çözünürlüklü yükseklik rasterıdır. ilceler.shp bu bölgedeki kara alanını gösterir.
Deniz seviyesi yükselmesi ve fırtına kabarmasıyla suyun 5 m'ye çıktığı bir senaryoda yüksekliği 5 m ve altında kalan kara alanını poligon olarak üretiniz (deniz alanı dahil edilmeyecek).
Bu alanın büyüklüğünü (km²), alanın içinde kalan yol uzunluğunu (km) ve etkilenen köy sayısını cevap.txt dosyasına yazınız.`,
  adimlar: [
    {t: "5 m ve altını işaretle", s: "Spatial Analyst Tools > Conditional > <b>Con</b>", kv: [["Input conditional raster", "yukseklik.tif"], ["Expression", "Value is less than or equal to 5"], ["Input true raster or constant value", "1"], ["Output raster", "alcak.tif"]], h: "False değerini boş bırak; koşulu sağlamayan hücreler NoData olur. Raster Calculator'da Con(\"yukseklik.tif\" <= 5, 1) de aynı işi yapar."},
    {t: "Poligona çevir", s: "Conversion Tools > From Raster > <b>Raster to Polygon</b>", kv: [["Input raster", "alcak.tif"], ["Field", "Value"], ["Output polygon features", "alcak_pol"], ["Simplify polygons", "işareti kaldır"]], h: "Simplify açık kalırsa alan çok az değişir; sonuç tolerans içinde kalır."},
    {t: "Denizi çıkar", s: "Analysis > <b>Pairwise Clip</b> (ya da Clip)", kv: [["Input Features", "alcak_pol"], ["Clip Features", "ilceler"], ["Output Feature Class", "alcak_kara"]], h: "Deniz hücreleri de 5 m'nin altında olduğu için Clip yapılmazsa alan çok büyük çıkar."},
    {t: "Alanı hesapla", s: "alcak_kara tablosunda <b>Add Field</b>: alan_km2, Double > <b>Calculate Geometry</b>: Area, <b>Square kilometers</b>. Sütuna sağ tık > Statistics > Sum.", h: "Çıktı geodatabase'teyse Shape_Area alanı m² olarak hazırdır; 1.000.000'a böl."},
    {t: "Su altındaki yolları kes", s: "<b>Pairwise Clip</b>: Input yollar, Clip alcak_kara, Output yol_su. Sonra <b>Add Field</b>: uzunluk_km > <b>Calculate Geometry</b>: Length, <b>Kilometers</b>, Statistics > Sum."},
    {t: "Etkilenen köyleri say", s: "<b>Select By Location</b>: koyler, <b>Intersect</b>, alcak_kara, New selection.", h: "Seçili kayıt sayısı tablonun altında yazar."},
    {t: "cevap.txt'ye yaz", s: "Üç değeri birimleriyle yaz.", kopya: ["Alan: ___ km², yol: ___ km, köy: ___"]}
  ],
  kontroller: [
    {soru: "5 m ve altındaki kara alanı", tip: "sayi", dogru: [258.18], tol: 2.6, birim: "km²", ipucu: "Çok büyük çıktıysa deniz alanını çıkarmamışsın."},
    {soru: "Bu alanda kalan yol uzunluğu", tip: "sayi", dogru: [118.87], tol: 1.5, birim: "km"},
    {soru: "Etkilenen köy sayısı", tip: "sayi", dogru: [2], ipucu: "Köy noktası alanın içine düşmeli; kıyıdaki köylerden sadece ikisi 5 m'nin altında."}
  ]
},
{
  n: 6, ad: "Proje ve ortam ayarları", by: "Genel", kritik: false, dk: 5, klasor: null, veriNot: "Bu soru için veri yok; kendi bilgisayarında çözülür.",
  dosyalar: [],
  soru: `ArcGIS Pro'da açık olan projeniz için aşağıdaki bilgileri bulunuz ve cevap.txt dosyasına yazınız:
  - Projenin varsayılan geodatabase'inin tam yolu
  - Geoprocessing için tanımlı geçici çalışma alanı (scratch workspace) yolu
  - Paralel işleme faktörünün (parallel processing factor) değeri
  - Etkin Python ortamının adı`,
  adimlar: [
    {t: "Varsayılan geodatabase", s: "Catalog paneli > <b>Databases</b>. Varsayılan geodatabase'in simgesinde ev işareti vardır. Sağ tık > Copy Path ile tam yolu al.", h: "Project > Options > Current Settings bölümünde de varsayılan geodatabase yazar."},
    {t: "Geçici çalışma alanı ve paralel işleme", s: "Analysis sekmesi > <b>Environments</b>. Workspace grubunda <b>Scratch Workspace</b>, Parallel Processing grubunda <b>Parallel Processing Factor</b>.", h: "Parallel Processing Factor boşsa araç kendi varsayılanını kullanır; cevaba 'boş (araç varsayılanı)' yazabilirsin.", uyari: "Buradaki ayarlar sadece bu proje için geçerlidir; araç penceresindeki Environments sekmesi yalnız o çalıştırmayı etkiler."},
    {t: "Python ortamı", s: "Project > <b>Package Manager</b>. Üstteki <b>Active Environment</b> satırı etkin ortamın adını verir.", h: "Varsayılan ortamın adı arcgispro-py3'tür. Klonladıysan klonun adı yazar."},
    {t: "cevap.txt'ye yaz", s: "Dört bilgiyi alt alta yaz.", kopya: ["Varsayılan GDB: ___\nScratch workspace: ___\nParallel processing factor: ___\nPython ortamı: ___"]}
  ],
  gorsel: true,
  liste: ["Varsayılan geodatabase tam yol (.gdb ile biter)", "Scratch workspace yolu yazılı", "Parallel processing factor değeri (boşsa belirtilmiş)", "Etkin Python ortamının adı", "Dosya adı cevap.txt"]
},
{
  n: 7, ad: "Uzun tabloyu çevirip nüfus değişimi", by: "BY.6", kritik: true, dk: 15, klasor: "soru07_pivot",
  dosyalar: ["ilceler.shp", "nufus_yillik.xlsx"],
  soru: `nufus_yillik.xlsx, İzmir ilçelerinin 2024 ve 2025 nüfuslarını alt alta satırlar halinde içerir (ilce_adi, yil, nufus). Her ilçe iki satırda yer alır.
Tabloyu her ilçenin tek satırda olacağı biçime getirip ilceler.shp ile ilişkilendiriniz. 2024'ten 2025'e nüfus değişim oranını (%) hesaplayınız.
Nüfusu en hızlı artan 3 ilçeyi, Seferihisar'ın değişim oranını ve nüfusu azalan ilçe sayısını bulunuz.`,
  once: [
    {t: "Tabloyu aç", s: "nufus_yillik.xlsx'i ekle ve <b>nufus$</b> sayfasını seç.", h: "60 satır var: 30 ilçe x 2 yıl. Bu haliyle katmana bağlarsan her ilçeye sadece bir yıl gelir."}
  ],
  yontemler: [
    {ad: "Pivot Table + Add Join", not: "Satırları sütuna çevirir, sonra katmana geçici olarak bağlar.", adimlar: [
      {t: "Yılları sütuna çevir", s: "Data Management Tools > Table > <b>Pivot Table</b>", kv: [["Input Table", "nufus$"], ["Input Fields", "ilce_adi"], ["Pivot Field", "yil"], ["Value Field", "nufus"], ["Output Table", "nufus_genis"]], h: "Çıktıda 30 satır ve yil2024, yil2025 alanları oluşur. Çıktı adını uzantısız yaz."},
      {t: "Katmana bağla", s: "ilceler'e sağ tık > Joins and Relates > <b>Add Join</b>: ilce_adi - nufus_genis - ilce_adi.", h: "30 ilçenin hepsi eşleşmeli."},
      {t: "Kalıcı kopya al", s: "ilceler > Data > <b>Export Features</b> > ilce_nufus.", h: "Join'li katmana alan eklenemez; dışa aktarınca alanlar kalıcı olur."}
    ]},
    {ad: "Pivot Table + Join Field", not: "Çevrilmiş tablonun alanlarını katmana kalıcı olarak ekler.", adimlar: [
      {t: "Yılları sütuna çevir", s: "<b>Pivot Table</b>: aynı ayarlarla nufus_genis tablosunu üret."},
      {t: "Alanları kalıcı ekle", s: "Data Management > Joins and Relates > <b>Join Field</b>", kv: [["Input Table", "ilceler"], ["Input Join Field", "ilce_adi"], ["Join Table", "nufus_genis"], ["Join Table Field", "ilce_adi"], ["Transfer Fields", "yil2024, yil2025"]], h: "Araç ilceler.shp'yi değiştirir; istersen önce kopyasını al."}
    ]}
  ],
  sonra: [
    {t: "Değişim oranını hesapla", s: "<b>Add Field</b>: degisim, Double > <b>Calculate Field</b>:", kopya: ["(!yil2025! - !yil2024!) / !yil2024! * 100"], uyari: "Alanı Long / Short seçersen ondalıklar kaybolur; Double seç."},
    {t: "Sırala ve say", s: "degisim sütununa sağ tık > <b>Sort Descending</b>: ilk üç ilçe cevaptır. Sonra <b>Select By Attributes</b>: degisim <b>is less than</b> 0.", h: "Seçili kayıt sayısı nüfusu azalan ilçe sayısıdır."}
  ],
  kontroller: [
    {soru: "Nüfusu en hızlı artan 3 ilçe", tip: "liste", dogru: ["Seferihisar", "Urla", "Menemen"], yer: "virgülle ayır", ipucu: "Ham artışa değil orana göre sırala."},
    {soru: "Seferihisar'ın değişim oranı", tip: "sayi", dogru: [4.59], tol: 0.02, birim: "%"},
    {soru: "Nüfusu azalan ilçe sayısı", tip: "sayi", dogru: [14]}
  ]
},
{
  n: 8, ad: "Yangın gözetleme kulesinin görüş alanı", by: "BY.4 + BY.7", kritik: true, dk: 15, klasor: "soru08_gorunurluk",
  dosyalar: ["yukseklik.tif", "kule.shp"],
  soru: `yukseklik.tif, İzmir'in güneydoğusundaki ormanlık bir dağlık alanın 30 m çözünürlüklü yükseklik rasterıdır. kule.shp, planlanan yangın gözetleme kulesinin yeridir.
Gözlemcinin yerden 15 m yüksekte olduğunu ve kulenin en fazla 10 km uzağı görebildiğini kabul ederek kuleden görülebilen alanı bulunuz.
Görünen alanı km² olarak ve 10 km yarıçaplı daireye oranını yüzde olarak cevap.txt dosyasına yazınız.`,
  once: [
    {t: "Verileri aç", s: "yukseklik.tif ve kule.shp'yi ekle. kule tablosuna bak.", h: "Tabloda OFFSETA (15) ve RADIUS2 (10000) alanları var. Klasik görünürlük aracı gözlemci yüksekliğini ve görüş yarıçapını bu adlı alanlardan otomatik okur."}
  ],
  yontemler: [
    {ad: "Viewshed", not: "Gözlemci ayarlarını nokta tablosundaki OFFSETA ve RADIUS2 alanlarından alır.", adimlar: [
      {t: "Görünürlüğü hesapla", s: "Spatial Analyst Tools > Surface > <b>Viewshed</b>", kv: [["Input raster", "yukseklik.tif"], ["Input point or polyline observer features", "kule"], ["Output raster", "gorunur"]], h: "Çıktıda 1 görünen, 0 görünmeyen hücredir."}
    ]},
    {ad: "Viewshed 2", not: "Gözlemci ayarları araç penceresinde girilir.", adimlar: [
      {t: "Görünürlüğü hesapla", s: "Spatial Analyst Tools > Surface > <b>Viewshed 2</b>", kv: [["Input raster", "yukseklik.tif"], ["Input point or polyline observer features", "kule"], ["Output raster", "gorunur"], ["Observer offset", "15 Meters"], ["Outer radius", "10000 Meters"]], h: "Bu araç alanları otomatik okumaz; değerleri elle gir. Sonuç birinci yoldan 1 km² kadar farklı çıkabilir, iki araç görüş çizgisini biraz farklı hesaplar."}
    ]}
  ],
  sonra: [
    {t: "Görünen hücreleri say", s: "gorunur katmanına sağ tık > <b>Attribute Table</b>. Value = 1 satırındaki <b>Count</b> görünen hücre sayısıdır.", h: "Tablo yoksa Data Management > Raster > <b>Build Raster Attribute Table</b> çalıştır."},
    {t: "km² ve orana çevir", s: "Görünen alan = Count x 900 / 1.000.000 km². 10 km yarıçaplı daire 314,16 km²'dir.", h: "Hücre 30 x 30 m = 900 m²."},
    {t: "cevap.txt'ye yaz", s: "İki değeri yaz.", kopya: ["Görünen alan: ___ km², oran: %___"]}
  ],
  kontroller: [
    {soru: "Kuleden görünen alan", tip: "sayi", dogru: [60.1], tol: 1, birim: "km²", ipucu: "Yüzlerce km² çıktıysa yarıçap uygulanmamış. 1 km²'nin altındaysa gözlemci yüksekliği yerine kot girilmiş olabilir."},
    {soru: "Görünen alanın 10 km daireye oranı", tip: "sayi", dogru: [19.1], tol: 0.4, birim: "%"}
  ]
},
{
  n: 9, ad: "Deprem kataloğu: zaman serisi ve histogram", by: "BY.9", kritik: false, dk: 15, klasor: "soru09_deprem",
  dosyalar: ["depremler.shp", "il_sinirlari.shp"],
  soru: `depremler.shp, 2000-2025 yılları arasında Türkiye ve çevresinde olmuş 4 ve üzeri büyüklükteki depremleri içerir (yil, buyukluk, derinlik). il_sinirlari.shp Türkiye'nin illeridir.
Sadece Türkiye kara sınırları içinde kalan depremleri ayrı bir katman olarak kaydediniz. Bu depremlerle:
  - Yıllara göre deprem sayısını gösteren bir çizgi grafik,
  - Büyüklüklerin dağılımını gösteren bir histogram hazırlayınız.
Toplam deprem sayısını, en çok deprem olan yılı ve o yılın deprem sayısını, 5 ve üzeri büyüklükteki deprem sayısını cevap.txt dosyasına yazınız. İki grafiği cevap_cizgi.png ve cevap_histogram.png olarak kaydediniz.`,
  once: [
    {t: "Türkiye içindekileri seç", s: "Map > <b>Select By Location</b>", kv: [["Input Features", "depremler"], ["Relationship", "Intersect"], ["Selecting Features", "il_sinirlari"], ["Selection type", "New selection"]], h: "Seçili kayıt sayısı tablonun altında yazar."},
    {t: "Ayrı katman olarak kaydet", s: "depremler > Data > <b>Export Features</b> > tr_deprem.", h: "Grafikler bu katmandan çizilir. Clip aracı da aynı sonucu verir."}
  ],
  yontemler: [
    {ad: "Doğrudan grafik", not: "Grafik aracı sayımı kendisi yapar.", adimlar: [
      {t: "Çizgi grafik", s: "tr_deprem'e sağ tık > Create Chart > <b>Line Chart</b>. Chart Properties > Data:", kv: [["Date or Number", "yil"], ["Aggregation", "Count"]], h: "Grafik üzerine gelince her yılın sayısı görünür; en yüksek tepe en yoğun yıldır."},
      {t: "Histogram", s: "tr_deprem'e sağ tık > Create Chart > <b>Histogram</b>. Number: <b>buyukluk</b>. Bins sayısını 8 civarı yap.", h: "Dağılım sağa çarpık olmalı: küçük depremler çok, büyükler az."}
    ]},
    {ad: "Summary Statistics + grafik", not: "Yıllık sayıları önce tabloya döker; sayıları tabloda okumak istersen bu yol.", adimlar: [
      {t: "Yıla göre say", s: "Analysis > <b>Summary Statistics</b>", kv: [["Input Table", "tr_deprem"], ["Output Table", "yillik"], ["Statistics Field(s)", "yil, Count"], ["Case field", "yil"]], h: "FREQUENCY alanı her yılın deprem sayısıdır. Sort Descending ile en yoğun yıl en üste gelir."},
      {t: "Grafikleri çiz", s: "yillik'e sağ tık > Create Chart > <b>Line Chart</b>: Date or Number yil, Aggregation <b>None</b>, Numeric field FREQUENCY. Histogramı tr_deprem'den çiz (buyukluk)."}
    ]}
  ],
  sonra: [
    {t: "5 ve üzerini say", s: "tr_deprem'de <b>Select By Attributes</b>: buyukluk <b>is greater than or equal to</b> 5."},
    {t: "Başlık ve eksenler", s: "Chart Properties > General: başlık ve eksen adlarını yaz (ör. 'Yıllara göre deprem sayısı', 'Yıl', 'Deprem sayısı')."},
    {t: "Grafikleri kaydet", s: "Her grafik penceresinin üstünde <b>Export</b> > Export as graphic > PNG.", kopya: ["cevap_cizgi.png", "cevap_histogram.png"]}
  ],
  kontroller: [
    {soru: "Türkiye içindeki deprem sayısı", tip: "sayi", dogru: [2186], ipucu: "Relationship Intersect olsun; 3.783'ün hepsi çıktıysa seçim yapılmamış."},
    {soru: "En çok deprem olan yıl", tip: "sayi", dogru: [2023]},
    {soru: "O yılın deprem sayısı", tip: "sayi", dogru: [611]},
    {soru: "5 ve üzeri büyüklükteki deprem sayısı", tip: "sayi", dogru: [189]}
  ],
  gorsel: true,
  liste: ["Çizgi grafikte yatay eksen yıl, dikey eksen deprem sayısı", "2023 tepe noktası belirgin", "Histogram buyukluk alanından", "Başlık ve eksen adları yazılı", "Dosya adları cevap_cizgi.png ve cevap_histogram.png"]
},
{
  n: 10, ad: "İlçe başına harita serisi", by: "BY.10", kritik: false, dk: 20, klasor: "soru10_seri",
  dosyalar: ["ilceler.shp", "yollar.shp"],
  soru: `İzmir'in her ilçesi için ayrı bir sayfa içeren A4 dikey harita serisi hazırlayınız:
  - Her sayfa bir ilçeyi ortalayarak göstersin, diğer ilçeler soluk görünsün.
  - Sayfalar ilçe adına göre alfabetik sıralansın.
  - Başlıkta o sayfanın ilçe adı, altında "Nüfus (2025): ..." satırında o ilçenin nüfusu otomatik yazsın.
  - Yollar sınıfına göre (Otoyol, Ana arter, Birincil, İkincil) farklı çizgilerle gösterilsin.
  - Her sayfada lejant, ölçek çubuğu, kuzey oku, sayfa numarası (ör. "Sayfa 5 / 30") ve kaynak notu olsun.
  - Kaynak notu: "Kaynak: OpenStreetMap, geoBoundaries, TÜİK ADNKS 2025"
Seriyi tüm sayfaları içeren tek bir PDF olarak cevap.pdf adıyla kaydediniz.`,
  adimlar: [
    {t: "Yolları ve ilçeleri çiz", s: "yollar > Symbology: <b>Unique Values</b>, Field <b>yol_sinifi</b>; Otoyol en kalın, İkincil en ince. ilceler: dolgusuz, gri sınır.", h: "Sembole tıklayıp Properties'ten kalınlığı ve rengi ayarla."},
    {t: "Pafta ve harita çerçevesi", s: "Insert > <b>New Layout</b> > ISO - <b>A4 Portrait</b>. Insert > Map Frame ile haritayı yerleştir."},
    {t: "Harita serisini aç", s: "Layout sekmesi > <b>Map Series</b> > <b>Spatial</b>", kv: [["Map frame", "haritanın çerçevesi"], ["Layer", "ilceler"], ["Name Field", "ilce_adi"], ["Sort Field", "ilce_adi, Ascending"], ["Map Extent", "Best Fit Extent, margin %10"]], h: "Contents'te Map Series sekmesi açılır ve 30 sayfayı listeler. Sayfalar arasında oradan gezebilirsin."},
    {t: "Diğer ilçeleri soluklaştır", s: "ilceler katmanını kopyala-yapıştır. Üstteki kopyaya sağ tık > Properties > <b>Page Query</b>: Field ilce_adi, <b>Don't Match</b>. Bu kopyayı yarı saydam gri dolguyla çiz.", h: "Page Query, her sayfada o sayfanın ilçesini (Match) ya da diğerlerini (Don't Match) gösterir."},
    {t: "Dinamik başlık ve nüfus", s: "Insert > <b>Dynamic Text</b> > Map Series > <b>Page Name</b> (başlık). Bir dinamik metin daha ekle: Map Series > <b>Attribute</b>, Field <b>nufus_2025</b>. Metni düzenleyip başına 'Nüfus (2025): ' yaz.", h: "Dinamik metin her sayfada kendiliğinden değişir; elle 30 başlık yazmana gerek kalmaz."},
    {t: "Sayfa numarası ve diğer öğeler", s: "Insert > Dynamic Text > Map Series > <b>Page Number</b> ve <b>Page Count</b> ile 'Sayfa 5 / 30' yap. Legend, Scale Bar (Kilometers), North Arrow ve kaynak notunu ekle.", kopya: ["Kaynak: OpenStreetMap, geoBoundaries, TÜİK ADNKS 2025"]},
    {t: "Tek PDF olarak dışa aktar", s: "Share > <b>Export Layout</b> > PDF. Map Series bölümünde Pages <b>All</b>, export biçimini <b>tek PDF</b> (Single PDF file) seç > <b>cevap.pdf</b>.", uyari: "Multiple PDF files seçersen her ilçe için ayrı dosya üretilir."}
  ],
  kontroller: [
    {soru: "PDF'teki sayfa sayısı", tip: "sayi", dogru: [30], ipucu: "Her ilçe bir sayfa."},
    {soru: "İlk sayfadaki ilçe", tip: "metin", dogru: ["Aliağa"], ipucu: "Sort Field ilce_adi, artan."},
    {soru: "Nüfusu en kalabalık ilçe sayfasında yazan nüfus", tip: "sayi", dogru: [520941], ipucu: "Buca; ilceler tablosunda nufus_2025'e göre sırala."}
  ],
  gorsel: true,
  liste: ["30 sayfalı tek PDF, A4 dikey", "Sayfalar alfabetik, ilk sayfa Aliağa", "Başlık her sayfada o ilçenin adı", "Nüfus satırı her sayfada değişiyor", "Diğer ilçeler soluk", "Yollar 4 sınıfta farklı çizgilerle", "Sayfa X / 30 yazısı", "Lejant, ölçek çubuğu (km), kuzey oku, kaynak notu", "Dosya adı cevap.pdf"]
}
]
};
