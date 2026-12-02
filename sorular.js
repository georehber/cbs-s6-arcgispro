/* CBS Uzmani (Seviye 6) ArcGIS Pro deneme - soru, adim, cevap ve duzeltme verisi */
window.KOK = "veri/CBS_S6_ArcGISPro_deneme_veri/";
window.SINAV = {ad: "CBS Uzmanı (Seviye 6) ArcGIS Pro Uygulama Denemesi", dk: 150, gecme: 8};

window.SORULAR = [
{
  n: 1, ad: "Fay etki alanı ve komşu iller", by: "BY.6 / BY.7", kritik: true, dk: 15, klasor: "soru01_fay",
  dosyalar: ["il_sinirlari.shp", "faylar.shp"],
  soru: `Kullanmayı tercih ettiğiniz CBS yazılımında il_sinirlari.shp ile faylar.shp dosyalarını açınız. Fayların etki alanının 25 km olduğu bilinmektedir. Bu bilgi doğrultusunda faylardan etkilenmeyen illeri ve bu illerin komşularını bularak seçimi cevap.shp ismiyle kayıt ediniz.

Koordinat sistemi: WGS 1984 (EPSG:4326) - derece cinsinden!`,
  adimlar: [
    {t: "Verileri aç", s: "Map sekmesi > Add Data ile <b>il_sinirlari.shp</b> ve <b>faylar.shp</b> dosyalarını ekle.", h: "Katmana sağ tık > Properties > Source: koordinat sistemi GCS WGS 1984, birim derece."},
    {t: "25 km içindeki illeri seç", s: "Map > <b>Select By Location</b>", kv: [["Input Features", "il_sinirlari"], ["Relationship", "Within a distance geodesic"], ["Selecting Features", "faylar"], ["Search Distance", "25 Kilometers"]], h: "Sonuç: 77 il seçilir.", uyari: "Veri derece cinsinden. Mesafeyi mutlaka Kilometers olarak gir, 25 derece değil."},
    {t: "Seçimi tersine çevir", s: "il_sinirlari öznitelik tablosunu aç > <b>Switch</b> (Seçimi değiştir).", h: "Sonuç: 4 il kalır. Bunlar faylardan etkilenmeyen illerdir."},
    {t: "Komşuları ekle", s: "Tekrar <b>Select By Location</b>", kv: [["Input Features", "il_sinirlari"], ["Relationship", "Intersect"], ["Selecting Features", "il_sinirlari (seçili 4 il)"], ["Selection type", "New selection"]], h: "Seçim kaynağı katmanda seçim varsa sadece seçili 4 il kullanılır. Sonuç: 16 il (4 il + 12 komşu). Sadece kenar komşuluğu istersen Relationship = Share a line segment with: 14 il."},
    {t: "cevap.shp olarak kaydet", s: "il_sinirlari katmanına sağ tık > Data > <b>Export Features</b> > Output: <b>cevap.shp</b>", h: "Export Features sadece seçili kayıtları dışa aktarır. Kayıt sayısını kontrol et: 16 (ya da 14)."}
  ],
  kontrol: {soru: "cevap.shp kaç kayıt içeriyor?", dogru: [16, 14], ok: {16: "Doğru: Intersect ile 16 il (köşe temasları dahil).", 14: "Doğru: Share a line segment with ile 14 il (sadece kenar komşuları)."}, yanlis: "Beklenen 16 (Intersect) ya da 14 (kenar komşuluğu). 77 ya da 4 ise bir adım eksik kalmış olabilir."},
  duzeltme: [
    "Anahtar doğrulandı: 4 etkilenmeyen il ve 16 / 14 il bağımsız hesapla birebir aynı çıktı.",
    "Eklendi: Buffer gerektirmeyen hızlı yol (Within a distance geodesic + Switch). Buffer yolu da aşağıda.",
    "Eklendi: 16 kayıtlık listenin 4 etkilenmeyen ilin kendisini de içerdiği açıkça yazıldı (4 + 12 komşu)."
  ]
},
{
  n: 2, ad: "WMS servisinden katman ekleme", by: "BY.8", kritik: true, dk: 10, klasor: "soru02_wms",
  dosyalar: [],
  ek: true,
  soru: `Kullanmayı tercih ettiğiniz CBS yazılımında aşağıdaki OGC WMS servisi içerisinde yer alan tüm katmanları haritaya ekleyiniz.

  https://tucbs-public-api.csb.gov.tr/trk_hgk_idari_sinir_wms

Servis katmanlarını haritaya ekledikten sonra tüm veri ekranda gözükecek şekilde ekran görüntüsünü alarak cevap.jpg adıyla kaydediniz.

Not: Bu soru için veri dosyası yoktur; internet bağlantısı gerekir.`,
  adimlar: [
    {t: "WMS bağlantısı oluştur", s: "Insert sekmesi > Connections > Server > <b>New WMS Server</b>. Server URL alanına adresi yapıştır. Sorudaki adres şu an boş olduğu için pratikte alttaki İzmir-Manisa adresini kullan.", kopya: ["https://tucbs-public-api.csb.gov.tr/csb_cdp_im_wms", "https://tucbs-public-api.csb.gov.tr/trk_hgk_idari_sinir_wms"], h: "İlki çalışan İzmir-Manisa Çevre Düzeni Planı servisi, ikincisi sorudaki (boş) adres. Sınavda soruda hangi adres verilirse onu yapıştır.", uyari: "Server URL alanına adresi soru işareti ve parametre olmadan yapıştır; GetCapabilities isteğini ArcGIS kendisi ekler."},
    {t: "Tüm katmanları ekle", s: "Catalog paneli > Servers > oluşan .wms bağlantısını aç. En üstteki servis düğümünü haritaya sürükle.", h: "Üst düğümü eklemek tüm alt katmanları tek seferde getirir. İzmir-Manisa servisinde PLAN grubu altında Alansal, Çizgisel ve Noktasal Kararlar ile Sınırlar alt grupları, toplam 30'dan fazla katman var.", uyari: "Contents panelinde tüm alt katmanların kutucuğu işaretli olmalı."},
    {t: "Görünürlüğü kontrol et", s: "Gri görünen katman varsa ölçek aralığı dışındasın. Servis katmanına sağ tık > <b>Zoom To Layer</b>, sonra ölçeği 1:1.000.000 civarına getir.", h: "İzmir-Manisa servisindeki bazı katmanlar (örneğin Diğer Arazi Kullanım Alanları, Enerji - Sulama, Özel Kanunlara Tabi Alanlar) sadece 1:2.834.821'den daha yakın ölçekte çizilir. Çok uzaktan bakınca boş görünür."},
    {t: "Görüntüyü kaydet", s: "Servisin kapsadığı alanın tamamı kadrajdayken Share > <b>Export Map</b> > File type JPEG > <b>cevap.jpg</b>", h: "Alternatif: Win + Shift + S ile ekran görüntüsü al ve JPG olarak kaydet."}
  ],
  liste: ["WMS bağlantısı hatasız açıldı", "Servisin tüm alt katmanları haritada ve işaretli", "Gri (çizilmeyen) katman kalmadı", "Servisin kapsadığı alanın tamamı kadrajda", "Dosya adı cevap.jpg ve JPG formatında"],
  duzeltme: [
    "Anahtar doğru, ancak sadece kontrol cümlesi vardı. Adım adım çözüm ve kontrol listesi eklendi.",
    "Sorudaki trk_hgk_idari_sinir_wms servisi boş: GetCapabilities yanıtında hiç katman yok (2 Aralık 2026 kontrolü). ArcGIS'te hiçbir şey görünmemesinin sebebi bu, kullanıcı hatası değil.", "Pratik için aynı Bakanlık sunucusundaki çalışan İzmir-Manisa Çevre Düzeni Planı WMS adresi eklendi; katmanların görüntü verdiği test edildi."
  ]
},
{
  n: 3, ad: "Nüfus değişim endeksi tematik haritası", by: "BY.4 + BY.10", kritik: true, dk: 15, klasor: "soru03_tematik",
  dosyalar: ["istatistik.shp"],
  soru: `istatistik.shp dosyasını tercih ettiğiniz CBS yazılımında açınız. Açmış olduğunuz dosyanın öznitelik tablosunda yer alan illere ait 2025 nüfusunu (nufus_2025) 2023 nüfusuna (nufus_2023) oranlayarak nüfus değişim endeksini hesaplayınız (endeks = nufus_2025 / nufus_2023 x 100) ve "endeks" adlı yeni bir alanda saklayınız. Bu alana göre eşit sınıf aralıklı (Equal Interval) 7 sınıftan oluşan bir tematik harita oluşturunuz.

Veri:
- nufus_2023: TÜİK ADNKS 2023 (81 il toplamı 85.372.377)
- nufus_2025: TÜİK ADNKS 2025 (81 il toplamı 86.092.168)
- Sınırlar: geoBoundaries gbOpen TUR ADM1 - WGS84 (EPSG:4326)`,
  adimlar: [
    {t: "Katmanı aç, tabloyu incele", s: "<b>istatistik.shp</b> ekle, öznitelik tablosunu aç.", uyari: "Tabloda zaten boş bir \"endekd\" alanı var (harf hatalı tuzak alan). Onu kullanma; adı tam \"endeks\" olan yeni alan aç."},
    {t: "Alan ekle", s: "Tabloda <b>Add Field</b> (ya da Data Management > Add Field)", kv: [["Field Name", "endeks"], ["Field Type", "Double"]], h: "Long / Short seçersen tüm değerler 100 gibi tam sayıya yuvarlanır.", kopya: ["endeks"]},
    {t: "Endeksi hesapla", s: "endeks sütununa sağ tık > <b>Calculate Field</b> (Python 3):", kopya: ["!nufus_2025! / !nufus_2023! * 100"], h: "Kontrol: İstanbul 100.63, Hatay 102.13, Malatya 101.77."},
    {t: "Tematik harita", s: "Katmana sağ tık > Symbology > <b>Graduated Colors</b>", kv: [["Field", "endeks"], ["Method", "Equal Interval"], ["Classes", "7"]], h: "Sınıf sınırları 93.45 ile 103.55 arasında yaklaşık 1.44 genişliğinde olmalı."},
    {t: "Kontrol et", s: "Symbology panelindeki Histogram / Classes sekmesinden il sayılarını cevap anahtarıyla karşılaştır: 1, 4, 9, 16, 20, 19, 12.", h: "Bu harita Soru 10'da paftada kullanılacak; projeyi kaydet."}
  ],
  kontrol: {soru: "Bir ilin adını yaz, endeksini ve sınıfını göstereyim", tip: "il"},
  duzeltme: [
    "Anahtar doğrulandı: aralık 93.45 - 103.55, 7 sınıfın il sayıları (1, 4, 9, 16, 20, 19, 12) ve kontrol değerleri aynı çıktı.",
    "Eksik tamamlandı: anahtarda Sınıf 3-7'deki iller yazmıyordu. Tüm 81 il sınıflarıyla birlikte eklendi.",
    "Eklendi: veride hazır duran boş \"endekd\" alanı uyarısı (yazım hatalı alan; kullanılırsa soru yanlış sayılır).",
    "Doğrulandı: il toplamları 85.372.377 ve 86.092.168, TÜİK toplamlarıyla aynı."
  ]
},
{
  n: 4, ad: "Koordinattan nokta üretme ve dönüşüm", by: "BY.2 + BY.3", kritik: true, dk: 15, klasor: "soru04_koordinat",
  dosyalar: ["noktalar.xlsx"],
  soru: `noktalar.xlsx dosyasında bazı yerleşim merkezlerinin TUREF / TM30 (EPSG:5254, 3 derecelik dilim, DOM 30°) koordinatları verilmiştir. Türk jeodezi notasyonu kullanılmıştır:  Y_saga = doğu (sağa) değeri,  X_yukari = kuzey (yukarı) değeri.

a) Noktaları haritada oluşturunuz.
b) Noktaları WGS 1984 (EPSG:4326) coğrafi koordinat sistemine dönüştürerek cevap.shp adıyla kaydediniz.`,
  adimlar: [
    {t: "Excel'i ekle", s: "Add Data > noktalar.xlsx içindeki sayfayı (ör. Sheet1$) haritaya ekle.", h: "Tabloda 14 satır olmalı."},
    {t: "Noktaları oluştur", s: "Data Management > <b>XY Table To Point</b>", kv: [["X Field", "Y_saga"], ["Y Field", "X_yukari"], ["Coordinate System", "TUREF TM30 (5254)"]], kopya: ["5254"], uyari: "Türk notasyonunda Y doğu değeridir. ArcGIS'in X alanına Y_saga, Y alanına X_yukari girilir. Ters girersen noktalar Türkiye dışına düşer."},
    {t: "WGS 84'e dönüştür", s: "Data Management > <b>Project</b>", kv: [["Input", "XY Table To Point çıktısı"], ["Output", "cevap.shp"], ["Output Coordinate System", "GCS WGS 1984 (4326)"]], kopya: ["4326"], h: "TUREF ile WGS 84 arasındaki fark metre altıdır; ArcGIS dönüşüm önermezse boş bırakabilirsin.", uyari: "Define Projection kullanma: sadece etiket değiştirir, koordinatları dönüştürmez."},
    {t: "Sonucu doğrula", s: "Data Management > <b>Add XY Coordinates</b> ile cevap.shp'ye POINT_X / POINT_Y ekle ve tablodaki değerlerle karşılaştır.", h: "Örnek: N10 Istanbul boylam 28.97428, enlem 41.01760."}
  ],
  kontrol: {soru: "N10 Istanbul için bulduğun boylamı yaz", tip: "sayi", dogru: [28.97428], tol: 0.0001, ok: "Doğru: 28.97428 (enlem 41.01760).", yanlis: "Beklenen boylam 28.97428. Çok farklıysa X / Y alanları ters girilmiş olabilir."},
  duzeltme: [
    "Anahtar doğrulandı: 14 noktanın tamamı bağımsız dönüşümle aynı çıktı.",
    "Küçük düzeltme: Afyon enlemi 38.75039 değil 38.75038, Burdur boylamı 30.28334 değil 30.28333 (5. ondalıkta yuvarlama farkı, yaklaşık 1 m). İki değer de doğru kabul edilir.",
    "Eklendi: XY Table To Point alan eşlemesi (X Field = Y_saga) ve X / Y ters girilirse noktaların nereye düştüğü."
  ]
},
{
  n: 5, ad: "Topolojik hata (çakışma) kontrolü", by: "BY.3", kritik: true, dk: 15, klasor: "soru05_topoloji",
  dosyalar: ["ilceler.shp"],
  soru: `ilceler.shp dosyası İzmir'in 30 ilçesini içermektedir (TUREF / TM27, EPSG:5253). Sayısallaştırma sırasında bazı ilçe poligonları komşu ilçenin içine taşmıştır.

a) Birbiriyle çakışan (overlap) ilçe poligonlarını tespit ediniz.
b) Hata sayısını ve çakışan ilçe çiftlerini cevap.txt dosyasına yazınız.

İpucu: Topology için Standard/Advanced lisans gerekir. Basic lisansla da çözülebilir.`,
  adimlar: [
    {t: "Katmanı aç", s: "<b>ilceler.shp</b> ekle. Koordinat sistemi TUREF TM27 (metre), 30 kayıt."},
    {t: "Yöntem 1: Count Overlapping Features", s: "Analysis > Tools > <b>Count Overlapping Features</b> (Basic lisansta var).", kv: [["Input Features", "ilceler"], ["Output Feature Class", "ilceler_cakisma"], ["Minimum Overlap Count", "2"], ["Output Overlap Table", "ilceler_cakisma_tablo"]], h: "Çıktıda 4 poligon olmalı, hepsinde COUNT_ = 2. Overlap tablosunda her çakışma için 2 satır var: ORIG_OID hangi ilçelerin çakıştığını söyler.", uyari: "Çakışmalar 12-16 ha, yani çok küçük. Çıktıyı kırmızı yap, sağ tık > Zoom To Layer ile tek tek bak."},
    {t: "İlçe adlarını bul", s: "Select By Location: Input Features <b>ilceler</b>, Relationship <b>Contains</b>, Selecting Features <b>ilceler_cakisma</b>. 8 ilçe seçilmeli. Çiftleri haritada çakışma alanına tıklayarak eşleştir.", h: "Contains kullan: Intersect seçersen çakışmaya kenardan değen komşular da seçilir."},
    {t: "Yöntem 2: İki girdili Intersect", s: "Önce kopya al: ilceler'e sağ tık > Data > <b>Export Features</b> > ilceler_kopya. Sonra Analysis > <b>Intersect</b>, Input Features'a <b>ilceler</b> ve <b>ilceler_kopya</b> (iki satır). Çıktı tablosunda Select By Attributes:", kopya: ["ilce_adi <> ilce_adi_1"], h: "Çıktıda iki ad alanı yan yana gelir (ikincisi genelde ilce_adi_1 olur, tabloda adını kontrol et). Adı farklı olan 8 satır kalır: her çakışma iki kez yazılır (A-B ve B-A), yani 4 çakışma.", uyari: "Input Features'a ilceler'i tek başına verme. Tek girdide ArcGIS çakışmaları üretmeyebilir; Esri belgesi bu durumu tanımlamıyor."},
    {t: "Standard / Advanced: Topology", s: "File geodatabase > Feature Dataset (EPSG:5253) > ilceler'i içe aktar > New Topology > kural <b>Must Not Overlap (Area)</b> > Validate > <b>Error Inspector</b>.", h: "Error Inspector 4 hata göstermeli."},
    {t: "cevap.txt yaz", s: "Not defterinde aşağıdaki gibi kaydet:", kopya: ["Hata sayısı: 4\nBergama - Kınık\nBornova - Kemalpaşa\nSeferihisar - Urla\nTire - Ödemiş"]}
  ],
  kontrol: {soru: "Kaç çakışma (hata) buldun?", tip: "sayi", dogru: [4], ok: "Doğru: 4 çakışma.", yanlis: "Beklenen 4. 8 bulduysan iki girdili Intersect her çakışmayı iki kez (A-B, B-A) yazdığı içindir; 8 / 2 = 4."},
  duzeltme: [
    "Anahtar doğrulandı: 4 çakışma çifti ve alanları (15.4, 14.2, 12.5, 14.7 ha) bağımsız hesapla aynı.",
    "Düzeltme: tek girdili Intersect (Input Features'ta sadece ilceler) güvenilir değil; ArcGIS Pro'da denendiğinde çakışma gelmedi ve Esri belgesi tek girdi davranışını tanımlamıyor. Yerine Basic lisansta çalışan Count Overlapping Features (Minimum Overlap Count = 2) ve iki girdili Intersect (ilceler + kopyası, ilce_adi <> ilce_adi_1) eklendi. İkinci yöntem Python ile denendi: 8 satır = 4 çakışma.",
    "Eklendi: çakışan ilçeleri seçmek için Contains ilişkisi (Intersect seçilirse fazla ilçe gelir) ve hazır cevap.txt metni."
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
    {t: "Kaydet ve koordinat sistemini kontrol et", s: "Ribbon'da <b>Save</b>. Spatial Reference bölümünde WGS 1984 / 4326 göründüğünü kontrol et.", h: "Bu bilgi shapefile'dan otomatik gelir, elle yazma."},
    {t: "ISO 19139 olarak dışa aktar", s: "Catalog'da yerlesimler.shp seçiliyken (ya da metadata görünümü açıkken) ribbon'daki Metadata sekmesi > <b>Export</b> > Type: ISO 19139 Metadata Implementation Specification > <b>cevap.xml</b>", h: "Dosyayı not defteriyle aç. Kök eleman MD_Metadata ve isotc211.org/2005/gmd namespace'i olmalı; etiketlerin gmd: önekiyle yazılması şart değil, varsayılan namespace de geçerli. referenceSystemInfo bölümünde 4326 geçmiyorsa koordinat sistemi gelmemiştir: büyük ihtimalle katmanın kendi metadata'sı dışa aktarılmıştır. Catalog'daki yerlesimler.shp'den yeniden dışa aktar."}
  ],
  alanlar: [["Title", "Türkiye Yerleşim Merkezleri"], ["Tags", "yerleşim, nüfus, Türkiye, CBS"], ["Summary", "Türkiye'deki il merkezleri ve büyük yerleşimlerin nokta verisi"], ["Description", "83 yerleşim; nüfus alanı yerleşimin metropol nüfus tahminidir."], ["Credits", "Natural Earth 10m Populated Places"], ["Use Limitations", "Eğitim amaçlıdır, resmi kullanıma uygun değildir."]],
  liste: ["Başlık, etiketler, özet, açıklama cevap.xml'de var", "Kaynak (Credits) ve kullanım kısıtı metinleri var", "GeoRehber iletişim bölümünde (gmd:CI_ResponsibleParty)", "Koordinat sistemi var: referenceSystemInfo içinde 4326 / WGS 1984 geçiyor", "Kök eleman MD_Metadata, namespace isotc211.org/2005/gmd (ISO 19139)", "Dosya adı cevap.xml"],
  duzeltme: [
    "Anahtar doğru, sadece kontrol listesi vardı. Adım adım çözüm, kopyalanabilir alanlar ve işaretlenebilir kontrol listesi eklendi.",
    "Düzeltme: kontrol listesindeki \"etiketler gmd: ile başlamalı\" maddesi yanlıştı. ArcGIS Pro ISO 19139 dışa aktarımında gmd'yi varsayılan namespace yapar, etiketler öneksiz yazılır ve bu geçerlidir.",
    "Eklendi: Edit Metadata'nın Contents'teki katmandan değil Catalog'daki shapefile'dan açılması gerektiği; katmandan açınca çıkan \"The layer is accessing the data source's metadata\" uyarısının çözümü.",
    "Doğrulandı: katmanda gerçekten 83 yerleşim var (69 il merkezi, 13 yerleşim, 1 başkent); açıklama metni veriyle uyumlu."
  ]
},
{
  n: 7, ad: "Öznitelik + konum ile birleşik sorgu", by: "BY.6", kritik: true, dk: 15, klasor: "soru07_sorgu",
  dosyalar: ["yerlesimler.shp", "yollar.shp"],
  soru: `yerlesimler.shp ve yollar.shp dosyalarını açınız.
Ana yollara (yol_tipi = 'Ana yol') 15 km mesafe içinde bulunan ve nüfusu 500.000'den büyük olan yerleşimleri seçerek cevap.shp adıyla kaydediniz.

Koordinat sistemi: WGS 1984 (derece) - mesafeyi metre/kilometre olarak giriniz.`,
  adimlar: [
    {t: "Ana yolları seç", s: "yollar katmanı > <b>Select By Attributes</b>:", kopya: ["yol_tipi = 'Ana yol'"], h: "Sonuç: 105 yol parçası. Değer büyük / küçük harf ve boşluk dahil birebir 'Ana yol'."},
    {t: "Büyük yerleşimleri seç", s: "yerlesimler katmanı > <b>Select By Attributes</b>:", kopya: ["nufus > 500000"], h: "Sonuç: 15 yerleşim. Veride nüfusu tam 500.000 olan yok, > ile >= aynı sonucu verir."},
    {t: "Mesafeyle daralt", s: "<b>Select By Location</b>", kv: [["Input Features", "yerlesimler"], ["Relationship", "Within a distance geodesic"], ["Selecting Features", "yollar (seçili 105 ana yol)"], ["Search Distance", "15 Kilometers"], ["Selection type", "Select subset from the current selection"]], uyari: "Selection type'ı New selection bırakırsan nüfus filtresi kaybolur."},
    {t: "cevap.shp olarak kaydet", s: "yerlesimler > Data > <b>Export Features</b> > <b>cevap.shp</b>", h: "Beklenen kayıt sayısı: 11."}
  ],
  kontrol: {soru: "cevap.shp kaç kayıt içeriyor?", tip: "sayi", dogru: [11], ok: "Doğru: 11 yerleşim.", yanlis: "Beklenen 11. 15 ise mesafe filtresi, 40'tan fazla ise nüfus filtresi uygulanmamış olabilir."},
  duzeltme: [
    "Anahtar doğrulandı: 15 aday, 11 seçilen ve 4 elenen yerleşimin mesafeleri bağımsız hesapla aynı.",
    "Eklendi: veride nüfusu tam 500.000 olan kayıt yok (> ile >= farkı sonucu değiştirmez).",
    "Eklendi: mesafe ve nüfus eşiğini değiştirip sonucun nasıl değiştiğini gösteren etkileşimli harita."
  ]
},
{
  n: 8, ad: "NDVI analizi (Sentinel-2)", by: "BY.4 + BY.7", kritik: true, dk: 15, klasor: "soru08_ndvi",
  dosyalar: [],
  soru: `Sentinel-2 L2A görüntüsünün B04 (kırmızı) ve B08 (yakın kızılötesi) bantlarını (10 m) kullanarak NDVI hesaplayınız. NDVI > 0,3 olan alanın toplamını km² olarak cevap.txt dosyasına yazınız.

VERİYİ KENDİN İNDİR:
1. https://browser.dataspace.copernicus.eu adresine giriş yap (ücretsiz hesap).
2. Alan: Manisa - Gediz Ovası (Salihli-Turgutlu arası) gibi tarım+yerleşim karışık bir bölge seç. Yaklaşık 10 km x 10 km'lik bir kutu çiz.
3. Tarih: Mayıs 2026, bulut oranı < %10, Sentinel-2 L2A.
4. Download / Analytical: B04 ve B08, GeoTIFF, 32 bit float değil "16 bit" veya "Raw", 10 m çözünürlük, UTM 35N (EPSG:32635).`,
  adimlar: [
    {t: "Veriyi indir ve aç", s: "Copernicus Browser'dan B04 ve B08'i indir, ikisini de haritaya ekle.", kopya: ["https://browser.dataspace.copernicus.eu"], h: "Properties > Source: EPSG:32635, hücre boyutu 10 x 10 m olmalı."},
    {t: "Değer aralığını kontrol et", s: "Bantların değerleri yaklaşık 0 - 10000 arasında olmalı (yansıma x 10000).", uyari: "Görüntüyü .SAFE paketinden (jp2) aldıysan 2022 sonrası L2A ürünlerinde her banda +1000 ofset eklidir; o zaman aşağıdaki ofsetli formülü kullan. Copernicus Browser'ın Analytical indirmesi genelde bu ofseti zaten çıkarır."},
    {t: "NDVI hesapla", s: "Spatial Analyst > <b>Raster Calculator</b>:", kopya: ['(Float("B08") - Float("B04")) / (Float("B08") + Float("B04"))', '(Float("B08") - Float("B04")) / (Float("B08") + Float("B04") - 2000)'], h: "İlk ifade normal, ikincisi +1000 ofsetli veri için. Katman adlarını kendi katman adlarınla değiştir.", uyari: "Float unutulursa tam sayı bölmesi olur ve sonuç sadece 0 / 1 çıkar."},
    {t: "NDVI > 0,3 alanını ayır", s: "Raster Calculator:", kopya: ['Con("ndvi" > 0.3, 1)'], h: "Sonuç rasterın öznitelik tablosundaki Count değeri, 0,3'ten büyük hücre sayısıdır."},
    {t: "km²'ye çevir ve yaz", s: "Alan = Count x 100 m² / 1.000.000. Aşağıdaki hesaplayıcıyı kullan, sonucu <b>cevap.txt</b>'ye yaz.", h: "10 x 10 km kutuda sonuç 0 ile 100 km² arasında olmak zorunda."}
  ],
  duzeltme: [
    "Anahtar doğru (formül ve kontrol aralıkları).",
    "Eklendi: 2022 sonrası Sentinel-2 L2A verisindeki +1000 ofset uyarısı ve ofsetli NDVI formülü. Ofset gözden kaçarsa NDVI değerleri sistematik olarak düşük çıkar.",
    "Eklendi: Float'ın her banda ayrı uygulandığı güvenli Raster Calculator ifadesi ve hücre sayısından km² hesaplayıcı."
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
    {t: "Sırala", s: "Data Management > <b>Sort</b>: önce sayım alanı Descending, eşitlik için ikinci alan uzunluk Descending.", h: "Kars ve Çanakkale 16 fayla eşit; ikinci sıralama alanı olmadan sıraları değişebilir."},
    {t: "Excel'e aktar", s: "Conversion > <b>Table To Excel</b> > <b>cevap.xlsx</b>", h: "Gereksiz alanları önceden silebilir ya da Excel'de gizleyebilirsin."}
  ],
  kontrol: {soru: "Bir ilin adını yaz, fay sayısını ve uzunluğunu göstereyim", tip: "il9"},
  duzeltme: [
    "Anahtar doğrulandı: 81 ilin fay sayıları ve il içi uzunlukları bağımsız hesapla 0,1 km farkla aynı çıktı.",
    "Açıklama eklendi: 164 fay parçası vardır ama iller arası sayıların toplamı 164'ten büyüktür, çünkü iki ilden geçen bir fay iki ilde de sayılır.",
    "Eklendi: eşit fay sayısında (Kars / Çanakkale) sıranın değişmemesi için ikinci sıralama alanı önerisi ve 81 ilin tamamı."
  ]
},
{
  n: 10, ad: "A4 harita paftası", by: "BY.10", kritik: false, dk: 15, klasor: "soru10_pafta",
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
  liste: ["Sayfa A4 yatay", "Başlık metni birebir", "Lejant anlamlı adla ve 7 sınıfla", "Kuzey oku", "Ölçek çubuğu kilometre", "Koordinat ızgarası (graticule)", "Kaynak notu", "300 dpi PDF, adı cevap.pdf", "Hiçbir öğe sayfa kenarından taşmıyor"],
  duzeltme: [
    "Anahtar doğru, sadece kontrol listesi vardı. Adım adım çözüm, işaretlenebilir liste ve pafta yerleşim taslağı eklendi.",
    "Eklendi: WGS 84 derece sisteminde ölçek çubuğunun yanıltıcı olacağı uyarısı ve projeksiyonlu sistem önerisi."
  ]
}
];
