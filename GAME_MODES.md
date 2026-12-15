# FLOW · Oyunlar

## 15 Aralık 2026 · Flowy web
Ana web menüsünde Lumen 20, Gravity, Momentum, Polar, Echo ve Liquid 10’ar bölüm. Liquid 06–10 akıntı, rota seçimi, gelgit, çift hazne ve birleşik final içerir.

## 14 Aralık 2026 · Sahne kontrolleri
Atölyede LIQUID 01 akıntı ile damlaları toplama, 02 buzu gerip sektirme, 03 buharlaşıp bulutlarda yoğunlaşma. POLAR sürükle ve kısa dokunuşla kutup değiştir. ECHO mikrofonu üstten aç. MOMENTUM 04 hareketli hedef için bırakma anını ayarla. POLAR hedef teması ve MOMENTUM çarpışması desteklenen tarayıcıda titreşim ister. İleride titreşim ritmiyle oynanan bir mod değerlendirilebilir.

## 14 Aralık 2026 · Atölye ikinci test
Atölyede GRAVITY katman değiştikçe ivmesi değişen düşüş, sınırlı fren ve son halkadan devam sunar. MOMENTUM tek aktarım, çift bilye yakalama ve ters aktarım içerir. POLAR mıknatısı sürükleme, itme ve çekme ile sıralı hedefler kullanır. LIQUID sanal ısıtma veya soğutmayla sıvı geçit, buz rayı ve buhar bacasını birleştirir. ECHO aynı kaldı. Ana testin GRAVITY yörünge modu korunur.

## 14 Aralık 2026 · Fizik atölyesi
Atölyede GRAVITY teğet uçuşla gezegen yakalama, MOMENTUM sarkaçtan enerji aktarma, POLAR sürüklenen mıknatısla denge, ECHO ses şiddeti veya basılı tutmayla kapılardan geçme, LIQUID akışı erken keserek hedef hacme ulaşma sunar. ECHO izinli mikrofonun anlık seviyesini yerelde işler. Ses kaydı ve gönderimi yok. Diğer kontroller dokunmatik.

## 14 Aralık 2026 · Optik bulmacalar
05 Su Altında ışının suya giriş noktasını kaydır. Kırılma açısı Snell yasasıyla hesaplanır. 06 Renk Örgüsü üç ışık kaynağını açıp kapatarak dört hedef rengi oluştur. 07 Ayna Geçidi aynalara dokunarak ışını sol üst kristale ulaştır. 08 önceki ritim oyununa döner.

## 14 Aralık 2026 · Yıldızın Kalbi
Web ön testinde 01 sanal parlaklıkla çekirdeği doldur. 02 aynayı yatay sürükleyerek üç hedefe yönelt, son hedef hareket eder. 03 dört ışığın sırasını dokunarak tekrarla. 04 genişleyen halka çemberle kesişince ışık gönder. Üç isabetle yıldızı uyandır. Zamanlama aralığı kademeli daralır, kaçırılan vuruş isabetleri silmez. 05 mevcut oyuna döner. GRAVITY yörünge kontrolü korunur.

## 14 Aralık 2026 · Cam prizma ön testi
Web testinde 01 tek kristal, 02 iki farklı güç, 03 üç basamak, 04 hareketli hedef takibidir. Alttan yatay veya sahneden dikey sürükle. Aktif kristalin halkasını doldur. Şarj sırasında fazla güç 0,35 saniye sürerse doluluk sıfırlanır. 05 mevcut oyuna döner. Web parlaklığı sanaldır.

## 14 Aralık 2026 · Beş mod, 32 bölüm
MOMENTUM tek dokunuşla açısal hız kazanır, sürtünmeyle yavaşlar. Küreyi daralan hedef yaylarında durdur. POLAR dokununca üst ve alt çekim noktalarını değiştirir. Üç, dört ve altı geçidi aş. ECHO basılı tutunca yükselir, bırakınca alçalır. Üç, dört ve altı geçitten süzül. Kaçırılan geçit tekrarlanır. Tamamlama, en az %65 merkez isabeti ve hatasız oyun ayrı kazanımlardır. Bu üç taslak mikrofon veya hareket sensörü kullanmaz.

## 14 Aralık 2026 · Kesintisiz geçiş
Yolculukta ara bölümler onay beklemeden ilerler. LUMEN parlaklığı, GRAVITY yörünge hareketini korur. Son bölümde özet gösterilir.

## 14 Aralık 2026 · GitHub Pages ön testi
Sadece /flow/test/ içinde LUMEN 20 bölüm, sanal parlaklık, yatay alt kontrol ve dikey saha hareketi bulunur. GRAVITY üç bölüm ve Zen sunar. Eğim için Başla ile izin ver, telefonu hafif yatık ve sabit tut. İçeri sola, dışarı sağa eğ. Veri alınamıyorsa dokunmatik kontrol seçilebilir.

## 01 · LUMEN — Işık ve optik
**0.1.0 web testi oynanabilir.** Oyuncu bir prizmanın yaydığı ışık alanını genişletir veya daraltır. Halkanın kenarı kristale ulaştığında kristal enerji toplar. Bu, ışık şiddetinden esinlenen bir oyun kuralıdır. Optik bir ölçüm yapmaz.

