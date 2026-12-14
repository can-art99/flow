# FLOW · Mobil fizik oyunları

## 15 Aralık 2026 · Flowy simgesi ve TestFlight
Dahili yükleme, Apple işleme ve test grubuna erişim ayrı izlenir. Bu çevrimdışı sürüm muafiyet dışı şifreleme uygulamaz.

## 14 Aralık 2026 · Mobil 0.2.1 · Altı mod
Mobil testte LUMEN 20 ve beş modda onar bölüm var. GRAVITY Yörünge ayrı kalır. Yeni beş seri çevrimdışı, uygulama içindeki yerel WebView katmanında çalışır. Cihaz izinlerini ve kaydı React Native yönetir. PULSE sonraya bırakıldı.

## 14 Aralık 2026 · Beş mod, 32 bölüm
Kullanıcının talebiyle beş mod aynı ön testte bağımsız açılır. 20 LUMEN ve diğer modlarda üçer bölüm var. Son üç mod dokunmatik taslaktır.

## 14 Aralık 2026 · GRAVITY ilk taslak
LUMEN ve GRAVITY ortak ilerleme ile birlikte denenebilir. GRAVITY taslağı deneme sırasında baştan açıktır. Başka modları etkinleştirmeden önce her ikisini birlikte gerçek cihazda doğrula.

## 14 Aralık 2026 · Yolculuk · mobil test dalı
Yolculuk her dünyaya bağımsız ilerleme, bölüm seçimi ve evrene kalıcı katkı sağlar. İlk uygulama LUMEN. Yıldızı oluşturduktan sonra GRAVITY ile gezegenler eklemek hedefleniyor. Zen ve Sonsuz bağımsız kalır. Günlük ve Fusion sonraki aşamalarda.

FLOW, günlük nesnelerle ve telefonun özellikleriyle hissedilebilen kısa fizik oyunları için geçici proje adı. İlk hedef, bir hareketin anlaşılır bir fiziksel tepki ve ses üretmesi. Her oyun tek başına öğrenilebilir, tekrar oynanabilir ve sessiz kullanılabilir.

## Kapsam ve kararlar
- Yalnızca can-art99/flow üzerinde çalışılır. Açık kaynak deposuna yapılan commit oyun dağıtımı anlamına gelmez. Kullanıcı onayı olmadan hiçbir test adresi, Pages, mağaza veya dağıtım işi etkinleştirilmez.
- İlk kontrol noktası ana ekran, giriş altyapısı ve LUMEN. Tasarım ve oynanış değerlendirildikten sonra GRAVITY, MOMENTUM, POLAR, ECHO sırasıyla ele alınacak. Diğer yedi oyun sonraki aşamada.
- Hedefler iOS ve Android. İlk hızlı deneme ortamı bağımsız, ağsız HTML. Tarayıcı testi native cihaz doğrulamasının yerini tutmaz.
- Interaktif yüzey Türkçe. Oyuncu hesabı gerekmez. Tercihler ve rekorlar mümkünse yerel tutulur. Analitik, mikrofon kayıtları, uzak font ve ağ bağımlılığı yok.

## Mimari kararı · 001
1. Saf ES modüllerinde ortak fizik. Sabit süreli adımlar, başlangıç tohumu, sayısal giriş ve olaylar. Platform zamanlayıcısı, çizim ve depolama çekirdeğin dışındadır.
2. Ortak giriş yöneticisi bir defada bir kaynak çalıştırır. Aralık, kalibrasyon, geçersiz/verisi kesilen kaynak, durdurma ve kullanıcıya görünen kaynak ayrımı tek yerde tutulur. Elle kontrol her zaman seçilebilir. Native LUMEN için kullanıcı tercihiyle ekran parlaklığı geçici olarak ayarlanır, fizik girdisi cihazdan geri okunur. Sistem genelindeki Android parlaklığına yazılmaz.
3. Her mod kendi durumunu ve kurallarını yönetir. Ev sahibi sabit adımları yürütür. Görüntü katmanı aynı durumu okur, ses ve dokunsal geri bildirim oyun olaylarını tüketir.
4. Web denemesi Canvas 2D, erişilebilir HTML kontrolleri, Web Audio ve desteklenen cihazlarda titreşim. Yerel çalışabilen tek dosya derlemesi. Görünmeyen oyun durur, piksel yoğunluğu ve kare sıklığı sınırlıdır.
5. Native hedef React Native + Skia. Paylaşılan JS çekirdeği aynı kalır. iOS ve Android tarafında gerçek girişler ve dokunsal geri bildirim adaptörlerle bağlanacak. Web görünümü taşınmayacak. İlk native LUMEN prototipi test/native-lumen dalındaki mobile klasöründedir. İlk iPhone denemesinde gerçek parlaklık doğrulandı. 5.1 ile kaydırma kontrolü güncellendi.

## Ürün yol haritası
Kişisel rekorlar oyun, kural ve giriş türüne göre ayrılır. Zen süresiz ve kayıpsız pratik sunar. Sonsuz mod giderek zorlaşır. Günlük mücadelede aynı gün ve sürüm için ortak tohum kullanılır. Daily Fusion iki doğrulanmış mekaniği tek rotada birleştirir. En az iki oyun tamamlanana dek Fusion açılmaz. İzin ve erişilebilirlik alternatifleri günlük oyunlarda da geçerlidir.

## Chat ve Work
Yeni konuşmada önce STATUS.md, ardından bu dosya, GAME_MODES.md ve DESIGN.md okunur. Değişen kararlar sürüm ve kabul ölçütüyle kayda geçer. CHANGELOG.md geçmişi, AGENTS.md geliştirme kurallarını taşır. Konuşmalar birbirine otomatik olarak mesaj göndermez. Güncel kararları paylaşmak için yeni konuşmada repo ve dal belirtilir.

## iOS test kararı · 002
14 Aralık 2026 itibarıyla kullanıcı iPhone denemelerini GitHub Actions üzerinden dahili TestFlight ile yapmayı seçti. İmzalı uygulama için ayrı FLOW kimliği gerekir. Yerel Expo Go isteğe bağlıdır. Bu karar App Store dağıtımı veya web sürümünün güncellenmesi için izin içermez.

iOS uygulama adı Flowy. GitHub deposu ve proje kod adı FLOW, iOS Bundle ID com.canart99.flow olarak korunur.

## Giriş kararı · 003
Alt çubukta yatay sürükleme ve dokunarak konum seçimi eklendi. Sahnedeki dikey kontrol korunuyor. Düğme parmağı izlerken gerçek modda halka ve puanlama cihazdan okunan parlaklığa bağlı kalıyor.

## Mobil kimlik · 004
Yazısız Flow sembolü uygulama simgesidir. Flowy uygulama adı korunur. Mevcut TestFlight döngüsünde sürüm 0.2.1 olarak sabit kalır.

## Mobil LUMEN · 005
LUMEN içindeki görevler kademeli açılır. Ortak fizik motorunda mevcut Lumen sınıfını genişleten LumenTrials yalnızca mobil uygulamada etkin. Ayrı oyun modlarına geçiş kullanıcı değerlendirmesine bağlı.
