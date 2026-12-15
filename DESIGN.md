# FLOW · Tasarım dili

## 15 Aralık 2026 · Liquid 10
Akıntı okları, mor geçit işaretleri ve sıra bekleyen hazne için soluk mor ağız kullanılır. Aktif hazne turkuazdır.

## 15 Aralık 2026 · Buhar geçitleri
Pembe prizmatik engellerin uçları parlar. Turkuaz oklar güvenli açıklıkları, aşağı bakan ok cam hazneyi gösterir.

## 15 Aralık 2026 · Hareketli damla
Damla hızla esner, ardından iz bırakır. Kristal yüzeyleri ilerleme oranında büyür. Üç nokta kaldırıldı.

## 15 Aralık 2026 · Kaydırarak dondurma
Kar tanesinde kademeli kristal, üç nokta ve sonraki yön oku görünür.

## 15 Aralık 2026 · Liquid ön testi
Liquid deneyinde mor kar tanesi donmayı, kehribar parça kırılacak camı, turkuaz elipsler buhar geçitlerini gösterir.

## 15 Aralık 2026 · Oyun içi cam testi
Cam kürelerde koyu çekirdek, renkli iç yansıma ve üst solda beyaz parlama kullanılır. Geçit çizgileri hedefleri, kılcal ışıklar malzemeyi gösterir.

## 15 Aralık 2026 · Menü önizlemesi
Altı modda aynı ekran için tek Manrope başlık ölçüsü ve 0,052 em harf aralığı kullanılır. Ana sahneler kare oranlı cam kompozisyonlardır. Hareketi azalt açıkken süzülme durur.

## 15 Aralık 2026 · Cam simgeler
İkinci Flowy monogramının sağ üstünde sıcak beyaz ışık noktası var. Ana menü ve mola ekranındaki cam simgeler mobile/glass.mjs kaynağını paylaşır. Seçili simge ince bir çerçeveyle ayrılır.

## 15 Aralık 2026 · Flowy simgesi ve TestFlight
Başlatıcı ve menü artık aynı ikinci monogramı kullanır. mobile/scripts/icon.mjs, Journey.jsx çizgisini gece moru zemine yerleştirir. Opak 1024 × 1024 RGB PNG kullanılır.

## 14 Aralık 2026 · Mobil 0.2.1 · Altı mod
Yeni beş seride sahneye doğrudan dokunulur. Üstte 10 ince bölüm işareti, ses ve mola bulunur. ECHO’da isteğe bağlı mikrofon ve hassasiyet vardır. Mola ekranında iki sıra bölüm seçici yer alır. POLAR yakalama ve MOMENTUM çarpışma anında kısa titreşim kullanır.

## 14 Aralık 2026 · Beş mod, 32 bölüm
LUMEN dört satırda beşer bölüm gösterir. Yeni taslaklarda mercan renkli hedef yayı, mavi manyetik alan ve nane yeşili ses dalgası bulunur. Her mod kendi ilerlemesini gösterir.

## 14 Aralık 2026 · Kesintisiz geçiş
Oyun alanının üstünde bölüm numarası, adı ve 3 birim kalınlığında parçalı ilerleme çizgisi yer alır. Önceki bölümün ödülü kısa süreliğine aynı satırda görünür.

## 14 Aralık 2026 · GRAVITY ilk taslak
Mobil LUMEN'de alttaki yatay çubuk yalnızca komut konumunu gösterir. Hedefi sahnedeki kristal, halka ve oklar anlatır. Sahnede yukarı kaydırma da çalışır. GRAVITY leylak gezegen, üç yörünge, altın yıldızlar, mercan yaylar ve hareket azaltılınca gizlenen ışık izi kullanır.

## 14 Aralık 2026 · Yolculuk · mobil test dalı
Mobil menü merkezinde LUMEN yıldızı ve 20 yörünge noktası var. Seçili bölüm altın, açık bölümler çerçeveli, kilitliler soluk. Dört sıra beşer bölüm taşır. Küçük ekranlarda harita kayar. Başlıktaki akışkan simge seçilen ikinci konseptin vektör yorumudur. Başlatıcı simgesi henüz değişmedi. Dikey parlaklık göstergesi sağda, ayarlardan sola taşınabilir. Giriş göreceli. Sahne boyunca kaydırma desteklenir, yüzde takibi gerekmez.

Sürüm 0.1.0. Tasarım değerlendirmesi için ilk aday.

