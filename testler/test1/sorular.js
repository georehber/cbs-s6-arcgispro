/* Test 1: CBS Uzmani (Seviye 6) ArcGIS Pro deneme - soru, yontem ve cevap verisi
   Yapi: once (her yontemde basta) + yontemler[{ad, not, adimlar}] + sonra (her yontemde sonda).
   Tek yontemli soruda sadece adimlar yazilir. kontroller: cevap sekmesindeki giris kutulari. */
window.TESTLER_VERI = window.TESTLER_VERI || {};
window.TESTLER_VERI.test1 = {
kok: "veri/CBS_S6_ArcGISPro_deneme_veri/",
indir: "indir/",
tumZip: {dosya: "CBS_S6_ArcGISPro_deneme_veri.zip", boyut: "14 MB"},
kaynaklar: [
  ["geoBoundaries gbOpen TUR ADM1 / ADM2", "İl ve ilçe sınırları (OpenStreetMap tabanlı)", "CC BY-SA 2.0 / ODbL 1.0", "https://www.geoboundaries.org"],
  ["GEM Global Active Faults Database", "Diri faylar", "CC BY-SA 4.0", "https://github.com/GEMScienceTools/gem-global-active-faults"],
  ["Natural Earth 10m", "Yollar ve yerleşim yerleri", "Kamu malı", "https://www.naturalearthdata.com"],
  ["TÜİK ADNKS 2023 ve 2025", "İl nüfusları", "TÜİK açık istatistik", "https://data.tuik.gov.tr"]
],
sinav: {ad: "CBS Uzmanı (Seviye 6) ArcGIS Pro Uygulama Denemesi", dk: 150, gecme: 8},
sorular: [
{
  n: 1, ad: "Fay etki alanı ve komşu iller", by: "BY.6 / BY.7", kritik: true, dk: 15, klasor: "soru01_fay",
  dosyalar: ["il_sinirlari.shp", "faylar.shp"],
  soru: `Kullanmayı tercih ettiğiniz CBS yazılımında il_sinirlari.shp ile faylar.shp dosyalarını açınız. Fayların etki alanının 25 km olduğu bilinmektedir. Bu bilgi doğrultusunda faylardan etkilenmeyen illeri ve bu illerin komşularını bularak seçimi cevap.shp ismiyle kayıt ediniz.

Koordinat sistemi: WGS 1984 (EPSG:4326) - derece cinsinden!`,
  once: [
    {t: "Verileri aç", s: "Map sekmesi > Add Data ile <b>il_sinirlari.shp</b> ve <b>faylar.shp</b> dosyalarını ekle.", h: "Katmana sağ tık > Properties > Source: koordinat sistemi GCS WGS 1984, birim derece."}
  ],
  yontemler: [
    {ad: "Select By Location (mesafe)", not: "Tampon katmanı üretmeden, doğrudan mesafeyle seçer.", adimlar: [
      {t: "25 km içindeki illeri seç", s: "Map > <b>Select By Location</b>", kv: [["Input Features", "il_sinirlari"], ["Relationship", "Within a distance geodesic"], ["Selecting Features", "faylar"], ["Search Distance", "25 Kilometers"]], h: "Sonuç: 77 il seçilir.", uyari: "Veri derece cinsinden. Mesafeyi mutlaka Kilometers olarak gir, 25 derece değil."},
      {t: "Seçimi tersine çevir", s: "il_sinirlari öznitelik tablosunu aç > <b>Switch</b> (Seçimi değiştir).", h: "Sonuç: 4 il kalır. Bunlar faylardan etkilenmeyen illerdir."}
    ]},
    {ad: "Buffer + Select By Location", not: "Önce 25 km tampon katmanı üretir; tamponu haritada görmek istersen bu yol.", adimlar: [
      {t: "Tampon oluştur", s: "Analysis > <b>Buffer</b>", kv: [["Input Features", "faylar"], ["Output Feature Class", "faylar_25km"], ["Distance", "25 Kilometers"], ["Method", "Geodesic"], ["Dissolve Type", "Dissolve all output features into a single feature"]], h: "Tek parça bir tampon çıkar.", uyari: "Veri derece cinsinden; Method Geodesic olmalı ve mesafe Kilometers girilmeli."},
      {t: "Tampona değen illeri seç", s: "Map > <b>Select By Location</b>", kv: [["Input Features", "il_sinirlari"], ["Relationship", "Intersect"], ["Selecting Features", "faylar_25km"]], h: "Sonuç: 77 il seçilir."},
      {t: "Seçimi tersine çevir", s: "il_sinirlari öznitelik tablosunu aç > <b>Switch</b> (Seçimi değiştir).", h: "Sonuç: 4 il kalır. Bunlar faylardan etkilenmeyen illerdir."}
    ]}
  ],
  sonra: [
    {t: "Komşuları ekle", s: "Tekrar <b>Select By Location</b>", kv: [["Input Features", "il_sinirlari"], ["Relationship", "Intersect"], ["Selecting Features", "il_sinirlari (seçili 4 il)"], ["Selection type", "New selection"]], h: "Seçim kaynağı katmanda seçim varsa sadece seçili 4 il kullanılır. Sonuç: 16 il (4 il + 12 komşu). Sadece kenar komşuluğu istersen Relationship = Share a line segment with: 14 il."},
    {t: "cevap.shp olarak kaydet", s: "il_sinirlari katmanına sağ tık > Data > <b>Export Features</b> > Output: <b>cevap.shp</b>", h: "Export Features sadece seçili kayıtları dışa aktarır. Kayıt sayısını kontrol et: 16 (ya da 14)."}
  ],
  kontroller: [
    {soru: "Faylardan etkilenmeyen il sayısı", tip: "sayi", dogru: [4], ipucu: "Seçimi tersine çevirdikten (Switch) sonraki kayıt sayısına bak."},
    {soru: "Etkilenmeyen illerin adları", tip: "liste", dogru: ["Zonguldak", "Kırklareli", "Mardin", "Bartın"], yer: "virgülle ayır: Ankara, Konya...", ipucu: "Dört ilin tamamını yaz; sıra önemli değil."},
    {soru: "cevap.shp kaç kayıt içeriyor?", tip: "sayi", dogru: [16, 14], ok: {16: "Doğru: Intersect ile 16 il (köşe temasları dahil).", 14: "Doğru: Share a line segment with ile 14 il (sadece kenar komşuları)."}, ipucu: "77 ya da 4 çıktıysa komşuları ekleme adımı eksik kalmış olabilir."}
  ]
},
{
  n: 2, ad: "WMS servisinden katman ekleme", by: "BY.8", kritik: true, dk: 10, klasor: null,
  dosyalar: [],
  soru: `Kullanmayı tercih ettiğiniz CBS yazılımında aşağıdaki OGC WMS servisi içerisinde yer alan tüm katmanları haritaya ekleyiniz.

  https://tucbs-public-api.csb.gov.tr/csb_cdp_im_wms

Servis katmanlarını haritaya ekledikten sonra tüm veri ekranda gözükecek şekilde ekran görüntüsünü alarak cevap.jpg adıyla kaydediniz.

Not: Bu soru için veri dosyası yoktur; internet bağlantısı gerekir.`,
  adimlar: [
    {t: "WMS bağlantısı oluştur", s: "Insert sekmesi > Connections > Server > <b>New WMS Server</b>. Server URL alanına sorudaki adresi yapıştır.", kopya: ["https://tucbs-public-api.csb.gov.tr/csb_cdp_im_wms"], h: "Bu adres İzmir-Manisa Çevre Düzeni Planı servisidir. Sınavda soruda hangi adres verilirse onu yapıştır.", uyari: "Server URL alanına adresi soru işareti ve parametre olmadan yapıştır; GetCapabilities isteğini ArcGIS kendisi ekler."},
    {t: "Tüm katmanları ekle", s: "Catalog paneli > Servers > oluşan .wms bağlantısını aç. En üstteki servis düğümünü haritaya sürükle.", h: "Üst düğümü eklemek tüm alt katmanları tek seferde getirir. İzmir-Manisa servisinde PLAN grubu altında Alansal, Çizgisel ve Noktasal Kararlar ile Sınırlar alt grupları, toplam 30'dan fazla katman var.", uyari: "Contents panelinde tüm alt katmanların kutucuğu işaretli olmalı."},
    {t: "Görüntüyü kaydet", s: "Servisin kapsadığı alanın tamamı kadrajdayken Share > <b>Export Map</b> > File type JPEG > <b>cevap.jpg</b>", h: "Alternatif: Win + Shift + S ile ekran görüntüsü al ve JPG olarak kaydet."}
  ],
  gorsel: true,
  liste: ["WMS bağlantısı hatasız açıldı", "Servisin tüm alt katmanları haritada ve işaretli", "Servisin kapsadığı alanın tamamı kadrajda", "Dosya adı cevap.jpg ve JPG formatında"]
},
{
  n: 3, ad: "Nüfus değişim endeksi tematik haritası", by: "BY.4 + BY.10", kritik: true, dk: 15, klasor: "soru03_tematik",
  dosyalar: ["istatistik.shp"],
  soru: `istatistik.shp dosyasını tercih ettiğiniz CBS yazılımında açınız. Açmış olduğunuz dosyanın öznitelik tablosunda yer alan illere ait 2025 nüfusunu (nufus_2025) 2023 nüfusuna (nufus_2023) oranlayarak nüfus değişim endeksini hesaplayınız (endeks = nufus_2025 / nufus_2023 x 100) ve "endeks" adlı yeni bir alanda saklayınız. Bu alana göre eşit sınıf aralıklı (Equal Interval) 7 sınıftan oluşan bir tematik harita oluşturunuz.

Veri:
- nufus_2023: TÜİK ADNKS 2023 (81 il toplamı 85.372.377)
- nufus_2025: TÜİK ADNKS 2025 (81 il toplamı 86.092.168)
- Sınırlar: geoBoundaries gbOpen TUR ADM1 - WGS84 (EPSG:4326)`,
  once: [
    {t: "Katmanı aç, tabloyu incele", s: "<b>istatistik.shp</b> ekle, öznitelik tablosunu aç.", h: "Tabloda il_kodu, il_adi, nufus_2023 ve nufus_2025 alanları var; 81 il."}
  ],
  yontemler: [
    {ad: "Add Field + Calculate Field", not: "Önce alanı açar, sonra hesaplar. En bilinen yol.", adimlar: [
      {t: "Alan ekle", s: "Tabloda <b>Add Field</b> (ya da Data Management > Add Field)", kv: [["Field Name", "endeks"], ["Field Type", "Double"]], h: "Long / Short seçersen tüm değerler 100 gibi tam sayıya yuvarlanır.", kopya: ["endeks"]},
      {t: "Endeksi hesapla", s: "endeks sütununa sağ tık > <b>Calculate Field</b> (Python 3):", kopya: ["!nufus_2025! / !nufus_2023! * 100"], h: "Kontrol: İstanbul 100.63, Hatay 102.13, Malatya 101.77. Okuma: 100 nüfus değişmemiş, 100 üstü artmış, 100 altı azalmış demek. 100 ile çarpmak 1.0063 gibi oranı 100.63 gibi endekse çevirir; sınıflama aynı kalır."}
    ]},
    {ad: "Calculate Field aracı (tek adım)", not: "Alan açma ve hesaplamayı tek araçta yapar.", adimlar: [
      {t: "Calculate Field ile yeni alan", s: "Data Management > <b>Calculate Field</b> aracını aç. Field Name kutusuna tabloda olmayan bir ad yazınca araç alanı kendisi ekler.", kv: [["Input Table", "istatistik"], ["Field Name (Existing or New)", "endeks"], ["Field Type", "Double"], ["Expression Type", "Python 3"]], kopya: ["!nufus_2025! / !nufus_2023! * 100"], h: "Kontrol: İstanbul 100.63, Hatay 102.13, Malatya 101.77.", uyari: "Field Type'ı Double yap; Long / Short seçersen değerler tam sayıya yuvarlanır."}
    ]}
  ],
  sonra: [
    {t: "Yüzde değişim (isteğe bağlı)", s: "Artışı artı, azalışı eksi görmek için ikinci bir alan aç: <b>Add Field</b> ile <b>degisim</b> (Double), sonra Calculate Field (Python 3):", kopya: ["!endeks! - 100"], h: "Tekirdağ 3.55 (en yüksek), İstanbul 0.63, Gümüşhane -6.55 (en düşük). Değer iki yıllık toplam değişimdir, yıllık değil. Endeks olmadan doğrudan: (!nufus_2025! / !nufus_2023! - 1) * 100", uyari: "Soru haritanın endeks alanına göre yapılmasını istiyor. degisim alanı sadece okumayı kolaylaştırır; endeks alanını silme, haritayı da endeks ile yap."},
    {t: "Tematik harita", s: "Katmana sağ tık > Symbology > <b>Graduated Colors</b>", kv: [["Field", "endeks"], ["Method", "Equal Interval"], ["Classes", "7"]], h: "Sınıf sınırları 93.45 ile 103.55 arasında yaklaşık 1.44 genişliğinde olmalı. Lejant başlığı için Contents'te katman adını \"Nüfus Değişim Endeksi (2023 = 100)\" yap; istersen Insert > Text ile altına \"100 üstü: artış · 100 altı: azalış\" yaz."},
    {t: "Kontrol et", s: "Symbology panelindeki Histogram / Classes sekmesinden il sayılarını cevap anahtarıyla karşılaştır: 1, 4, 9, 16, 20, 19, 12.", h: "Bu harita Soru 10'da paftada kullanılacak; projeyi kaydet."}
  ],
  kontroller: [
    {soru: "En düşük endeks değeri", tip: "sayi", dogru: [93.45], tol: 0.01, ipucu: "endeks sütununa sağ tık > Sort Ascending; ilk satır."},
    {soru: "En yüksek endeks değeri", tip: "sayi", dogru: [103.55], tol: 0.01, ipucu: "Değerler 100 civarında olmalı. 1 civarındaysa x 100 unutulmuş."},
    {soru: "İstanbul'un endeksi", tip: "sayi", dogru: [100.63], tol: 0.01},
    {soru: "Kaç il en yüksek (7.) sınıfta?", tip: "sayi", dogru: [12], ipucu: "Symbology > Classes sekmesindeki Count sütununa bak; Method Equal Interval, 7 sınıf olmalı."}
  ]
},
{
  n: 4, ad: "Koordinattan nokta üretme ve dönüşüm", by: "BY.2 + BY.3", kritik: true, dk: 15, klasor: "soru04_koordinat",
  dosyalar: ["noktalar.xlsx"],
  soru: `noktalar.xlsx dosyasında bazı yerleşim merkezlerinin TUREF / TM30 (EPSG:5254, 3 derecelik dilim, DOM 30°) koordinatları verilmiştir. Türk jeodezi notasyonu kullanılmıştır:  Y_saga = doğu (sağa) değeri,  X_yukari = kuzey (yukarı) değeri.

a) Noktaları haritada oluşturunuz.
b) Noktaları WGS 1984 (EPSG:4326) coğrafi koordinat sistemine dönüştürerek cevap.shp adıyla kaydediniz.`,
  once: [
    {t: "Excel'i ekle", s: "Add Data > noktalar.xlsx içindeki sayfayı (ör. Sheet1$) haritaya ekle.", h: "Tabloda 14 satır olmalı."},
    {t: "Noktaları oluştur", s: "Data Management > <b>XY Table To Point</b>", kv: [["X Field", "Y_saga"], ["Y Field", "X_yukari"], ["Coordinate System", "TUREF TM30 (5254)"]], kopya: ["5254"], uyari: "Türk notasyonunda Y doğu değeridir. ArcGIS'in X alanına Y_saga, Y alanına X_yukari girilir. Ters girersen noktalar Türkiye dışına düşer."}
  ],
  yontemler: [
    {ad: "Project aracı", not: "Dönüşüm için ayrılmış araç; en açık yol.", adimlar: [
      {t: "WGS 84'e dönüştür", s: "Data Management > <b>Project</b>", kv: [["Input", "XY Table To Point çıktısı"], ["Output", "cevap.shp"], ["Output Coordinate System", "GCS WGS 1984 (4326)"]], kopya: ["4326"], h: "TUREF ile WGS 84 arasındaki fark metre altıdır; ArcGIS dönüşüm önermezse boş bırakabilirsin.", uyari: "Define Projection kullanma: sadece etiket değiştirir, koordinatları dönüştürmez."}
    ]},
    {ad: "Export Features + ortam ayarı", not: "Dışa aktarırken koordinat sistemini değiştirir.", adimlar: [
      {t: "Export Features ile dönüştür", s: "XY Table To Point çıktısına sağ tık > Data > <b>Export Features</b>. Output: <b>cevap.shp</b>. Aracın <b>Environments</b> sekmesinde Output Coordinate System'ı <b>GCS WGS 1984</b> yap.", kopya: ["4326"], h: "Çıktı, ortam ayarındaki koordinat sistemine dönüştürülerek yazılır. Sonucu Properties > Source'ta kontrol et: GCS WGS 1984 görünmeli.", uyari: "Environments ayarı yapılmazsa çıktı TUREF TM30'da kalır."}
    ]}
  ],
  sonra: [
    {t: "Sonucu doğrula", s: "Data Management > <b>Add XY Coordinates</b> ile cevap.shp'ye POINT_X / POINT_Y ekle ve tablodaki değerlerle karşılaştır.", h: "Örnek: N10 Istanbul boylam 28.97428, enlem 41.01760."}
  ],
  kontroller: [
    {soru: "Kaç nokta oluştu?", tip: "sayi", dogru: [14]},
    {soru: "N10 Istanbul boylamı", tip: "sayi", dogru: [28.97428], tol: 0.0001, birim: "derece", ipucu: "Çok farklıysa X / Y alanları ters girilmiş olabilir."},
    {soru: "N10 Istanbul enlemi", tip: "sayi", dogru: [41.0176], tol: 0.0001, birim: "derece"}
  ]
},
{
  n: 5, ad: "Topolojik hata (çakışma) kontrolü", by: "BY.3", kritik: true, dk: 15, klasor: "soru05_topoloji",
  dosyalar: ["ilceler.shp"],
  soru: `ilceler.shp dosyası İzmir'in 30 ilçesini içermektedir (TUREF / TM27, EPSG:5253). Sayısallaştırma sırasında bazı ilçe poligonları komşu ilçenin içine taşmıştır.

a) Birbiriyle çakışan (overlap) ilçe poligonlarını tespit ediniz.
b) Hata sayısını ve çakışan ilçe çiftlerini cevap.txt dosyasına yazınız.`,
  once: [
    {t: "Katmanı aç", s: "<b>ilceler.shp</b> ekle. Koordinat sistemi TUREF TM27 (metre), 30 kayıt."}
  ],
  yontemler: [
    {ad: "Count Overlapping Features", not: "Çakışma alanlarını ayrı poligon olarak üretir; alanlarını da hesaplayabilirsin.", adimlar: [
      {t: "Count Overlapping Features", s: "Analysis > Tools > <b>Count Overlapping Features</b>", kv: [["Input Features", "ilceler"], ["Output Feature Class", "ilceler_cakisma"], ["Minimum Overlap Count", "2"], ["Output Overlap Table", "ilceler_cakisma_tablo"]], h: "Çıktıda 4 poligon olmalı, hepsinde COUNT_ = 2. Overlap tablosunda her çakışma için 2 satır var: ORIG_OID hangi ilçelerin çakıştığını söyler.", uyari: "Çakışmalar 12-16 ha, yani çok küçük. Çıktıyı kırmızı yap, sağ tık > Zoom To Layer ile tek tek bak."},
      {t: "Çakışma alanını hesapla (hektar)", s: "ilceler_cakisma tablosunu aç. <b>Add Field</b> ile <b>alan_ha</b> (Double) ekle, sonra alan başlığına sağ tık > <b>Calculate Field</b> (Python 3):", kopya: ["!Shape_Area! / 10000"], kv: [["OBJECTID 1 · Bergama - Kınık", "15,4 ha"], ["OBJECTID 2 · Bornova - Kemalpaşa", "14,2 ha"], ["OBJECTID 3 · Seferihisar - Urla", "12,5 ha"], ["OBJECTID 4 · Tire - Ödemiş", "14,7 ha"]], h: "Shape_Area metrekaredir (TUREF TM27 metre birimli). 1 ha = 10.000 m², 1 km² = 1.000.000 m²; km² istersen 1000000'a böl (0,15 km² gibi küçük sayılar çıkar). Toplam çakışma yaklaşık 56,8 ha. Ondalıklar ArcGIS'te çok az farklı çıkabilir.", uyari: "Shape_Area alanı sadece geodatabase çıktısında olur. Çıktıyı shapefile olarak kaydettiysen alan_ha başlığına sağ tık > Calculate Geometry: Property Area, Area Unit Hectares."},
      {t: "İlçe adlarını bul", s: "Select By Location: Input Features <b>ilceler</b>, Relationship <b>Contains</b>, Selecting Features <b>ilceler_cakisma</b>. 8 ilçe seçilmeli. Çiftleri haritada çakışma alanına tıklayarak eşleştir.", h: "Contains kullan: Intersect seçersen çakışmaya kenardan değen komşular da seçilir."}
    ]},
    {ad: "İki girdili Intersect", not: "Çakışan ilçe adlarını doğrudan tabloda verir.", adimlar: [
      {t: "Kopya al ve Intersect", s: "Önce kopya al: ilceler'e sağ tık > Data > <b>Export Features</b> > ilceler_kopya. Sonra Analysis > <b>Intersect</b>, Input Features'a <b>ilceler</b> ve <b>ilceler_kopya</b> (iki satır). Çıktı tablosunda Select By Attributes:", kopya: ["ilce_adi <> ilce_adi_1"], h: "Çıktıda iki ad alanı yan yana gelir (ikincisi genelde ilce_adi_1 olur, tabloda adını kontrol et). Adı farklı olan 8 satır kalır: her çakışma iki kez yazılır (A-B ve B-A), yani 4 çakışma.", uyari: "Input Features'a ilceler'i tek başına verme. Tek girdide ArcGIS çakışmaları üretmeyebilir; Esri belgesi bu durumu tanımlamıyor."}
    ]},
    {ad: "Topology", not: "Kural tanımlayıp (Must Not Overlap) hataları Error Inspector'da listeler.", adimlar: [
      {t: "Feature Dataset oluştur", s: "Catalog > Databases > projenin geodatabase'ine (Untitled.gdb gibi) sağ tık > <b>New</b> > <b>Feature Dataset</b>.", kv: [["Feature Dataset Name", "topoloji"], ["Coordinate System", "ilceler'i seç (TUREF TM27, EPSG:5253)"]], h: "Topology sadece geodatabase içindeki bir feature dataset'te kurulabilir; shapefile üzerinde kurulamaz. Bu yüzden önce veriyi geodatabase'e taşıyoruz."},
      {t: "ilceler'i içe aktar", s: "Önce seçimi temizle: <b>Map</b> sekmesi > Selection > <b>Clear</b>. Sonra <b>topoloji</b> feature dataset'ine sağ tık > <b>Import</b> > <b>Feature Class(es)</b>.", kv: [["Input Features", "ilceler"], ["Output Geodatabase", "...gdb\topoloji"]], h: "Sonuçta topoloji'nin altında ilceler feature class'ı görünmeli. Attribute Table'ını açıp 30 kayıt olduğunu kontrol et.", uyari: "Önceki adımdaki Select By Location seçimi açık kalırsa araç sadece seçili 8 ilçeyi aktarır. Hatalar yine bulunur ama ObjectID'ler 1-8 olur ve ilçe adlarıyla eşleştirmek zorlaşır."},
      {t: "Sihirbaz 1/3 · Define", s: "Catalog'da <b>topoloji</b> feature dataset'ine sağ tık > <b>New</b> > <b>Topology</b>. Create Topology Wizard açılır; ilk sayfa Define:", kv: [["Topology Name", "ilceler_Topology"], ["XY Cluster Tolerance", "0.001 Meter (varsayılan kalsın)"], ["Number of XY Ranks", "1"], ["Feature Classes", "ilceler satırının kutusunu işaretle"], ["XY Rank", "kutuyu işaretleyince 1 olur"]], h: "Cluster tolerance, bundan yakın köşeleri aynı nokta sayar; Esri 0.001 m öneriyor. Tek katman olduğu için rank ayarına gerek yok. Sonra Next.", uyari: "ilceler kutusu boş kalırsa topolojiye hiç katman girmez; Next'e basmadan önce işaretli olduğunu kontrol et."},
      {t: "Sihirbaz 2/3 · Add Rules", s: "Kural tablosuna yeni satır ekle ve doldur:", kv: [["Feature Class 1", "ilceler"], ["Rule", "Must Not Overlap"], ["Feature Class 2", "boş kalır"]], h: "Must Not Overlap tek katman içinde poligonların üst üste binmesini yakalar, bu yüzden ikinci katman seçilmez. Sonra Next."},
      {t: "Sihirbaz 3/3 · Summary", s: "Özeti kontrol et: 1 feature class (ilceler), 1 kural (Must Not Overlap). <b>Finish</b>.", h: "ilceler_Topology, topoloji feature dataset'inin altında görünür. Aynı işi Data Management > Topology araçlarıyla da yapabilirsin: Create Topology > Add Feature Class To Topology > Add Rule To Topology."},
      {t: "Validate", s: "Geoprocessing'de <b>Validate Topology</b> aracını aç, Input Topology: <b>ilceler_Topology</b>. Run.", h: "Validate edilmeden hata listesi boş görünür. Error Inspector'ın üst satırındaki Validate düğmesi de aynı işi haritada görünen alan için yapar."},
      {t: "Hataları oku", s: "ilceler_Topology'yi Catalog'dan haritaya sürükle. <b>Edit</b> sekmesi > Manage Edits > <b>Error Inspector</b>. Listede <b>4 hata</b> görünmeli, hepsi Must Not Overlap.<br>Feature 1 ve Feature 2 sütunlarındaki <b>\"ilceler 5\"</b> gibi yazılar <b>katman adı + ObjectID</b>'dir, ilçenin sırası değil. 30 ilçe aktarıldıysa çiftler şöyle:", kv: [["ilceler 5 · ilceler 19", "Bergama · Kınık"], ["ilceler 7 · ilceler 16", "Bornova · Kemalpaşa"], ["ilceler 23 · ilceler 27", "Seferihisar · Urla"], ["ilceler 25 · ilceler 30", "Tire · Ödemiş"]], h: "Kendin bulmak için: geodatabase'deki ilceler'in Attribute Table'ını aç, OBJECTID sütununda o numarayı bul, ilce_adi'na bak. Error Inspector'da bir satıra tıklayınca harita o çakışmaya gider. Gdb'de ObjectID 1'den başlar; shapefile'daki FID ise 0'dan, yani numaralar shapefile'a göre 1 kayar.", uyari: "Numaralar 1-8 arasındaysa içe aktarırken 8 ilçe seçili kalmıştır. Bu durumda sıra: 1 Bergama, 2 Bornova, 3 Kemalpaşa, 4 Kınık, 5 Seferihisar, 6 Tire, 7 Urla, 8 Ödemiş. Hata sayısı 0 ise Validate yapılmamıştır."}
    ]}
  ],
  sonra: [
    {t: "cevap.txt yaz", s: "Not defterinde aşağıdaki gibi kaydet:", kopya: ["Hata sayısı: 4\nBergama - Kınık\nBornova - Kemalpaşa\nSeferihisar - Urla\nTire - Ödemiş"]}
  ],
  kontroller: [
    {soru: "Kaç çakışma (hata) buldun?", tip: "sayi", dogru: [4], ipucu: "8 bulduysan iki girdili Intersect her çakışmayı iki kez (A-B, B-A) yazar."},
    {soru: "Toplam çakışma alanı", tip: "sayi", dogru: [56.8], tol: 0.6, birim: "ha", ipucu: "Shape_Area metrekaredir; hektar için 10.000'e böl."},
    {soru: "En büyük çakışmanın alanı", tip: "sayi", dogru: [15.4], tol: 0.2, birim: "ha"}
  ]
},
{
  n: 6, ad: "Metadata (ISO 19139)", by: "BY.5", kritik: true, dk: 10, klasor: "soru06_metadata",
  dosyalar: ["yerlesimler.shp"],
  soru: `yerlesimler.shp katmanı için aşağıdaki bilgileri içeren metadata hazırlayınız ve ISO 19139 formatında cevap.xml adıyla dışa aktarınız.

  Başlık (Title)        : Türkiye Yerleşim Merkezleri
  Etiketler (Tags)      : yerleşim, nüfus, Türkiye, CBS
  Özet (Summary)        : Türkiye'deki il merkezleri ve büyük yerleşimlerin nokta verisi
  Açıklama              : 83 yerleşim; nüfus alanı yerleşimin metropol nüfus tahminidir.
  Kaynak (Credits)      : Natural Earth 10m Populated Places
  Kullanım kısıtı       : Eğitim amaçlıdır, resmi kullanıma uygun değildir.
  İletişim / kurum      : GeoRehber
  Koordinat sistemi     : WGS 1984 (otomatik gelmeli, kontrol ediniz)`,
  adimlar: [
    {t: "Metadata stilini seç", s: "Project > Options > <b>Metadata</b> > Metadata style: <b>ISO 19139 Metadata Implementation Specification</b>.", h: "Bu stil seçilmezse bazı ISO bölümleri (iletişim, kısıt) düzenleme ekranında görünmez."},
    {t: "Metadata'yı düzenle", s: "Contents panelindeki <b>katmana değil</b>, dosyanın kendisine sağ tıkla: Catalog paneli > Folders > (klasör yoksa Folders'a sağ tık > <b>Add Folder Connection</b> > soru06_metadata klasörü) > <b>yerlesimler.shp</b> > sağ tık > <b>Edit Metadata</b>. Overview bölümünü doldur (alanları aşağıdan kopyala).", alanlar: true, uyari: "\"The layer is accessing the data source's metadata...\" uyarısı çıkarsa Contents'teki katmana sağ tıklamışsın demektir. Katman kendi metadata'sını değil, shapefile'ınkini gösteriyor. Ya bu adımdaki gibi Catalog'dan shapefile'ı aç, ya da katmana sağ tık > Properties > Metadata sekmesinde açılır listeden \"Layer has its own metadata\" seç. Sınav için shapefile yolu daha doğru: metadata dosyayla birlikte kalır.", h: "Contents'teki katmanda Edit Metadata seçeneği aktif değilse veya düzenleme ekranı salt okunur açılıyorsa sebep aynı."},
    {t: "İletişim bilgisi", s: "Resource > <b>Points of Contact</b> > yeni kişi ekle > Organization: <b>GeoRehber</b>.", kopya: ["GeoRehber"]},
    {t: "Kaydet ve koordinat sistemini kontrol et", s: "Ribbon'daki Metadata sekmesinde <b>Save</b>. Sol listede Resource > <b>Spatial Reference</b>'a tıkla. Spatial Reference bölümünde WGS 1984 / 4326 göründüğünü kontrol et.", h: "Bu bilgi shapefile'dan otomatik gelir, elle yazma."},
    {t: "ISO 19139 olarak dışa aktar", s: "Düzenleme ekranında Export yok. Kaydedip o sekmeyi kapat, sonra Catalog'da yerlesimler.shp > sağ tık > <b>View Metadata</b>. Ribbon'daki Metadata sekmesinde <b>Export</b> çıkar > Type: ISO 19139 Metadata Implementation Specification > <b>cevap.xml</b>", h: "Dosyayı not defteriyle aç. Kök eleman MD_Metadata ve isotc211.org/2005/gmd namespace'i olmalı; etiketlerin gmd: önekiyle yazılması şart değil, varsayılan namespace de geçerli. referenceSystemInfo bölümünde 4326 geçmiyorsa koordinat sistemi gelmemiştir: büyük ihtimalle katmanın kendi metadata'sı dışa aktarılmıştır. Catalog'daki yerlesimler.shp'den yeniden dışa aktar."}
  ],
  kontroller: [
    {soru: "cevap.xml'de referenceSystemInfo içinde geçen EPSG kodu", tip: "sayi", dogru: [4326], ipucu: "Dosyayı not defterinde aç, referenceSystemInfo bölümüne bak. Kod yoksa katmanın değil shapefile'ın metadata'sını dışa aktar."}
  ],
  alanlar: [["Title", "Türkiye Yerleşim Merkezleri"], ["Tags", "yerleşim, nüfus, Türkiye, CBS"], ["Summary", "Türkiye'deki il merkezleri ve büyük yerleşimlerin nokta verisi"], ["Description", "83 yerleşim; nüfus alanı yerleşimin metropol nüfus tahminidir."], ["Credits", "Natural Earth 10m Populated Places"], ["Use Limitations", "Eğitim amaçlıdır, resmi kullanıma uygun değildir."]],
  gorsel: true,
  liste: ["Başlık, etiketler, özet, açıklama cevap.xml'de var", "Kaynak (Credits) ve kullanım kısıtı metinleri var", "GeoRehber iletişim bölümünde (gmd:CI_ResponsibleParty)", "Koordinat sistemi var: referenceSystemInfo içinde 4326 / WGS 1984 geçiyor", "Kök eleman MD_Metadata, namespace isotc211.org/2005/gmd (ISO 19139)", "Dosya adı cevap.xml"]
},
{
  n: 7, ad: "Öznitelik + konum ile birleşik sorgu", by: "BY.6", kritik: true, dk: 15, klasor: "soru07_sorgu",
  dosyalar: ["yerlesimler.shp", "yollar.shp"],
  soru: `yerlesimler.shp ve yollar.shp dosyalarını açınız.
Ana yollara (yol_tipi = 'Ana yol') 15 km mesafe içinde bulunan ve nüfusu 500.000'den büyük olan yerleşimleri seçerek cevap.shp adıyla kaydediniz.

Koordinat sistemi: WGS 1984 (derece) - mesafeyi metre/kilometre olarak giriniz.`,
  yontemler: [
    {ad: "Select By Attributes + Select By Location", not: "Önce iki öznitelik seçimi, sonra konumla alt seçim.", adimlar: [
      {t: "Ana yolları seç", s: "yollar katmanı > <b>Select By Attributes</b>:", kopya: ["yol_tipi = 'Ana yol'"], h: "Sonuç: 105 yol parçası. Değer büyük / küçük harf ve boşluk dahil birebir 'Ana yol'."},
      {t: "Büyük yerleşimleri seç", s: "yerlesimler katmanı > <b>Select By Attributes</b>:", kopya: ["nufus > 500000"], h: "Sonuç: 15 yerleşim. Veride nüfusu tam 500.000 olan yok, > ile >= aynı sonucu verir."},
      {t: "Mesafeyle daralt", s: "<b>Select By Location</b>", kv: [["Input Features", "yerlesimler"], ["Relationship", "Within a distance geodesic"], ["Selecting Features", "yollar (seçili 105 ana yol)"], ["Search Distance", "15 Kilometers"], ["Selection type", "Select subset from the current selection"]], uyari: "Selection type'ı New selection bırakırsan nüfus filtresi kaybolur."}
    ]},
    {ad: "Definition Query + Select By Location", not: "İki katmanı önce Definition Query ile filtreler, sonra tek bir konum sorgusu yeterli olur.", adimlar: [
      {t: "yollar'ı filtrele", s: "yollar katmanına sağ tık > <b>Properties</b> > <b>Definition Query</b> > <b>New definition query</b>. Where satırındaki kutulardan seç, <b>Apply</b> > <b>OK</b>:", kv: [["Alan", "yol_tipi"], ["Operatör", "is equal to"], ["Değer", "Ana yol"]], h: "Değer kutusu açılır listede alandaki değerleri gösterir, Ana yol'u oradan seç. Haritada ve tabloda sadece 105 ana yol kalır. Filtre veriyi silmez, sadece katmanda gösterilenleri sınırlar."},
      {t: "yerlesimler'i filtrele", s: "yerlesimler katmanına sağ tık > <b>Properties</b> > <b>Definition Query</b> > <b>New definition query</b>. Kutulardan seç, <b>Apply</b> > <b>OK</b>:", kv: [["Alan", "nufus"], ["Operatör", "is greater than"], ["Değer", "500000"]], h: "Değeri elle yaz. Katmanda 15 yerleşim kalır."},
      {t: "Konumla seç", s: "<b>Select By Location</b>", kv: [["Input Features", "yerlesimler"], ["Relationship", "Within a distance geodesic"], ["Selecting Features", "yollar"], ["Search Distance", "15 Kilometers"], ["Selection type", "New selection"]], h: "İki katman da filtreli olduğu için araç sadece 15 büyük yerleşimi ve 105 ana yolu kullanır; alt seçim gerekmez. Sonuç: 11 yerleşim."}
    ]}
  ],
  sonra: [
    {t: "cevap.shp olarak kaydet", s: "yerlesimler > Data > <b>Export Features</b> > <b>cevap.shp</b>", h: "Beklenen kayıt sayısı: 11."}
  ],
  kontroller: [
    {soru: "Seçilen ana yol parçası", tip: "sayi", dogru: [105]},
    {soru: "Nüfusu 500.000'den büyük yerleşim", tip: "sayi", dogru: [15]},
    {soru: "cevap.shp kaç kayıt içeriyor?", tip: "sayi", dogru: [11], ipucu: "15 ise mesafe filtresi, 40'tan fazla ise nüfus filtresi uygulanmamış olabilir."}
  ]
},
{
  n: 8, ad: "NDVI analizi", by: "BY.4 + BY.7", kritik: true, dk: 15, klasor: null, veriNot: "Görüntüyü kendin indirirsin: Sentinel-2 veya Landsat, hangisini istersen.",
  dosyalar: [],
  soru: `Sentinel-2 veya Landsat görüntüsünün kırmızı ve yakın kızılötesi bantlarını kullanarak NDVI hesaplayınız. NDVI > 0,3 olan alanın toplamını km² olarak cevap.txt dosyasına yazınız.

VERİYİ KENDİN İNDİR (birini seç):
- Sentinel-2 L2A: https://browser.dataspace.copernicus.eu
- Landsat 8 / 9 Collection 2 Level-2: https://earthexplorer.usgs.gov

Tarım + yerleşim karışık bir bölgeden (ör. Manisa - Gediz Ovası) bulutsuz bir görüntü seç.`,
  gorsel: true, ozelKontrol: true,
  yontemler: [
    {ad: "Sentinel-2", not: "Kırmızı B04, yakın kızılötesi B08 · hücre 10 m", adimlar: [
      {t: "Görüntüyü indir", s: "Bulutsuz bir Sentinel-2 L2A görüntüsü seç, yaklaşık 10 km x 10 km'lik alan için <b>B04</b> ve <b>B08</b> bantlarını GeoTIFF olarak indir.", kopya: ["https://browser.dataspace.copernicus.eu"]},
      {t: "ArcGIS Pro'da haritaya ekle", s: "<b>Map</b> sekmesi > <b>Add Data</b> > indirdiğin <b>B04</b> ve <b>B08</b> dosyalarını seç > OK. Ya da Catalog panelinden dosyaları haritaya sürükle.", h: "Katmana sağ tık > Properties > Source: koordinat sistemi UTM 35N (EPSG:32635), hücre boyutu 10 x 10 m olmalı."},
      {t: "Raster Calculator'ı aç", s: "<b>Analysis</b> sekmesi > <b>Tools</b>. Açılan Geoprocessing panelinde <b>Raster Calculator</b> yazıp ara. Ya da Toolboxes > <b>Spatial Analyst Tools</b> > <b>Map Algebra</b> > <b>Raster Calculator</b>."},
      {t: "NDVI hesapla", s: "Rasters listesinde katmanlara çift tıklayıp ifadeyi kur ya da aşağıdakini yapıştır. <b>Output raster</b>: ndvi > <b>Run</b>.", kopya: ['("B08" - "B04") / ("B08" + "B04")'], h: "Tırnak içindeki adlar, <b>Contents</b> panelinde gördüğün katman adlarıyla aynı olmalı."}
    ]},
    {ad: "Landsat 8 / 9", not: "Kırmızı SR_B4, yakın kızılötesi SR_B5 · hücre 30 m", adimlar: [
      {t: "Görüntüyü indir", s: "Bulutsuz bir Landsat 8 / 9 Collection 2 Level-2 sahnesi seç, <b>SR_B4</b> (kırmızı) ve <b>SR_B5</b> (yakın kızılötesi) bantlarını indir.", kopya: ["https://earthexplorer.usgs.gov"], uyari: "Landsat 8 / 9'da B8 pankromatik banttır, NDVI'da kullanılmaz. Landsat 5 / 7 kullanırsan kırmızı B3, yakın kızılötesi B4."},
      {t: "ArcGIS Pro'da haritaya ekle", s: "<b>Map</b> sekmesi > <b>Add Data</b> > adı <b>..._SR_B4.TIF</b> ve <b>..._SR_B5.TIF</b> ile biten dosyaları seç > OK. Ya da Catalog panelinden dosyaları haritaya sürükle.", h: "Sahne yaklaşık 185 x 180 km; istersen Clip Raster ile çalışma alanına kes. Hücre boyutu 30 x 30 m olmalı."},
      {t: "Raster Calculator'ı aç", s: "<b>Analysis</b> sekmesi > <b>Tools</b>. Açılan Geoprocessing panelinde <b>Raster Calculator</b> yazıp ara. Ya da Toolboxes > <b>Spatial Analyst Tools</b> > <b>Map Algebra</b> > <b>Raster Calculator</b>."},
      {t: "NDVI hesapla", s: "Level-2 verisinde yansıma = DN x 0,0000275 - 0,2; katsayıyı formüle koy. Aşağıdakini yapıştır, katman adlarını kendi adlarınla değiştir. <b>Output raster</b>: ndvi > <b>Run</b>.", kopya: ['("SR_B5" * 0.0000275 - 0.2 - ("SR_B4" * 0.0000275 - 0.2)) / ("SR_B5" * 0.0000275 - 0.2 + "SR_B4" * 0.0000275 - 0.2)'], uyari: "-0,2 oranda birbirini götürmez; katsayıyı atlarsan NDVI bozulur.", h: "Katman adları uzunsa (LC09_L2SP_..._SR_B5) Rasters listesinden çift tıklayarak eklemek daha kolay."}
    ]}
  ],
  sonra: [
    {t: "NDVI > 0,3 alanını ayır: Con aracı", s: "Spatial Analyst Tools > Conditional > <b>Con</b>:", kv: [["Input conditional raster", "ndvi"], ["Expression", "Value > 0.3"], ["Input true raster or constant value", "1"], ["Input false raster or constant value", "0"], ["Output raster", "ndvi_03"]], kopya: ["Value > 0.3"], h: "Expression'da alan Value, operatör is greater than, değer 0.3; ya da SQL moduna geçip ifadeyi yapıştır. Raster Calculator ile aynı iş: Con(\"ndvi\" > 0.3, 1, 0).", uyari: "Soru 0,3'ten BÜYÜK alanı istiyor. Value < 0.3 yazma."},
    {t: "Count değerini oku", s: "ndvi_03'e sağ tık > <b>Attribute Table</b>. <b>Value = 1</b> satırındaki <b>Count</b>, 0,3'ten büyük hücre sayısıdır. Value = 0 satırı 0,3 ve altıdır.", h: "False değerini boş bırakırsan 0,3 ve altı NoData olur, tabloda sadece Value = 1 satırı kalır; sonuç aynıdır.", uyari: "Count km² değil, hücre sayısıdır. Milyonlarca km² gibi bir sonuç görürsen çevirmeyi unutmuşsundur."},
    {t: "Hücre boyutunu öğren", s: "NDVI katmanına sağ tık > <b>Properties</b> > <b>Source</b> > Raster Information > <b>Cell Size X</b> ve <b>Cell Size Y</b>. Aynı yerde Spatial Reference'ın metre cinsinden bir UTM sistemi olduğunu kontrol et (Sentinel-2 için EPSG:32635).", kv: [["Sentinel-2", "10 x 10 m, 1 hücre = 100 m²"], ["Landsat", "30 x 30 m, 1 hücre = 900 m²"]], uyari: "Hücre boyutu 0,0001 gibi çok küçük bir sayıysa raster derece cinsinden (EPSG:4326). Bu durumda Count x hücre alanı hesabı yanlış olur; önce Project Raster ile UTM'ye çevir."},
    {t: "km²'yi ArcGIS'te hesapla", s: "Mantık: <b>km² = Count x hücre alanı (m²) / 1.000.000</b> (1 km² = 1.000.000 m²).<br>ndvi_03'ün Attribute Table'ında <b>Add Field</b>: Field Name <b>alan_km2</b>, Data Type <b>Double</b>. Sonra alan_km2 sütununa sağ tık > <b>Calculate Field</b> (Python):", kopya: ["!Count! * 100 / 1000000", "!Count! * 900 / 1000000"], h: "İlk ifade Sentinel-2 (10 m), ikincisi Landsat (30 m) için. Cevap, Value = 1 satırındaki alan_km2 değeridir. Örnek: Landsat'ta Count = 3.519.476 ise 3.519.476 x 900 / 1.000.000 = 3.167,53 km².", uyari: "Alanı Long / Short seçersen sonuç tam sayıya yuvarlanır; Double seç."},
    {t: "cevap.txt'ye yaz", s: "Sonucu iki ondalıkla yaz, birimi belirt. Aşağıdaki hesaplayıcıyla da kontrol edebilirsin.", kopya: ["NDVI > 0,3 alanı: ___ km²"], h: "Sentinel-2 ile 10 x 10 km kutuda sonuç 0 ile 100 km² arasında olmak zorunda. Bir Landsat sahnesi yaklaşık 185 x 180 km (~33.000 km²)."}
  ]
},
{
  n: 9, ad: "İl bazında fay istatistiği", by: "BY.9", kritik: false, dk: 15, klasor: "soru09_istatistik",
  dosyalar: ["il_sinirlari.shp", "faylar.shp"],
  soru: `il_sinirlari.shp ve faylar.shp dosyalarını açınız. Her il için:
  - ilin içinden geçen fay sayısını,
  - il sınırları içinde kalan toplam fay uzunluğunu (km)
hesaplayınız. Sonuç tablosunu fay sayısına göre büyükten küçüğe sıralı şekilde cevap.xlsx adıyla kaydediniz.

Not: faylar.shp'deki uzunluk_km alanı fayın TAMAMININ uzunluğudur; il içinde kalan uzunluk için bu alanı toplamayınız, geometriden hesaplatınız.`,
  adimlar: [
    {t: "Summarize Within", s: "Analysis > <b>Summarize Within</b>", kv: [["Input Polygons", "il_sinirlari"], ["Input Summary Features", "faylar"], ["Keep all input polygons", "işaretli"], ["Add shape summary attributes", "işaretli"], ["Shape Unit", "Kilometers"]], h: "Araç her ile düşen fay sayısını ve il içinde kalan fay uzunluğunu (kırparak) hesaplar.", uyari: "Keep all input polygons işaretli değilse fayı olmayan 12 il tablodan düşer."},
    {t: "Sırala: Sort aracı", s: "Sort, tabloyu seçtiğin alana göre sıralayıp <b>yeni bir katman</b> olarak kaydeder. Sütun başlığına tıklayarak sıralamak sadece görünümü değiştirir, dosyaya yansımaz; cevap.xlsx sıralı olsun diye Sort kullanıyoruz.<br>Data Management Tools > General > <b>Sort</b>:", kv: [["Input Dataset", "il_sinirlari_SummarizeWithin"], ["Output Dataset", "il_sinirlari_SummarizeWithin_Sort"], ["Sort Field, 1. satır", "fay sayısı alanı · Descending"], ["Sort Field, 2. satır", "fay uzunluğu alanı · Descending"]], h: "Sort Method listesi boş görünür; önce Sort Field'da alan seç, sonra Ascending / Descending çıkar. İlk satırı doldurunca altına yeni satır açılır. Kars ve Çanakkale 16'şar fayla eşit; ikinci alan olmadan sıraları rastgele olabilir.", uyari: "Alan adlarını tahmin etme: Summarize Within çıktısının Attribute Table'ını aç. Sayı alanı tam sayı içerir (takma adı \"Count of Lines\" gibi), uzunluk alanı ondalıklı km değerleri içerir (adında Length ve KILOMETERS geçer)."},
    {t: "Excel'e aktar", s: "Conversion > <b>Table To Excel</b>: Input Table <b>il_sinirlari_SummarizeWithin_Sort</b> (Sort'un çıktısı, sıralanmamış olan değil) > Output <b>cevap.xlsx</b>", h: "Gereksiz alanları önceden silebilir ya da Excel'de gizleyebilirsin."}
  ],
  kontroller: [
    {soru: "En çok fay geçen il", tip: "metin", dogru: ["Kars", "Çanakkale"], yer: "il adı", ok: "Doğru. Kars ve Çanakkale 16'şar fayla eşit; uzunluğa göre Kars önde.", ipucu: "Sort sonrası ilk satıra bak."},
    {soru: "Kars'tan geçen fay sayısı", tip: "sayi", dogru: [16]},
    {soru: "Kars sınırları içindeki fay uzunluğu", tip: "sayi", dogru: [331.8], tol: 3.5, birim: "km", ipucu: "uzunluk_km alanını toplama; Summarize Within'in hesapladığı uzunluk alanına bak (Shape Unit Kilometers)."},
    {soru: "Hiç fay geçmeyen il sayısı", tip: "sayi", dogru: [12], ipucu: "Keep all input polygons işaretli değilse bu iller tablodan düşer."}
  ]
},
{
  n: 10, ad: "A4 harita paftası", by: "BY.10", kritik: false, dk: 15, klasor: null, veriNot: "Bu soru Soru 3'te hazırladığın istatistik katmanını kullanır; ayrı veri yok.",
  dosyalar: [],
  soru: `Soru 3'te oluşturduğunuz nüfus değişim endeksi tematik haritasını A4 yatay bir paftaya yerleştiriniz. Paftada şunlar bulunmalıdır:
  - Başlık: "Türkiye'de İllere Göre Nüfus Değişimi (2023-2025)"
  - Lejant (katman adı anlamlı olmalı: "Nüfus değişim endeksi (2023=100)")
  - Kuzey oku
  - Ölçek çubuğu (kilometre)
  - Koordinat ızgarası (Graticule)
  - Kaynak notu: "Kaynak: TÜİK ADNKS 2023 ve 2025, geoBoundaries"
Paftayı 300 dpi PDF olarak cevap.pdf adıyla kaydediniz.

Veri: soru03_tematik klasöründeki istatistik.shp (Soru 3 çıktın).`,
  adimlar: [
    {t: "Katman adını düzelt", s: "Contents panelinde istatistik katmanının adına tıkla (F2) ve yeniden adlandır:", kopya: ["Nüfus değişim endeksi (2023=100)"], h: "Lejant katman adını gösterir; adı burada değiştir."},
    {t: "Projeksiyonu ayarla (öneri)", s: "Map Properties > Coordinate Systems > projeksiyonlu bir sistem seç (ör. Europe Lambert Conformal Conic).", h: "WGS 84 derece sisteminde ölçek çubuğu enleme göre değişir; projeksiyonlu sistemde km ölçeği daha doğru olur."},
    {t: "Pafta oluştur", s: "Insert > <b>New Layout</b> > ISO - A4 Landscape. Insert > <b>Map Frame</b> ile haritayı yerleştir."},
    {t: "Öğeleri ekle", s: "Insert sekmesinden: <b>Text</b> (başlık), <b>Legend</b>, <b>North Arrow</b>, <b>Scale Bar</b> (Metric, birim Kilometers), <b>Grid > Graticule</b>, Text (kaynak notu).", kopya: ["Türkiye'de İllere Göre Nüfus Değişimi (2023-2025)", "Kaynak: TÜİK ADNKS 2023 ve 2025, geoBoundaries"]},
    {t: "300 dpi PDF", s: "Share > <b>Export Layout</b> > File Type PDF, Resolution <b>300 DPI</b> > <b>cevap.pdf</b>"}
  ],
  gorsel: true,
  liste: ["Sayfa A4 yatay", "Başlık metni birebir", "Lejant anlamlı adla ve 7 sınıfla", "Kuzey oku", "Ölçek çubuğu kilometre", "Koordinat ızgarası (graticule)", "Kaynak notu", "300 dpi PDF, adı cevap.pdf", "Hiçbir öğe sayfa kenarından taşmıyor"]
}
]
};
