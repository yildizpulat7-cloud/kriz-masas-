# KrizNet | Kurumsal Kriz Yönetimi ve İletişim

**KrizNet**, kurumların ve markaların olağanüstü durumlarda doğru bilgiye hızla ulaşmasını, ekip içi koordinasyonu sağlamasını ve iletişim süreçlerini tek bir dijital merkezde yönetmesini amaçlayan bir kurumsal tanıtım ve kriz takip web uygulamasıdır. Sloganı **"Kriz Anında Hız, İletişimde Güven."** olan proje, tek bir `index.html` dosyası içinde hem kurumsal kimlik tanıtımını hem de tarayıcı tabanlı **Canlı Kriz Masası Paneli**ni sunar.

> **Önemli Not:** Bu projede arka uç (backend) sunucusu, harici veri tabanı veya yapay zekâ entegrasyonu bulunmamaktadır. Kriz kayıtları tarayıcının yerel depolama alanı (`localStorage`) üzerinde tutulur; iletişim formu ise yalnızca arayüzde onay mesajı gösteren bir prototip işlevindedir.

---

## Özellikler

| Özellik | Kaynak Koddaki Karşılığı |
|---|---|
| **Kurumsal Tanıtım (Hero)** | Marka adı, slogan (*"Kriz Anında Hız, İletişimde Güven."*), kısa açıklama ve panele yönlendiren buton |
| **Sabit Üst Menü (Sticky Header)** | Özel SVG marka logosu ve sayfa içi bölümlere yumuşak kaydırmalı (`scroll-behavior: smooth`) navigasyon |
| **Hakkımızda & Kurumsal Kimlik** | Marka tanıtımı, hedef kitle, görsel dil, tipografi ve renk paleti kartları (`#0F172A`, `#38BDF8`, `#EF4444`) |
| **Ürünler ve Hizmetler** | *Anlık Kriz Takibi*, *Ekip Koordinasyonu* ve *İletişim & Raporlama* hizmet kartları (3'lü ızgara) |
| **Canlı Kriz Masası Paneli** | Kriz başlığı, sorumlu ekip ve öncelik seviyesi (*Kritik*, *Orta*, *Düşük*) ile yeni kayıt ekleme formu |
| **Durum Güncelleme ve Silme** | Her kriz kaydının durumunu (*Açık*, *Müdahalede*, *Çözüldü*) değiştirme ve kaydı listeden silme |
| **Kalıcı Yerel Kayıt** | Eklenen/güncellenen kayıtların `localStorage` (`kriznet_records`) içinde saklanması |
| **İletişim Bölümü** | Kurumsal iletişim bilgileri ve gönderildiğinde onay mesajı veren iletişim formu |
| **Duyarlı (Responsive) Tasarım** | `768px` ve altı ekranlarda ızgara (grid) ve form düzeninin tek sütuna dönüşmesi |

---

## Kullanılan Teknolojiler

| Teknoloji | Projedeki Kullanımı |
|---|---|
| **HTML5** | Semantik sayfa bölümleri (`header`, `section`, `footer`), formlar, SVG logo ve arayüz yapısı |
| **CSS3** | CSS değişkenleri (`:root`), koyu tema renk paleti, `backdrop-filter`, CSS Grid / Flexbox ve medya sorguları |
| **JavaScript (Vanilla JS)** | DOM yönetimi, `localStorage` okuma/yazma, kriz kayıtlarını ekleme/güncelleme/silme ve iletişim formu bildirimi |
| **Google Fonts** | Başlıklarda **Montserrat**, gövde metinlerinde **Inter** yazı tipleri (CDN üzerinden yüklenir) |

---

## Kurulum

Proje tek bir dosyadan oluştuğu için herhangi bir sunucu kurulumu veya paket yüklemesi gerektirmez:

1. Proje klasörünü bilgisayarınıza indirin veya açın.
2. Klasör içindeki **`index.html`** dosyasına çift tıklayarak modern bir web tarayıcısında (Chrome, Edge, Firefox vb.) açın.
3. *(İsteğe bağlı)* VS Code kullanıyorsanız **Live Server** eklentisi ile yerel sunucuda başlatabilirsiniz.

> *Montserrat* ve *Inter* yazı tiplerinin doğru yüklenmesi için cihazda internet bağlantısı olmalıdır; bağlantı yoksa tarayıcının varsayılan yazı tipleri kullanılır.

---

## Kullanım

1. **Gezinme:** Üst menüdeki bağlantıları kullanarak *Ana Sayfa*, *Hakkımızda*, *Hizmetler*, *Kriz Paneli* ve *İletişim* bölümleri arasında geçiş yapabilirsiniz.
2. **Yeni Kriz Kaydı Ekleme:** **Canlı Kriz Masası Paneli** bölümünde kriz/olay başlığını, sorumlu ekibi ve öncelik seviyesini (*Kritik*, *Orta*, *Düşük*) seçip **“Kayıt Ekle”** düğmesine tıklayın.
3. **Durum Güncelleme:** Listedeki herhangi bir kaydın sağındaki açılır menüden durumunu **Açık**, **Müdahalede** veya **Çözüldü** olarak değiştirin. Kayıt renginin sol kenarlık çizgisi duruma/önceliğe göre otomatik güncellenir.
4. **Kayıt Silme:** Kaldırmak istediğiniz kriz kaydının yanındaki **“Sil”** düğmesine tıklayın.
5. **İletişim Formu:** Ad, e-posta ve mesaj alanlarını doldurup **“Gönder”** düğmesine bastığınızda ekranda *"Mesajınız başarıyla alındı."* bildirimi görünür.

---

## Örnekler

Uygulama ilk açıldığında `localStorage` boşsa varsayılan olarak şu iki örnek kriz kaydıyla başlar:

| Kriz / Olay Başlığı | Sorumlu Ekip | Öncelik | Başlangıç Durumu |
|---|---|---|---|
| Ana sunucu erişim kesintisi | Bilgi İşlem | Kritik | Müdahalede |
| Sosyal medya bilgi kirliliği takibi | Kurumsal İletişim | Orta | Açık |

---

## Ekran Görüntüleri

*(Proje arayüzünün ve Canlı Kriz Masası Paneli'nin ekran görüntülerini bu bölüme ekleyebilirsiniz.)*

```text
![KrizNet Arayüzü](ekran-goruntusu.png)
```

---

## Proje Yapısı

```text
kriznet/
├── index.html      # Tüm HTML yapısı, CSS stilleri ve JavaScript işlevleri (tek dosya)
└── README.md       # Proje tanıtım ve dokümantasyon dosyası
```

---

## Detaylı Proje Raporu

### 1. Projenin Amacı ve Hedef Kitlesi
KrizNet, beklenmedik kesintiler, iletişim krizleri ve saha operasyonlarında anlık takip ve ekip koordinasyonu ihtiyacını karşılamak amacıyla tasarlanmış bir dijital kriz masası prototipidir. Hedef kitlesi kurumsal şirketler, halkla ilişkiler ve iletişim ekipleri, belediyeler, sivil toplum kuruluşları ve üniversite birimleridir.

### 2. Çalışma Mantığı
* **Veri Yönetimi:** Kriz kayıtları `records` dizisinde tutulur ve her ekleme (`submit`), durum güncelleme (`updateStatus`) ve silme (`deleteRecord`) işleminden sonra `localStorage.setItem('kriznet_records', JSON.stringify(records))` ile tarayıcıya kaydedilir.
* **Görselleştirme (`renderRecords()`):** Kayıtlar dinamik olarak HTML'e basılır. Kaydın durumu `Çözüldü` ise sol kenarlık yeşil (`--success`), önceliği `Kritik` ise kırmızı (`--accent`), diğer durumlarda ise mavi (`--primary`) olarak renklendirilir.
* **İletişim Formu:** Form gönderildiğinde sayfanın yenilenmesi `e.preventDefault()` ile engellenir, ekrana başarı mesajı yazdırılır ve form alanları sıfırlanır.

### 3. Test / Doğrulama Durumu
Uygulamanın bölümleri, `localStorage` akışı ve form kontrolleri kaynak kod üzerinden incelenmiştir. Otomatik uçtan uca tarayıcı testi veya kullanıcı testi yapılmamıştır. Ayrıca CSS bölümünde evrensel sıfırlama seçicisi `* { ... }` yerine `- { box-sizing: border-box; margin: 0; padding: 0; }` şeklinde küçük bir yazım hatası bulunmaktadır; `*` olarak düzeltilmesi görsel tutarlılığı artıracaktır.

### 4. Güçlü Yönler ve Sınırlılıklar
* **Güçlü Yönler:** Tek dosya sayesinde kurulum gerektirmeyen taşınabilir yapı, modern koyu tema ve yüksek kontrastlı kurumsal kimlik tasarımı, `localStorage` ile sayfa yenilense bile kaybolmayan kayıtlar, duyarlı (responsive) mobil uyumlu yerleşim.
* **Sınırlılıklar:** Veriler yalnızca kullanıcının kendi tarayıcısında saklanır (ekip içi gerçek zamanlı senkronizasyon yoktur); iletişim formu gerçek bir e-posta gönderimi yapmaz; kullanıcı girdileri `innerHTML` ile doğrudan ekrana basıldığı için güvenli metin ekleme (`textContent` veya HTML kaçış fonksiyonu) eklenmesi önerilir; filtreleme veya rapor dışa aktarma (PDF/CSV) özelliği bulunmamaktadır.

---

## Katkı

Bu proje eğitim ve prototip amaçlıdır. Yeni özellik önerileri, CSS/güvenlik iyileştirmeleri veya arayüz geliştirmeleriyle katkıda bulunabilirsiniz.

## Lisans ve İletişim

© 2026 KrizNet — Eğitim amaçlı geliştirilmiştir.
* **Geliştirici:** *(Adınız Soyadınız)*
* **İletişim:** `iletisim@kriznet.example` *(veya kendi e-posta/GitHub profiliniz)*