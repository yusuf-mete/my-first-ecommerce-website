# Bandage - E-commerce projesi

GitHub kaynak deposu: https://github.com/yusuf-mete/my-first-ecommerce-website

T01 ve T02 için ilk kaynak kodu teslimi. Ana sayfa Figma'daki `ecommerce-desktop-1` ve `ecommerce-mobile-1` tasarımlarını esas alır. Diğer sayfalar ilgili görev numarasını gösteren yer tutuculardır.

## Mac'te çalıştır

1. ZIP'i aç. `bandage-ecommerce` klasörünü VS Code'da aç.
2. VS Code > Terminal > New Terminal.
3. `npm ci` çalıştır. Bu komut `package-lock.json` içindeki sürümleri kurar.
4. `npm run dev` çalıştır.
5. Terminalde yazan yerel adresi Safari'de aç. Varsayılan adres `http://127.0.0.1:5173`.

Alternatif: `Baslat.command` dosyasını çalıştır. macOS çalıştırma izni isterse Terminal'de proje klasöründeyken `chmod +x Baslat.command` çalıştır. Başlatıcı Safari'yi otomatik kontrol etmez; adresi kendin açarsın.

## Komutlar

| Komut | Sonuç |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm test` | Tarayıcı açmadan temel ve sunucu tarafı render kontrolleri |
| `npm run build` | Üretim paketi: `dist/` |
| `npm run preview` | Derlenmiş paketi yerel sunucuyla açma |
| `npm run check` | Testler ve üretim derlemesi |

Node.js 22.12 veya üzeri gerekir. Bu teslim Node.js 24 üzerinde hazırlanmıştır. Proje React 18, Vite, React Router **5.3.4**, Tailwind **3.4.19**, klasik Redux ve Redux Thunk kullanır. Router v5 ve klasik Redux seçimi kanban yönergesinden gelir.

## Dosya yapısı

- `src/layout/`: bütün sayfalarda ortak Header, PageContent ve Footer.
- `src/pages/HomePage.jsx`: ana sayfa bölümleri.
- `src/components/`: Carousel, ProductCard, ResponsiveImage ve DesignIcon.
- `src/data/home.js`: ana sayfa için tasarım verileri. Bunlar API ürünü değildir.
- `src/data/assets.js`: yerel Figma görsellerinin eşlemesi.
- `public/assets/figma/`: kalıcı görsel/SVG dosyaları.
- `src/store/`: Redux başlangıç bağlantısı. T09'un iş kuralları henüz eklenmedi.
- `src/services/api.js`: Axios başlangıç bağlantısı. Bu aşamada API çağrısı yapılmaz.
- `tailwind.config.js`: Figma renk ve yazı tipi tanımları.
- `docs/`: görev raporları ve Safari kontrol listesi.

## Kapsamın sınırları

- Ürünler ve fiyatlar Figma'daki örnek veridir. T12-T16'da API verisi bağlanacak.
- Sepet, giriş, kayıt, sipariş ve diğer sayfalar bu teslimde uygulanmadı. İlgili bağlantılar hangi görevin beklediğini gösterir.
- Newsletter formu e-posta göndermez/kaydetmez; bunu gönderimden sonra açıkça bildirir.
- Slider'ların ilk slaytları Figma'yı esas alır. İkinci slaytlardaki kısa metinler gezinmenin çalışmasını göstermek için eklenmiş demo içeriğidir; ayrı Figma ekranı oldukları iddia edilmez.
- Menüdeki sepet ve favori sayacı boş başlangıç durumunda **0** gösterir. Figma'daki sabit 1 sayıları gerçek kullanıcı verisi değildir.
- Safari ve görsel eşleşme kontrolü kullanıcının talebiyle bekletildi. Piksel düzeyinde eşleşme doğrulanmış değildir.
- Kaynak kodu GitHub deposuna aktarılmıştır. 13 Aralık tarihli PDF raporları ilk teslimin tarihsel kaydıdır; güncel durum için `docs/TESLIM-DURUMU.md` dosyasını kullan.
- GitHub Projects durumları değiştirilmedi. Mevcut GitHub bağlantısında Projects kartı güncelleme yeteneği yok.
- Canlı yayın yapılmadı. Netlify ve Vercel yapılandırmaları hazırdır; T01'in yayın koşulu bekler.

## Yayına hazırlık

Vercel veya Netlify'da bu GitHub deposunu içe aktar. Derleme komutu `npm run build`, çıktı klasörü `dist`. SPA adreslerinin yenilemede açılması için gerekli yönlendirmeler depoda bulunur. Yayın adresi açılıp kontrol edilmeden T01 Done değildir.

## Tasarım kaynağı

- Masaüstü: https://www.figma.com/design/oiFrLyrpmFt872xgrER026?node-id=2984-6640
- Mobil: https://www.figma.com/design/oiFrLyrpmFt872xgrER026?node-id=2984-6638
- Kanban: https://github.com/users/yusuf-mete/projects/1

Görseller indirildi; uygulamada süresi dolan Figma bağlantısı kullanılmaz. Orijinal kitin görsel/şablon lisansı geçerlidir.

## GitHub üzerinden devam etme

GitHub Desktop > File > Clone Repository > URL alanında `https://github.com/yusuf-mete/my-first-ecommerce-website.git` adresini kullan. Klonlanan klasörü VS Code'da aç; `npm ci` ile paketleri kur ve `npm run dev` ile çalıştır. Yeni görevler ayrı commit'lerle bu depoda sürdürülecek.
