# Değişiklik Günlüğü

## v2.0.0 - Sade ve Modern Tasarım

### ✨ Yeni Özellikler

#### 🎨 Tasarım İyileştirmeleri
- ✅ Emoji ikonları kaldırıldı
- ✅ **Material Icons** entegre edildi
- ✅ Menüden ikonlar kaldırıldı (daha sade görünüm)
- ✅ Tüm sayfalar sadeleştirildi
- ✅ Gereksiz görsel öğeler temizlendi

#### 📊 Raporlar Sayfası - Yeni Özellikler
- ✅ **Flowchart benzeri akış şeması** eklendi
- ✅ Misyon → Objektif → Key Result hiyerarşik görünümü
- ✅ Renkli ilerleme çubukları
- ✅ Durum ikonları (Material Icons)
- ✅ Takım performans grafikleri
- ✅ Görsel durum dağılımı kartları

#### 🔤 Durum Yazıları Düzeltildi
- ❌ Eski: "Yolunda" → ✅ Yeni: "Hedefte"
- ❌ Eski: "Risk Altında" → ✅ Yeni: "Dikkat"
- ❌ Eski: "Geride" → ✅ Yeni: "Gecikmiş"

#### 🎯 Aktivite Durumları
- ⭕ Yapılacak (Todo)
- 🔄 Devam Ediyor (In Progress)
- ✅ Tamamlandı (Done)

### 🔧 Teknik İyileştirmeler

#### Material Icons Entegrasyonu
```typescript
// Artık Material Icons kullanılıyor
<span class="material-icons">check_circle</span>
<span class="material-icons">warning</span>
<span class="material-icons">error</span>
```

#### Sade Butonlar
- Düzenle: `edit` ikonu
- Sil: `delete` ikonu
- Genişlet/Daralt: `expand_more` / `chevron_right`

### 📄 Sayfa Değişiklikleri

#### Dashboard
- Sade istatistik kartları
- Gereksiz ikonlar kaldırıldı
- Daha temiz görünüm

#### OKR Yönetimi
- Material Icons ile genişlet/daralt
- Emoji'ler kaldırıldı
- Daha okunabilir hiyerarşi
- Aktivite ikonları Material Icons

#### Raporlar
- **Yeni:** Flowchart benzeri akış şeması
- **Yeni:** Hiyerarşik görünüm (Misyon → Obj → KR)
- **Yeni:** Görsel durum kartları
- Takım performans grafikleri

#### Dönem Yönetimi
- Sade tablo görünümü
- Material Icons butonlar
- Temiz istatistik kartları

#### Takımlar
- Gereksiz ikonlar kaldırıldı
- Sade kart tasarımı
- Material Icons butonlar

#### Personel
- Temiz tablo görünümü
- Material Icons butonlar

#### Roller & Yetkilendirme
- Yetki ikonları Material Icons
- `check_circle` / `cancel` ikonları
- Sade kart tasarımı

#### Ayarlar
- Tema ikonları: `light_mode` / `dark_mode`
- Bayrak emoji'leri kaldırıldı
- Daha temiz görünüm

### 🎨 Görsel Değişiklikler

#### Öncesi
```
🏠 Dashboard
🎯 OKR Yönetimi
📅 Dönem Yönetimi
```

#### Sonrası
```
Dashboard
OKR Yönetimi
Dönem Yönetimi
```

### 🚀 Performans
- Daha az DOM elementi
- Daha hızlı render
- Daha temiz kod

### 📦 Yeni Bağımlılıklar
- `@angular/material` - Material Icons için
- Google Material Icons CDN

### 🐛 Düzeltilen Hatalar
- SSR'da `window` hatası düzeltildi
- RouterLinkActive düzgün çalışıyor
- Tüm ikonlar tutarlı

### 💡 Kullanım

#### Material Icons Kullanımı
```html
<span class="material-icons">icon_name</span>
```

#### Mevcut İkonlar
- `check_circle` - Onay
- `warning` - Uyarı
- `error` - Hata
- `edit` - Düzenle
- `delete` - Sil
- `expand_more` - Aşağı ok
- `chevron_right` - Sağ ok
- `search` - Arama
- `notifications` - Bildirim
- `light_mode` - Açık tema
- `dark_mode` - Koyu tema

### 🎯 Sonuç
Uygulama artık daha sade, modern ve profesyonel görünüyor. Gereksiz görsel öğeler kaldırıldı, Material Icons ile tutarlı bir tasarım dili oluşturuldu.
