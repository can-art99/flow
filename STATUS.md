# FLOW · Durum

## 15 Aralık 2026 · Flowy web
GitHub Pages kökünde altı mod ve 70 bölüm. Klasik Lumen ve Zen classic.html adresinde. 6 birim testi ve yerel mobil Chromium menü testi geçti. Mobil dağıtım yapılmadı.

## 14 Aralık 2026 · Sahne kontrolleri
[Atölye üçüncü test](https://can-art99.github.io/flow/test/lab/?v=drift3#liquid). 16 bölüm seçimi, dar ekran, MOMENTUM geçişi, mikrofon izni bulunmadığında dokunmatik alternatif Chromium üzerinde denendi. 33 ortak test ve atölye testi geçti. Titreşim çağrıları simüle edildi. Gerçek iPhone titreşimi ve fiziksel cihaz dengesi doğrulanmadı. TestFlight değişmedi.

## 14 Aralık 2026 · Atölye ikinci test
[Atölye ikinci test](https://can-art99.github.io/flow/test/lab/?v=phase2#liquid). Chromium mobil boyutunda 15 bölüm seçimi, mola, MOMENTUM geçişi ve ses izni yokluğu kontrol edildi. Dört revize modun 12 aşaması simüle edildi. GRAVITY 03 zamanlaması sıkı, cihazda denge testi bekliyor. TestFlight güncellenmedi.

## 14 Aralık 2026 · Fizik atölyesi
[Fizik atölyesi](https://can-art99.github.io/flow/test/lab/) beş bağımsız web taslağı içeriyor. 15 bölüm seçimi, mola, mikrofon yokluğu ve MOMENTUM ilk geçişi Chromium üzerinde denendi. 33 mevcut test geçti. Gerçek iPhone ses kalibrasyonu ve tüm zorluk dengeleri bekliyor. Kayıt ve TestFlight değişmedi.

## 14 Aralık 2026 · Optik bulmacalar
[LUMEN 05–07 ön testi](https://can-art99.github.io/flow/test/?prism=5&v=tide7). Mobil Chromium görünümünde hem kilitli ön izleme hem kayıtlı geçiş ve 08 açılışı denendi. 33 ortak ve 7 prizma testi geçti. iPhone denemesi bekleniyor. TestFlight değişmedi.

## 14 Aralık 2026 · Yıldızın Kalbi
[İlk dört bölüm](https://can-art99.github.io/flow/test/?prism=1&v=spark2) web ön testinde. 33 ortak ve 6 prizma testi geçti. Mobil Chromium görünümünde ayna, hafıza ve zamanlama denendi. Fiziksel cihazda zorluk dengesi kontrol edilmeli. GRAVITY ve TestFlight değişmedi.

## 14 Aralık 2026 · Cam prizma ön testi
LUMEN 1–4 için [doğrudan ön test](https://can-art99.github.io/flow/test/?prism=1&v=glass1). Mevcut kayıt silinmez. 33 ortak ve 5 prizma testi geçti. Chromium mobil boyutunda 4 → 5 geçişi ve diğer modun kaydı kontrol edildi. iPhone testi bekleniyor. Kök oyun ve TestFlight aynı kaldı.

## 14 Aralık 2026 · Beş mod, 32 bölüm
Ön test https://can-art99.github.io/flow/test/?v=worlds32 bağlantısında. 33 test geçti. Mobil Chromium boyutlarında seçim, dokunma, mola ve otomatik geçişler kontrol edildi. iOS ve Android paketleri üretildi. Gerçek cihaz doğrulaması ve yeni modların sensörleri bekliyor. TestFlight değişmedi.

## 14 Aralık 2026 · Kesintisiz geçiş
LUMEN ve GRAVITY ara geçişleri mobil tarayıcı boyutunda denendi. Test adresi https://can-art99.github.io/flow/test/?v=strip1 . Fiziksel cihaz testi bekleniyor. Yeni TestFlight yüklemesi yapılmadı.

## 14 Aralık 2026 · GitHub Pages ön testi
Ayrı ön test [flow/test/](https://can-art99.github.io/flow/test/) yolunda. Kaynak test/native-lumen f7fd64c. Ana giriş eski LUMEN sürümünde. Tarayıcı uyarlamasında yerel 30 test, ilk bölümün kaydı, Zen, izin reddi, sentetik eğim ve veri kesintisi kontrol edildi. Gerçek iPhone testi bekleniyor.
13 Aralık 2026 · 0.1.0 · main · İlk değerlendirme

**Sıradaki karar** Kullanıcıyla LUMEN tasarımını ve oyun hissini değerlendir. Bu noktada dur. Diğer dört mod menüde hareketli birer önizlemedir.

## Çalışanlar
- Türkçe ana ekran, kaydırarak veya simgelerle seçim, ses ve ayarlar.
- Oynanabilir LUMEN. Sanal parlaklık çubuğu, klavye, ışık halkası, üç can, artan seri puanı, hareketli kristaller, ayrı Zen, mola, yeniden başlatma ve yerel rekor.
- Giriş kaynaklarının ayrılması, aralık kalibrasyonu, eski veya geçersiz veri denetimi, sabit adımlı fizik, ses ve destek varsa titreşim. Web testi gerçek parlaklığa müdahale etmez.
- Bağımsız HTML, dış ağ isteği yok. Kullanıcı yalnızca FLOW web testinin GitHub Pages üzerinden açılmasını onayladı. Mağaza dağıtımı yok.

## Telefonda erişim
[FLOW LUMEN web testi](https://can-art99.github.io/flow/) · GitHub Pages kaynağı main dalının kök dizini. Daha önce README görünüyordu. Kök index.html dosyası, test edilen dist/index.html ile birebir aynı. gh-pages dalında da test kopyası var ancak Pages onu kullanmıyor. Kaynak koddan yeni test sürümüne geçiş ayrı bir karardır.

## Doğrulama
Node 24 ile node --test ve node build.mjs başarılı. Altı otomatik test geçiyor. Kapsamda sensör yokluğu, kalibrasyon, veri zaman aşımı, abonelik kapatma, eşdeğer fizik adımları, seri, sınırlar, kaybetme ve Zen var. Sensör testleri sahte sürücüyle yürütüldü.

Chrome masaüstünde normal oyunda ilk iki kristalin 10 ve toplam 30 puan getirmesi, mola ve devam, yeni açılışta rekorun korunması gözlendi. Zen açıldı. 390 × 844 ve 320 × 568 tarayıcı alanlarında dikey ana ekran ve oyun görüntüsü incelendi.

## Açık noktalar
- Bu sürüm web prototipidir. Native React Native/Skia uygulaması, iOS ve Android derlemeleri, gerçek parlaklık sürücüleri ve cihaz üzerinde kalibrasyon henüz yok. Fiziksel telefonda ses, titreşim, dokunma gecikmesi, güç tüketimi ve sıcaklık doğrulanmadı.
- Dosya önizleyicisi JavaScript çalıştırmıyorsa tam bir tarayıcı gerekir. Tarayıcı yerel depolamaya izin vermezse rekor yalnızca oturumda kalır.
- Günlük mücadele, Daily Fusion ve diğer oyunların oynanışları sonraki aşamadadır.

## Bir sonraki konuşma için
“can-art99/flow reposunun main dalında önce STATUS.md ve GAME_MODES.md dosyalarını oku. LUMEN'in ilk testini değerlendiriyoruz. Yeni önerileri mevcut uygulamadan ayrı belirt.”

Önce görsel yön, kaydırıcı hassasiyeti, 0,48 saniyelik dolum ve zorlaşma eğrisini değerlendir. Onaydan sonra gerçek parlaklık fizibilitesini cihazda dene ve GRAVITY aşamasını planla.
