import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OkrService } from '../services/okr.service';
import { Period } from '../models/okr.model';
import { DeleteModalComponent } from '../components/shared/delete-modal.component';

@Component({
  selector: 'app-periods',
  standalone: true,
  imports: [CommonModule, FormsModule, DeleteModalComponent],
  template: `
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-800">Dönem Yönetimi</h1>
        <button 
          (click)="openAddModal()"
          class="px-6 py-3 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-xl font-medium hover:shadow-lg transition-smooth"
        >
          + Yeni Dönem Ekle
        </button>
      </div>

      <!-- Periods Table -->
      <div class="glass rounded-2xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white">
              <tr>
                <th class="px-6 py-4 text-left font-semibold">Dönem Adı</th>
                <th class="px-6 py-4 text-left font-semibold">Başlangıç Tarihi</th>
                <th class="px-6 py-4 text-left font-semibold">Bitiş Tarihi</th>
                <th class="px-6 py-4 text-left font-semibold">Süre</th>
                <th class="px-6 py-4 text-left font-semibold">Aktif mi?</th>
                <th class="px-6 py-4 text-left font-semibold">İşlemler</th>
              </tr>
            </thead>
            <tbody class="bg-white">
              @for (period of okrService.periods(); track period.id) {
                <tr class="border-b border-gray-200 hover:bg-gray-50 transition-smooth">
                  <td class="px-6 py-4">
                    <span class="font-semibold text-gray-800">{{ period.name }}</span>
                  </td>
                  <td class="px-6 py-4 text-gray-600">
                    {{ formatDate(period.startDate) }}
                  </td>
                  <td class="px-6 py-4 text-gray-600">
                    {{ formatDate(period.endDate) }}
                  </td>
                  <td class="px-6 py-4">
                    <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {{ getDuration(period.startDate, period.endDate) }} gün
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <button 
                      (click)="toggleActive(period.id)"
                      class="relative inline-flex h-6 w-11 items-center rounded-full transition-smooth"
                      [class]="period.isActive ? 'bg-green-500' : 'bg-gray-300'"
                    >
                      <span 
                        class="inline-block h-4 w-4 transform rounded-full bg-white transition-smooth"
                        [class]="period.isActive ? 'translate-x-6' : 'translate-x-1'"
                      ></span>
                    </button>
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex gap-2">
                      <button 
                        (click)="openEditModal(period)"
                        class="p-2 hover:bg-blue-100 rounded-lg transition-smooth" 
                        title="Düzenle"
                      >
                        <i class="pi pi-pencil text-blue-600"></i>
                      </button>
                      <button 
                        (click)="deletePeriod(period.id)"
                        class="p-2 hover:bg-red-100 rounded-lg transition-smooth" 
                        title="Sil"
                      >
                        <i class="pi pi-trash text-red-600"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- Period Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="glass rounded-2xl p-6">
          <h3 class="text-3xl font-bold text-gray-800 mb-2">{{ getActivePeriodCount() }}</h3>
          <p class="text-sm text-gray-500">Aktif Dönem</p>
        </div>

        <div class="glass rounded-2xl p-6">
          <h3 class="text-3xl font-bold text-gray-800 mb-2">{{ okrService.periods().length }}</h3>
          <p class="text-sm text-gray-500">Toplam Dönem</p>
        </div>

        <div class="glass rounded-2xl p-6">
          <h3 class="text-3xl font-bold text-gray-800 mb-2">{{ getActivePeriodMissions() }}</h3>
          <p class="text-sm text-gray-500">Aktif Dönem Misyonları</p>
        </div>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    @if (showModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
        <div class="glass rounded-2xl p-8 max-w-lg w-full mx-4 animate-slide-in">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">
            {{ editingPeriod() ? 'Dönem Düzenle' : 'Yeni Dönem Ekle' }}
          </h2>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Dönem Adı</label>
              <input 
                type="text" 
                [(ngModel)]="formData.name"
                placeholder="Örn: Q1 2026"
                class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
              />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Başlangıç Tarihi</label>
                <input 
                  type="date" 
                  [(ngModel)]="formData.startDate"
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Bitiş Tarihi</label>
                <input 
                  type="date" 
                  [(ngModel)]="formData.endDate"
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
                />
              </div>
            </div>

            <div class="flex items-center gap-3 p-4 bg-white rounded-xl">
              <input 
                type="checkbox" 
                [(ngModel)]="formData.isActive"
                id="isActive"
                class="w-5 h-5 text-[#0076cb] rounded"
              />
              <label for="isActive" class="text-sm font-medium text-gray-700 cursor-pointer">
                Bu dönemi aktif yap
              </label>
            </div>

            <div class="flex gap-4 justify-end pt-4">
              <button 
                (click)="closeModal()"
                class="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-smooth"
              >
                İptal
              </button>
              <button 
                (click)="savePeriod()"
                class="px-6 py-3 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-xl font-medium hover:shadow-lg transition-smooth"
              >
                {{ editingPeriod() ? 'Güncelle' : 'Kaydet' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    }

    <!-- Delete Modal -->
    <app-delete-modal
      [isOpen]="showDeleteModal()"
      title="Dönemi Sil"
      message="Bu dönemi silmek istediğinizden emin misiniz? Bu işlem geri alınamaz."
      (confirm)="confirmDelete()"
      (cancel)="cancelDelete()"
    ></app-delete-modal>
  `
})
export class PeriodsComponent {
  okrService = inject(OkrService);
  showModal = signal(false);
  editingPeriod = signal<Period | null>(null);
  showDeleteModal = signal(false);
  deletePeriodId: string | null = null;
  
