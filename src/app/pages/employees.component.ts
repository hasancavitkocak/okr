import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OkrService } from '../services/okr.service';
import { DeleteModalComponent } from '../components/shared/delete-modal.component';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, DeleteModalComponent],
  template: `
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-800">Personel Yönetimi</h1>
        <button 
          (click)="showAddModal.set(true)"
          class="px-6 py-3 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-xl font-medium hover:shadow-lg transition-smooth"
        >
          + Yeni Personel Ekle
        </button>
      </div>

      <!-- Employees Table -->
      <div class="glass rounded-2xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white">
              <tr>
                <th class="px-6 py-4 text-left font-semibold">Personel</th>
                <th class="px-6 py-4 text-left font-semibold">E-posta</th>
                <th class="px-6 py-4 text-left font-semibold">Rol</th>
                <th class="px-6 py-4 text-left font-semibold">Takım</th>
                <th class="px-6 py-4 text-left font-semibold">Durum</th>
                <th class="px-6 py-4 text-left font-semibold">İşlemler</th>
              </tr>
            </thead>
            <tbody class="bg-white">
              @for (employee of okrService.employees(); track employee.id) {
                <tr class="border-b border-gray-200 hover:bg-gray-50 transition-smooth">
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-gradient-to-r from-[#0076cb] to-[#005a9f] flex items-center justify-center text-white font-bold">
                        {{ getInitials(employee.name) }}
                      </div>
                      <span class="font-semibold text-gray-800">{{ employee.name }}</span>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-gray-600">{{ employee.email }}</td>
                  <td class="px-6 py-4">
                    <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                      {{ employee.role }}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {{ employee.team }}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <button 
                      (click)="toggleStatus(employee.id)"
                      class="relative inline-flex h-6 w-11 items-center rounded-full transition-smooth"
                      [class]="employee.status === 'active' ? 'bg-green-500' : 'bg-gray-300'"
                    >
                      <span 
                        class="inline-block h-4 w-4 transform rounded-full bg-white transition-smooth"
                        [class]="employee.status === 'active' ? 'translate-x-6' : 'translate-x-1'"
                      ></span>
                    </button>
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex gap-2">
                      <button (click)="editEmployee(employee)" class="p-2 hover:bg-blue-100 rounded-lg transition-smooth" title="Düzenle">
                        <i class="pi pi-pencil text-blue-600"></i>
                      </button>
                      <button 
                        (click)="deleteEmployee(employee.id)"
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
    </div>

    <!-- Add Modal -->
    @if (showAddModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
        <div class="glass rounded-2xl p-8 max-w-lg w-full mx-4 animate-slide-in">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Yeni Personel Ekle</h2>
          <div class="space-y-4">
            <input 
              type="text" 
              placeholder="Ad Soyad"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
            />
            <input 
              type="email" 
              placeholder="E-posta"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
            />
            <select class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
              <option value="">Rol Seçin</option>
              @for (role of okrService.roles(); track role.id) {
                <option [value]="role.name">{{ role.name }}</option>
              }
            </select>
            <select class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
              <option value="">Takım Seçin</option>
              @for (team of okrService.teams(); track team.id) {
                <option [value]="team.name">{{ team.name }}</option>
              }
            </select>
            <div class="flex gap-4 justify-end">
              <button 
                (click)="showAddModal.set(false)"
                class="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-smooth"
              >
                İptal
              </button>
              <button 
                (click)="showAddModal.set(false)"
                class="px-6 py-3 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-xl font-medium hover:shadow-lg transition-smooth"
              >
                Kaydet
              </button>
            </div>
          </div>
        </div>
      </div>
    }

    <!-- Delete Modal -->
    <app-delete-modal
      [isOpen]="showDeleteModal()"
      title="Personeli Sil"
      message="Bu personeli silmek istediğinizden emin misiniz? Bu işlem geri alınamaz."
      (confirm)="confirmDelete()"
      (cancel)="cancelDelete()"
    ></app-delete-modal>
  `
})
export class EmployeesComponent {
  okrService = inject(OkrService);
  showAddModal = signal(false);
  isEditMode = false;
  editingEmployee: any = null;
  showDeleteModal = signal(false);
  deleteEmployeeId: string | null = null;

  getInitials(name: string): string {
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  }

  editEmployee(employee: any) {
    this.isEditMode = true;
    this.editingEmployee = { ...employee };
    this.showAddModal.set(true);
  }

  saveEmployee() {
    if (this.isEditMode && this.editingEmployee) {
      this.okrService.updateEmployee(this.editingEmployee.id, this.editingEmployee);
    }
    this.showAddModal.set(false);
    this.isEditMode = false;
    this.editingEmployee = null;
  }

  toggleStatus(id: string) {
    const employee = this.okrService.employees().find(e => e.id === id);
    if (employee) {
      this.okrService.updateEmployee(id, {
        status: employee.status === 'active' ? 'inactive' : 'active'
      });
    }
  }

  deleteEmployee(id: string) {
    this.deleteEmployeeId = id;
    this.showDeleteModal.set(true);
  }

  confirmDelete() {
    if (this.deleteEmployeeId) {
      this.okrService.deleteEmployee(this.deleteEmployeeId);
      this.deleteEmployeeId = null;
    }
    this.showDeleteModal.set(false);
  }

  cancelDelete() {
    this.deleteEmployeeId = null;
    this.showDeleteModal.set(false);
  }
}
