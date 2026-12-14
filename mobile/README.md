# FLOW · iPhone'da LUMEN testi

Öncelikli dağıtım yolu [TestFlight](TESTFLIGHT.md). Aşağıdaki adımlar alternatif yerel Expo Go testi içindir.

Bu test, FLOW'un gerçek ekran parlaklığı ile çalışan girişini denemek için hazırlandı. Test dalı `test/native-lumen`. App Store'daki Expo Go, bu projeyi geliştirme sunucusundan açar. Telefona özel bir FLOW uygulaması yüklenmez.

## Windows ve iPhone
1. iPhone'a [Expo Go](https://apps.apple.com/tr/app/expo-go/id982107779) yükle. [Expo hesabınla](https://expo.dev/signup) giriş yap. SDK 58 uyumlu güncel sürümü kullan.
2. Bilgisayara [Node.js LTS](https://nodejs.org/) kur. [Test dalının ZIP dosyasını](https://github.com/can-art99/flow/archive/refs/heads/test/native-lumen.zip) indir. Arşivin **tamamını** kısa bir yola çıkar. mobile klasörü üst dizindeki src dosyalarını da kullanır.
3. Ana klasörde **FLOW-iPhone.cmd** dosyasını aç. İlk çalıştırma bağımlılıkları kurar. Açılan Expo oturum sayfasında telefondaki hesapla giriş yap. Şifre, token veya QR kodunu başkalarıyla paylaşma.
4. Telefonla bilgisayarı aynı güvenilir Wi-Fi ağına bağla. Bilgisayar ekranındaki QR kodunu iPhone'un Kamera uygulamasıyla okut. Expo Go'da aç ve sorulursa yerel ağ erişimine izin ver. Test boyunca bilgisayardaki pencere açık kalsın. Bittiğinde Ctrl+C ile durdur.
5. LUMEN ekranında **Gerçek ekran parlaklığı** anahtarını aç, önce **Zen** seç. Çubuğu sağa sola sürükle. Oyun alanında parmağını yukarı kaydırarak ekranı aydınlat, aşağı kaydırarak kıs. İlk hedef yaklaşık %50 cihaz parlaklığıdır. Halkanın kenarını kristalde yaklaşık yarım saniye tut.

## Elle başlatma
Windows, macOS veya Linux üzerinde proje ana dizininden çalıştır. Windows PowerShell betik engeli varsa npm.cmd ve npx.cmd kullanılabilir.

```sh
cd mobile
npm ci
npx expo login
npm start
```

Uygulama bağlanmazsa önce aynı Expo hesabını, aynı yerel ağı, Expo Go sürümünü ve özel ağdaki güvenlik duvarı izinlerini kontrol et. Misafir ağı iki cihazın haberleşmesini engelleyebilir. [Expo bağlantı rehberi](https://docs.expo.dev/get-started/start-developing/)

## Telefonda kontrol edilecekler
- Anahtar kapalıyken parlaklık değişmemeli. Anahtar açıkken ilk kaydırmaya kadar yazma yapılmaz. Oyun içindeki ayar %20–65 ile sınırlıdır. Cihazın başlangıç değeri aralığın dışında olabilir.
- Mola, tur sonu ve başka uygulamaya geçişte ekranın eski seviyesine döndüğünü kontrol et. iOS uygulamayı aniden sonlandırırsa geri yükleme çalışmayabilir. Gerekirse parlaklığı elle düzelt veya telefonu kilitleyip aç.
- Gerçek okuma alınamazsa tur kesilir. Ana ekrandan sanal deneme seçilebilir. İki rekor ayrı tutulur. Android'de yalnızca uygulama penceresi değiştirilir.
- Denemede kaydırma hassasiyeti, cihazdaki tepki süresi ve mola dönüşü önemli. Donanım doğrulaması bekleniyor.

## Geliştirme
Node 24 ile ana dizinde `node --test`, ardından `node build.mjs`. mobile altında `npm ci`, `npm run check`, `npm run bundle` kullan. Son komut iki platform için Metro/Hermes çıktısı üretir. Bu çıktı IPA veya APK değildir. İmzalama ve mağaza işlemleri bu aşamanın dışında.

[Expo Go](https://expo.dev/go) · [Ekran parlaklığı](https://docs.expo.dev/versions/latest/sdk/brightness/) · [Skia](https://docs.expo.dev/versions/latest/sdk/skia/)

## Menü ve efektler
Dahil edilen çizimler scripts/menu-art.py ile web kodundan üretildi. Yenileme için Chromium, Playwright ve fontTools gerekir. Sesler npm ci ile otomatik üretilir. Yazı tipi lisansı [OFL](../assets/OFL.txt).
