# OKR Yönetim Sistemi

Premium Apple tarzı tasarım estetiğine sahip, modern bir OKR (Objectives and Key Results) yönetim sistemi.

## 🎯 Özellikler

### Hiyerarşik OKR Yapısı
- **Misyon** → **Objektif** → **Key Result** → **Aktivite**
- Dönem bazlı organizasyon
- Takım ve personel atamaları
- İlerleme takibi ve durum göstergeleri

### Sayfalar

#### 🏠 Dashboard
- Genel istatistikler ve özet bilgiler
- Takım performans grafikleri
- Son misyonlar ve aktif hedefler
- Renkli ilerleme göstergeleri

#### 🎯 OKR Yönetimi
- Misyon → Objektif → Key Result → Aktivite hiyerarşisi
- Dönem bazlı filtreleme
- Genişletilebilir/daraltılabilir görünüm
- Takım atamaları
- İlerleme yüzdeleri ve durum göstergeleri
- Aktivite yönetimi (Yapılacak, Devam Ediyor, Tamamlandı)

#### 📅 Dönem Yönetimi
- Dönem oluşturma ve düzenleme
- Aktif dönem belirleme
- Başlangıç/bitiş tarihleri
- Dönem istatistikleri

#### 👥 Takımlar
- Takım kartları
- Lider ve üye bilgileri
- Tamamlanma oranları
- CRUD işlemleri

#### 🧑‍💼 Personel Yönetimi
- Personel listesi
- Rol ve takım atamaları
- Aktif/pasif durum yönetimi
- E-posta ve iletişim bilgileri

#### 🔐 Roller & Yetkilendirme
- Rol tanımlama
- Yetki matrisi
- OKR, rapor, personel ve takım yönetimi yetkileri

#### 📊 Raporlar
- Takım performans analizleri
- OKR durum dağılımı
- En iyi performans gösterenler
- Görsel grafikler ve istatistikler

#### ⚙️ Ayarlar
- Profil yönetimi
- Tema seçimi (Açık/Koyu)
- Dil ayarları (Türkçe/İngilizce)
- Bildirim tercihleri
- Güvenlik ayarları

## 🎨 Tasarım Özellikleri

- **Renk Teması**: Mavi gradient (#0076cb → #005a9f)
- **Glassmorphism**: Cam efektli kartlar ve paneller
- **Smooth Animations**: Yumuşak geçişler ve hover efektleri
- **Responsive Design**: Mobil, tablet ve masaüstü uyumlu
- **Apple Tarzı**: Premium, minimal ve modern tasarım

## 🛠️ Teknolojiler

- **Framework**: Angular 20.3
- **Styling**: Tailwind CSS 3
- **UI Components**: PrimeNG
- **State Management**: Angular Signals
- **Icons**: Emoji-based icons
- **Animations**: CSS transitions

## 🚀 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm start

# Tarayıcıda aç
http://localhost:4200
```

## 📁 Proje Yapısı

```
src/app/
├── components/
│   ├── layout/
│   │   ├── sidebar.component.ts
│   │   └── header.component.ts
│   └── shared/
├── pages/
│   ├── dashboard.component.ts
│   ├── okr.component.ts
│   ├── periods.component.ts
│   ├── teams.component.ts
│   ├── employees.component.ts
│   ├── roles.component.ts
│   ├── reports.component.ts
│   └── settings.component.ts
├── services/
│   └── okr.service.ts
├── models/
│   └── okr.model.ts
└── data/
    └── mock-data.ts
```

## 📊 Veri Modeli

### Period (Dönem)
- Dönem adı, başlangıç/bitiş tarihleri
- Aktif durum

### Mission (Misyon)
- Başlık, açıklama
- Dönem ilişkisi
- Objektifler listesi
- İlerleme yüzdesi

### Objective (Objektif)
- Başlık, açıklama
- Sorumlu, takım
- Tarih aralığı, öncelik
- Key Results listesi

### Key Result (Anahtar Sonuç)
- Başlık, ilerleme
- Sorumlu, takım
- Durum (Yolunda, Risk Altında, Geride)
- Aktiviteler listesi

### Activity (Aktivite)
- Başlık, açıklama
- Sorumlu, takım
- Durum (Yapılacak, Devam Ediyor, Tamamlandı)
- Son tarih

## 🎯 Kullanım

1. **Dönem Oluştur**: Dönem Yönetimi sayfasından yeni dönem ekle
2. **Misyon Tanımla**: OKR Yönetimi'nden misyon oluştur
3. **Objektif Ekle**: Misyon altına objektifler tanımla
4. **Key Results**: Her objektif için anahtar sonuçlar belirle
5. **Aktiviteler**: Key result'lar için aktiviteler planla
6. **Takip Et**: Dashboard ve Raporlar'dan ilerlemeyi izle

## 🔄 State Yönetimi

Uygulama Angular Signals kullanarak reaktif state yönetimi sağlar:
- Otomatik UI güncellemeleri
- Computed values
- Performanslı veri akışı

## 🎨 Özelleştirme

`tailwind.config.js` dosyasından renk teması ve animasyonlar özelleştirilebilir.

## 📝 Notlar

- Mock data kullanılmaktadır (sayfa yenilendiğinde veriler sıfırlanır)
- Production için backend entegrasyonu gereklidir
- Tüm CRUD işlemleri UI state üzerinden çalışır

## 🌟 Öne Çıkan Özellikler

- ✅ Tam responsive tasarım
- ✅ Glassmorphism efektleri
- ✅ Smooth animasyonlar
- ✅ Hiyerarşik OKR yapısı
- ✅ Dönem bazlı filtreleme
- ✅ Takım ve personel yönetimi
- ✅ Detaylı raporlama
- ✅ Rol bazlı yetkilendirme

## 📄 Lisans

MIT License
