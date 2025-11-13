import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OkrService } from '../services/okr.service';
import { DeleteModalComponent } from '../components/shared/delete-modal.component';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule, DeleteModalComponent],
  template: `
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-800">Roller & Yetkilendirme</h1>
        <button 
          (click)="showAddModal.set(true)"
          class="px-6 py-3 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-xl font-medium hover:shadow-lg transition-smooth"
        >
          + Yeni Rol Ekle
        </button>
      </div>

      <!-- Roles Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (role of okrService.roles(); track role.id) {
          <div class="glass rounded-2xl p-6 hover:shadow-xl transition-smooth">
            <div class="flex items-start justify-between mb-4">
              <h3 class="text-xl font-bold text-gray-800">{{ role.name }}</h3>
              <div class="flex gap-2">
                <button (click)="editRole(role)" class="p-2 hover:bg-blue-100 rounded-lg transition-smooth" title="Düzenle">
                  <i class="pi pi-pencil text-blue-600"></i>
                </button>
                <button 
                  (click)="deleteRole(role.id)"
                  class="p-2 hover:bg-red-100 rounded-lg transition-smooth" 
                  title="Sil"
                >
                  <i class="pi pi-trash text-red-600"></i>
                </button>
              </div>
            </div>

            <div class="space-y-3">
              <h4 class="font-semibold text-gray-700 text-sm mb-2">Yetkiler:</h4>
              
              <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                <span class="text-sm text-gray-600">OKR Oluşturma</span>
                <i [class]="role.permissions.createOKR ? 'pi pi-check-circle text-green-500' : 'pi pi-times-circle text-red-500'"></i>
              </div>

              <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                <span class="text-sm text-gray-600">OKR Silme</span>
                <i [class]="role.permissions.deleteOKR ? 'pi pi-check-circle text-green-500' : 'pi pi-times-circle text-red-500'"></i>
              </div>

              <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                <span class="text-sm text-gray-600">Rapor Görüntüleme</span>
                <i [class]="role.permissions.viewReports ? 'pi pi-check-circle text-green-500' : 'pi pi-times-circle text-red-500'"></i>
              </div>

              <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                <span class="text-sm text-gray-600">Personel Yönetimi</span>
                <i [class]="role.permissions.managePersonnel ? 'pi pi-check-circle text-green-500' : 'pi pi-times-circle text-red-500'"></i>
              </div>

              <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                <span class="text-sm text-gray-600">Takım Yönetimi</span>
                <i [class]="role.permissions.manageTeams ? 'pi pi-check-circle text-green-500' : 'pi pi-times-circle text-red-500'"></i>
              </div>
            </div>
          </div>
        }
      </div>
    </div>

    <!-- Add Modal -->
    @if (showAddModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
        <div class="glass rounded-2xl p-8 max-w-lg w-full mx-4 animate-slide-in">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Yeni Rol Ekle</h2>
          <div class="space-y-4">
            <input 
              type="text" 
              placeholder="Rol Adı"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
            />
            
            <div class="space-y-2">
              <h3 class="font-semibold text-gray-700">Yetkiler:</h3>
              <label class="flex items-center gap-2 p-3 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="checkbox" class="w-4 h-4 text-[#0076cb] rounded" />
                <span class="text-sm">OKR Oluşturma</span>
              </label>
              <label class="flex items-center gap-2 p-3 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="checkbox" class="w-4 h-4 text-[#0076cb] rounded" />
                <span class="text-sm">OKR Silme</span>
              </label>
              <label class="flex items-center gap-2 p-3 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="checkbox" class="w-4 h-4 text-[#0076cb] rounded" />
                <span class="text-sm">Rapor Görüntüleme</span>
              </label>
              <label class="flex items-center gap-2 p-3 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="checkbox" class="w-4 h-4 text-[#0076cb] rounded" />
                <span class="text-sm">Personel Yönetimi</span>
              </label>
              <label class="flex items-center gap-2 p-3 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="checkbox" class="w-4 h-4 text-[#0076cb] rounded" />
                <span class="text-sm">Takım Yönetimi</span>
              </label>
            </div>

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
      title="Rolü Sil"
      message="Bu rolü silmek istediğinizden emin misiniz? Bu işlem geri alınamaz."
      (confirm)="confirmDelete()"
      (cancel)="cancelDelete()"
    ></app-delete-modal>
  `
})
export class RolesComponent {
  okrService = inject(OkrService);
  showAddModal = signal(false);
  isEditMode = false;
  editingRole: any = null;
  showDeleteModal = signal(false);
  deleteRoleId: string | null = null;

  editRole(role: any) {
    this.isEditMode = true;
    this.editingRole = { ...role };
    this.showAddModal.set(true);
  }

  saveRole() {
    if (this.isEditMode && this.editingRole) {
      this.okrService.updateRole(this.editingRole.id, this.editingRole);
    }
    this.showAddModal.set(false);
    this.isEditMode = false;
    this.editingRole = null;
  }

  deleteRole(id: string) {
    this.deleteRoleId = id;
    this.showDeleteModal.set(true);
  }

  confirmDelete() {
    if (this.deleteRoleId) {
      this.okrService.deleteRole(this.deleteRoleId);
      this.deleteRoleId = null;
    }
    this.showDeleteModal.set(false);
  }

  cancelDelete() {
    this.deleteRoleId = null;
    this.showDeleteModal.set(false);
  }
}
