# FLOW
Telefonun fiziksel özellikleriyle kontrol edilen kısa oyunlar. İlk inceleme sürümü **LUMEN**.

[Proje](PROJECT.md) · [Durum](STATUS.md) · [Oyunlar](GAME_MODES.md) · [Tasarım](DESIGN.md) · [Değişiklikler](CHANGELOG.md) · [Geliştirme kuralları](AGENTS.md)

## iPhone için öncelikli test yolu
[FLOW TestFlight kurulumu](mobile/TESTFLIGHT.md) · [GitHub Actions](https://github.com/can-art99/flow/actions/workflows/flow-ios.yml)

Bu dalda iOS testleri için TestFlight seçildi. Apple uygulama kaydı ve imzalama ayarları gerekir. Aşağıdaki Expo Go seçeneği yerel geliştirme için korunuyor.

## Native iPhone ve Android testi · 0.2.0
[Expo Go ile başlat](mobile/README.md) · [Test dalını ZIP olarak indir](https://github.com/can-art99/flow/archive/refs/heads/test/native-lumen.zip)

Windows için ZIP klasörünü çıkarıp FLOW-iPhone.cmd dosyasını çalıştır. Native LUMEN denemesi gerçek parlaklığı destekler. Web sürümüyle fizik motoru ve oyun kuralları ortaktır. Native kaynaklar bu test dalındadır. GitHub Pages main dalındaki önceki web sürümünü sunmaya devam eder.

## Web tarayıcısında oyna
[FLOW · LUMEN testini aç](https://can-art99.github.io/flow/)

Safari veya Chrome'da bağlantıya dokun ve Oyna ya da Zen'i seç. Oyun dosyası indirmek gerekmez. GitHub Pages bu repoda main dalının kökünü kullanıyor. Kök index.html, onaylanan testin bağımsız kopyasıdır. Kaynak kodunu düzenlemek bu kopyayı kendiliğinden değiştirmez.

## Yerel test
Node.js 24 ile doğrulandı. Paket kurulumu gerekmez.

```sh
node --test
node build.mjs
```

Oluşan `dist/index.html` dosyasını bir tarayıcıda aç. **Oyna** ile üç canlı tur, **Zen** ile süresiz pratik başlar. Kaydırıcıyı işaretli aralığa getir ve ışık halkasını kristalin üzerinde yarım saniye tut. Klavyede ok tuşlarını kullanabilirsin. Web sürümü sanal parlaklık kullanır. Gerçek ekran ayarı değişmez.

Diğer dört sahne görsel önizlemedir. Hiçbir sensör izni gerekmez.
