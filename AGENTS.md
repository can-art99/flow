# FLOW geliştirme kuralları

## 15 Aralık 2026 · Cam simgeler
Simge değiştiğinde tests/glass.test.js ile boyut, RGB ve boya referanslarını doğrula. Ana menü ve mola simgeleri tek kaynaktan gelir.

## 15 Aralık 2026 · Flowy simgesi ve TestFlight
Şifreleme bağımlılıkları değişirse beyanı yeniden değerlendir. TestFlight yükleme sonrası kontrol hatası otomatik yeniden yükleme gerekçesi değildir.

## 14 Aralık 2026 · Mobil 0.2.1 · Altı mod
Yeni beş seri için mobile/LabSource.js ile mobile/Lab.jsx bağlantısını tests/lab.test.js ile sına. flow.lab.1 kaydını eski flow.journey.1 verisinden ayrı tut. ECHO mikrofonu yalnızca açık kullanıcı eylemiyle başlatılır. Ses örneklerini saklama. Yalnızca cihaz içi seviye aktar, mola ve arka planda kapat.

1. Yalnızca can-art99/flow üzerinde çalış. Başka oyunlara, depolara ve yayın ayarlarına dokunma. Kullanıcı onayı olmadan Pages, hosting, mağaza, dağıtım iş akışı veya dış test linki açma.
2. Önce STATUS.md, PROJECT.md, GAME_MODES.md, DESIGN.md ve CHANGELOG.md oku. İlk inceleme LUMEN ile sınırlı. Kullanıcı değerlendirmesinden önce GRAVITY uygulamasına geçme.
3. Oyun mantığı src/modes, ortak fizik ve giriş src/core, tarayıcıya bağımlı kod src/web altında kalır. Saf modüller DOM, ağ, dosya sistemi ve sistem saatine erişmez. Yeni modülleri build.mjs sırasına ekle. İçe aktarımlarda tek satırlı adlandırılmış ES modülleri kullan.
4. Gerçek kaynak için hem yetenek hem güncel, geçerli veri gerekir. İzin reddi, destek eksikliği veya sinyal kaybını gizleme. Alternatifi açıkça etiketle. Mola, çıkış ve görünürlük değişiminde kaynakları kapat. Mikrofon kayıtlarını saklama, aktarma, loglama. Cihazı ısıtan mekanik, zorunlu yüksek parlaklık ve sert sallama ekleme.
5. Fizik için sabit adım, çizim için sınırlı kare ve piksel yoğunluğu kullan. Düşük hareket, ses ve titreşim tercihlerini gözet. Gerçek cihaz verisi olmadan FPS, ısı veya pil garantisi verme.
6. Her aşamada node --test ve node build.mjs çalıştır. dist/index.html dosyasını tarayıcıda dene. Hedef hizası, mola, devam, rekor, Zen ve dar ekranı kontrol et. dist çıktısı üretilir, kaynak düzenlemesi gibi elle değiştirilmez.
7. Aşama sonunda altı belgeyi gözden geçir, değişen kararları yaz ve STATUS.md ile CHANGELOG.md dosyalarını güncelle. Tamamlananları, önerileri, doğrulama ortamını ve eksikleri ayır. Önizlemeyi kullanıcıya göster. Mevcut kullanıcı değişikliklerini koru.

8. GitHub Pages, main dalının kökünden yayın yapıyor. Bu nedenle web testini değiştiren index.html güncellemesini kullanıcı onayı olmadan gönderme. Onaylı yenilemede önce node --test ve node build.mjs çalıştır, dist/index.html çıktısını test et, köke kopyala ve dosyaları karşılaştır. Kaynak dosyaları doğrudan prod girişine bağlama. Yayın sonrası oyun bağlantısını telefona uygun bir tarayıcıda doğrula.

9. test/native-lumen dalında mobile ve web aynı src/core ve src/modes modüllerini kullanır. mobile içinde npm ci, npm run check ve npm run bundle çalıştır. Gerçek parlaklık isteğe bağlı, oyun aralığı %20–65. İlk ayarı sakla, donanımdan değeri geri oku, çıkışta geri yükle. Genel sistem ayarına yazma. Cihazda denenmeyen bir özelliği doğrulanmış sayma. Test paketi üretimi ile imzalı mobil dağıtımı ayrı tut.

10. TestFlight için mobile/TESTFLIGHT.md dosyasını izle. Sadece test/native-lumen dalında işlem yap. mobile/ios-request.txt değişimi GitHub Actions çalıştırır. check ile imzasız doğrula. testflight-N yalnızca kullanıcı tarafından istenen dahili test için kullanılabilir. Gerçek Bundle ID değişirse mobile/app.json ile mobile/scripts/testflight.sh içindeki kontrolü birlikte güncelle. Özel anahtar, imzalama dosyası veya erişim bilgilerini kaydetme. TestFlight yüklemesini ve Apple işlem sonucunu ayrı doğrula.

11. Çubuk konumunu cihazın geri okumasıyla sürükleme sırasında değiştirme. Komutu gerçek sensör verisi olarak puanlama. Yatay ve dikey kontrolü ayrı sınayıp gecikmeli sürücü testini koru. mobile/scripts/sounds.mjs, npm ci sırasında WAV dosyalarını oluşturur. Oynatma için mikrofon veya arka plan izni ekleme.

12. Mobil test döngüsünde sürümü 0.2.1 olarak sabit tut. Yalnızca build numarası Actions ile artsın. Mobil görevler src/modes/lumenTrials.js içinde. Web girişini değiştirmeden tests/trials.test.js ile görev sırasını, Zen ve gecikmeli örneklemeyi doğrula.

13. Yolculuk verisini flow.journey.1 anahtarında, dünya bazında tut. Kayıt yüklenmeden yeni kayıt yazma. Sonsuz rekorları ve Zen akışını koru. Mobil kontrol yukarı artar ve aşağı azalır. Her iki el yerleşimini, ödül birleştirmeyi ve tüm bölümleri gecikmeli girişle doğrula. Yeni mobil modülleri mobil girişten içe aktar. Bağımsız web derlemesine yalnızca web girişinin kullandığı modüller eklenir.

14. GRAVITY taslağını test/native-lumen dalında tut. Eğim ölçümünde geçerli ve güncel veri, kalibrasyon ve mola/çıkış temizliği zorunlu. GRAVITY kaydını LUMEN ile birleştirme. LUMEN için varsayılan kontrol altta yatay, sahnede dikey sürükleme korunur.
