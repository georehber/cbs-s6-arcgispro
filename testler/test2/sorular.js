/* Test 2: CBS Uzmani (Seviye 6) ArcGIS Pro deneme 2 - soru, yontem ve cevap verisi
   Yapi Test 1 ile ayni: once + yontemler[{ad, not, adimlar}] + sonra; tek yontemde sadece adimlar.
   Veriler acik kaynaklardan (OSM, geoBoundaries, Copernicus DEM, TUIK, CSB) hazirlandi. */
window.TESTLER_VERI = window.TESTLER_VERI || {};
window.TESTLER_VERI.test2 = {
kok: "veri/CBS_S6_ArcGISPro_deneme2_veri/",
indir: "indir/test2/",
tumZip: {dosya: "CBS_S6_ArcGISPro_deneme2_veri.zip", boyut: "12 MB"},
kaynaklar: [
  ["OpenStreetMap", "Eczaneler, okullar, arazi kullanımı, sanayi alanları, yollar, akarsular, yerleşimler · © OpenStreetMap katkıda bulunanlar", "ODbL 1.0", "https://www.openstreetmap.org/copyright"],
  ["geoBoundaries gbOpen TUR ADM1 / ADM2", "İl ve ilçe sınırları (OpenStreetMap tabanlı)", "CC BY-SA 2.0 / ODbL 1.0", "https://www.geoboundaries.org"],
  ["Copernicus DEM GLO-30", "Yükseklik, eğim sınıfları ve eş yükselti eğrileri bu veriden türetildi · © DLR e.V. 2010-2014 ve © Airbus Defence and Space GmbH 2014-2018, Avrupa Birliği ve ESA tarafından COPERNICUS kapsamında sağlanmıştır", "Copernicus DEM lisansı (ücretsiz, atıf zorunlu)", "https://dataspace.copernicus.eu"],
  ["GEBCO Grid (WMS)", "Soru 2'deki yükseklik / derinlik servisi · GEBCO Compilation Group", "GEBCO kullanım koşulları (ücretsiz, atıf zorunlu)", "https://www.gebco.net"],
  ["TÜİK ADNKS 2025", "İlçe nüfusları", "TÜİK açık istatistik", "https://data.tuik.gov.tr"],
  ["ÇŞB hasar tespit, 16 Şubat 2023", "Depremden etkilenen illerde bina hasar sayıları (Bakanlık açıklaması)", "Kamu açıklaması", "https://www.csb.gov.tr"]
],
sinav: {ad: "CBS Uzmanı (Seviye 6) ArcGIS Pro Uygulama Denemesi 2", dk: 150, gecme: 8},
sorular: [
{
  n: 1, ad: "Yeni okul için uygun alan seçimi", by: "BY.6 / BY.7", kritik: true, dk: 15, klasor: "soru01_okul",
  dosyalar: ["aday_alanlar.shp", "okullar.shp", "ana_yollar.shp", "sanayi.shp"],
  soru: `Eskişehir kent merkezinde yeni bir okul yapılacaktır. aday_alanlar.shp içindeki alanlardan aşağıdaki dört koşulu birlikte sağlayanları bulunuz:
  - Mevcut okulların hiçbirine 1 km'den yakın olmayacak,
  - Ana yollardan en az birine 300 m veya daha yakın olacak,
  - Sanayi alanlarına 1 km'den yakın olmayacak,
  - Alanı 5.000 m²'den büyük olacak.
Sonucu cevap.shp adıyla kaydediniz.

Koordinat sistemi: TUREF / TM30 (EPSG:5254), birim metre.`,
  once: [
    {t: "Verileri aç", s: "Map sekmesi > <b>Add Data</b> ile dört katmanı ekle.", h: "Hepsi TUREF / TM30 (metre) sisteminde; mesafeleri doğrudan metre olarak girebilirsin."}
  ],
  yontemler: [
    {ad: "Select By Location (art arda)", not: "Ara katman üretmeden, seçimi adım adım daraltır.", adimlar: [
      {t: "Okullara yakın olanları seç", s: "Map > <b>Select By Location</b>", kv: [["Input Features", "aday_alanlar"], ["Relationship", "Within a distance"], ["Selecting Features", "okullar"], ["Search Distance", "1000 Meters"], ["Selection type", "New selection"]], h: "Bunlar istemediğimiz alanlar: okula 1 km'den yakın olanlar."},
      {t: "Seçimi tersine çevir", s: "aday_alanlar öznitelik tablosu > <b>Switch</b>.", h: "Artık okullardan 1 km'den uzak olanlar seçili: 476 alan."},
      {t: "Yola yakın olanlarla daralt", s: "<b>Select By Location</b>", kv: [["Input Features", "aday_alanlar"], ["Relationship", "Within a distance"], ["Selecting Features", "ana_yollar"], ["Search Distance", "300 Meters"], ["Selection type", "Select subset from the current selection"]], h: "Kalan: 96 alan.", uyari: "Selection type'ı New selection bırakırsan okul koşulu kaybolur."},
      {t: "Sanayiye yakın olanları çıkar", s: "<b>Select By Location</b>", kv: [["Input Features", "aday_alanlar"], ["Relationship", "Within a distance"], ["Selecting Features", "sanayi"], ["Search Distance", "1000 Meters"], ["Selection type", "Remove from the current selection"]], h: "Kalan: 89 alan."}
    ]},
    {ad: "Buffer + Select By Location", not: "Önce tampon katmanlarını üretir; tamponları haritada görmek istersen bu yol.", adimlar: [
      {t: "Tamponları oluştur", s: "Analysis > <b>Buffer</b> iki kez:", kv: [["okullar", "1000 Meters, Dissolve all > okul_1km"], ["ana_yollar", "300 Meters, Dissolve all > yol_300m"], ["sanayi", "1000 Meters, Dissolve all > sanayi_1km"]], h: "Üç kez Buffer çalıştır; Dissolve Type her seferinde Dissolve all output features into a single feature."},
      {t: "Yola yakın olanları seç", s: "<b>Select By Location</b>: aday_alanlar, <b>Intersect</b>, yol_300m, New selection."},
      {t: "Okul tamponuna değenleri çıkar", s: "<b>Select By Location</b>: aday_alanlar, <b>Intersect</b>, okul_1km, <b>Remove from the current selection</b>.", h: "Okula 1 km'den yakın her alanın bir parçası tamponun içine girer; onları çıkarıyoruz."},
      {t: "Sanayi tamponuna değenleri çıkar", s: "<b>Select By Location</b>: aday_alanlar, <b>Intersect</b>, sanayi_1km, <b>Remove from the current selection</b>.", h: "Kalan: 89 alan."}
    ]}
  ],
  sonra: [
    {t: "Alanı hesapla", s: "aday_alanlar tablosunda <b>Add Field</b>: alan_m2, Double. Sütuna sağ tık > <b>Calculate Geometry</b>: Property <b>Area</b>, Area Unit <b>Square meters</b>.", h: "Seçim varken Calculate Geometry sadece seçili kayıtları hesaplar; sorun değil, bize seçililer lazım. Tamamını hesaplamak istersen önce seçimi kaldır, sonra seçimi tekrar kur."},
    {t: "5.000 m² koşulunu ekle", s: "<b>Select By Attributes</b>, Selection type <b>Select subset from the current selection</b>. Where satırında: alan_m2, <b>is greater than</b>, 5000.", h: "Kalan: 61 alan."},
    {t: "cevap.shp olarak kaydet", s: "aday_alanlar > Data > <b>Export Features</b> > <b>cevap.shp</b>.", h: "Beklenen kayıt sayısı: 61."}
  ],
  kontroller: [
    {soru: "Okullardan 1 km'den uzak aday alan sayısı", tip: "sayi", dogru: [476], ipucu: "Okula yakın olanları seçip Switch ile tersine çevir."},
    {soru: "cevap.shp kaç kayıt içeriyor?", tip: "sayi", dogru: [61], ipucu: "Koşulları sırayla uygula; her adımda Selection type'a dikkat et."},
    {soru: "Seçilen alanların toplam alanı", tip: "sayi", dogru: [255.02], tol: 2.5, birim: "hektar", ipucu: "alan_m2 sütununa sağ tık > Statistics; Sum değerini 10.000'e böl."}
  ]
},
{
  n: 2, ad: "WMS servisinden değer okuma", by: "BY.8", kritik: true, dk: 10, klasor: null, veriNot: "Bu soru çevrimiçi servisle çözülür; veri dosyası yok.",
  dosyalar: [],
  soru: `https://wms.gebco.net/mapserv adresindeki WMS servisini haritaya ekleyiniz. Servisin katmanlarından sadece renklendirilmiş yükseklik katmanı (GEBCO_LATEST_2) açık kalsın.
Aşağıdaki iki noktadaki değeri servisten okuyunuz (metre):
  - A noktası: 37,68° K - 33,22° D (Konya Ovası)
  - B noktası: 42,80° K - 34,50° D (Karadeniz)
Değerleri cevap.txt dosyasına yazınız.`,
  adimlar: [
    {t: "WMS bağlantısı oluştur", s: "Insert > Connections > Server > <b>New WMS Server</b>. Server URL:", kopya: ["https://wms.gebco.net/mapserv"], h: "Bağlantı Catalog panelinde Servers altında görünür."},
    {t: "Katmanı ekle", s: "Catalog > Servers > bağlantıyı aç. Servis katmanını haritaya sürükle.", h: "Servis birkaç alt katmanla gelir."},
    {t: "Sadece istenen alt katmanı bırak", s: "Contents panelinde servis katmanını genişlet. <b>GEBCO_LATEST_2</b> dışındaki alt katmanların kutularını kaldır.", uyari: "Gölgeli (shaded relief) katmanlar pop-up vermez; değer okumak için renkli katman açık olmalı."},
    {t: "Noktaya git", s: "Map > <b>Go To XY</b> (harita altındaki koordinat kutusu da olur). Birimi derece seç, boylam 33.22, enlem 37.68 gir ve git.", h: "Önce X (boylam) sonra Y (enlem) istenir; ters girersen başka yere gidersin."},
    {t: "Değeri oku", s: "Noktaya tıkla. Açılan <b>pop-up</b> penceresinde değer metre cinsinden görünür. Aynısını B noktası için yap.", h: "Negatif değer deniz derinliğidir. Pop-up açılmıyorsa Map > Explore aracının seçili olduğundan emin ol."},
    {t: "cevap.txt'ye yaz", s: "İki değeri birimiyle yaz.", kopya: ["A: ___ m, B: ___ m"]}
  ],
  kontroller: [
    {soru: "A noktası (Konya Ovası) yüksekliği", tip: "sayi", dogru: [1002], tol: 15, birim: "m", ipucu: "Bin metre civarında olmalı. Çok farklıysa X ve Y'yi ters girmiş olabilirsin."},
    {soru: "B noktası (Karadeniz) değeri", tip: "sayi", dogru: [-2175], tol: 15, birim: "m", ipucu: "Deniz tabanı olduğu için eksi işaretli olmalı."}
  ]
},
{
  n: 3, ad: "Eczane erişim endeksi ve tematik harita", by: "BY.4 + BY.10", kritik: true, dk: 15, klasor: "soru03_endeks",
  dosyalar: ["ilceler.shp", "eczaneler.shp", "nufus_2025.xlsx"],
  soru: `Eskişehir'in ilçeleri (ilceler.shp), eczaneleri (eczaneler.shp) ve 2025 ilçe nüfusları (nufus_2025.xlsx) verilmiştir.
Her ilçe için 10.000 kişiye düşen eczane sayısını hesaplayınız. İlçeleri bu değere göre büyükten küçüğe sıralayınız.
Değeri 2,5'in altında kalan ilçeleri ayrı bir katman olarak gösteriniz. Tüm ilçeleri bu değere göre 5 sınıflı tematik haritada gösteriniz.`,
  once: [
    {t: "Verileri aç", s: "Map > <b>Add Data</b> ile ilceler.shp ve eczaneler.shp'yi ekle. nufus_2025.xlsx'i de ekle: dosyayı açınca içindeki <b>nufus$</b> sayfasını seç.", h: "Excel sayfası Contents'te Standalone Tables altında görünür."}
  ],
  yontemler: [
    {ad: "Summarize Within", not: "İlçe başına nokta sayısını doğrudan Point_Count alanıyla verir.", adimlar: [
      {t: "Eczaneleri ilçelere say", s: "Analysis > Tools > <b>Summarize Within</b>", kv: [["Input Polygons", "ilceler"], ["Input Summary Features", "eczaneler"], ["Output Feature Class", "ilce_eczane"], ["Keep all input polygons", "işaretli"]], h: "Çıktıda Point_Count alanı her ilçedeki eczane sayısıdır. 14 ilçenin hepsi çıktıda olmalı. Çıktı adını uzantısız yaz (proje geodatabase'ine kaydedilir); shapefile lazımsa sonra Export Features ile aktar."}
    ]},
    {ad: "Spatial Join", not: "Her ilçeye içindeki nokta sayısını Join_Count alanıyla ekler.", adimlar: [
      {t: "Eczaneleri ilçelere say", s: "Analysis > Tools > <b>Spatial Join</b>", kv: [["Target Features", "ilceler"], ["Join Features", "eczaneler"], ["Output Feature Class", "ilce_eczane"], ["Join Operation", "Join one to one"], ["Keep All Target Features", "işaretli"], ["Match Option", "Contains"]], h: "Join_Count alanı her ilçedeki eczane sayısıdır."}
    ]}
  ],
  sonra: [
    {t: "Nüfusu bağla", s: "ilce_eczane katmanına sağ tık > Joins and Relates > <b>Add Join</b>", kv: [["Input Join Field", "ilce_adi"], ["Join Table", "nufus$"], ["Join Table Field", "ilce_adi"]], h: "14 ilçenin hepsinde nufus_2025 dolu olmalı. Boş kalan varsa ilçe adları birebir eşleşmiyor demektir."},
    {t: "Endeksi hesapla", s: "Tabloda <b>Add Field</b>: eczane_10b, Double. Sütuna sağ tık > <b>Calculate Field</b> (Python). Summarize Within kullandıysan ilk ifadeyi, Spatial Join kullandıysan ikinciyi yapıştır:", kopya: ["!Point_Count! / !nufus_2025! * 10000", "!Join_Count! / !nufus_2025! * 10000"], h: "Join varken alan adları uzun görünebilir (ilce_eczane.Point_Count gibi); ifade kutusunda listeden çift tıklayarak eklemek en güvenlisi.", uyari: "Alanı Long / Short seçersen ondalıklar kaybolur; Double seç."},
    {t: "Büyükten küçüğe sırala", s: "eczane_10b sütun başlığına sağ tık > <b>Sort Descending</b>.", h: "İlk satır en yüksek değerli ilçedir. Kalıcı sıralı bir kopya istersen Data Management > Sort aracını kullan."},
    {t: "2,5'in altındakileri ayrı katman yap", s: "Katmanı Contents'te kopyala-yapıştır (ikinci kopya). Yeni kopyaya sağ tık > Properties > <b>Definition Query</b> > New definition query. Where satırında: eczane_10b, <b>is less than</b>, 2.5 > Apply > OK.", h: "Kopyanın adını 'Endeks 2,5 altı' yap. Haritada sadece 5 ilçe görünmeli."},
    {t: "5 sınıflı tematik harita", s: "Asıl katmana sağ tık > <b>Symbology</b>: Primary symbology <b>Graduated Colors</b>, Field <b>eczane_10b</b>, Method Natural Breaks, Classes <b>5</b>.", h: "Renk rampasını açıktan koyuya bir tona ayarla; yüksek değer koyu olsun."}
  ],
  kontroller: [
    {soru: "Endeksi en yüksek ilçe", tip: "metin", dogru: ["Han"], ipucu: "eczane_10b'ye göre büyükten küçüğe sırala; ilk satır."},
    {soru: "Bu ilçenin endeks değeri", tip: "sayi", dogru: [4.70], tol: 0.01, birim: "eczane / 10.000 kişi"},
    {soru: "Endeksi 2,5'in altında kalan ilçeler", tip: "liste", dogru: ["Sarıcakaya", "Alpu", "Beylikova", "İnönü", "Mihalıççık"], yer: "virgülle ayır", ipucu: "Toplam 5 ilçe olmalı."}
  ]
},
{
  n: 4, ad: "Tanımsız koordinat sistemini bulma ve atama", by: "BY.2 + BY.3", kritik: true, dk: 15, klasor: "soru04_projeksiyon",
  dosyalar: ["koyler.shp", "yukseklik.tif"],
  soru: `koyler.shp dosyasının koordinat sistemi tanımlı değildir. Bu noktaların, aynı bölgeye ait yukseklik.tif rasterıyla aynı koordinat sisteminde üretildiği bilinmektedir.
Noktalara doğru koordinat sistemini tanımlayınız ve rasterla üst üste oturduğunu kontrol ediniz.
Koordinat sisteminin EPSG kodunu ve Karagözler köyünün enlem ile boylamını (WGS 1984, ondalık derece, 4 basamak) cevap.txt dosyasına yazınız.`,
  once: [
    {t: "Rasterın sistemini öğren", s: "yukseklik.tif'i ekle. Sağ tık > <b>Properties</b> > <b>Source</b> > Spatial Reference.", h: "Burada sistemin adını ve WKID (EPSG) kodunu görürsün."},
    {t: "Sorunu gör", s: "koyler.shp'yi ekle. Pro, koordinat sistemi bilinmiyor uyarısı verir; noktalar rasterın üstüne düşmeyebilir.", h: "Katman Properties > Source'ta Spatial Reference: Unknown yazar."}
  ],
  adimlar: [
    {t: "Koordinat sistemini tanımla", s: "Data Management Tools > Projections and Transformations > <b>Define Projection</b>", kv: [["Input Dataset or Feature Class", "koyler"], ["Coordinate System", "yukseklik.tif ile aynı"]], h: "Coordinate System kutusunun yanındaki küre simgesine tıkla. Açılan pencerede Current Map > Layers altındaki yukseklik katmanını seçmek ya da arama kutusuna EPSG kodunu yazmak yeterli.", uyari: "Project aracını kullanma. Project, koordinatları dönüştürür; burada koordinatlar zaten doğru, sadece sistem etiketi eksik."},
    {t: "Üst üste oturduğunu kontrol et", s: "koyler katmanını kaldırıp tekrar ekle. Noktalar rasterın içinde, vadilerdeki köy yerlerine düşmeli.", h: "Define Projection .prj dosyasını kendisi yazar; Catalog'da koyler.prj artık görünür."},
    {t: "Enlem ve boylamı hesapla", s: "koyler tablosunda <b>Add Field</b> iki kez: enlem ve boylam, Double. enlem sütununa sağ tık > <b>Calculate Geometry</b>: Property <b>Point y-coordinate</b>, Coordinate System <b>GCS WGS 1984</b>, Coordinate Format <b>Decimal Degrees</b>. boylam için Point x-coordinate.", h: "Calculate Geometry'de koordinat sistemini değiştirmek, veriyi dönüştürmeden derece değerini verir."},
    {t: "cevap.txt'ye yaz", s: "Karagözler satırındaki değerleri 4 ondalıkla yaz.", kopya: ["EPSG: ____, Karagözler enlem: __.____, boylam: __.____"]}
  ],
  kontroller: [
    {soru: "Koordinat sisteminin EPSG kodu", tip: "sayi", dogru: [5254], ipucu: "yukseklik.tif > Properties > Source > Spatial Reference > WKID."},
    {soru: "Karagözler enlemi", tip: "sayi", dogru: [39.7791], tol: 0.0003, birim: "derece", ipucu: "39 civarında olmalı. 4.400.000 gibi bir değer çıktıysa Calculate Geometry'de koordinat sistemini WGS 1984 seçmemişsin."},
    {soru: "Karagözler boylamı", tip: "sayi", dogru: [30.4203], tol: 0.0003, birim: "derece", ipucu: "30 civarında olmalı."}
  ]
},
{
  n: 5, ad: "Eğim sınıflarının alan hesabı", by: "BY.3", kritik: true, dk: 15, klasor: "soru05_egim",
  dosyalar: ["egim_sinif.tif"],
  soru: `egim_sinif.tif, Eskişehir'in kuzeyindeki Sündiken Dağları'nın bir bölümüne ait eğim sınıfı rasterıdır:
  1: 0-5°, 2: 5-10°, 3: 10-15°, 4: 15-25°, 5: 25° üzeri
Rasterı vektöre dönüştürünüz. Her sınıfın toplam alanını dönüm olarak hesaplayınız.
Yüksek eğimli alanların (4 ve 5. sınıf) toplam alanını ve tüm alana oranını yüzde olarak cevap.txt dosyasına yazınız.

1 dönüm = 1.000 m²`,
  once: [
    {t: "Rasterı vektöre çevir", s: "Conversion Tools > From Raster > <b>Raster to Polygon</b>", kv: [["Input raster", "egim_sinif.tif"], ["Field", "Value"], ["Output polygon features", "egim_poligon"], ["Simplify polygons", "işareti kaldır"]], h: "Çıktıda gridcode alanı sınıf numarasıdır. Simplify kapalıyken poligonlar hücre kenarlarını izler, alan rasterla birebir tutar.", uyari: "Simplify açık kalırsa alanlar biraz değişir; sonuç küçük farkla çıkar."}
  ],
  yontemler: [
    {ad: "Dissolve + alan alanı", not: "Her sınıfı tek kayda indirip alanı doğrudan hesaplar.", adimlar: [
      {t: "Sınıfları birleştir", s: "Data Management > <b>Dissolve</b>", kv: [["Input Features", "egim_poligon"], ["Output Feature Class", "egim_sinif_alan"], ["Dissolve Fields", "gridcode"]], h: "Çıktıda 5 kayıt kalır, her sınıf için bir tane."},
      {t: "Alanı dönüm olarak hesapla", s: "<b>Add Field</b>: donum, Double. Sütuna sağ tık > <b>Calculate Geometry</b>: Property Area, Area Unit <b>Square meters</b>. Sonra aynı sütunda <b>Calculate Field</b>:", kopya: ["!donum! / 1000"], h: "Calculate Geometry'de dönüm birimi yok; önce m² hesaplayıp 1.000'e bölüyoruz."}
    ]},
    {ad: "Summary Statistics", not: "Poligonları birleştirmeden, sınıf bazında toplam alan tablosu üretir.", adimlar: [
      {t: "Poligon alanlarını hesapla", s: "egim_poligon tablosunda <b>Add Field</b>: alan_m2, Double > <b>Calculate Geometry</b>: Area, Square meters."},
      {t: "Sınıfa göre topla", s: "Analysis > <b>Summary Statistics</b>", kv: [["Input Table", "egim_poligon"], ["Output Table", "egim_ozet"], ["Statistics Field(s)", "alan_m2, Sum"], ["Case field", "gridcode"]], h: "egim_ozet tablosunda SUM_alan_m2 her sınıfın toplam m²'sidir. Dönüm için 1.000'e böl. Çıktıyı .dbf olarak kaydedersen alan adı 10 karaktere kısalır (SUM_alan_m)."}
    ]}
  ],
  sonra: [
    {t: "Oranı hesapla", s: "4 ve 5. sınıfın dönümlerini topla. Beş sınıfın toplamına böl, 100 ile çarp.", h: "Tablodaki bir sütunun toplamını görmek için sütuna sağ tık > Statistics."},
    {t: "cevap.txt'ye yaz", s: "Sonuçları birimleriyle yaz.", kopya: ["Yüksek eğim (4-5): ______ dönüm, oran: %__,__"]}
  ],
  kontroller: [
    {soru: "Yüksek eğimli alan (4 + 5. sınıf)", tip: "sayi", dogru: [11332.8], tol: 170, birim: "dönüm", ipucu: "Milyonlarca çıktıysa m²'yi 1.000'e bölmeyi unuttun."},
    {soru: "Yüksek eğimin tüm alana oranı", tip: "sayi", dogru: [17.80], tol: 0.3, birim: "%"},
    {soru: "Tüm alan", tip: "sayi", dogru: [63680.4], tol: 640, birim: "dönüm", ipucu: "Alan yaklaşık 8 km x 8 km; 64.000 dönüm civarında olmalı."}
  ]
},
{
  n: 6, ad: "Sistem ve yazılım bilgisi", by: "Genel", kritik: false, dk: 5, klasor: null, veriNot: "Bu soru için veri yok; kendi bilgisayarında çözülür.",
  dosyalar: [],
  soru: `Kullandığınız bilgisayarda aşağıdaki bilgileri bulunuz ve cevap.txt dosyasına yazınız:
  - ArcGIS Pro sürüm numarası
  - İşlemci modeli ve çekirdek sayısı
  - ArcGIS Pro'nun kullandığı çizim motoru (rendering engine)`,
  adimlar: [
    {t: "ArcGIS Pro sürümü", s: "Project sekmesi (sol üst) > <b>About</b>. Sürüm numarası sayfanın üstünde yazar.", h: "Örnek biçim: 3.4.2. Sürüm, bazı araçların ve menülerin yerini değiştirir; sınavda sorulabilir."},
    {t: "İşlemci ve çekirdek sayısı", s: "Ctrl + Shift + Esc ile <b>Görev Yöneticisi</b> > <b>Performans</b> > <b>CPU</b>. Sağ üstte işlemci modeli, altta Çekirdekler ve Mantıksal işlemciler yazar.", h: "Başka yol: Başlat > msinfo32 (Sistem Bilgisi) > İşlemci satırı.", uyari: "Çekirdek sayısı ile mantıksal işlemci sayısı farklıdır; soru çekirdeği istiyor."},
    {t: "Çizim motoru", s: "Project > <b>Options</b> > Application > <b>Display</b>. Rendering engine satırında DirectX ya da OpenGL yazar.", h: "Ekran kartı sorunlarında bu ayarı değiştirmek çizim hatalarını giderebilir; değişiklik Pro yeniden açılınca geçerli olur."},
    {t: "cevap.txt'ye yaz", s: "Üç bilgiyi alt alta yaz.", kopya: ["ArcGIS Pro: ___\nİşlemci: ___, ___ çekirdek\nÇizim motoru: ___"]}
  ],
  gorsel: true,
  liste: ["ArcGIS Pro sürüm numarası tam (ör. 3.4.2)", "İşlemci modeli yazılı", "Çekirdek sayısı yazılı (mantıksal işlemci sayısı değil)", "Çizim motoru adı yazılı (DirectX / OpenGL)", "Dosya adı cevap.txt"]
},
{
  n: 7, ad: "Tablo birleştirme ile hasar analizi", by: "BY.6", kritik: true, dk: 15, klasor: "soru07_hasar",
  dosyalar: ["il_sinirlari.shp", "hasar_tespit.xlsx"],
  soru: `hasar_tespit.xlsx, Şubat 2023 depremlerinden etkilenen illerdeki bina hasar tespit sayılarını içerir (ağır hasarlı veya yıkık, orta, az, hasarsız).
Tabloyu il_sinirlari.shp ile ilişkilendiriniz ve aşağıdakileri bulunuz:
  - Tabloyla eşleşen il sayısı,
  - İncelenen binalar içinde ağır hasarlı veya yıkık bina oranı (%) en yüksek 3 il,
  - Bu oranın %20'yi geçtiği il sayısı.
İncelenen bina sayısı dört hasar sütununun toplamıdır.`,
  once: [
    {t: "Verileri aç", s: "il_sinirlari.shp'yi ekle. hasar_tespit.xlsx'i ekle ve <b>hasar$</b> sayfasını seç.", h: "Tabloda il_adi, agir_yikik, orta, az ve hasarsiz alanları var; 11 il."}
  ],
  yontemler: [
    {ad: "Add Join", not: "Tabloyu geçici olarak katmana bağlar; veri dosyası değişmez.", adimlar: [
      {t: "Tabloyu bağla", s: "il_sinirlari katmanına sağ tık > Joins and Relates > <b>Add Join</b>", kv: [["Input Join Field", "il_adi"], ["Join Table", "hasar$"], ["Join Table Field", "il_adi"], ["Keep all input records", "işaretli"]], h: "Validate Join düğmesi kaç kaydın eşleştiğini raporlar."},
      {t: "Eşleşenleri say", s: "<b>Select By Attributes</b>. Where satırında: hasar$.agir_yikik, <b>is not null</b>.", h: "Seçili kayıt sayısı tablonun altında yazar: eşleşen il sayısı."},
      {t: "Kalıcı kopya al", s: "Seçim varken il_sinirlari > Data > <b>Export Features</b> > hasar_il.", h: "Join'li katmana yeni alan eklenemez; dışa aktarınca alanlar kalıcı olur ve hesap yapılabilir."}
    ]},
    {ad: "Join Field", not: "Tablonun alanlarını katmana kalıcı olarak ekler.", adimlar: [
      {t: "Alanları kalıcı ekle", s: "Data Management > Joins and Relates > <b>Join Field</b>", kv: [["Input Table", "il_sinirlari"], ["Input Join Field", "il_adi"], ["Join Table", "hasar$"], ["Join Table Field", "il_adi"], ["Transfer Fields", "agir_yikik, orta, az, hasarsiz"]], h: "Araç il_sinirlari.shp dosyasını değiştirir; istersen önce bir kopyasını al."},
      {t: "Eşleşenleri seç", s: "<b>Select By Attributes</b>: agir_yikik <b>is greater than</b> 0. Seçili kayıt sayısı eşleşen il sayısıdır.", h: "Shapefile boş değer tutamaz; eşleşmeyen illerde bu alanlar 0 olur. Bu yüzden is not null burada 81 ilin hepsini seçer, 0'dan büyük koşulu kullan."},
      {t: "Kalıcı kopya al", s: "Seçim varken Data > <b>Export Features</b> > hasar_il."}
    ]}
  ],
  sonra: [
    {t: "Oranı hesapla", s: "hasar_il tablosunda <b>Add Field</b>: agir_oran, Double > <b>Calculate Field</b> (Python):", kopya: ["!agir_yikik! / (!agir_yikik! + !orta! + !az! + !hasarsiz!) * 100"], uyari: "Alanı Long / Short seçersen ondalıklar kaybolur; Double seç."},
    {t: "Sırala ve say", s: "agir_oran sütununa sağ tık > <b>Sort Descending</b>: ilk üç il cevaptır. Sonra <b>Select By Attributes</b>: agir_oran <b>is greater than</b> 20.", h: "Seçili kayıt sayısı %20'yi geçen il sayısıdır."}
  ],
  kontroller: [
    {soru: "Tabloyla eşleşen il sayısı", tip: "sayi", dogru: [11], ipucu: "Validate Join ya da is not null seçimi ile say."},
    {soru: "Ağır hasar oranı en yüksek 3 il", tip: "liste", dogru: ["Hatay", "Malatya", "Adıyaman"], yer: "virgülle ayır", ipucu: "Ham sayıya değil orana göre sırala."},
    {soru: "Hatay'ın ağır hasar oranı", tip: "sayi", dogru: [53.03], tol: 0.05, birim: "%"},
    {soru: "Oranı %20'yi geçen il sayısı", tip: "sayi", dogru: [5]}
  ]
},
{
  n: 8, ad: "Eş yükselti eğrilerinden TIN ve kot aktarımı", by: "BY.4 + BY.7", kritik: true, dk: 15, klasor: "soru08_tin",
  dosyalar: ["es_yukselti.shp", "koyler.shp"],
  soru: `es_yukselti.shp, Eskişehir'in doğusunda bir bölgenin 25 m aralıklı eş yükselti eğrilerini içerir (kot alanı, metre). koyler.shp aynı bölgedeki köylerdir.
Eğrilerden bir TIN yüzeyi oluşturunuz. Köylerin kotlarını bu yüzeyden alarak köy katmanına aktarınız.
En yüksekte bulunan köyün adını ve kotunu cevap.txt dosyasına yazınız.`,
  once: [
    {t: "TIN oluştur", s: "3D Analyst Tools > Data Management > TIN > <b>Create TIN</b>", kv: [["Output TIN", "tin_kot"], ["Coordinate System", "TUREF TM30 (es_yukselti ile aynı)"], ["Input Feature Class", "es_yukselti"], ["Height Field", "kot"], ["Type", "Soft_Line"]], h: "Eğriler Soft_Line olarak verilir: hem köşe noktaları yükseklik verir hem de çizgi boyunca üçgen kenarı zorlanır. Haritada TIN'i görünce tepe ve vadiler belirgin olmalı.", uyari: "Height Field'ı None bırakma; yoksa yüzey düz çıkar."}
  ],
  yontemler: [
    {ad: "Add Surface Information", not: "Noktalara yüzey değerini yeni bir alan olarak yazar.", adimlar: [
      {t: "Kotları aktar", s: "3D Analyst Tools > Functional Surface > <b>Add Surface Information</b>", kv: [["Input Feature Class", "koyler"], ["Input Surface", "tin_kot"], ["Output Property", "Z"]], h: "koyler tablosuna Z alanı eklenir; değer metre cinsinden kottur."}
    ]},
    {ad: "Interpolate Shape", not: "Noktaları yüzeyden yükseklik alarak 3B'ye çevirir; kotu ayrı alana yazmak gerekir.", adimlar: [
      {t: "Noktaları 3B yap", s: "3D Analyst Tools > Functional Surface > <b>Interpolate Shape</b>", kv: [["Input Surface", "tin_kot"], ["Input Features", "koyler"], ["Output Feature Class", "koyler_3b"]]},
      {t: "Z değerini alana yaz", s: "koyler_3b tablosunda <b>Add Field</b>: kot, Double > <b>Calculate Geometry</b>: Property <b>Point z-coordinate</b>.", h: "Ya da 3D Analyst > Features > Add Z Information aracıyla Z alanını ekle."}
    ]}
  ],
  sonra: [
    {t: "En yüksek köyü bul", s: "Kot alanına sağ tık > <b>Sort Descending</b>. İlk satır en yüksekteki köydür.", h: "TIN doğrusal enterpolasyon yaptığı için değer, eğrilerin arasında kalan bir yükseklik verir; birkaç metre fark normaldir."},
    {t: "cevap.txt'ye yaz", s: "Köy adını ve kotunu yaz.", kopya: ["En yüksek köy: ______, kot: ____ m"]}
  ],
  kontroller: [
    {soru: "En yüksekteki köy", tip: "metin", dogru: ["Danişment"], ipucu: "Kot alanına göre büyükten küçüğe sırala."},
    {soru: "Bu köyün kotu", tip: "sayi", dogru: [915], tol: 15, birim: "m", ipucu: "Değer 0 ya da çok küçükse TIN'de Height Field seçilmemiş olabilir."}
  ]
},
{
  n: 9, ad: "Yol sınıflarına göre uzunluk grafiği", by: "BY.9", kritik: false, dk: 15, klasor: "soru09_yol",
  dosyalar: ["yollar.shp"],
  soru: `yollar.shp, Eskişehir il sınırları içindeki ana yol ağını içerir (yol_sinifi alanı).
Her yol sınıfının toplam uzunluğunu kilometre olarak bulunuz.
Sonucu büyükten küçüğe sıralı, her çubuğun üstünde değeri yazan yatay bir çubuk grafikte gösteriniz. Grafiği cevap.png olarak kaydediniz.`,
  once: [
    {t: "Uzunluk alanı ekle", s: "yollar tablosunda <b>Add Field</b>: uzunluk_km, Double. Sütuna sağ tık > <b>Calculate Geometry</b>: Property <b>Length</b>, Length Unit <b>Kilometers</b>.", h: "Veri TUREF / TM30 (metre) sisteminde; Length (düzlemsel) ile Length (geodesic) arasındaki fark binde birin altındadır."}
  ],
  yontemler: [
    {ad: "Doğrudan grafik", not: "Grafik aracı toplamayı kendisi yapar; ara tablo gerekmez.", adimlar: [
      {t: "Çubuk grafik oluştur", s: "yollar katmanına sağ tık > Create Chart > <b>Bar Chart</b>. Chart Properties > Data:", kv: [["Category or Date", "yol_sinifi"], ["Aggregation", "Sum"], ["Numeric field(s)", "uzunluk_km"]], h: "Her çubuk bir sınıfın toplam km'sidir."}
    ]},
    {ad: "Summary Statistics + grafik", not: "Önce sınıf bazında toplam tablosu üretir; sayıları tabloda görmek istersen bu yol.", adimlar: [
      {t: "Sınıfa göre topla", s: "Analysis > <b>Summary Statistics</b>", kv: [["Input Table", "yollar"], ["Output Table", "yol_ozet"], ["Statistics Field(s)", "uzunluk_km, Sum"], ["Case field", "yol_sinifi"]], h: "yol_ozet tablosunda SUM_uzunluk_km her sınıfın toplamıdır. Çıktıyı .dbf olarak kaydedersen alan adı kısalır (SUM_uzunlu)."},
      {t: "Tablodan grafik", s: "yol_ozet'e sağ tık > Create Chart > <b>Bar Chart</b>: Category yol_sinifi, Aggregation <b>None</b>, Numeric field SUM_uzunluk_km."}
    ]}
  ],
  sonra: [
    {t: "Sırala, etiketle, yatay yap", s: "Chart Properties'te: sıralamayı Y ekseni azalan yap (Sort: Y-axis descending), <b>Label bars</b> kutusunu işaretle, grafiği yatay çevir (<b>Rotate chart</b>).", h: "Başlık ve eksen adlarını General sekmesinden yaz: ör. 'Yol sınıfına göre toplam uzunluk (km)'."},
    {t: "Grafiği kaydet", s: "Grafik penceresinin üstündeki <b>Export</b> > Export as graphic > PNG > <b>cevap.png</b>."}
  ],
  kontroller: [
    {soru: "En uzun yol sınıfı", tip: "metin", dogru: ["Üçüncül"]},
    {soru: "Bu sınıfın toplam uzunluğu", tip: "sayi", dogru: [3129.1], tol: 31, birim: "km"},
    {soru: "İkincil yolların toplam uzunluğu", tip: "sayi", dogru: [677.3], tol: 7, birim: "km"},
    {soru: "En kısa sınıfın toplam uzunluğu", tip: "sayi", dogru: [156.9], tol: 2, birim: "km", ipucu: "Grafikteki en kısa çubuk."}
  ],
  gorsel: true,
  liste: ["Dört sınıf da grafikte", "Çubuklar yatay", "Büyükten küçüğe sıralı", "Her çubukta değer etiketi var", "Eksen birimi km", "Dosya adı cevap.png"]
},
{
  n: 10, ad: "A3 akarsu ve nüfus yoğunluğu paftası", by: "BY.10", kritik: false, dk: 20, klasor: "soru10_pafta",
  dosyalar: ["akarsular.shp", "ilceler.shp", "ilce_merkezleri.shp", "il_sinirlari.shp"],
  soru: `Eskişehir için A3 yatay bir harita paftası hazırlayınız:
  - Akarsuları türüne göre (Nehir, Dere, Kanal) üç farklı çizgi kalınlığı ya da stiliyle gösteriniz.
  - İlçeleri nüfus yoğunluğuna (kişi/km²) göre 5 sınıfa ayırıp renklendiriniz. Yoğunluğu ilçe alanından siz hesaplayınız.
  - Sadece ilçe merkezlerini etiketleyiniz; etiketlerde beyaz hale (halo) olsun.
  - Ana harita ölçeği 1:500.000 olsun.
  - Eskişehir'in Türkiye'deki yerini gösteren bir konum haritası (inset) ekleyiniz.
  - 30 dakika aralıklı coğrafi ızgara (graticule), başlık, lejant, ölçek çubuğu, kuzey oku ve kaynak notu ekleyiniz.
  - Başlık: "Eskişehir: Akarsular ve Nüfus Yoğunluğu (2025)"
  - Kaynak notu: "Kaynak: OpenStreetMap, geoBoundaries, TÜİK ADNKS 2025"
Paftayı 300 dpi PDF olarak cevap.pdf adıyla kaydediniz.`,
  adimlar: [
    {t: "Yoğunluğu hesapla", s: "ilceler tablosunda <b>Add Field</b> iki kez: alan_km2 ve yogunluk, Double. alan_km2 > <b>Calculate Geometry</b>: Area, <b>Square kilometers</b>. yogunluk > <b>Calculate Field</b>:", kopya: ["!nufus_2025! / !alan_km2!"]},
    {t: "İlçeleri renklendir", s: "ilceler > <b>Symbology</b>: Graduated Colors, Field <b>yogunluk</b>, Natural Breaks, <b>5</b> sınıf.", h: "Katman adını lejantta anlamlı görünecek şekilde değiştir: 'Nüfus yoğunluğu (kişi/km²)'."},
    {t: "Akarsuları türe göre çiz", s: "akarsular > Symbology: <b>Unique Values</b>, Field <b>tur</b>. Nehir kalın (ör. 2 pt), Dere ince (0,5 pt), Kanal kesikli çizgi.", h: "Sembole tıklayıp Properties'ten kalınlığı ve çizgi tipini (Dashed) ayarla."},
    {t: "Sadece ilçe merkezlerini etiketle", s: "ilce_merkezleri > Labeling > Label, Field <b>ad</b>. Label Class > Symbol > Halo: beyaz, 1 pt.", h: "Diğer katmanlarda etiket kapalı kalsın."},
    {t: "Pafta oluştur", s: "Insert > <b>New Layout</b> > ISO - <b>A3 Landscape</b>. Insert > Map Frame ile ana haritayı yerleştir. Map Frame seçiliyken Layout sekmesinin altındaki ölçek kutusuna <b>1:500.000</b> yaz.", h: "Ölçeği sabitlemek için Map Frame Properties > Display Options > Constraint: Fixed Scale."},
    {t: "Konum haritası ekle", s: "Insert > New Map ile ikinci bir harita aç, il_sinirlari'ni ekle. Eskişehir'i farklı renkte göster (Select By Attributes + seçimi ayrı katman yap ya da Definition Query'li kopya). Paftaya küçük bir Map Frame olarak koy. İstersen Insert > <b>Extent Indicator</b> ile ana haritanın alanını işaretle."},
    {t: "Diğer öğeler", s: "Ana Map Frame seçiliyken Insert > Grid > <b>Graticule</b>; Properties'ten aralığı 30' (0,5°) yap. Insert'ten Text (başlık), Legend, Scale Bar (Kilometers), North Arrow, Text (kaynak notu).", kopya: ["Eskişehir: Akarsular ve Nüfus Yoğunluğu (2025)", "Kaynak: OpenStreetMap, geoBoundaries, TÜİK ADNKS 2025"]},
    {t: "300 dpi PDF", s: "Share > <b>Export Layout</b> > PDF, Resolution <b>300 DPI</b> > <b>cevap.pdf</b>."}
  ],
  kontroller: [
    {soru: "Nüfus yoğunluğu en yüksek ilçe", tip: "metin", dogru: ["Odunpazarı"]},
    {soru: "Bu ilçenin yoğunluğu", tip: "sayi", dogru: [365.6], tol: 4, birim: "kişi/km²", ipucu: "Alanı km² olarak hesapla; m² ile bölersen çok küçük çıkar."}
  ],
  gorsel: true,
  liste: ["Sayfa A3 yatay", "Ana harita ölçeği 1:500.000", "Akarsular üç türe göre farklı stilde", "İlçeler yoğunluğa göre 5 sınıf", "Sadece ilçe merkezleri etiketli, beyaz haleli", "Konum (inset) haritası", "30' aralıklı graticule", "Başlık ve kaynak notu birebir", "Lejant, ölçek çubuğu (km), kuzey oku", "300 dpi PDF, adı cevap.pdf"]
}
]
};
