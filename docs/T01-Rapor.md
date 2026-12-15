# T01 - Project Setup

Tarih: 13 Aralık 2026. Durum: Kod hazırlığı tamam; yeni GitHub deposu, canlı yayın ve Safari doğrulaması bekliyor. Kart Done'a taşınmadı.

## Amaç

Figma'daki görünümü çalıştırılabilir, geliştirilebilir bir React uygulamasına dönüştürecek temel ortamı hazırlamak.

## Yapılanlar

1. Sıfırdan React + Vite projesi oluşturuldu.
2. Kanbanın istediği React Router v5, klasik Redux, Redux Thunk, Redux Logger, Tailwind, Axios, Toastify ve ikon kütüphanesi kuruldu. Sonraki görevler için React Hook Form da hazırlandı.
3. Redux Provider uygulamaya bağlandı. Üç başlangıç alanı tanımlandı: client, product, shoppingCart. T09'daki iş kuralları ve action creator'lar bu aşamanın kapsamında değil.
4. Axios için merkezi API istemcisi oluşturuldu. API adresi çevre değişkeniyle değiştirilebilir. Bu teslimde gerçek API çağrısı veya hesap açma işlemi yapılmadı.
5. Geliştirme, test, üretim derleme ve yerel önizleme komutları tanımlandı. Sürümler package-lock.json ile sabitlendi.
6. Mac için Baslat.command başlatıcısı, README, Netlify ve Vercel SPA yapılandırmaları eklendi.

## Teknik tercihlerin gerekçesi

- React Router 5.3.4: T01 yönergesindeki v5 koşulunu karşılar. Sonraki görevlerde Switch, Route ve protected route yapıları aynı sürümle geliştirilecek.
- React 18.3.1: Router v5 ile birlikte kullanılan, belirlenmiş bir temel sürüm.
- Tailwind 3.4.19: tasarım değerlerini yapılandırma dosyasında tutar; özel CSS sınıfları oluşturmadan mobil öncelikli düzen sağlar.
- Klasik Redux + Thunk: T09 açıkça Redux Toolkit yerine bu yapıyı istiyor.
- Yerel Montserrat ve yerel görseller: çalışma sırasında geçici Figma bağlantılarına bağımlılığı kaldırır.

## Doğrulama

- 7 otomatik kontrol geçti; 3'ü doğrudan başlangıç altyapısını, 4'ü T02 yapısını kontrol eder.
- npm run build başarılı. Yerel üretim sunucusunda 4 rota ve 56 görsel dosyası HTTP 200 ile yanıt verdi. Bu, tarayıcı görünüm testi değildir.
- npm audit --omit=dev: bilinen üretim bağımlılığı açığı raporlanmadı. Bu kontrol tam güvenlik incelemesi değildir.
- Safari açılmadı. Kullanıcı tarayıcı doğrulamasını açıkça bekletti.

## Tamamlanmamış kabul koşulları

Yeni GitHub kaynak deposu henüz yok. Mevcut GitHub eklentisi depo oluşturma ve Projects kartı güncelleme işlemlerini sunmuyor. Vercel/Netlify/Render üzerinde canlı yayın da yapılmadı. Bu nedenle T01'in tamamı Done olarak raporlanamaz.

## Sunumda kullanılacak anlatım

"İlk aşamada uygulamanın teknik temelini kurdum. React bileşenleri için Vite, sayfa geçişleri için React Router v5, ortak uygulama verileri için klasik Redux ve Thunk seçtim. Tailwind ile tasarım değerlerini tek yerde topladım. Projenin tekrar kurulabilmesi için bağımlılık kilit dosyasını ve çalıştırma komutlarını hazırladım. Canlı yayın ve Safari kontrolü bu teslimde henüz tamamlanmadı."

Kaynak: bu konuşmada daha önce ayrıntılı olarak okunan T01 kartı. Bu oturumda Projects panosunun güncel içeriği/durumları yeniden okunamadı.
