# FLOW · Durum
14 Aralık 2026 · 0.2.0 · test/native-lumen · Cihaz testi bekliyor

## TestFlight · 14 Aralık 2026
iPhone testleri için tercih edilen yöntem dahili TestFlight. [Kurulum ve imzalama](mobile/TESTFLIGHT.md) · [GitHub Actions](https://github.com/can-art99/flow/actions). Kullanıcının Apple formunda seçtiği Bundle ID `com.canart99.flow`. Uygulama adı Flowy. Üretilen Info.plist içinde bu ad doğrulandı. GitHub Actions, Team ID ve Key ID değerlerinin farklı olduğunu doğruladı. İmzalama ve dahili TestFlight yüklemesi başarılı. Kullanıcının diğer projelerinde değişiklik yok.

- Expo iOS prebuild başarılı. 1024 px opak uygulama simgesi ve Xcode projesi doğrulandı. 12 otomatik test geçti. Expo çevrimiçi paket kontrolünde bağlantı zaman aşımı oldu. Kurulu SDK eşleştirmesi ve çevrimdışı npm ci tamamlandı.
- İlk kontrol CocoaPods dizinine bağlantıda durdu. Resmi Specs deposuna geçiş ve yeniden deneme eklendi. [İkinci kontrol](https://github.com/can-art99/flow/actions/runs/49165517889) başarılı. Xcode 26 ile iPhone için imzasız Release derlemesi geçti. Bu kontrol b3ef720 sürümüne aittir. Flowy adını ekleyen 8c0e5d3 sonrasında Info.plist, Metro paketleri ve 12 test doğrulandı.
- [İlk imzalama denemesi](https://github.com/can-art99/flow/actions/runs/49168377214) geliştirme profili için kayıtlı cihaz bulunmadığından arşivlemede durdu. Bu sürümde ek yetki bulunmadığı kontrol ediliyor. Xcode imzasız arşivi dışa aktarırken dağıtım için imzalıyor.
- [Flowy 0.2.0 (4.1)](https://github.com/can-art99/flow/actions/runs/49168867068) · `480f60d` · Dahili TestFlight yüklemesi tamamlandı. App Store Connect işlem sonucunu `VALID`, test kapsamını `INTERNAL_ONLY` olarak bildirdi. [Apple durum kontrolünde](https://github.com/can-art99/flow/actions/runs/49171546765) sürümün dahili test grubuna bağlı olduğu, otomatik dağıtımın açık olduğu ve kurulum bildirildiği doğrulandı. Oyun içi davranış için kullanıcı değerlendirmesi bekleniyor.
- Sırada iPhone'da LUMEN ve Zen denemesi var. Gerçek parlaklıkta dikey kaydırmayı ve mola sonrası eski seviyeye dönüşü dene.

## Native test
[Kurulum](mobile/README.md) · Alternatif yerel deneme için Windows bilgisayarda FLOW-iPhone.cmd çalıştırılır. iPhone'da Expo Go ile aynı hesap kullanılır. Bu dalın değişiklikleri main dalına veya GitHub Pages'e aktarılmadı.

React Native, Skia, Expo Go SDK 58 ile LUMEN normal ve Zen denemeleri oluşturuldu. Kaydırma ile gerçek cihaz parlaklığı veya sanal giriş seçilebilir. Başlangıç parlaklığının geri yüklenmesi, isabet titreşimi ve ayrı yerel rekorlar eklendi. Bu sürüm doğrudan LUMEN testiyle açılır. Tam web menüsü ve sesler native sürüme henüz taşınmadı.

Node ile 12 test geçti. Cihaz katmanı sahte sürücüyle sınandı. iOS ve Android Metro paketleri üretildi. Windows başlatıcısı Windows üzerinde, Expo Go ise fiziksel cihazda henüz denenmedi.

**Sıradaki karar** Kullanıcıyla LUMEN tasarımını ve oyun hissini değerlendir. Bu noktada dur. Diğer dört mod menüde hareketli birer önizlemedir.

## Çalışanlar
- Türkçe ana ekran, kaydırarak veya simgelerle seçim, ses ve ayarlar.
- Oynanabilir LUMEN. Sanal parlaklık çubuğu, klavye, ışık halkası, üç can, artan seri puanı, hareketli kristaller, ayrı Zen, mola, yeniden başlatma ve yerel rekor.
- Giriş kaynaklarının ayrılması, aralık kalibrasyonu, eski veya geçersiz veri denetimi, sabit adımlı fizik, ses ve destek varsa titreşim. Web testi gerçek parlaklığa müdahale etmez.
- Bağımsız HTML, dış ağ isteği yok. Kullanıcı yalnızca FLOW web testinin GitHub Pages üzerinden açılmasını onayladı. Mağaza dağıtımı yok.

## Telefonda erişim
[FLOW LUMEN web testi](https://can-art99.github.io/flow/) · GitHub Pages kaynağı main dalının kök dizini. Daha önce README görünüyordu. Kök index.html dosyası, test edilen dist/index.html ile birebir aynı. gh-pages dalında da test kopyası var ancak Pages onu kullanmıyor. Kaynak koddan yeni test sürümüne geçiş ayrı bir karardır.

## Doğrulama
Node 24 ile node --test ve node build.mjs başarılı. Altı çekirdek ve altı mobil test geçiyor. Kapsamda sensör yokluğu, kalibrasyon, veri zaman aşımı, abonelik kapatma, eşdeğer fizik adımları, seri, sınırlar, kaybetme ve Zen var. Sensör testleri sahte sürücüyle yürütüldü.

Chrome masaüstünde normal oyunda ilk iki kristalin 10 ve toplam 30 puan getirmesi, mola ve devam, yeni açılışta rekorun korunması gözlendi. Zen açıldı. 390 × 844 ve 320 × 568 tarayıcı alanlarında dikey ana ekran ve oyun görüntüsü incelendi.

## Açık noktalar
- Apple yükleme sırasında iOS 26.5 SDK için ileri tarihli bir uyarı verdi. Nisan 2027 öncesi derleme ortamını Xcode 27 ve iOS 27 SDK ile doğrula. Mevcut yükleme kabul edildi.
- Yayındaki web sürümü sanal parlaklık kullanır. Native testte henüz kişisel kalibrasyon ekranı yok. Fiziksel telefonda ses, titreşim, dokunma gecikmesi, güç tüketimi ve sıcaklık doğrulanmadı.
- Dosya önizleyicisi JavaScript çalıştırmıyorsa tam bir tarayıcı gerekir. Tarayıcı yerel depolamaya izin vermezse rekor yalnızca oturumda kalır.
- Günlük mücadele, Daily Fusion ve diğer oyunların oynanışları sonraki aşamadadır.

## Bir sonraki konuşma için
“can-art99/flow reposunun test/native-lumen dalında önce STATUS.md ve GAME_MODES.md dosyalarını oku. LUMEN'in ilk testini değerlendiriyoruz. Yeni önerileri mevcut uygulamadan ayrı belirt.”

Önce görsel yön, kaydırıcı hassasiyeti, 0,48 saniyelik dolum ve zorlaşma eğrisini değerlendir. Onaydan sonra gerçek parlaklık fizibilitesini cihazda dene ve GRAVITY aşamasını planla.
