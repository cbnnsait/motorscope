# MotorScope

Bağımsız MotorScope tanıtım sitesi ve motor izleme arayüzü.

Yayın adresi: https://cbnnsait.github.io/motorscope/

Açık/koyu tema tüm sitede çalışır ve tarayıcıda saklanır. Ana sayfadaki motor temsili bir stüdyo görselidir; fiziksel donanım fotoğrafı değildir. Paneldeki demo veriler açıkça örnek olarak belirtilir. Gerçek FFT hesaplaması Pi üzerindedir; tarayıcıda yeniden hesaplanmaz.

Bu statik site tek başına Pi'yi internete açmaz. Gerçek hesap ve motor verileri için erişilebilir Pi sunucusunda aynı origin altında panel kurulumu gerekir. Tanıtım ve demo sayfası giriş gerektirmez. Windows/Linux/APK bağlantıları mevcut özel GitHub sürüm deposuna gider.

GitHub Pages: main dalı, kök dizin. Python, Node veya özel bir site platformu çalışma sırasında gerekmez. Kendi alan adı ileride GitHub Pages özel alan adı ve DNS kaydı ile bağlanabilir; burada satın alınmış bir alan adı varsayılmaz.

Yerel önizleme: `python -m http.server 5187 --bind 127.0.0.1`.
