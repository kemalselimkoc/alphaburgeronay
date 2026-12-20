> Tarihsel v2 mobil kontrol kaydıdır. Güncel sürüm gerçek sunucu onaylarını da destekler; README.md geçerlidir.

# Mobil tam ekran revizyonu

Canlı adres: https://alphaburgeronay.kubamaral.chatgpt.site

Ürüne dokununca görsel artık sayfa genişliğini değiştirmeyen tam ekran katmanında açılır. Telefonda arka sayfa sabitlenir; görsel ekran sınırları içinde, kesilmeden gösterilir. Tam ekranda sağa kaydırma onaylar, sola kaydırma revizyon ister ve sıradaki içerik aynı tam ekran içinde açılır. Butonlar, not alanı ve geri alma da aynı görünümde kullanılabilir. Gridin bir parçasında verilen karar üç parçaya birlikte uygulanır.

Mobil görünüm 900 piksele kadar tek sütun kullanır. Küçük ekranlarda metinler ve dokunma alanları büyütüldü. Yatay telefon yönü de bu düzene dahildir. Masaüstündeki %100 piksel büyütme/pan korunur; mobilde sayfayı genişletebilen bu kontrol gösterilmez. Tam ekran kapanınca önceki sayfa konumu geri gelir.

Yerel tarayıcı kontrolü: 320×568, 390×844, 844×390 ve masaüstünde 1280×900. 3240 piksel panorama %100 görünümünde kendi alanında kaydırılır; belge genişliği 1280 piksel kalır. İnceleme tamamlanması, grid parçası, revizyon notu ve geri alma kontrol edildi. Canlıda 390×844 görünümünde ürünün kendisine tıklama, sağ/sol gerçek sürükleme, sıradaki içeriğe geçme ve iki kararı geri alma doğrulandı. Görüntüleyici ve belge genişliği 390 piksel kaldı, tarayıcı hatası görülmedi. Test seçimleri geri alındı.

CSS/JS bağlantıları `v=2` ile yenilendi. Yedi otomatik test geçti; son JavaScript için sözdizimi kontrolü yapıldı. Kararlar hâlâ yalnızca tarayıcıda tutulur. Masaüstündeki dosyalara işlem yapılmaz.

Sites source commit: `64aebb7576a6baab6b852bb830dce6c61bd393c3`

Sites version: `appgprj_6b26bd83d1c081919914b27605bbfe0e~appgver_e4ad858ac7a8819186bcef28e91ae6bf`

Başarılı deployment: `appgdep_6b26c66d38448191b607dceb9fa28dbb`
