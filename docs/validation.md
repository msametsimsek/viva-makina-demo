# Viva Makina — Kod ve Performans Denetimi

Tarih: 3 Aralık 2026. Kaynak: Demo v5; sonuç: Demo v6.

## Sonuç

Kod biçimi, sıkı TypeScript, üretim derlemesi, 15 React render senaryosu ve 4 WhatsApp testi geçti. Sekiz uygulama yolunda 15’er doğrudan HTTP isteği ve 21 derleme dosyasının HTTP bütünlüğü kontrol edildi. npm outdated boş sonuç döndürdü; npm audit 0 bilinen açık bildirdi. Bu sonuçlar hatasızlık veya tarayıcı uyumluluğu garantisi değildir.

## Bağımlılıklar

| Paket | Kurulu sürüm |
|---|---|
| @fontsource-variable/manrope | 5.3.0 |
| bootstrap | 5.3.9 |
| react | 19.3.1 |
| react-dom | 19.3.1 |
| react-router | 8.5.3 |
| @types/react | 19.3.3 |
| @types/react-dom | 19.3.0 |
| @vitejs/plugin-react | 6.3.1 |
| prettier | 3.10.1 |
| typescript | 7.0.2 |
| vite | 8.4.1 |

Sürümler npm kayıt defteri üzerinden kontrol edildi. React/React DOM, Router, Bootstrap ve TypeScript zaten günceldi. Vite 8.4.0 → 8.4.1; React eklentisi 6.3.0 → 6.3.1 güncellendi. Lockfile korunarak yeni sürümler sabitlendi. Prettier ve yerel font paketi eklendi. Audit yalnızca kayıtlı paket açıklarını kapsar.

## Yapılan düzeltmeler

- Bileşenler, stiller ve kontrol scriptleri okunabilir biçime getirildi; tekrar çalıştırılabilir format kontrolü eklendi.
- Kullanılmayan 30 uygulama stil kuralı ve eski şablon bölümleri temizlendi. Bootstrap tabanı korundu; görüntü doğrulaması olmadan framework değiştirilmedi.
- Kullanılmayan değişken/parametre ve switch taşma kontrolleri etkinleştirildi.
- Görsel eşleştirmeleri genel glob yerine açık importlarla tanımlandı.
- Ana sayfa için ek lazy import zinciri kaldırıldı; diğer sayfalar ihtiyaç oldukça yükleniyor.
- Render/chunk yükleme hatalarında boş ekran yerine yeniden deneme/ana sayfa eylemleri olan ErrorBoundary eklendi. Bu ekranın tarayıcıda hata enjeksiyonuyla davranışı henüz doğrulanmadı.
- Form gönderme işleyicisi JSX içinden ayrıldı. Boşlukla doldurulmuş zorunlu alan kontrolü ve native e-posta doğrulaması korundu.
- WhatsApp için eksik/bozuk numara, Türkçe/satır sonları ve URL özel karakterleri, isteğe bağlı alanlar test edildi. Gerçek mesaj gönderilmedi.
- Render testi hizmet ID’lerini dosya metnini regex ile okumak yerine gerçek veri modülünden alıyor; biçim değişince test kapsamının sessizce azalması giderildi.
- Manrope fontu yerel pakete alındı, Google Fonts dış stylesheet/preconnect çağrıları kaldırıldı. font-display: swap kullanılıyor.

## Dosya boyutları

| Ölçüm | Sonuç |
|---|---|
| Temsili fotoğraflar | 510.3 kB → 427.0 kB (%16.3 azalma) |
| Derlenmiş CSS | 267.6 kB; gzip 42.4 kB |
| Tüm JS dosyaları | gzip toplam 94.2 kB |

Fotoğraflar WebP’ye dönüştürüldü; hero genişliği en fazla 1600px olarak düzenlendi. Kod temizliği her çıktıyı küçültmez: yerel font tanımları CSS’e eklendi, hata ekranı ve ana sayfanın ilk pakete taşınması başlangıç JS boyutunu artırdı. Bunlar ölçüm dosyalarında görülebilir. Font dosyaları 5 unicode alt kümesidir; tarayıcı metnin gerektirdiklerini seçer. Görsel kalite ve font çizimi tarayıcıda incelenmelidir.

## Yerel yenileme ölçümü

Aşağıdaki değerler aynı makinede cache-control:no-cache ile yapılan fetch isteklerinin tamamlanma süresidir. Sayfa JavaScript’ini çalıştırmaz, ekranı çizmez ve gerçek ziyaretçi hızını göstermez. Her yol 15 kez örneklendi.

| Yol | Ortanca | P95 |
|---|---|
| / | 3.08 ms | 52.67 ms |
| /about | 1.05 ms | 1.22 ms |
| /services | 0.93 ms | 2.6 ms |
| /contact | 0.89 ms | 4.81 ms |
| /services/fason-imalat | 0.88 ms | 1.03 ms |
| /services/bukum-isleri | 0.93 ms | 1.73 ms |
| /services/kaynakli-imalat | 0.88 ms | 6.16 ms |
| /services/ozel-makine | 0.8 ms | 2.89 ms |

Geliştirme sunucusu listen başlangıcı: 24.16 ms. İlk main.tsx dönüşüm yanıtı: 18.36 ms; tekrar istekler ortanca 1.31 ms / P95 136.82 ms. Bunlar tam tarayıcı refresh süresi veya HMR süresi değildir. Son Vite çıktısı derlemeyi 288 ms olarak raporladı; TypeScript ve npm başlatma süresi buna dahil değildir.

## Hata ve akış kapsamı

- Bilinmeyen sayfa/hizmet: 404 içerik render kontrolü.
- Türkçe arama ve kategori filtresi: sonuç sayısı ve boş durum kontrolü.
- Talep formunda hizmet ön seçimi; yanlış hizmet ID’sinde genel talep.
- İşletme WhatsApp numarası yokken gönderim pasif, önizleme erişilebilir.
- Tüm derlenmiş CSS dosyalarının yerel görsel/font yolları var.
- Üretim önizleme sunucusunda 8 yolda doğrudan açma/yenileme HTTP 200; bunun gerçek hosting rewrite ayarı yerine geçmediğine dikkat edin.

## Henüz doğrulanamayanlar

Chromium bu ortamda eksik; indirme 403 ile engellendi. Bu nedenle mobil taşma, gerçek sticky/hover davranışı, form odağı ve geçerlilik balonları, slider zamanlaması, gerçek WhatsApp açılışı, ekran okuyucu ve tarayıcı konsolu çalışma zamanı hataları uçtan uca doğrulanmadı. LCP/CLS/INP, Lighthouse/PageSpeed puanı, gerçek ağ/hosting performansı ölçülmedi. Herhangi bir PageSpeed puanı üretilmedi.

## Tekrar çalıştırma

```sh
npm ci
npm run check
npm run build
npm run verify:http
npm audit
npm outdated
```

Node.js 22.18+ kullanın. Gerçek yayın öncesi masaüstü/mobil tarayıcı denetimi, işletme bilgileri/WhatsApp numarası ve hosting SPA rewrite/cache ayarı tamamlanmalı. Demo noindex ayarı ve şablon lisansı notu korunuyor.
