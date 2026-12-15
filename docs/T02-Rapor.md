# T02 - Home Page

Tarih: 13 Aralık 2026. Durum: Ana sayfa kodu hazır; Safari ve görsel eşleşme kontrolü bekliyor. Kart Done'a taşınmadı.

## Seçilen tasarım

Bandage temasındaki ecommerce-desktop-1 (1440 x 6197 referans çerçevesi) ve ecommerce-mobile-1 (414 x 14518 referans çerçevesi). Bunlar referans tasarım boyutlarıdır; uygulamanın ölçülmüş çıktı boyutları değildir.

## Yapılanlar

1. Ortak Header, PageContent ve Footer oluşturuldu. Her rota aynı yerleşimi kullanıyor.
2. Mobil öncelikli Tailwind sınıfları ve Flex düzenleri yazıldı. index.css yalnızca Tailwind yönergelerini içerir; ayrı ürün CSS sınıfları tanımlanmadı.
3. Üst bilgi şeridi, masaüstü/mobil menü, arama alanı ve mağaza menüsü hazırlandı.
4. New Collection slider'ı Embla Carousel ile uygulandı. Oklar, göstergeler, sürükleme ve klavye okları desteklenir. Otomatik kaydırma yoktur.
5. Editor's Pick için erkek, kadın, aksesuar ve çocuk kartları oluşturuldu.
6. Yeniden kullanılabilir ProductCard ile sekiz örnek ürün gösterildi. Ürün görseli, kategori, eski/yeni fiyat ve renk görseli veri dosyasından gelir.
7. Vita Classic slider'ı, Neural Universe kampanya alanı ve üç Featured Posts kartı eklendi.
8. Footer bağlantıları ve newsletter formunun arayüzü eklendi. Newsletter gerçek gönderim yapmaz; gönderim sonrası bunu bildirir.
9. Masaüstü ve mobil kaynakları için 56 görsel/SVG yerel dosyaya indirildi. 26 görselin uzak adı PNG, gerçek içeriği JPEG olduğundan yerel uzantıları .jpg olarak düzeltildi; piksel verisi değiştirilmedi.

## Tema değerleri

- Yazı tipi: Montserrat.
- Ana metin: #252B42. İkincil metin: #737373.
- Ana mavi: #23A6F0. Yeşil buton: #2DC071.
- Koyu yeşil: #23856D. Açık zemin: #FAFAFA.
- Masaüstü ana başlık: 58/80 px. Mobil ana başlık: 40/50 px.
- Ana içerik hedef genişliği: 1050 px. Tek ürün kartı masaüstünde 239 px, mobilde en fazla 348 px.

## Davranış ve kapsam

Bu teslim T02 ana sayfa aşamasıdır. Giriş, kayıt, mağaza, ürün detayı ve sepet bağlantıları ilgili görev numarasını gösteren bekleyen sayfalara gider; bu sayfalar tamamlandı sayılmaz. Ürün verileri Figma örneğidir. T12-T16 API bağlantısı yapılmadı. Sepet/favori sayacı boş durum için 0'dır. İkinci slider metinleri demo gezinme içeriğidir. Blog kartları kısa bir örnek önizleme açar.

## Doğrulama

7 otomatik kontrol ve üretim derlemesi başarılı. Yerel üretim sunucusunda 4 rota ve 56 görsel dosyası HTTP üzerinden kontrol edildi. Ortak yerleşim tekilliği, rota erişimi, yerel varlıkların varlığı/biçimleri ve tasarım verilerinin bütünlüğü kontrol edildi. Bu testler JavaScript'i gerçek Safari'de çalıştırmaz; ekran görüntüsü veya görsel eşleşme kanıtı oluşturmaz.

## Tamamlanmamış kabul koşulları

Safari'de 1440 px, 414 px ve 375 px genişliklerde kontrol yapılmadı. Slider, menü, odak, form ve görsel kırpma davranışları gerçek tarayıcıda doğrulanmadı. Bu nedenle piksel düzeyinde eşleşme ve tüm etkileşimlerin tarayıcıda çalıştığı iddia edilmez. Projects kartının durumu güncellenmedi.

## Sunumda kullanılacak anlatım

"Ana sayfayı Figma'daki Bandage temasından geliştirdim. Masaüstü ve mobil ekranları aynı React bileşenleriyle, mobil öncelikli Tailwind ve Flex kullanarak oluşturdum. Ürün kartını ve slider'ı yeniden kullanılabilir parçalara ayırdım. Renkler ve yazı tipi merkezi tasarım değerlerinden geliyor. Görselleri projeye indirerek geçici Figma adreslerine bağımlılığı kaldırdım. Gerçek ürün ve kullanıcı işlemleri sonraki kanban görevlerine bırakıldı."

Kaynaklar:
- https://www.figma.com/design/oiFrLyrpmFt872xgrER026?node-id=2984-6640
- https://www.figma.com/design/oiFrLyrpmFt872xgrER026?node-id=2984-6638
- Bu konuşmada daha önce ayrıntılı okunan T02 kartı. Güncel pano bu oturumda yeniden okunamadı.
