import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      <h1 class="text-3xl font-bold text-gray-800">Ayarlar</h1>

      <!-- Profile Settings -->
      <div class="glass rounded-2xl p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Profil Bilgileri</h2>
        <div class="flex items-center gap-6 mb-6">
          <div class="w-24 h-24 rounded-full bg-gradient-to-r from-[#0076cb] to-[#005a9f] flex items-center justify-center text-white text-3xl font-bold">
            AY
          </div>
          <button class="px-6 py-3 bg-white border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-smooth">
            Fotoğraf Değiştir
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Ad Soyad</label>
            <input 
              type="text" 
              value="Admin User"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">E-posta</label>
            <input 
              type="email" 
              value="admin@example.com"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Rol</label>
            <input 
              type="text" 
              value="Admin"
              disabled
              class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
            <input 
              type="tel" 
              placeholder="+90 555 123 4567"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
            />
          </div>
        </div>
        <div class="mt-6">
          <button class="px-6 py-3 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-xl font-medium hover:shadow-lg transition-smooth">
            Değişiklikleri Kaydet
          </button>
        </div>
      </div>

      <!-- Appearance Settings -->
      <div class="glass rounded-2xl p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Görünüm</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">Tema</label>
            <div class="grid grid-cols-2 gap-4">
              <button 
                (click)="theme.set('light')"
                class="p-4 rounded-xl border-2 transition-smooth"
                [class]="theme() === 'light' ? 'border-[#0076cb] bg-blue-50' : 'border-gray-200 hover:border-gray-300'"
              >
                <div class="flex items-center gap-3">
                  <i class="pi pi-sun text-4xl text-yellow-500"></i>
                  <div class="text-left">
                    <div class="font-semibold text-gray-800">Açık Tema</div>
                    <div class="text-xs text-gray-500">Gündüz modu</div>
                  </div>
                </div>
              </button>
              <button 
                (click)="theme.set('dark')"
                class="p-4 rounded-xl border-2 transition-smooth"
                [class]="theme() === 'dark' ? 'border-[#0076cb] bg-blue-50' : 'border-gray-200 hover:border-gray-300'"
              >
                <div class="flex items-center gap-3">
                  <i class="pi pi-moon text-4xl text-gray-700"></i>
                  <div class="text-left">
                    <div class="font-semibold text-gray-800">Koyu Tema</div>
                    <div class="text-xs text-gray-500">Gece modu</div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Language Settings -->
      <div class="glass rounded-2xl p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Dil Ayarları</h2>
        <div class="grid grid-cols-2 gap-4">
          <button 
            (click)="language.set('tr')"
            class="p-4 rounded-xl border-2 transition-smooth"
            [class]="language() === 'tr' ? 'border-[#0076cb] bg-blue-50' : 'border-gray-200 hover:border-gray-300'"
          >
            <div class="text-left">
              <div class="font-semibold text-gray-800">Türkçe</div>
              <div class="text-xs text-gray-500">Turkish</div>
            </div>
          </button>
          <button 
            (click)="language.set('en')"
            class="p-4 rounded-xl border-2 transition-smooth"
            [class]="language() === 'en' ? 'border-[#0076cb] bg-blue-50' : 'border-gray-200 hover:border-gray-300'"
          >
            <div class="text-left">
              <div class="font-semibold text-gray-800">English</div>
              <div class="text-xs text-gray-500">İngilizce</div>
            </div>
          </button>
        </div>
      </div>

      <!-- Notification Settings -->
      <div class="glass rounded-2xl p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Bildirim Ayarları</h2>
        <div class="space-y-4">
          <div class="flex items-center justify-between p-4 bg-white rounded-xl">
            <div>
              <div class="font-semibold text-gray-800">E-posta Bildirimleri</div>
              <div class="text-sm text-gray-500">OKR güncellemeleri için e-posta al</div>
            </div>
            <button 
              (click)="toggleNotification('email')"
              class="relative inline-flex h-6 w-11 items-center rounded-full transition-smooth"
              [class]="notifications().email ? 'bg-[#0076cb]' : 'bg-gray-300'"
            >
              <span 
                class="inline-block h-4 w-4 transform rounded-full bg-white transition-smooth"
                [class]="notifications().email ? 'translate-x-6' : 'translate-x-1'"
              ></span>
            </button>
          </div>

          <div class="flex items-center justify-between p-4 bg-white rounded-xl">
            <div>
              <div class="font-semibold text-gray-800">Push Bildirimleri</div>
              <div class="text-sm text-gray-500">Tarayıcı bildirimleri</div>
            </div>
            <button 
              (click)="toggleNotification('push')"
              class="relative inline-flex h-6 w-11 items-center rounded-full transition-smooth"
              [class]="notifications().push ? 'bg-[#0076cb]' : 'bg-gray-300'"
            >
              <span 
                class="inline-block h-4 w-4 transform rounded-full bg-white transition-smooth"
                [class]="notifications().push ? 'translate-x-6' : 'translate-x-1'"
              ></span>
            </button>
          </div>

          <div class="flex items-center justify-between p-4 bg-white rounded-xl">
            <div>
              <div class="font-semibold text-gray-800">Haftalık Rapor</div>
              <div class="text-sm text-gray-500">Her hafta özet rapor gönder</div>
            </div>
            <button 
              (click)="toggleNotification('weekly')"
              class="relative inline-flex h-6 w-11 items-center rounded-full transition-smooth"
              [class]="notifications().weekly ? 'bg-[#0076cb]' : 'bg-gray-300'"
            >
              <span 
                class="inline-block h-4 w-4 transform rounded-full bg-white transition-smooth"
                [class]="notifications().weekly ? 'translate-x-6' : 'translate-x-1'"
              ></span>
            </button>
          </div>
        </div>
      </div>

      <!-- Security Settings -->
      <div class="glass rounded-2xl p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Güvenlik</h2>
        <div class="space-y-4">
          <button class="w-full p-4 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 transition-smooth text-left">
            <div class="flex items-center justify-between">
              <div>
                <div class="font-semibold text-gray-800">Şifre Değiştir</div>
                <div class="text-sm text-gray-500">Son değişiklik: 30 gün önce</div>
              </div>
              <span class="text-gray-400">→</span>
            </div>
          </button>
          <button class="w-full p-4 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 transition-smooth text-left">
            <div class="flex items-center justify-between">
              <div>
                <div class="font-semibold text-gray-800">İki Faktörlü Doğrulama</div>
                <div class="text-sm text-gray-500">Ekstra güvenlik katmanı ekle</div>
              </div>
              <span class="text-gray-400">→</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  `
})
export class SettingsComponent {
  theme = signal<'light' | 'dark'>('light');
  language = signal<'tr' | 'en'>('tr');
  notifications = signal({
    email: true,
    push: true,
    weekly: false
  });

  toggleNotification(type: 'email' | 'push' | 'weekly') {
    this.notifications.update(n => ({
      ...n,
      [type]: !n[type]
    }));
  }
}
