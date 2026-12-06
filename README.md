# MotorScope — Visual Studio Code web projesi

MotorScope tanıtım sitesi ve izleme arayüzü. HTML, CSS ve JavaScript kaynakları doğrudan bu klasördedir; bir site oluşturucu çalışma zamanı veya uzantı gerekmez.

## Windows'ta aç ve çalıştır

1. `VS-Code-ile-Ac.cmd` dosyasına çift tıklayın. `MotorScope.code-workspace` VS Code'da açılır.
2. Siteyi açmak için `MotorScope-Web-Baslat.cmd` dosyasına çift tıklayın. Adres: **http://127.0.0.1:5187**.
3. VS Code'da dosyayı kaydedince tarayıcı otomatik yenilenir. Sunucuyu kapatmak için başlatma penceresinde Ctrl+C kullanın.

VS Code içinden F5, Edge hata ayıklayıcısını ve geliştirme sunucusunu başlatır. Terminal → Run Task menüsünde siteyi başlatma, yayın paketi ve test görevleri de vardır. `index.html` içerik, `style.css` tasarım, `app.js` panel davranışı, `assets/` görseller içindir.

Bu bilgisayarda resmi VS Code ve Node.js taşınabilir kopyaları `.tools/` altında hazırlanmıştır. Bu klasör Git'e/yayına dahil edilmez. Başka bir bilgisayarda VS Code ve Node.js 22+ kuruluysa aynı çalışma alanı kullanılabilir. Komutlar:

```text
node scripts/dev-server.mjs
node scripts/build.mjs
node --test tests/signal-utils.test.cjs tests/dev-server.test.mjs
```

Standart Node.js/npm kurulumunda `npm run dev`, `npm run build` ve `npm test` de kullanılabilir; harici paket kurulması gerekmez.

## Yayın

`node scripts/build.mjs` yalnız gerekli web dosyalarını `dist/` içine kopyalar. Yerel geliştirme sunucusu, editör dosyalarını, `.git/` ve `.tools/` içeriğini sunmaz. Üretilen `dist/` herhangi bir statik barındırma hizmetinde yayınlanabilir.

Mevcut bağımsız yayın: https://cbnnsait.github.io/motorscope/

VS Code siteyi geliştirme ortamıdır; kendiliğinden `.com` veya başka bir internet alan adı vermez. Özel adres için alan adı/DNS ve barındırma ayarı gerekir.

## Ölçüm bağlantısı

Açık/koyu tema ana sayfa ve panelde ortaktır, tercih tarayıcıda saklanır. Motor görseli temsili bir stüdyo görselidir. Bu yerel sürümde panel açıkça etiketlenmiş demo verilerle açılır. Gerçek hesap/ölçüm için Pi'nin aynı origin üzerindeki `/api/` ve `/ws` uçları gerekir; geliştirme sunucusu bunları taklit etmez. Yerel veya statik sitenin varlığı tek başına Ankara–İstanbul erişimi sağlamaz. Pi/ESP32 ve FFT hesaplama kodu bu düzenlemede değiştirilmedi.