  formData = {
    name: '',
    startDate: '',
    endDate: '',
    isActive: false
  };

  openAddModal() {
    this.editingPeriod.set(null);
    this.formData = {
      name: '',
      startDate: '',
      endDate: '',
      isActive: false
    };
    this.showModal.set(true);
  }

  openEditModal(period: Period) {
    this.editingPeriod.set(period);
    this.formData = {
      name: period.name,
      startDate: this.toInputDate(period.startDate),
      endDate: this.toInputDate(period.endDate),
      isActive: period.isActive
    };
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.editingPeriod.set(null);
  }

  savePeriod() {
    if (!this.formData.name || !this.formData.startDate || !this.formData.endDate) {
      alert('Lütfen tüm alanları doldurun!');
      return;
    }

    const period: Period = {
      id: this.editingPeriod()?.id || 'p' + Date.now(),
      name: this.formData.name,
      startDate: new Date(this.formData.startDate),
      endDate: new Date(this.formData.endDate),
      isActive: this.formData.isActive
    };

    if (this.editingPeriod()) {
      this.okrService.updatePeriod(period.id, period);
    } else {
      this.okrService.addPeriod(period);
    }

    this.closeModal();
  }

  deletePeriod(id: string) {
    this.deletePeriodId = id;
    this.showDeleteModal.set(true);
  }

  confirmDelete() {
    if (this.deletePeriodId) {
      this.okrService.deletePeriod(this.deletePeriodId);
      this.deletePeriodId = null;
    }
    this.showDeleteModal.set(false);
  }

  cancelDelete() {
    this.deletePeriodId = null;
    this.showDeleteModal.set(false);
  }

  toggleActive(id: string) {
    const period = this.okrService.periods().find(p => p.id === id);
    if (period) {
      this.okrService.updatePeriod(id, { isActive: !period.isActive });
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('tr-TR', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    });
  }

  toInputDate(date: Date): string {
    const d = new Date(date);
    return d.toISOString().split('T')[0];
  }

  getDuration(start: Date, end: Date): number {
    const diff = new Date(end).getTime() - new Date(start).getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  getActivePeriodCount(): number {
    return this.okrService.periods().filter(p => p.isActive).length;
  }

  getActivePeriodMissions(): number {
    const activePeriod = this.okrService.activePeriod();
    if (!activePeriod) return 0;
    return this.okrService.getMissionsByPeriod(activePeriod.id).length;
  }
}
