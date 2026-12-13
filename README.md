# FLOW
Telefonun fiziksel özellikleriyle kontrol edilen kısa oyunlar. İlk inceleme sürümü **LUMEN**.

[Proje](PROJECT.md) · [Durum](STATUS.md) · [Oyunlar](GAME_MODES.md) · [Tasarım](DESIGN.md) · [Değişiklikler](CHANGELOG.md) · [Geliştirme kuralları](AGENTS.md)

## Telefonda oyna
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
