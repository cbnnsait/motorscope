# MotorScope

MotorScope web sitesinin güncel HTML, CSS ve JavaScript kaynakları. Tanıtım sayfası, açık/koyu tema, demo izleme paneli ve Windows / Linux / Android indirmeleri bu depodadır.

## Çalıştırma

Node.js 22 veya üzeri yeterlidir. Ek npm paketi veya ücretli araç gerekmez.

```sh
git clone https://github.com/cbnnsait/motorscope.git
cd motorscope
npm run dev
```

Tarayıcıda `http://127.0.0.1:5187` açın. Bu adres yalnız çalıştırdığınız bilgisayara aittir. VS Code için `MotorScope.code-workspace` dosyasını açabilirsiniz; F5 geliştirme sunucusunu ve Edge önizlemesini başlatır. Windows'taki `.cmd` başlatıcıları, sistemde Node.js / VS Code varsa veya isteğe bağlı `.tools/` kopyaları varsa çalışır.

## İnternete yayınlama

```sh
npm test
npm run build
```

Yayınlanacak klasör **`dist/`**. Adım adım teslim ve yayınlama bilgisi: [YAYINLAMA.md](YAYINLAMA.md).

`downloads/` içindeki APK, indirme manifesti ve Windows/Linux paket parçaları da depoya dahildir. Başka bilgisayarda derlemek için eski Codex klasörlerine veya `outputs/` dizinine ihtiyaç yoktur. Derleme, paketlerin SHA-256 değerlerini doğrular.

## Dosyalar

- `index.html`: sayfa içeriği ve panel yapısı.
- `style.css`: duyarlı tasarım, açık/koyu tema.
- `app.js`, `signal-utils.js`: panel etkileşimleri ve grafik yardımcıları.
- `downloads.js`, `downloads/`: siteden dosya indirme.
- `MotorScope.html`: CSS, JavaScript ve görselleri içine alınmış alternatif HTML. Uygulama indirmeleri için yanındaki `downloads/` klasörü gerekir.
- `scripts/`: geliştirme sunucusu ve yayın paketi üretimi.
- `_headers`, `_redirects`: destekleyen barındırmalarda indirme başlıkları ve `/MotorScope` yolu.

## Mevcut durum

Son yayındaki sürüm: https://motorscope.amicablepika4.chatgpt.site/MotorScope

Bu depo ve kodlar ChatGPT aboneliğinden bağımsızdır. Yukarıdaki eski yayının abonelik sonrası devam edeceği garanti edilmemiştir; yeni barındırmayı arkadaşınız kurabilir. Netlify hesabı bağlama işlemi tamamlanmadı; bu depoda Netlify oturumu veya anahtar yoktur.

Panel tanıtımda açıkça etiketlenmiş demo veri gösterir. Gerçek veri, hesap girişi ve kayıt kontrolü için Pi merkezinin aynı origin üzerinde `/api/` ve `/ws` uçlarını sağlaması gerekir. Statik yayın tek başına Ankara–İstanbul motor bağlantısı kurmaz. Pi, ESP32 ve FFT hesaplama kodları bu web tesliminde değiştirilmedi.
