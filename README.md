# Alpha / İçerik Stüdyosu — Onay demosu

Telefonda ve masaüstünde çalışan, bağımlılıksız statik içerik onay prototipi. Sağa kaydırma onaylar, sola kaydırma revizyon ister. Aynı kararları butonlarla da verebilirsin.

Gizli GitHub reposu: https://github.com/kemalselimkoc/alphaburgeronay — görünürlük **PRIVATE**. Kullanıcı talebi gereği repo public yapılmamalıdır. Müşteri, doğrudan görsellerin şifresiz erişilebilir olduğunu bilerek bu demo için herkese açık site yayınını açıkça onayladı. Repo PRIVATE kalır.

## Deneme hesapları

| Kullanıcı | Şifre | Çalışma biçimi |
|---|---|---|
| ömer (müşteri) | ömer | Yalnızca şifre isteyen giriş; tarayıcıya kayıt |
| demo | demo | Yalnızca demo; ayrı tarayıcı kaydı |

Her iki hesap da simülasyondur. Giriş ekranı arayüz kapısıdır; gerçek kimlik doğrulama veya içerik erişim koruması sağlamaz. Hesaplar kaynak kodunda bulunur; statik görseller doğrudan erişilebilir. Müşteri sürümünde sunucu tarafında oturum ve görsel yetkilendirmesi kurulmalıdır.

## Kapsam

- Revizyon 07: 16 gönderi (1080×1350), 16 story (1080×1920), 4 üçlü grid.
- Her gridde 3240×1440 panorama ve üç adet 1080×1440 parça.
- 36 onay kartı, toplam 48 orijinal PNG. Grid kararı panorama ile üç parçayı birlikte kapsar.
- Önceki seçkinin kontrol edilmiş güncel sürümleri ve 4 yeni gönderi/1 yeni grid içerir. Eski, reddedilmiş veya henüz revize edilmemiş 33 arşiv masteri müşteri seçkisine alınmadı. Bunlar ayrıca revize edilmeden “hazır” diye sunulmamalıdır.
- Müşteriye hazır revize MP4 bulunmadığından Video sekmesi boş durum ekranıdır; PNG başlangıç kareleri video diye sunulmaz.

## Kullanım

1. Bu klasörde `npm start` çalıştır.
2. Bilgisayarda `http://127.0.0.1:4173` aç.
3. Hesaplardan biriyle gir; kaydır veya butonları kullan.
4. Büyütme simgesiyle kesilmemiş PNG'yi aç. `%100 / Ekrana sığdır` ile gerçek piksel boyutuna geç.
5. Grid kartında Sol/Orta/Sağ düğmeleriyle parçaları ayrı incele.
6. Revizyon notu yaz, kararını geri al veya Kararlarım listesinden değiştir.
7. İstersen demo kararlarını JSON olarak indir. İndirme yalnızca bu düğmeye basıldığında olur; çıktı otomatik uygulanmaz.

Node 18+ gerekir; üçüncü taraf paket kurulumu gerekmez. `npm test` katalog, gerçek dosya boyutları, sürüm ayrımı, karar kuyruğu ve dışa aktarma mantığını doğrular.

Telefon bu bilgisayarın `127.0.0.1` adresine erişemez. Mobil paylaşım için bu private repodan ayrı bir HTTPS yayın adresi gerekir. Private repo, yayımlanan sitenin de private olduğu anlamına gelmez. Bu demo için kullanıcı herkese açık yayına açıkça izin verdi. Karşılama: Hoş geldiniz, Ömer Bey. Müşteri yalnızca ömer şifresini girer; demo hesabının şifresi demo. İki giriş de arayüz simülasyonudur. Yerel sunucu yalnızca bilgisayarda dinler; güvenlik duvarı veya ağ ayarı değiştirilmez.

## Dosyalara ne olur?

**Bu demo dosya dağıtımı yapmaz.** Masaüstü, Render, Onaylananlar veya Onaylanmayanlar klasörlerine erişmez; klasör oluşturmaz, dosya taşımaz ve kopyalamaz. Kararlar `localStorage` içinde hesap ve katalog sürümüne göre ayrılır. Oturum adı `sessionStorage` içindedir; tarayıcı verisi silinirse seçimler silinir. Başka telefon veya bilgisayara eşitlenmez.

`server.mjs` yalnızca GET/HEAD ile statik dosya okur; POST işlemlerini 405 ile reddeder. Dosya yazma veya dağıtma uç noktası yoktur. Sayfada yerel klasör erişimi, analitik, bulut veritabanı, arka plan senkronizasyonu veya hizmet çalışanı bulunmaz.

## Gerçek sürüm için iki yol

**Önerilen ilk adım: karar dosyası + kontrollü uygula.** Müşterinin seçimini alırız; senin bilgisayarında önizleme sunan bir uygulama bu dosyayı içe alır. Son onayından sonra Render'daki asılları koruyarak `Onaylananlar` veya `Onaylanmayanlar` altına kopyalar. Her zaman açık program veya açık ağ portu gerekmez. Demo etiketli raporların gerçek uygulayıcıda reddedilmesi gerekir.

**Tam otomatik:** Site kararları bir sunucuda saklar. Bilgisayarda açık duran yerel bağlantı uygulaması sunucudan kararları periyodik alır; yalnızca izin verilen Render kökünde eşleşen dosyaları kopyalar. Bilgisayar kapalıysa kararlar bekler. Telefona bilgisayar dosya yolu veya ağda açık bir dosya sunucusu verilmez.

Gerçek uygulayıcı için gereken kurallar:

- Hesapların gerçek oturumlarla ayrılması; demo kararlarının üretimden ayrı tutulması.
- İçerik kimliği + revizyon + dosya özeti eşleşmesi; yeni revizyona eski onayın uygulanmaması.
- Yalnızca Gönderi/Story/Grid/Video ve bilinen dosyaları içeren sunucu tarafı katalog; rapordaki keyfî dosya yollarına güvenilmemesi.
- Gridin üç parçasının birlikte kopyalanması; tekrar eden kararlarda gereksiz çift kopya oluşmaması.
- Karar değişince önceki sınıflandırmanın güncellenmesi; çakışmalarda üzerine yazılmaması ve işlem günlüğü tutulması.
- `Onaylanmayanlar` klasörü revizyon isteği anlamına gelir; silme anlamına gelmez.
- İlk gerçek bağlantı sırasında hedef Render klasörü seçimi ve dosya işlemlerinin ayrıca etkinleştirilmesi.

Bu bağlantı uygulaması ve klasör işlemleri **henüz uygulanmadı**.

## Repo dosyaları

`index.html`, `styles.css`, `app.js`, `review.js`, `data.js`, `assets/` doğrudan statik barındırılabilir. Tüm yollar görecelidir; alt dizinde de çalışır. `prepare.mjs` sadece geliştirme sırasında proje içindeki son revizyondan varlıkları demo klasörüne hazırlar; yayımlanan sitede çalışmaz. `tests/` ve bu README geliştirme belgeleridir.

## Doğrulama

Edge üzerinde telefon genişliğinde gerçek sağ/sol sürükleme, yanlış/doğru giriş, karar notu, geri alma, yenilemede kayıtların korunması, alpha/demo ayrımı, grid parçaları, %100 orijinal PNG boyutu ve boş Video ekranı kontrol edildi. Demo hesabındaki test kararları sıfırlandı. Otomatik mantık testleri geçti.

