import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OkrService } from '../services/okr.service';
import { DeleteModalComponent } from '../components/shared/delete-modal.component';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule, DeleteModalComponent],
  template: `
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-800">Takımlar</h1>
        <button 
          (click)="showAddModal.set(true)"
          class="px-6 py-3 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-xl font-medium hover:shadow-lg transition-smooth"
        >
          + Yeni Takım Ekle
        </button>
      </div>

      <!-- Teams Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (team of okrService.teams(); track team.id) {
          <div class="glass rounded-2xl p-6 hover:shadow-xl transition-smooth group">
            <div class="flex items-start justify-between mb-4">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-r from-[#0076cb] to-[#005a9f] flex items-center justify-center text-white text-xl font-bold">
                {{ getInitials(team.name) }}
              </div>
              <div class="flex gap-2">
                <button class="p-2 hover:bg-blue-100 rounded-lg transition-smooth" title="Düzenle">
                  <i class="pi pi-pencil text-blue-600"></i>
                </button>
                <button 
                  (click)="deleteTeam(team.id)"
                  class="p-2 hover:bg-red-100 rounded-lg transition-smooth" 
                  title="Sil"
                >
                  <i class="pi pi-trash text-red-600"></i>
                </button>
              </div>
            </div>

            <h3 class="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#0076cb] transition-smooth">
              {{ team.name }}
            </h3>

            <div class="space-y-2 mb-4">
              <div class="text-sm text-gray-600">
                Lider: <strong>{{ team.leader }}</strong>
              </div>
              <div class="text-sm text-gray-600">
                Üye Sayısı: <strong>{{ team.memberCount }}</strong>
              </div>
            </div>

            <div class="mb-2">
              <div class="flex justify-between text-sm mb-2">
                <span class="text-gray-600">Tamamlanma Oranı</span>
                <span class="font-bold text-[#0076cb]">{{ team.completionRate }}%</span>
              </div>
              <div class="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  class="h-full rounded-full transition-all duration-500"
                  [style.width.%]="team.completionRate"
                  [class]="getProgressColor(team.completionRate)"
                ></div>
              </div>
            </div>

            <button (click)="viewTeamDetails(team)" class="w-full mt-4 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-smooth">
              Detayları Görüntüle
            </button>
          </div>
        }
      </div>
    </div>

    <!-- Detail Modal -->
    @if (showDetailModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in" (click)="showDetailModal.set(false)">
        <div class="glass rounded-2xl p-6 max-w-2xl w-full mx-4 animate-slide-in" (click)="$event.stopPropagation()">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h2 class="text-2xl font-bold text-gray-800">{{ selectedTeam()?.name }}</h2>
              <p class="text-sm text-gray-500 mt-1">Takım Lideri: {{ selectedTeam()?.leader }}</p>
            </div>
            <button (click)="showDetailModal.set(false)" class="p-2 hover:bg-gray-100 rounded-lg">
              <i class="pi pi-times text-gray-600"></i>
            </button>
          </div>

          <div class="grid grid-cols-3 gap-4 mb-6">
            <div class="bg-white rounded-xl p-4 text-center">
              <div class="text-2xl font-bold text-[#0076cb]">{{ selectedTeam()?.memberCount }}</div>
              <div class="text-xs text-gray-500 mt-1">Üye Sayısı</div>
            </div>
            <div class="bg-white rounded-xl p-4 text-center">
              <div class="text-2xl font-bold text-green-600">{{ selectedTeam()?.completionRate }}%</div>
              <div class="text-xs text-gray-500 mt-1">Tamamlanma</div>
            </div>
            <div class="bg-white rounded-xl p-4 text-center">
              <div class="text-2xl font-bold text-purple-600">{{ getTeamMembers().length }}</div>
              <div class="text-xs text-gray-500 mt-1">Aktif Üye</div>
            </div>
          </div>

          <h3 class="font-bold text-gray-800 mb-4">Takım Üyeleri</h3>
          <div class="space-y-2 max-h-96 overflow-auto">
            @for (member of getTeamMembers(); track member.id) {
              <div class="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-gray-50 transition-smooth">
                <div class="w-10 h-10 rounded-full bg-gradient-to-r from-[#0076cb] to-[#005a9f] flex items-center justify-center text-white font-bold text-sm">
                  {{ getInitials(member.name) }}
                </div>
                <div class="flex-1">
                  <div class="font-medium text-gray-800">{{ member.name }}</div>
                  <div class="text-xs text-gray-500">{{ member.role }}</div>
                </div>
                <span class="px-2 py-1 rounded-full text-xs" [class]="member.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'">
                  {{ member.status === 'active' ? 'Aktif' : 'Pasif' }}
                </span>
              </div>
            }
            @if (getTeamMembers().length === 0) {
              <div class="text-center text-gray-400 py-8">
                <i class="pi pi-users text-4xl mb-2"></i>
                <p class="text-sm">Bu takımda henüz üye yok</p>
              </div>
            }
          </div>
        </div>
      </div>
    }

    <!-- Add Modal -->
    @if (showAddModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
        <div class="glass rounded-2xl p-8 max-w-lg w-full mx-4 animate-slide-in">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Yeni Takım Ekle</h2>
          <div class="space-y-4">
            <input 
              type="text" 
              placeholder="Takım Adı"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
            />
            <input 
              type="text" 
              placeholder="Takım Lideri"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
            />
            <input 
              type="number" 
              placeholder="Üye Sayısı"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]"
            />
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
      title="Takımı Sil"
      message="Bu takımı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz."
      (confirm)="confirmDelete()"
      (cancel)="cancelDelete()"
    ></app-delete-modal>
  `
})
export class TeamsComponent {
  okrService = inject(OkrService);
  showAddModal = signal(false);
  showDetailModal = signal(false);
  selectedTeam = signal<any>(null);
  showDeleteModal = signal(false);
  deleteTeamId: string | null = null;

  getInitials(name: string): string {
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  }

  getProgressColor(progress: number): string {
    if (progress >= 70) return 'bg-gradient-to-r from-green-400 to-green-600';
    if (progress >= 40) return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
    return 'bg-gradient-to-r from-red-400 to-red-600';
  }

  viewTeamDetails(team: any) {
    this.selectedTeam.set(team);
    this.showDetailModal.set(true);
  }

  getTeamMembers() {
    if (!this.selectedTeam()) return [];
    return this.okrService.employees().filter(e => e.team === this.selectedTeam().name);
  }

  deleteTeam(id: string) {
    this.deleteTeamId = id;
    this.showDeleteModal.set(true);
  }

  confirmDelete() {
    if (this.deleteTeamId) {
      this.okrService.deleteTeam(this.deleteTeamId);
      this.deleteTeamId = null;
    }
    this.showDeleteModal.set(false);
  }

  cancelDelete() {
    this.deleteTeamId = null;
    this.showDeleteModal.set(false);
  }
}
