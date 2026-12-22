# Kriz Masası

## Proje Adı ve Kısa Açıklama

**Kriz Masası**, kurum ve markalara ait kriz kayıtlarını manuel olarak oluşturup takip etmeye yönelik, tarayıcıda çalışan basit bir web uygulamasıdır. Kayıtlar kriz türü ve önem derecesiyle sınıflandırılabilir; açık/çözüldü durumları takip edilebilir. Veriler tarayıcının `localStorage` alanında saklanır.

> Bu proje otomatik yorum/duygu analizi, yapay zekâ, grafik veya marka itibar puanı özellikleri içermez.

## Özellikler

- Kurum/marka adı, kriz başlığı, kriz türü, önem derecesi ve açıklama ile kriz kaydı oluşturma
- Kriz türleri: müşteri şikâyeti, sosyal medya krizi, ürün veya hizmet sorunu, marka itibarı, yanlış bilgi ve diğer
- Önem dereceleri: düşük, orta ve yüksek
- Toplam, açık ve çözülmüş kriz adetlerini görüntüleme
- Kurum adı veya kriz başlığına göre kayıt arama
- Kriz kaydını çözüldü olarak işaretleme veya yeniden açma
- Onay verildiğinde kayıt silme
- Kriz türlerine göre adet ve yüzdeyi metin olarak raporlama
- Kayıtları aynı tarayıcıda `localStorage` ile saklama
- Dar ekranlarda sayaçları tek sütunda gösteren duyarlı düzen

## Kurulum

Uygulamanın çalışması için paket kurulumu veya sunucu tarafı yapılandırma gerekmez.

1. Proje dosyalarını bilgisayarınıza alın.
2. `index.html` dosyasını güncel bir web tarayıcısında açın.
3. Kayıtlar, uygulamayı kullandığınız tarayıcının yerel depolama alanında tutulur.

## Kullanım

1. **Yeni Kriz Kaydı Oluştur** formunda kurum/marka adını ve kriz başlığını girin.
2. Kriz türünü ve önem derecesini seçip açıklamayı yazın.
3. **Kriz Kaydı Oluştur** düğmesine basın. Oluşan kayıt başlangıçta “Açık” durumundadır.
4. **Kriz Kayıtları** bölümünde kurum adı veya başlığa göre arama yapın.
5. **Çözüldü Olarak İşaretle** düğmesiyle durumu değiştirin; çözülmüş kaydı yeniden açmak için **Yeniden Aç** düğmesini kullanın.
6. **Sil** düğmesiyle kayıt kaldırılır; işlem öncesinde onay istenir.
7. **Genel Durum** sayaçları ve **Kriz Raporu** metni kayıtların özetini gösterir. Rapor, türlere göre adet ve toplam içindeki yüzdeyi verir.

## Örnekler

Örnek bir kayıt girişi:

| Alan | Örnek değer |
|---|---|
| Kurum / Marka Adı | Örnek Kurum |
| Kriz Başlığı | Teslimat gecikmesi |
| Kriz Türü | Müşteri şikâyeti |
| Kriz Önemi | Orta |
| Kriz Açıklaması | Teslimat süresinin uzadığına ilişkin müşteri bildirimi |

Bu değerler yalnızca kullanım örneğidir; uygulamayla birlikte örnek kayıt yüklenmez. Kayıtları kullanıcı oluşturur.

## Proje Yapısı

```text
kriz masası/
├── index.html   # Sayfa yapısı ve kayıt formu
├── style.css    # Görsel düzen ve duyarlı stiller
├── script.js    # Kayıt, arama, durum ve raporlama işlevleri
└── README.md    # Proje açıklaması ve kullanım yönergesi
```

## Ekran Görüntüleri

Ekran görüntüsü henüz eklenmemiştir. Görsel eklendiğinde aşağıdaki yer tutucu, ilgili dosyanın yolu ile güncellenebilir:

```markdown
![Kriz Masası uygulama ekranı](screenshots/kriz-masasi.png)
```

## Katkı

Katkı süreci veya özel bir kod standardı projede tanımlanmamıştır. Geliştirme önerileri ve hata bildirimleri, proje sahibinin tercih ettiği iletişim kanalı üzerinden paylaşılabilir. Değişiklik önerirken uygulamanın mevcut kapsamını ve kullanılan HTML, CSS ve JavaScript yapısını göz önünde bulundurun.

## Lisans

Proje dosyalarında bir lisans belirtilmemiştir. Kullanım ve dağıtım koşulları netleşene kadar projenin lisanslı olduğu varsayılmamalıdır.

## İletişim

Proje sahibi için iletişim bilgisi proje dosyalarında yer almamaktadır. Teslim veya paylaşım öncesinde bu bölüme uygun bir e-posta adresi ya da iletişim bağlantısı eklenebilir.