## Ana ekran
Özel üç çizgili akış işareti ve FLOW sol üstte. Ses ve ayarlar sağda. Her oyun kendi hareketli nesnesiyle tanıtılır. Ortada başlık, tek satır amaç ve iki seçim bulunur. Alt sırada beş simge ve okunabilir isim yer alır. Oyun kartı yerine sahnenin kendisi alanı doldurur. Yatay kaydırma, oklar ve doğrudan seçim aynı sırayı izler.

## Görsel dil
- Zemin gece laciverti `#0D0D19`, ana yazı `#F9F8FF`, ikincil yazı `#BDBBCE`. Başlık ve kontroller yerel Manrope Bold, açıklamalar sistem yazı tipi. Lisans assets/OFL.txt içinde.
- LUMEN kehribar `#FFD29F`, GRAVITY leylak `#BDAAFF`, MOMENTUM mercan `#FF9E92`, POLAR buz mavisi `#91D7FF`, ECHO nane `#8CE6CF`.
- Sonraki oyunlara ayrılan renkler LIQUID turkuaz, THERMO kayısı, RIPPLE deniz mavisi, SHADOW duman grisi, VORTEX mor, ELASTIC pembe, INERTIA adaçayı. Kesin tonlar prototipte seçilecek.
- Katmanlı prizma, kırılan ışık, ince tayf ve yumuşak parıltı kodla çizilir. Menüdeki prizma oyunun alt merkezine taşınır. Hedef, renk dışında geometrisi, dış halkası ve yön metniyle anlaşılır. Kristalin süre ve dolum yayları ayrıdır.
- Sesler kısa, seriyle yükselen tonlardır. Dokunsal geri bildirim destek varsa kısa darbelerle verilir. İkisi ayrı kapatılır. Azaltılmış hareket tercihinde süs hareketleri kısılır.
- Öncelik dikey telefon. Güvenli kenarlar, tek el erişimi, 320 piksel genişlik ve yüksek piksel yoğunluğunda okunabilirlik kontrol edilir. Yatay görünüm henüz ayrı bir tasarım değildir.

## Native LUMEN 0.2.1
İlk cihaz testi için prizma ve renk tayfı Skia ile çizilir. Gerçek parlaklık anahtarı varsayılan olarak kapalıdır. Oyun alanında dikey sürükleme yapılır. Seviye ve hedef aynı ölçekte gösterilir. Web kontrolü yatay kalır. Alt kontrol 64 birim yüksekliğinde yatay dokunma alanı ve 28 birimlik düğme kullanır.

## TestFlight uygulama simgesi
İlk cihaz testinin simgesi LUMEN sahnesindeki özgün ışık prizmasından üretildi. mobile/flow-icon.png, opak 1024 × 1024 RGB kaynaktır. 5.1 sonrası simge, gece moru zemin üstünde yazısız üç şeritli Flow amblemi olarak değişti.

iOS simge etiketi ve native oyun başlığı Flowy olarak seçildi. Web başlığı bu test sırasında değişmez.

## Flowy menüsü ve sesler
Beş modun yer aldığı Flowy ana ekranı, Oyna ve Zen, isteğe bağlı gerçek parlaklık anahtarı, ses ve titreşim ayarları ve on özgün ses eklendi. Yalnızca LUMEN oynanabilir. Başlık ve beş mod simgesi onaylanan tasarımdan vektörel olarak çizildi. Kaynak mobile/brand.mjs. Menüde Flowy adı korunur. [Sembol seti](previews/Flow-symbols.png). Kristal sesleri beş kademede yükselir. Hedefe yaklaşma ve isabet farklı cam tınıları kullanır. Sürekli kaydırma sesi yoktur. iPhone sessiz modu gözetilir.

## LUMEN görev işaretleri · 6.1
Işık İzi mavi noktalar, Rezonans mor daralan halka ve üç vuruş noktası, Kırılma kehribar kristal dizisi kullanır. Sıradaki hedef parlaktır. Ses kapalıyken görev adı, görsel ve yönlendirme metni kalır.

## Mağaza ve ses çalışması
TR ve en-US başlıklı 1320 × 2868 iPhone taslakları koddan üretilmiştir. Türkçe arayüzü yayından önce cihazla karşılaştır. 16 saniyelik ses denemesinde iz boyunca kayan tını, üç rezonans darbesi ve kırılmada katmanlı cam akoru bulunur. Uygulamaya eklenmedi.
