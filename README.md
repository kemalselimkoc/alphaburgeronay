# Alpha Burger / İçerik Stüdyosu

Müşteri paneli: https://kemalselimkoc.github.io/alphaburgeronay/

Repo kullanıcının son talebiyle herkese açıktır. Görseller şifresiz doğrudan erişilebilir. Panelin şifreli girişi kararları yazma yetkisini kontrol eder.

## Oturumlar

- Ömer Bey: kendisine iletilen müşteri şifresiyle giriş yapar. Kararlar sunucuda kalıcı saklanır, farklı cihazlarda aynı liste açılır.
- Demo: `demo` şifresiyle açılır. Yalnızca bu tarayıcıda deneme yapar; gerçek listeye yazamaz.

GitHub Pages statik arayüzü ve görselleri sunar. Gerçek kayıt API’si mevcut Alpha Burger Sites sunucusundadır. Pages oturumu üçüncü taraf çerez gerektirmez; oturum anahtarı sekme oturumunda tutulur. Çıkış sunucudaki oturumu geçersiz kılar. API yalnızca belirtilmiş Pages kaynağına ve kendi kaynağına izin verir. Sunucu şifresi repoya veya yayımlanan dosyalara eklenmez.

## İçerik

Revizyon 07: 16 gönderi, 16 story ve 4 üçlü grid; toplam 36 kart ve 48 orijinal PNG. Grid kararı panorama ve üç parçayı birlikte kapsar. Hazır MP4 bulunmadığından Video sekmesi boş durum gösterir.

Ürüne dokununca kesilmeden tam ekran açılır. Tam ekranda sağa onay, sola revizyon; sıradaki içerik aynı görünümde açılır. Not bırakma, geri alma ve kararları JSON indirme desteklenir. Masaüstünde gerçek piksel boyutunda inceleme korunur.

## Geliştirme ve yayın

Node 18+ ile `npm test` istemci, katalog ve dosya boyutlarını doğrular. `npm start` yerel statik önizlemeyi 127.0.0.1:4173 adresinde açar; yerel statik sunucuda yalnızca demo çalışır. Gerçek API sunucusu ayrı geliştirilir.

`node prepare-pages.mjs` yalnızca arayüz dosyalarını ve görselleri `_site/` içine paketler. `codex/alpha-onay-demo` dalına gönderilen değişiklikler `.github/workflows/pages.yml` ile test edilip Pages'e yayımlanır. Belgeler, testler ve geliştirme araçları web paketine alınmaz.

Sunucu kaynağı çalışma alanındaki `sites-alphaburgeronay-worker-batched/` projesinde; Worker ve D1 şema sürümleri orada tutulur. Sunucu değişiklikleri mevcut Sites projesine ayrıca yayımlanmalıdır. Doğrulanmış yayın bilgileri `GITHUB-YAYIN.md` dosyasındadır.

## Bilgisayar klasörleri

Panel Masaüstü, Render, Onaylananlar veya Onaylanmayanlar klasörlerine erişmez. Dosya taşıma/kopyalama bağlantısı etkin değildir. Gerçek onaylar sunucu kaydıdır; demo kararları bu kayıtlara aktarılmaz.

Önceki yayınların tarihsel kayıtları `YAYIN-BILGILERI.md` ve `MOBIL-REVIZYON.md` dosyalarında korunur. Güncel davranış bu README'dedir.
