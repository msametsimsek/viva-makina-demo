# Viva Makina — Denetlenmiş Demo v6

React + TypeScript + Vite ile hazırlanmış, fason imalat/kaynak/büküm/özel makine odaklı demo. Node.js 22.18+ (24 LTS önerilir).

## Çalıştırma

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

`--host 127.0.0.1` yalnızca bu bilgisayardan erişim içindir; ağdaki telefon testi için `--host 0.0.0.0` kullanın.

## Kontroller ve derleme

```sh
npm run check
npm run build
npm run verify:http
npm run preview -- --host 127.0.0.1
```

`check`: biçim kontrolü, sıkı TypeScript, WhatsApp testleri ve sayfa render kontrolleri. `verify:http`: build sonrası yerel HTTP yanıtları, dosya bütünlüğü ve geliştirme sunucusu ölçümleri. Tarayıcı veya PageSpeed testi değildir. `npm run format` kaynakları biçimlendirir.

## Yapı

- `src/pages`: sayfa bileşenleri.
- `src/components`: ortak arayüz ve ana sayfa bölümleri.
- `src/data`: hizmetler ve işletme ayarları.
- `src/lib`: açık görsel eşleştirmeleri ve WhatsApp mesaj/link üretimi.
- `src/styles`: temel şablon, uygulama, header, Viva düzeni ve tipografi/form stilleri. Görsel regresyon testi olmadığı için stiller tek dosyada yeniden yazılmadı; kullanılmayan kurallar temizlendi.
- `scripts`, `tests`: tekrar çalıştırılabilir kontroller.
- `docs`: ölçüm çıktıları ve lisans notu.

## WhatsApp

`src/data/company.ts` içindeki `whatsappNumber` değerine ülke koduyla onaylı işletme numarasını yazın. Türkiye: 90 + 10 haneli numara; başa 0 eklemeyin. Boş/geçersizse gönder butonu pasiftir. Değişiklikten sonra yeniden derleyin.

Önizleme form bilgilerini gösterir. Gönder, hazır mesajla WhatsApp sohbetini açar. Son gönderimi kullanıcı WhatsApp içinde yapar. Teslim teyidi veya otomatik gönderim yoktur. Form sunucuya veri göndermez ve kalıcı kayıt tutmaz. Telefon/WhatsApp hesabı uydurulmamıştır.

## Yayın

`dist` yayın klasörüdür. Sunucu bulunamayan uygulama yollarını `index.html` dosyasına yönlendirmelidir; Netlify için `_redirects` dahildir. Fontlar yereldir ve `font-display: swap` kullanır. Demo `noindex,nofollow` ile korunur; gerçek yayın sırasında işletme onayıyla değiştirin.

Gerçek iletişim bilgileri, hizmet kapsamı ve fotoğraflar henüz sağlanmadı. Fotoğraflar temsilidir. Logo yerine geçici yazı marka kullanılır. Referans/sertifika/kapasite iddiası eklenmemiştir.

## Lisans

Kaynak Weldork lisansı `TEMPLATE-LICENSE.txt` içinde korunmuştur. Kullanıcı isteğiyle görünür imza Megriva'dır. Mevcut ücretsiz şablon lisansı HTML Codex atfı gerektirdiğinden atıfsız müşteri yayını için uygun izin/lisans gerekir. Font lisansı SIL OFL'dir ve paketle birlikte gelir.

## Doğrulama sınırı

Bu ortamda Chromium eksik ve tarayıcı indirme isteği 403 ile engellendi. Mobil taşma, sticky alan, hover, form etkileşimleri, gerçek WhatsApp açılışı ve Core Web Vitals henüz tarayıcıda doğrulanmadı. Yerel HTTP süresi gerçek sayfa açılış süresi değildir. Ayrıntılar `docs/validation.md` içinde.

## v7 — Hizmet detayları

Tekrarlanan hero ve başlık, genel kategori etiketi, açıklama dolgusu ve mavi dönüş linki kaldırıldı. Sayfa kısa gezinme izi, hizmet görseli, tek başlık, açıklama ve tek teklif butonuyla düzenlendi. Diğer hizmetler üç kartla sunulur. Ortak hizmet listesi Bootstrap negatif row gutter yerine CSS grid kullanır; bölüm başlığının üzerine taşan kart sorunu giderildi. Görsel tarayıcı testi bu ortamda yapılamadı.
