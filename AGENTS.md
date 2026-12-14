# FLOW geliştirme kuralları

1. Yalnızca can-art99/flow üzerinde çalış. Başka oyunlara, depolara ve yayın ayarlarına dokunma. Kullanıcı onayı olmadan Pages, hosting, mağaza, dağıtım iş akışı veya dış test linki açma.
2. Önce STATUS.md, PROJECT.md, GAME_MODES.md, DESIGN.md ve CHANGELOG.md oku. İlk inceleme LUMEN ile sınırlı. Kullanıcı değerlendirmesinden önce GRAVITY uygulamasına geçme.
3. Oyun mantığı src/modes, ortak fizik ve giriş src/core, tarayıcıya bağımlı kod src/web altında kalır. Saf modüller DOM, ağ, dosya sistemi ve sistem saatine erişmez. Yeni modülleri build.mjs sırasına ekle. İçe aktarımlarda tek satırlı adlandırılmış ES modülleri kullan.
4. Gerçek kaynak için hem yetenek hem güncel, geçerli veri gerekir. İzin reddi, destek eksikliği veya sinyal kaybını gizleme. Alternatifi açıkça etiketle. Mola, çıkış ve görünürlük değişiminde kaynakları kapat. Mikrofon kayıtlarını saklama, aktarma, loglama. Cihazı ısıtan mekanik, zorunlu yüksek parlaklık ve sert sallama ekleme.
5. Fizik için sabit adım, çizim için sınırlı kare ve piksel yoğunluğu kullan. Düşük hareket, ses ve titreşim tercihlerini gözet. Gerçek cihaz verisi olmadan FPS, ısı veya pil garantisi verme.
6. Her aşamada node --test ve node build.mjs çalıştır. dist/index.html dosyasını tarayıcıda dene. Hedef hizası, mola, devam, rekor, Zen ve dar ekranı kontrol et. dist çıktısı üretilir, kaynak düzenlemesi gibi elle değiştirilmez.
7. Aşama sonunda altı belgeyi gözden geçir, değişen kararları yaz ve STATUS.md ile CHANGELOG.md dosyalarını güncelle. Tamamlananları, önerileri, doğrulama ortamını ve eksikleri ayır. Önizlemeyi kullanıcıya göster. Mevcut kullanıcı değişikliklerini koru.

8. GitHub Pages, main dalının kökünden yayın yapıyor. Bu nedenle web testini değiştiren index.html güncellemesini kullanıcı onayı olmadan gönderme. Onaylı yenilemede önce node --test ve node build.mjs çalıştır, dist/index.html çıktısını test et, köke kopyala ve dosyaları karşılaştır. Kaynak dosyaları doğrudan prod girişine bağlama. Yayın sonrası oyun bağlantısını telefona uygun bir tarayıcıda doğrula.

9. /flow/test/ bağımsız test çıktısıdır. Bu dizin yenilendiğinde kök index.html dosyasını değiştirme. Ön testte ekran parlaklığı sanaldır. Atölyede titreşim için tarayıcı desteğini kontrol et ve kapatma seçeneği sun. Eğim izinli ve güncel veri gerektirir.