- Alttaki sanal parlaklık çubuğunda sürükleme, doğrudan dokunma veya yön tuşları. İşaretli aralık hedeftir. Yön tuşları 2,5 puanlık adımlarla çalışır. Ekran ayarları okunmaz veya değiştirilmez.
- Girdi 0 ile 1 arasındadır. Kritik sönümlü yay, halkayı hedef yarıçapa doğru taşır. Anlık geçiş yetmez. Kesintisiz yaklaşık 0,48 saniye eşleşme kristali doldurur. Hedeften ayrılmak enerjiyi hızla azaltır.
- İlk hedef %67 ve süresiz. İkincisi %31. Sonrasında farklı uzaklıklar gelir. Dördüncü isabetten itibaren kristaller radyal olarak süzülür. Açı, dar ekranda kristal ve süre halkasını görünür tutacak şekilde seçilir.
- **Oyna** üç canla başlar. Ardışık isabetler 10, 20, 30, 40, sonra 50 puan getirir. Süre dolunca bir can gider ve seri sıfırlanır. Tolerans ±8,4 puandan ±4,5 puana, süre 3 saniyeye kadar düşer. Üç hata turu bitirir.
- **Zen** yalnızca toplanan kristalleri sayar. Süre ve can kaybı yoktur. Rekoru etkilemez.
- İleri native deneme için salt okunur parlaklık kaynağı, kullanıcı tercihi ve iki noktalı kalibrasyon öngörülür. Önerilen başlangıç aralığı %20–65. Maksimuma çıkma gereği yoktur. Otomatik parlaklık ve işletim sistemi geçişleri gerçek cihazda sınanmalıdır.

## Sonraki dört prototip
Aşağıdaki kurallar tasarım önerileridir. Ana ekrandaki sahneler yalnızca görsel önizlemedir. Hiçbiri sensör veya mikrofon açmaz.

### 02 · GRAVITY — Yer çekimi
Telefonu rahat tutuşta sıfırla. Küçük eğimler iki eksende ivme üretir. Küre sürtünmeyle yavaşlar, yumuşak duvarlardan seker. Halka merkezinde düşük hızla kalmak hedefi tamamlar. Kenarlara çarpma seriyi bozar. Alternatif giriş, parmağı nötr noktadan sürüklemektir.

### 03 · MOMENTUM — İvme
Kısa ve hafif bir hareket küreye sınırlı itki verir. Atalet ile daralan geçitlerden süzül. Hareketler arasına bekleme ve şiddet sınırı konur. Sert veya sık sallama avantaj sağlamaz. Bir dokunuş aynı itkiyi verir.

### 04 · POLAR — Manyetizma
Küçük bir bilek dönüşü veya dokunuş kutbu değiştirir. Zıt yükler çeker, eş yükler iter. Küreyi aynı renk ve işaretteki kapılardan geçir. Nötr bölge ve ayrı geçiş eşikleri istenmeyen çift değişimi önler. Manyetik alan oyun içi simülasyondur.

### 05 · ECHO — Ses ve rezonans
Işıklı küre kendiliğinden ilerler. Rahat bir “aaa” sesi küreyi yükseltir, sessizlikte küre alçalır. Dar kapılar kısa sesler, uzun tüneller dengeli ses, art arda engeller ritim gerektirir. Ses yüksekliği sınırlanır. Bağırmak ek güç vermez.

Mikrofon yalnızca oyuncu seçerse ve izin verirse açılır. Önce sessiz ortam, sonra olağan konuşma düzeyi ölçülür. Kısa pencerelerde hesaplanan seviyeyi yumuşat, gürültü tabanını çıkar ve yükselme hızına dönüştür. Hassasiyet elle değiştirilebilir. Ses veya ses örnekleri kaydedilmez, sunucuya gönderilmez. Mola, arka plan ve çıkışta mikrofon izleri kapatılır. İzin verilmezse oyuncuya basılı tutarak yükselme sunulur.

## İkinci grup · Taslaklar
| Mod | Mekanik ve hedef | Alternatif |
| --- | --- | --- |
| LIQUID | Kabı eğip doğru miktarı ikinci kaba aktar. Artık akışa göre erken dur. Taşma puan düşürür. | Sürükleyerek eğ |
| THERMO | Basılı tutarak sanal ısı ver. Bırakınca soğuyan sistemi hedef bantta tut. Cihaz sıcaklığı kullanılmaz. | Isıt ve soğut düğmeleri |
| RIPPLE | Zamanlı dokunuşlarla dalga üret. Yapıcı girişimi işaretli düğümde topla. | Tek dokunuş veya tuş |
| SHADOW | Uyumlu ortam ışığı kaynağında ışık değişimiyle gölgeyi hedef siluete uydur. | Açıkça etiketli sanal ışık |
| VORTEX | Küçük dairesel hareketlerle girdap kur. Parçacıkları dışarı savurmadan halkada tut. | Parmağınla çember çiz |
| ELASTIC | İki parmakla esnet ve bırak. Gerginlik ve açıyla küreyi yuvaya indir. | Tek parmakla çek ve bırak |
| INERTIA | Cihazı rahatça sabit tut. Titreşim filtresi sonrası denge alanında kaldıkça ilerle. | Parmakla denge noktasını koru |

## Ortak sistemler
LUMEN'de sonsuz oyun, Zen ve yerel rekor deneniyor. Günlük mücadele ve Daily Fusion sonraki sürümlere ayrıldı. İlk Fusion adayı GRAVITY ile ışık halkasının konumunu, LUMEN ile yarıçapını yönetmek. İki mekaniğin birlikte rahatça oynanabildiği doğrulanmadan açılmayacak.
