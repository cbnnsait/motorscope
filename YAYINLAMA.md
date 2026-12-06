# MotorScope — arkadaşınıza teslim ve yayınlama rehberi

## 1. Depoyu indirin

Depo: https://github.com/cbnnsait/motorscope

`git clone` veya GitHub'daki Code → Download ZIP ile alın. ZIP kullanıyorsanız önce arşivi çıkarın. Node.js 22+ ve tercihen VS Code kurulu olsun.

## 2. Yerelde kontrol edin

```sh
npm run dev
```

`http://127.0.0.1:5187` adresini açın. Tanıtım, panel, tema ve indirme düğmeleri bulunur. Gerçek motor verisi için Pi bağlantısı ayrıca kurulmalıdır.

## 3. Yayın paketini üretin

```sh
npm test
npm run build
```

**Yalnız `dist/` klasörünün içeriğini yayınlayın.** HTML, CSS, JavaScript, görseller ve indirme dosyaları burada hazırlanır. Node.js yalnız hazırlık için kullanılır; site statik olduğundan barındırmada sürekli çalışan Node sunucusu gerekmez.

## 4. Kendi barındırmanızda yayınlayın

Netlify, statik dosya sunabilen başka bir barındırma veya kendi sunucunuz kullanılabilir. Netlify'de kendi ücretsiz hesabınızla giriş yapıp Add new project → Deploy manually üzerinden `dist/` klasörünü yükleyebilirsiniz. Geçici anonim yayın kalıcı teslim yerine kullanılmamalıdır. Alan adını ve barındırma hesabını proje sahibinin kontrolünde tutun; ücretli planı kendiliğinizden açmayın.

`_redirects`, destekleyen hizmette `/MotorScope` isteğini `MotorScope.html` ile karşılar. Başka sunucuda eşdeğer bir yol tanımlayın veya kökteki `index.html` sayfasını kullanın. `_headers`, destekleyen hizmette APK'nın ek dosya olarak indirilmesini ve temel HTTP başlıklarını ayarlar. HTTPS kullanın.

## 5. Uygulama indirmeleri

- Windows: `MotorScope-Kurulum.exe` (x64, mevcut MS uygulamasını kullanıcı uygulama klasörüne çıkarır ve masaüstü kısayolu oluşturur).
- Linux: `MotorScope-Linux-MS-x86_64.tar.gz` (x86_64 masaüstü; Raspberry Pi ARM sürümü değildir).
- Android: `MotorScope-Android-MS-Preview.apk` (Android 10+, önizleme).

APK aynı origin üzerinden doğrudan iner. Windows ve Linux dosyaları, barındırmanın tek dosya boyutu sınırına takılmamak için 8 MiB parçalar halinde saklanır. Düğme, parçaları indirip birleştirir, SHA-256 doğrulaması yapar ve orijinal EXE / TAR.GZ dosyasını kaydeder. GitHub hesabı veya yönlendirmesi gerekmez. **`downloads/` klasörünü ve `manifest.json` dosyasını atlamayın.** Büyük dosyalar indirme düğmesine basılana kadar yüklenmez.

Yeni uygulama sürümü eklerken `scripts/package-downloads.mjs` içindeki beklenen SHA-256 değerlerini yeni sürüme göre güncelleyin ve orijinal paketlerin klasörünü `MOTORSCOPE_PACKAGE_DIR` ortam değişkeniyle belirtin. Normal derleme depoda zaten bulunan paketleri doğrulayıp yeniden kullanır.

## 6. Yayın sonrası kontrol

Ana sayfa, telefon görünümü, açık/koyu tema, üç indirme düğmesi ve indirilen dosyaların `downloads/SHA256.txt` değerlerini kontrol edin. Gerçek Pi kayıt/FFT bağlantısı ve Windows kurulumunun tam uçtan uca testi ayrı fiziksel doğrulama gerektirir; web indirme testinin geçtiği bu testlerin de geçtiği anlamına gelmez.

## Veri ve hesaplar

Depoda parola, Netlify tokenı, Pi kullanıcı oturumu veya ölçüm kaydı bulunmaz. Web arayüzüne gerçek giriş için mevcut Pi API ve WebSocket entegrasyonu gereklidir. İnternetten Pi erişimini ayrıca tasarlayın; statik sunucu tek başına uzaktan kontrol sağlamaz.
