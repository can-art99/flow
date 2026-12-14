# FLOW · iPhone'da TestFlight

## 15 Aralık 2026 · Flowy simgesi ve TestFlight
7.1 salt okunur sorgulanır. Güncel dahili build için yalnızca tek dahili grup varsa ve 5.1 bu gruba bağlıysa bekleyen atama tamamlanabilir. Yeni grup veya kullanıcı eklenmez. Başarı için IN_BETA_TESTING ve grup üyeliği aranır. İşleme beklemede kalırsa aynı yüklemeyi tekrarlama.

Yalnızca `can-art99/flow` deposundaki `test/native-lumen` dalı kullanılır. Mac, Expo Go ve bilgisayarda Node kurulumu gerekmez. GitHub Actions, Apple için iOS uygulamasını macOS üzerinde derler. Test sayfası ve diğer oyunlar etkilenmez.

## 1. Apple kaydı

Apple Developer Program üyesi bir ekipte gerekli yetkilere sahip olmalısın. Sadece TestFlight davetine sahip olmak yeterli değildir. Aynı kayıt zaten varsa tekrar oluşturma.

1. [Apple Developer → Identifiers](https://developer.apple.com/account/resources/identifiers/list) bölümünde **+ → App IDs → App** seç. Description için FLOW Lumen, Explicit Bundle ID için `com.canart99.flow` yaz. Continue ve Register ile kaydet.
2. [App Store Connect → Apps](https://appstoreconnect.apple.com/apps) altında **+ → New App** seç. Platform iOS, birincil dil Türkçe, Bundle ID yukarıdaki değer, uygulama adı Flowy, örnek SKU `FLOW-IOS-001`. Uygulama adı kullanımdaysa ayırt edici bir ad seç. Kullanılamayan Bundle ID'yi değiştirmeden önce projedeki kimliği ve imzalama denetimini birlikte güncelle.
3. Bu uygulamayı App Store incelemesine göndermene gerek yok.

## 2. Bir defalık GitHub ayarı

[FLOW → Settings → Secrets and variables → Actions](https://github.com/can-art99/flow/settings/secrets/actions) sayfasında **New repository secret** ile aşağıdaki dört değeri ayrı ayrı ekle. Mevcut bir ekip anahtarı kullanılacaksa doğru Apple ekibine ait olmalı ve otomatik imzalama ile build yükleme yetkisini taşımalı. Başka bir repoya eklenmiş sırlar FLOW'a kendiliğinden aktarılmaz.

| GitHub secret adı | Nereden alınır |
| --- | --- |
| APPLE_TEAM_ID | [Apple Developer üyelik bilgileri](https://developer.apple.com/account/) içindeki 10 karakterli Team ID |
| ASC_KEY_ID | [App Store Connect → Users and Access → Integrations](https://appstoreconnect.apple.com/access/integrations/api) içindeki App Store Connect API ekip anahtarının Key ID değeri |
| ASC_ISSUER_ID | Aynı ekip anahtarları sayfasındaki Issuer ID |
| ASC_PRIVATE_KEY | Bu Key ID ile eşleşen .p8 dosyasının başlık ve son satırı dahil tamamı. Base64'e tekrar dönüştürme. |

Team ID ekibi, Key ID ise API anahtarını tanımlar. İkisi de 10 karakter olabilir. İş akışı bu alanlara aynı değer girilirse yüklemeyi durdurur.

Ekip anahtarları başka uygulamalara da yetki verebilir. Gereken en dar yetkileri kullan. Apple oturum bilgilerini ve özel anahtarı sohbete, iş akışına, repoya, ekran görüntüsüne veya hata kaydına koyma. GitHub'da yalnızca Secrets alanını kullan. Özel anahtarın içeriğini GitHub'a girdikten sonra yeniden okuyamazsın. Güvenli bir kopyasını sakla. Var olan anahtarları veya sertifikaları iptal etme.

## 3. Test derlemesini başlat

- [Akışları izle](https://github.com/can-art99/flow/actions). Bu dalda tetikleme, özel istek dosyasının değişmesiyle yapılır.
- [Derleme isteğini düzenle](https://github.com/can-art99/flow/edit/test/native-lumen/mobile/ios-request.txt). Dalın **test/native-lumen** olduğunu kontrol et. İçerik `check` veya `check-2` gibi bir kontrol isteğiyse Xcode imzasız bir derleme yapar. Apple'a gönderim olmaz.
- Yeni bir dahili yükleme istendiğinde son `testflight-N` değerindeki sayıyı bir artırıp doğrudan bu dala kaydet. Örneğin `testflight-2` sonrasında `testflight-3` kullanılır. Bu işlem manuel başlatma işlevi görür. Sıradan kod değişiklikleri yükleme başlatmaz. İstek numarası ile Apple build numarası farklıdır. Build numarası GitHub çalıştırma numarası ve deneme sayısından üretilir.
- Xcode önce imzasız arşiv oluşturur, dışa aktarırken dağıtım için imzalar. Yeni bir iOS yetkisi eklenirse arşivleme öncesinde imzalama yöntemini gözden geçir. Başka projelerin imzalama kaynaklarını değiştirme.
- Yükleme sonrasında son adım aynı uygulama ve build numarasını Apple üzerinden sorgular. `Apple processing complete` işleme aşamasının bittiğini doğrular. Durum sorgusu uyarı verirse tekrar yükleme başlatmadan App Store Connect üzerinden doğrula.

## 4. iPhone'a yükle

Apple build'i işledikten sonra App Store Connect → Flowy → TestFlight altında varsa ihracat uyumluluğu sorularını yanıtla. Internal Testing grubuna kendi yetkili hesabını ve build'i ekle. iPhone'da [TestFlight](https://apps.apple.com/tr/app/testflight/id899247664) uygulamasında daveti kabul edip Flowy'yi yükle. Bu iş akışında testFlightInternalTestingOnly açıktır. Dış test veya App Store dağıtımı yapılmaz.

İlk denemede gerçek ekran parlaklığını aç, Zen'i seç, çubuğu yatay ve oyun alanını dikey kaydır. Mola ve ana ekrana dönüşte seviyenin geri yüklenmesini kontrol et. Diğer beş modda Mola üzerinden 01 ve 10 arasında geçiş yap. ECHO ses iznini ve reddedildiğinde dokunmayı, POLAR ve MOMENTUM titreşimini, çıkış sonrası kayıtları dene.

## Başvuru
[App ID](https://developer.apple.com/help/account/identifiers/register-an-app-id/) · [Uygulama kaydı](https://developer.apple.com/help/app-store-connect/create-an-app-record/add-a-new-app) · [Apple API](https://developer.apple.com/help/app-store-connect/get-started/app-store-connect-api) · [Dahili test](https://developer.apple.com/help/app-store-connect/test-a-beta-version/add-internal-testers)

## Sürüm gruplaması
Aynı sürüm başlığında kalmak için mobile/app.json içindeki expo.version değeri 0.2.1 olarak kalır. GitHub Actions her derlemede CFBundleVersion değerini otomatik artırır. 0.2.0 eski sürüm başlığıdır. Uygulama kimliği değişmez.

6.1 ile işlem sonucu, dahili test durumu ve grup ataması ayrı sorgulanır. Kontrol yalnızca okur. Bir doğrulama uyarısında tekrar yüklemeden önce App Store Connect üzerinde aynı build numarasını kontrol et.
