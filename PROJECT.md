# FLOW · Mobil fizik oyunları

## 15 Aralık 2026 · Flowy web
Web ana oyun derlemesi src/web/release altındaki onaylı kopyaları kullanır. test/ bağımsız kalır.

## 14 Aralık 2026 · Sahne kontrolleri
Atölyede dokunsal geri bildirim cihaz desteğine bağlıdır. Fiziksel titreşim doğrulanana kadar yalnızca komut iletimi raporlanır. Yeni testler ana oyundan ayrı tutulur.

## 14 Aralık 2026 · Fizik atölyesi
Atölye ön testi mevcut yolculuktan bağımsızdır. GRAVITY özgün yörünge modu ana testte korunur. Atölyede kalıcı ilerleme yok.

## 14 Aralık 2026 · Beş mod, 32 bölüm
Kullanıcının talebiyle beş mod aynı ön testte bağımsız açılır. 20 LUMEN ve diğer modlarda üçer bölüm var. Son üç mod dokunmatik taslaktır.

## 14 Aralık 2026 · GitHub Pages ön testi
Ayrı test adresi /flow/test/ herkese açık. İlerleme yerel olarak kaydedilir. TestFlight ve tarayıcı kayıtları bağımsızdır.
FLOW, günlük nesnelerle ve telefonun özellikleriyle hissedilebilen kısa fizik oyunları için geçici proje adı. İlk hedef, bir hareketin anlaşılır bir fiziksel tepki ve ses üretmesi. Her oyun tek başına öğrenilebilir, tekrar oynanabilir ve sessiz kullanılabilir.

## Kapsam ve kararlar
- Yalnızca can-art99/flow üzerinde çalışılır. Açık kaynak deposuna yapılan commit oyun dağıtımı anlamına gelmez. Kullanıcı onayı olmadan hiçbir test adresi, Pages, mağaza veya dağıtım işi etkinleştirilmez.
- İlk kontrol noktası ana ekran, giriş altyapısı ve LUMEN. Tasarım ve oynanış değerlendirildikten sonra GRAVITY, MOMENTUM, POLAR, ECHO sırasıyla ele alınacak. Diğer yedi oyun sonraki aşamada.
- Hedefler iOS ve Android. İlk hızlı deneme ortamı bağımsız, ağsız HTML. Tarayıcı testi native cihaz doğrulamasının yerini tutmaz.
- Interaktif yüzey Türkçe. Oyuncu hesabı gerekmez. Tercihler ve rekorlar mümkünse yerel tutulur. Analitik, mikrofon kayıtları, uzak font ve ağ bağımlılığı yok.

## Mimari kararı · 001
1. Saf ES modüllerinde ortak fizik. Sabit süreli adımlar, başlangıç tohumu, sayısal giriş ve olaylar. Platform zamanlayıcısı, çizim ve depolama çekirdeğin dışındadır.
2. Ortak giriş yöneticisi bir defada bir kaynak çalıştırır. Aralık, kalibrasyon, geçersiz/verisi kesilen kaynak, durdurma ve kullanıcıya görünen kaynak ayrımı tek yerde tutulur. Elle kontrol her zaman seçilebilir. Cihaz parlaklığı için salt okunur, rahat bir aralık yeterlidir.
3. Her mod kendi durumunu ve kurallarını yönetir. Ev sahibi sabit adımları yürütür. Görüntü katmanı aynı durumu okur, ses ve dokunsal geri bildirim oyun olaylarını tüketir.
4. Web denemesi Canvas 2D, erişilebilir HTML kontrolleri, Web Audio ve desteklenen cihazlarda titreşim. Yerel çalışabilen tek dosya derlemesi. Görünmeyen oyun durur, piksel yoğunluğu ve kare sıklığı sınırlıdır.
5. Native hedef React Native + Skia. Paylaşılan JS çekirdeği aynı kalır. iOS ve Android tarafında gerçek girişler ve dokunsal geri bildirim adaptörlerle bağlanacak. Web görünümü taşınmayacak. Native uygulama, çizim ve cihaz testleri ayrıca yapılacak.

## Ürün yol haritası
Kişisel rekorlar oyun, kural ve giriş türüne göre ayrılır. Zen süresiz ve kayıpsız pratik sunar. Sonsuz mod giderek zorlaşır. Günlük mücadelede aynı gün ve sürüm için ortak tohum kullanılır. Daily Fusion iki doğrulanmış mekaniği tek rotada birleştirir. En az iki oyun tamamlanana dek Fusion açılmaz. İzin ve erişilebilirlik alternatifleri günlük oyunlarda da geçerlidir.

## Chat ve Work
Yeni konuşmada önce STATUS.md, ardından bu dosya, GAME_MODES.md ve DESIGN.md okunur. Değişen kararlar sürüm ve kabul ölçütüyle kayda geçer. CHANGELOG.md geçmişi, AGENTS.md geliştirme kurallarını taşır. Konuşmalar birbirine otomatik olarak mesaj göndermez. Güncel kararları paylaşmak için yeni konuşmada repo ve dal belirtilir.
