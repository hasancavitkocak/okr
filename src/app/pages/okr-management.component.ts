import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OkrService } from '../services/okr.service';
import { DeleteModalComponent } from '../components/shared/delete-modal.component';

@Component({
  selector: 'app-okr-management',
  standalone: true,
  imports: [CommonModule, FormsModule, DeleteModalComponent],
  template: `
    <div class="space-y-6 animate-fade-in" style="height: calc(100vh - 120px);">
      <div class="space-y-6 overflow-auto">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-800">OKR Yönetimi</h1>
        <button (click)="openMissionForm()" class="px-6 py-3 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-xl font-medium hover:shadow-lg flex items-center gap-2">
          <i class="pi pi-plus"></i>
          Yeni Misyon
        </button>
      </div>

      <div class="glass rounded-xl p-4 flex items-center gap-4">
        <span class="font-semibold text-gray-700">Dönem:</span>
        <select [(ngModel)]="selectedPeriodId" class="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
          <option value="">Tüm Dönemler</option>
          @for (period of okrService.periods(); track period.id) {
            <option [value]="period.id">{{ period.name }}</option>
          }
        </select>
      </div>

      <div class="glass rounded-2xl overflow-hidden">
        <table class="w-full">
          <thead class="bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white">
            <tr>
              <th class="px-4 py-3 text-left font-semibold w-12"></th>
              <th class="px-4 py-3 text-left font-semibold w-24">Tür</th>
              <th class="px-4 py-3 text-left font-semibold">Başlık</th>
              <th class="px-4 py-3 text-left font-semibold w-40">Sorumlu</th>
              <th class="px-4 py-3 text-left font-semibold w-40">Takım</th>
              <th class="px-4 py-3 text-left font-semibold w-32">Durum</th>
              <th class="px-4 py-3 text-left font-semibold w-32">İlerleme</th>
              <th class="px-4 py-3 text-left font-semibold w-32">İşlemler</th>
            </tr>
          </thead>
          <tbody class="bg-white">
            @for (mission of filteredMissions(); track mission.id) {
              <tr class="border-b border-gray-100 hover:bg-blue-50 cursor-pointer"
                  [class.bg-blue-50]="selectedItemId() === mission.id"
                  (click)="selectItem(mission.id)">
                <td class="px-4 py-3">
                  <button (click)="toggleMission(mission.id)" class="text-gray-600 hover:text-[#0076cb]">
                    <i [class]="expandedMissions().has(mission.id) ? 'pi pi-chevron-down' : 'pi pi-chevron-right'"></i>
                  </button>
                </td>
                <td class="px-4 py-3">
                  <span class="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">Misyon</span>
                </td>
                <td class="px-4 py-3">
                  <span class="font-medium text-gray-800">{{ mission.title }}</span>
                </td>
                <td class="px-4 py-3 text-sm text-gray-600">-</td>
                <td class="px-4 py-3 text-sm text-gray-600">-</td>
                <td class="px-4 py-3 text-sm text-gray-600">-</td>
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2">
                    <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div class="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full" [style.width.%]="mission.progress"></div>
                    </div>
                    <span class="text-xs font-bold text-gray-600 w-10">{{ mission.progress }}%</span>
                  </div>
                </td>
                <td class="px-4 py-3">
                  <div class="flex gap-1">
                    <button (click)="openComments(mission.id, mission.title, $event)" class="p-2 hover:bg-purple-100 rounded-lg relative">
                      <i class="pi pi-comment text-purple-600"></i>
                      @if (getItemComments(mission.id).length > 0) {
                        <span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{{ getItemComments(mission.id).length }}</span>
                      }
                    </button>
                    <button (click)="openObjectiveForm(mission.id, $event)" class="p-2 hover:bg-green-100 rounded-lg" title="Objektif Ekle"><i class="pi pi-plus text-green-600"></i></button>
                    <button (click)="editMission(mission, $event)" class="p-2 hover:bg-blue-100 rounded-lg" title="Düzenle"><i class="pi pi-pencil text-blue-600"></i></button>
                    <button (click)="deleteMission(mission.id, $event)" class="p-2 hover:bg-red-100 rounded-lg" title="Sil"><i class="pi pi-trash text-red-600"></i></button>
                  </div>
                </td>
              </tr>
              
              @if (expandedMissions().has(mission.id)) {
                @for (obj of mission.objectives; track obj.id) {
                  <tr class="border-b border-gray-50 bg-gray-50 hover:bg-blue-50 cursor-pointer"
                      [class.bg-blue-100]="selectedItemId() === obj.id"
                      (click)="selectItem(obj.id)">
                    <td class="px-4 py-3 pl-12">
                      <button (click)="toggleObjective(obj.id)" class="text-gray-600 hover:text-[#0076cb]">
                        <i [class]="expandedObjectives().has(obj.id) ? 'pi pi-chevron-down' : 'pi pi-chevron-right'"></i>
                      </button>
                    </td>
                    <td class="px-4 py-3">
                      <span class="px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">Objektif</span>
                    </td>
                    <td class="px-4 py-3">
                      <span class="font-medium text-gray-800">{{ obj.title }}</span>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-600">{{ obj.owner }}</td>
                    <td class="px-4 py-3">
                      <button (click)="showTeam(obj.team)" class="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs hover:bg-blue-200">
                        {{ obj.team }}
                      </button>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-600">-</td>
                    <td class="px-4 py-3">
                      <div class="flex items-center gap-2">
                        <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div class="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full" [style.width.%]="obj.progress"></div>
                        </div>
                        <span class="text-xs font-bold text-gray-600 w-10">{{ obj.progress }}%</span>
                      </div>
                    </td>
                    <td class="px-4 py-3">
                      <div class="flex gap-1">
                        <button (click)="openComments(obj.id, obj.title, $event)" class="p-2 hover:bg-purple-100 rounded-lg relative">
                          <i class="pi pi-comment text-purple-600"></i>
                          @if (getItemComments(obj.id).length > 0) {
                            <span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{{ getItemComments(obj.id).length }}</span>
                          }
                        </button>
                        <button (click)="openKeyResultForm(obj.id, mission.id, $event)" class="p-2 hover:bg-green-100 rounded-lg" title="Key Result Ekle"><i class="pi pi-plus text-green-600"></i></button>
                        <button (click)="editObjective(obj, mission.id, $event)" class="p-2 hover:bg-blue-100 rounded-lg" title="Düzenle"><i class="pi pi-pencil text-blue-600"></i></button>
                        <button (click)="deleteObjective(obj.id, mission.id, $event)" class="p-2 hover:bg-red-100 rounded-lg" title="Sil"><i class="pi pi-trash text-red-600"></i></button>
                      </div>
                    </td>
                  </tr>
                  
                  @if (expandedObjectives().has(obj.id)) {
                    @for (kr of obj.keyResults; track kr.id) {
                      <tr class="border-b border-gray-50 bg-white hover:bg-blue-50 cursor-pointer"
                          [class.bg-blue-100]="selectedItemId() === kr.id"
                          (click)="selectItem(kr.id)">
                        <td class="px-4 py-3 pl-20">
                          <button (click)="toggleKeyResult(kr.id)" class="text-gray-600 hover:text-[#0076cb]">
                            <i [class]="expandedKeyResults().has(kr.id) ? 'pi pi-chevron-down' : 'pi pi-chevron-right'"></i>
                          </button>
                        </td>
                        <td class="px-4 py-3">
                          <span class="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">KR</span>
                        </td>
                        <td class="px-4 py-3">
                          <span class="font-medium text-gray-800">{{ kr.title }}</span>
                        </td>
                        <td class="px-4 py-3 text-sm text-gray-600">{{ kr.owner }}</td>
                        <td class="px-4 py-3">
                          <button (click)="showTeam(kr.team)" class="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs hover:bg-blue-200">
                            {{ kr.team }}
                          </button>
                        </td>
                        <td class="px-4 py-3">
                          <span class="px-2 py-1 rounded-full text-xs font-medium" [class]="getStatusClass(kr.status)">
                            {{ getStatusText(kr.status) }}
                          </span>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center gap-2">
                            <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div class="h-full rounded-full" [style.width.%]="kr.progress" [class]="getProgressColor(kr.progress)"></div>
                            </div>
                            <span class="text-xs font-bold text-gray-600 w-10">{{ kr.progress }}%</span>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex gap-1">
                            <button (click)="openComments(kr.id, kr.title, $event)" class="p-2 hover:bg-purple-100 rounded-lg relative">
                              <i class="pi pi-comment text-purple-600"></i>
                              @if (getItemComments(kr.id).length > 0) {
                                <span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{{ getItemComments(kr.id).length }}</span>
                              }
                            </button>
                            <button (click)="openActivityForm(kr.id, obj.id, mission.id, $event)" class="p-2 hover:bg-green-100 rounded-lg" title="Aktivite Ekle"><i class="pi pi-plus text-green-600"></i></button>
                            <button (click)="editKeyResult(kr, obj.id, mission.id, $event)" class="p-2 hover:bg-blue-100 rounded-lg" title="Düzenle"><i class="pi pi-pencil text-blue-600"></i></button>
                            <button (click)="deleteKeyResult(kr.id, obj.id, mission.id, $event)" class="p-2 hover:bg-red-100 rounded-lg" title="Sil"><i class="pi pi-trash text-red-600"></i></button>
                          </div>
                        </td>
                      </tr>
                      
                      @if (expandedKeyResults().has(kr.id)) {
                        @for (activity of kr.activities; track activity.id) {
                          <tr class="border-b border-gray-50 bg-gray-50 hover:bg-blue-50 cursor-pointer"
                              [class.bg-blue-100]="selectedItemId() === activity.id"
                              (click)="selectItem(activity.id)">
                            <td class="px-4 py-3 pl-28">
                              <i class="pi pi-check-circle text-sm" [class]="activity.status === 'done' ? 'text-green-500' : activity.status === 'in-progress' ? 'text-blue-500' : 'text-gray-300'"></i>
                            </td>
                            <td class="px-4 py-3">
                              <span class="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">Aktivite</span>
                            </td>
                            <td class="px-4 py-3">
                              <span class="font-medium text-gray-800 text-sm">{{ activity.title }}</span>
                            </td>
                            <td class="px-4 py-3 text-sm text-gray-600">{{ activity.owner }}</td>
                            <td class="px-4 py-3">
                              <button (click)="showTeam(activity.team)" class="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs hover:bg-blue-200">
                                {{ activity.team }}
                              </button>
                            </td>
                            <td class="px-4 py-3">
                              <span class="px-2 py-1 rounded-full text-xs font-medium" [class]="getActivityStatusClass(activity.status)">
                                {{ getActivityStatusText(activity.status) }}
                              </span>
                            </td>
                            <td class="px-4 py-3">
                              <div class="flex items-center gap-2">
                                <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                  <div class="h-full rounded-full" [style.width.%]="getActivityProgress(activity.status)" [class]="getProgressColor(getActivityProgress(activity.status))"></div>
                                </div>
                                <span class="text-xs font-bold text-gray-600 w-10">{{ getActivityProgress(activity.status) }}%</span>
                              </div>
                            </td>
                            <td class="px-4 py-3">
                              <div class="flex gap-1">
                                <button (click)="openComments(activity.id, activity.title, $event)" class="p-2 hover:bg-purple-100 rounded-lg relative">
                                  <i class="pi pi-comment text-purple-600"></i>
                                  @if (getItemComments(activity.id).length > 0) {
                                    <span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{{ getItemComments(activity.id).length }}</span>
                                  }
                                </button>
                                <button (click)="editActivity(activity, $event)" class="p-2 hover:bg-blue-100 rounded-lg"><i class="pi pi-pencil text-blue-600"></i></button>
                                <button (click)="deleteActivity(activity.id, $event)" class="p-2 hover:bg-red-100 rounded-lg"><i class="pi pi-trash text-red-600"></i></button>
                              </div>
                            </td>
                          </tr>
                        }
                      }
                    }
                  }
                }
              }
            }
          </tbody>
        </table>
        </div>
      </div>

    </div>

    <!-- Yorum Modal -->
    @if (showCommentModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" (click)="closeComments()">
        <div class="glass rounded-2xl w-full max-w-2xl mx-4 flex flex-col" style="height: 600px;" (click)="$event.stopPropagation()">
          <!-- Header -->
          <div class="flex items-center justify-between p-4 border-b border-gray-200">
            <div>
              <h3 class="text-xl font-bold text-gray-800">Yorumlar</h3>
              <p class="text-sm text-gray-500 mt-1">{{ selectedItemTitle() }}</p>
            </div>
            <button (click)="closeComments()" class="p-2 hover:bg-gray-100 rounded-lg">
              <i class="pi pi-times text-gray-600"></i>
            </button>
          </div>

          <!-- Mesajlar -->
          <div class="flex-1 overflow-auto p-4 space-y-3 bg-gray-50">
            @if (getItemComments(selectedItemId()!).length === 0) {
              <div class="text-center text-gray-400 py-12">
                <i class="pi pi-comment text-5xl mb-3"></i>
                <p class="text-sm">Henüz yorum yok. İlk yorumu siz ekleyin!</p>
              </div>
            }
            @for (comment of getItemComments(selectedItemId()!); track comment.id) {
              <div class="flex gap-3 animate-fade-in">
                <div class="w-10 h-10 rounded-full bg-gradient-to-r from-[#0076cb] to-[#005a9f] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {{ getInitials(comment.author) }}
                </div>
                <div class="flex-1">
                  <div class="bg-white rounded-lg p-3 shadow-sm">
                    <div class="flex items-center justify-between mb-1">
                      <span class="font-semibold text-sm text-gray-800">{{ comment.author }}</span>
                      <span class="text-xs text-gray-400">{{ formatDate(comment.date) }}</span>
                    </div>
                    <p class="text-sm text-gray-700">{{ comment.text }}</p>
                  </div>
                </div>
              </div>
            }
          </div>

          <!-- Yorum Ekleme -->
          <div class="p-4 border-t border-gray-200 bg-white">
            <div class="flex gap-2">
              <textarea 
                [(ngModel)]="newComment"
                placeholder="Yorumunuzu yazın..."
                rows="2"
                class="flex-1 px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb] text-sm resize-none"
              ></textarea>
              <button 
                (click)="addComment()"
                [disabled]="!newComment.trim()"
                class="px-4 py-2 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-lg font-medium hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed h-fit"
              >
                <i class="pi pi-send"></i>
              </button>
            </div>

          </div>
        </div>
      </div>
    }

    @if (showTeamModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" (click)="showTeamModal.set(false)">
        <div class="glass rounded-2xl p-6 max-w-md w-full mx-4" (click)="$event.stopPropagation()">
          <h3 class="text-xl font-bold text-gray-800 mb-4">{{ selectedTeam() }} - Takım Üyeleri</h3>
          <div class="space-y-2">
            @for (member of getTeamMembers(); track member.id) {
              <div class="flex items-center gap-3 p-3 bg-white rounded-lg">
                <div class="w-10 h-10 rounded-full bg-gradient-to-r from-[#0076cb] to-[#005a9f] flex items-center justify-center text-white font-bold text-sm">
                  {{ getInitials(member.name) }}
                </div>
                <div>
                  <div class="font-medium text-gray-800">{{ member.name }}</div>
                  <div class="text-xs text-gray-500">{{ member.role }}</div>
                </div>
              </div>
            }
          </div>
          <button (click)="showTeamModal.set(false)" class="mt-4 w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300">
            Kapat
          </button>
        </div>
      </div>
    }

    <!-- Mission Modal -->
    @if (showMissionModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" (click)="showMissionModal.set(false)">
        <div class="glass rounded-2xl p-6 max-w-lg w-full mx-4" (click)="$event.stopPropagation()">
          <h3 class="text-xl font-bold text-gray-800 mb-4">{{ isEditMode ? 'Misyon Düzenle' : 'Yeni Misyon' }}</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Başlık</label>
              <input [(ngModel)]="missionForm.title" type="text" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]" placeholder="Misyon başlığı">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Dönem</label>
              <select [(ngModel)]="missionForm.periodId" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
                @for (period of okrService.periods(); track period.id) {
                  <option [value]="period.id">{{ period.name }}</option>
                }
              </select>
            </div>
          </div>
          <div class="flex gap-2 mt-6">
            <button (click)="saveMission()" class="flex-1 px-4 py-2 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-lg font-medium hover:shadow-lg">
              {{ isEditMode ? 'Güncelle' : 'Kaydet' }}
            </button>
            <button (click)="showMissionModal.set(false)" class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300">
              İptal
            </button>
          </div>
        </div>
      </div>
    }

    <!-- Objective Modal -->
    @if (showObjectiveModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" (click)="showObjectiveModal.set(false)">
        <div class="glass rounded-2xl p-6 max-w-lg w-full mx-4" (click)="$event.stopPropagation()">
          <h3 class="text-xl font-bold text-gray-800 mb-4">{{ isEditMode ? 'Objektif Düzenle' : 'Yeni Objektif' }}</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Başlık</label>
              <input [(ngModel)]="objectiveForm.title" type="text" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]" placeholder="Objektif başlığı">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Sorumlu</label>
              <select [(ngModel)]="objectiveForm.owner" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
                <option value="">Seçiniz</option>
                @for (emp of okrService.employees(); track emp.id) {
                  <option [value]="emp.name">{{ emp.name }}</option>
                }
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Takım</label>
              <select [(ngModel)]="objectiveForm.team" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
                <option value="">Seçiniz</option>
                @for (team of okrService.teams(); track team.id) {
                  <option [value]="team.name">{{ team.name }}</option>
                }
              </select>
            </div>
          </div>
          <div class="flex gap-2 mt-6">
            <button (click)="saveObjective()" class="flex-1 px-4 py-2 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-lg font-medium hover:shadow-lg">
              {{ isEditMode ? 'Güncelle' : 'Kaydet' }}
            </button>
            <button (click)="showObjectiveModal.set(false)" class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300">
              İptal
            </button>
          </div>
        </div>
      </div>
    }

    <!-- Key Result Modal -->
    @if (showKeyResultModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" (click)="showKeyResultModal.set(false)">
        <div class="glass rounded-2xl p-6 max-w-lg w-full mx-4" (click)="$event.stopPropagation()">
          <h3 class="text-xl font-bold text-gray-800 mb-4">{{ isEditMode ? 'Key Result Düzenle' : 'Yeni Key Result' }}</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Başlık</label>
              <input [(ngModel)]="keyResultForm.title" type="text" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]" placeholder="Key result başlığı">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Sorumlu</label>
              <select [(ngModel)]="keyResultForm.owner" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
                <option value="">Seçiniz</option>
                @for (emp of okrService.employees(); track emp.id) {
                  <option [value]="emp.name">{{ emp.name }}</option>
                }
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Takım</label>
              <select [(ngModel)]="keyResultForm.team" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
                <option value="">Seçiniz</option>
                @for (team of okrService.teams(); track team.id) {
                  <option [value]="team.name">{{ team.name }}</option>
                }
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Durum</label>
              <select [(ngModel)]="keyResultForm.status" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
                <option value="on-track">Hedefte</option>
                <option value="at-risk">Dikkat</option>
                <option value="behind">Gecikmiş</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">İlerleme (%)</label>
              <input [(ngModel)]="keyResultForm.progress" type="number" min="0" max="100" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
            </div>
          </div>
          <div class="flex gap-2 mt-6">
            <button (click)="saveKeyResult()" class="flex-1 px-4 py-2 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-lg font-medium hover:shadow-lg">
              {{ isEditMode ? 'Güncelle' : 'Kaydet' }}
            </button>
            <button (click)="showKeyResultModal.set(false)" class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300">
              İptal
            </button>
          </div>
        </div>
      </div>
    }

    <!-- Activity Modal -->
    @if (showActivityModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" (click)="showActivityModal.set(false)">
        <div class="glass rounded-2xl p-6 max-w-lg w-full mx-4" (click)="$event.stopPropagation()">
          <h3 class="text-xl font-bold text-gray-800 mb-4">{{ isEditMode ? 'Aktivite Düzenle' : 'Yeni Aktivite' }}</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Başlık</label>
              <input [(ngModel)]="activityForm.title" type="text" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]" placeholder="Aktivite başlığı">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Sorumlu</label>
              <select [(ngModel)]="activityForm.owner" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
                <option value="">Seçiniz</option>
                @for (emp of okrService.employees(); track emp.id) {
                  <option [value]="emp.name">{{ emp.name }}</option>
                }
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Takım</label>
              <select [(ngModel)]="activityForm.team" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
                <option value="">Seçiniz</option>
                @for (team of okrService.teams(); track team.id) {
                  <option [value]="team.name">{{ team.name }}</option>
                }
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Durum</label>
              <select [(ngModel)]="activityForm.status" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
                <option value="todo">Yapılacak</option>
                <option value="in-progress">Devam Ediyor</option>
                <option value="done">Tamamlandı</option>
              </select>
            </div>
          </div>
          <div class="flex gap-2 mt-6">
            <button (click)="saveActivity()" class="flex-1 px-4 py-2 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-lg font-medium hover:shadow-lg">
              {{ isEditMode ? 'Güncelle' : 'Kaydet' }}
            </button>
            <button (click)="showActivityModal.set(false)" class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300">
              İptal
            </button>
          </div>
        </div>
      </div>
    }

    <!-- Delete Modal -->
    <app-delete-modal
      [isOpen]="showDeleteModal()"
      [title]="deleteModalTitle()"
      [message]="deleteModalMessage()"
      (confirm)="confirmDelete()"
      (cancel)="cancelDelete()"
    ></app-delete-modal>
  `
})
export class OkrManagementComponent {
  okrService = inject(OkrService);
  selectedPeriodId = signal('');
  expandedMissions = signal(new Set<string>());
  expandedObjectives = signal(new Set<string>());
  expandedKeyResults = signal(new Set<string>());
  showTeamModal = signal(false);
  selectedTeam = signal('');
  selectedItemId = signal<string | null>(null);
  selectedItemTitle = signal<string>('');
  showCommentModal = signal(false);
  newComment = '';
  comments = signal<Array<{id: string, itemId: string, author: string, text: string, date: Date}>>([]);
  commentInputs: {[key: string]: string} = {};
  
  // CRUD Modals
  showMissionModal = signal(false);
  showObjectiveModal = signal(false);
  showKeyResultModal = signal(false);
  showActivityModal = signal(false);
  
  // Form Data
  missionForm: any = { id: '', title: '', periodId: '', progress: 0 };
  objectiveForm: any = { id: '', title: '', owner: '', team: '', progress: 0, missionId: '' };
  keyResultForm: any = { id: '', title: '', owner: '', team: '', status: 'on-track', progress: 0, objectiveId: '', missionId: '' };
  activityForm: any = { id: '', title: '', owner: '', team: '', status: 'todo', keyResultId: '', objectiveId: '', missionId: '' };
  
  isEditMode = false;
  
  // Delete Modal
  showDeleteModal = signal(false);
  deleteModalTitle = signal('');
  deleteModalMessage = signal('');
  deleteCallback: (() => void) | null = null;

  filteredMissions = computed(() => {
    const periodId = this.selectedPeriodId();
    if (!periodId) return this.okrService.missions();
    return this.okrService.getMissionsByPeriod(periodId);
  });

  toggleMission(id: string) {
    const expanded = new Set(this.expandedMissions());
    if (expanded.has(id)) expanded.delete(id);
    else expanded.add(id);
    this.expandedMissions.set(expanded);
  }

  toggleObjective(id: string) {
    const expanded = new Set(this.expandedObjectives());
    if (expanded.has(id)) expanded.delete(id);
    else expanded.add(id);
    this.expandedObjectives.set(expanded);
  }

  toggleKeyResult(id: string) {
    const expanded = new Set(this.expandedKeyResults());
    if (expanded.has(id)) expanded.delete(id);
    else expanded.add(id);
    this.expandedKeyResults.set(expanded);
  }

  showTeam(teamName: string) {
    this.selectedTeam.set(teamName);
    this.showTeamModal.set(true);
  }

  getTeamMembers() {
    return this.okrService.employees().filter(e => e.team === this.selectedTeam());
  }

  getInitials(name: string): string {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  }

  getStatusClass(status: string): string {
    const classes: any = {
      'on-track': 'bg-green-100 text-green-700',
      'at-risk': 'bg-yellow-100 text-yellow-700',
      'behind': 'bg-red-100 text-red-700'
    };
    return classes[status] || '';
  }

  getStatusText(status: string): string {
    const texts: any = {
      'on-track': 'Hedefte',
      'at-risk': 'Dikkat',
      'behind': 'Gecikmiş'
    };
    return texts[status] || status;
  }

  getProgressColor(progress: number): string {
    if (progress >= 70) return 'bg-gradient-to-r from-green-400 to-green-600';
    if (progress >= 40) return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
    return 'bg-gradient-to-r from-red-400 to-red-600';
  }

  getActivityStatusClass(status: string): string {
    const classes: any = {
      'todo': 'bg-gray-100 text-gray-700',
      'in-progress': 'bg-blue-100 text-blue-700',
      'done': 'bg-green-100 text-green-700'
    };
    return classes[status] || '';
  }

  getActivityStatusText(status: string): string {
    const texts: any = {
      'todo': 'Yapılacak',
      'in-progress': 'Devam Ediyor',
      'done': 'Tamamlandı'
    };
    return texts[status] || status;
  }

  getActivityProgress(status: string): number {
    if (status === 'done') return 100;
    if (status === 'in-progress') return 50;
    return 0;
  }

  selectItem(id: string) {
    this.selectedItemId.set(id);
  }

  openComments(itemId: string, title: string, event: Event) {
    event.stopPropagation();
    this.selectedItemId.set(itemId);
    this.selectedItemTitle.set(title);
    this.showCommentModal.set(true);
  }

  closeComments() {
    this.showCommentModal.set(false);
    this.newComment = '';
  }

  getItemComments(itemId: string) {
    return this.comments().filter(c => c.itemId === itemId);
  }

  addComment() {
    if (!this.newComment.trim() || !this.selectedItemId()) return;
    
    const comment = {
      id: 'c' + Date.now(),
      itemId: this.selectedItemId()!,
      author: 'Admin User',
      text: this.newComment,
      date: new Date()
    };

    this.comments.update(comments => [...comments, comment]);
    this.newComment = '';
  }

  addCommentToItem(itemId: string, event: Event) {
    event.stopPropagation();
    const text = this.commentInputs[itemId];
    if (!text?.trim()) return;
    
    const comment = {
      id: 'c' + Date.now(),
      itemId: itemId,
      author: 'Admin User',
      text: text,
      date: new Date()
    };

    this.comments.update(comments => [...comments, comment]);
    this.commentInputs[itemId] = '';
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('tr-TR', { 
      day: '2-digit', 
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // Mission CRUD
  openMissionForm() {
    this.isEditMode = false;
    this.missionForm = { id: '', title: '', periodId: this.selectedPeriodId() || this.okrService.activePeriod()?.id || '', progress: 0 };
    this.showMissionModal.set(true);
  }

  editMission(mission: any, event: Event) {
    event.stopPropagation();
    this.isEditMode = true;
    this.missionForm = { ...mission };
    this.showMissionModal.set(true);
  }

  saveMission() {
    if (!this.missionForm.title.trim()) return;
    
    if (this.isEditMode) {
      const missions = this.okrService.missions();
      const updated = missions.map(m => m.id === this.missionForm.id ? { ...m, ...this.missionForm } : m);
      this.okrService.missions.set(updated);
    } else {
      const newMission = {
        id: 'm' + Date.now(),
        title: this.missionForm.title,
        description: '',
        periodId: this.missionForm.periodId,
        progress: 0,
        objectives: []
      };
      this.okrService.missions.update(missions => [...missions, newMission]);
    }
    this.showMissionModal.set(false);
  }

  deleteMission(id: string, event: Event) {
    event.stopPropagation();
    this.deleteModalTitle.set('Misyonu Sil');
    this.deleteModalMessage.set('Bu misyonu ve tüm alt öğelerini silmek istediğinizden emin misiniz?');
    this.deleteCallback = () => {
      this.okrService.missions.update(missions => missions.filter(m => m.id !== id));
    };
    this.showDeleteModal.set(true);
  }

  confirmDelete() {
    if (this.deleteCallback) {
      this.deleteCallback();
    }
    this.showDeleteModal.set(false);
    this.deleteCallback = null;
  }

  cancelDelete() {
    this.showDeleteModal.set(false);
    this.deleteCallback = null;
  }

  // Objective CRUD
  openObjectiveForm(missionId: string, event: Event) {
    event.stopPropagation();
    this.isEditMode = false;
    this.objectiveForm = { id: '', title: '', owner: '', team: '', progress: 0, missionId };
    this.showObjectiveModal.set(true);
  }

  editObjective(obj: any, missionId: string, event: Event) {
    event.stopPropagation();
    this.isEditMode = true;
    this.objectiveForm = { ...obj, missionId };
    this.showObjectiveModal.set(true);
  }

  saveObjective() {
    if (!this.objectiveForm.title.trim()) return;
    
    const missions = this.okrService.missions();
    const missionIndex = missions.findIndex(m => m.id === this.objectiveForm.missionId);
    if (missionIndex === -1) return;

    if (this.isEditMode) {
      const objectives = missions[missionIndex].objectives.map(o => 
        o.id === this.objectiveForm.id ? { ...o, ...this.objectiveForm } : o
      );
      missions[missionIndex] = { ...missions[missionIndex], objectives };
    } else {
      const newObjective = {
        id: 'o' + Date.now(),
        title: this.objectiveForm.title,
        description: '',
        owner: this.objectiveForm.owner,
        team: this.objectiveForm.team,
        startDate: new Date(),
        endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
        priority: 1,
        progress: 0,
        keyResults: []
      };
      missions[missionIndex].objectives.push(newObjective);
    }
    
    this.okrService.missions.set([...missions]);
    this.showObjectiveModal.set(false);
  }

  deleteObjective(objId: string, missionId: string, event: Event) {
    event.stopPropagation();
    this.deleteModalTitle.set('Objektifi Sil');
    this.deleteModalMessage.set('Bu objektifi ve tüm key result\'larını silmek istediğinizden emin misiniz?');
    this.deleteCallback = () => {
      const missions = this.okrService.missions();
      const missionIndex = missions.findIndex(m => m.id === missionId);
      if (missionIndex !== -1) {
        missions[missionIndex].objectives = missions[missionIndex].objectives.filter(o => o.id !== objId);
        this.okrService.missions.set([...missions]);
      }
    };
    this.showDeleteModal.set(true);
  }

  // Key Result CRUD
  openKeyResultForm(objectiveId: string, missionId: string, event: Event) {
    event.stopPropagation();
    this.isEditMode = false;
    this.keyResultForm = { id: '', title: '', owner: '', team: '', status: 'on-track', progress: 0, objectiveId, missionId };
    this.showKeyResultModal.set(true);
  }

  editKeyResult(kr: any, objectiveId: string, missionId: string, event: Event) {
    event.stopPropagation();
    this.isEditMode = true;
    this.keyResultForm = { ...kr, objectiveId, missionId };
    this.showKeyResultModal.set(true);
  }

  saveKeyResult() {
    if (!this.keyResultForm.title.trim()) return;
    
    const missions = this.okrService.missions();
    const missionIndex = missions.findIndex(m => m.id === this.keyResultForm.missionId);
    if (missionIndex === -1) return;
    
    const objIndex = missions[missionIndex].objectives.findIndex(o => o.id === this.keyResultForm.objectiveId);
    if (objIndex === -1) return;

    if (this.isEditMode) {
      const keyResults = missions[missionIndex].objectives[objIndex].keyResults.map(kr => 
        kr.id === this.keyResultForm.id ? { ...kr, ...this.keyResultForm } : kr
      );
      missions[missionIndex].objectives[objIndex].keyResults = keyResults;
    } else {
      const newKR = {
        id: 'kr' + Date.now(),
        title: this.keyResultForm.title,
        owner: this.keyResultForm.owner,
        team: this.keyResultForm.team,
        status: this.keyResultForm.status,
        progress: this.keyResultForm.progress,
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        priority: 1,
        notes: '',
        activities: []
      };
      missions[missionIndex].objectives[objIndex].keyResults.push(newKR);
    }
    
    this.okrService.missions.set([...missions]);
    this.showKeyResultModal.set(false);
  }

  deleteKeyResult(krId: string, objId: string, missionId: string, event: Event) {
    event.stopPropagation();
    this.deleteModalTitle.set('Key Result Sil');
    this.deleteModalMessage.set('Bu key result\'ı ve tüm aktivitelerini silmek istediğinizden emin misiniz?');
    this.deleteCallback = () => {
      const missions = this.okrService.missions();
      const missionIndex = missions.findIndex(m => m.id === missionId);
      if (missionIndex !== -1) {
        const objIndex = missions[missionIndex].objectives.findIndex(o => o.id === objId);
        if (objIndex !== -1) {
          missions[missionIndex].objectives[objIndex].keyResults = 
            missions[missionIndex].objectives[objIndex].keyResults.filter(kr => kr.id !== krId);
          this.okrService.missions.set([...missions]);
        }
      }
    };
    this.showDeleteModal.set(true);
  }

  // Activity CRUD
  openActivityForm(keyResultId: string, objectiveId: string, missionId: string, event: Event) {
    event.stopPropagation();
    this.isEditMode = false;
    this.activityForm = { id: '', title: '', owner: '', team: '', status: 'todo', keyResultId, objectiveId, missionId };
    this.showActivityModal.set(true);
  }

  editActivity(activity: any, event: Event) {
    event.stopPropagation();
    this.isEditMode = true;
    // Find parent IDs
    const missions = this.okrService.missions();
    for (const mission of missions) {
      for (const obj of mission.objectives) {
        for (const kr of obj.keyResults) {
          const act = kr.activities.find(a => a.id === activity.id);
          if (act) {
            this.activityForm = { ...activity, keyResultId: kr.id, objectiveId: obj.id, missionId: mission.id };
            this.showActivityModal.set(true);
            return;
          }
        }
      }
    }
  }

  saveActivity() {
    if (!this.activityForm.title.trim()) return;
    
    const missions = this.okrService.missions();
    const missionIndex = missions.findIndex(m => m.id === this.activityForm.missionId);
    if (missionIndex === -1) return;
    
    const objIndex = missions[missionIndex].objectives.findIndex(o => o.id === this.activityForm.objectiveId);
    if (objIndex === -1) return;
    
    const krIndex = missions[missionIndex].objectives[objIndex].keyResults.findIndex(kr => kr.id === this.activityForm.keyResultId);
    if (krIndex === -1) return;

    if (this.isEditMode) {
      const activities = missions[missionIndex].objectives[objIndex].keyResults[krIndex].activities.map(a => 
        a.id === this.activityForm.id ? { ...a, title: this.activityForm.title, description: a.description, owner: this.activityForm.owner, team: this.activityForm.team, status: this.activityForm.status, dueDate: a.dueDate } : a
      );
      missions[missionIndex].objectives[objIndex].keyResults[krIndex].activities = activities;
    } else {
      const newActivity = {
        id: 'a' + Date.now(),
        title: this.activityForm.title,
        description: '',
        owner: this.activityForm.owner,
        team: this.activityForm.team,
        status: this.activityForm.status,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      };
      missions[missionIndex].objectives[objIndex].keyResults[krIndex].activities.push(newActivity);
    }
    
    this.okrService.missions.set([...missions]);
    this.showActivityModal.set(false);
  }

  deleteActivity(activityId: string, event: Event) {
    event.stopPropagation();
    this.deleteModalTitle.set('Aktiviteyi Sil');
    this.deleteModalMessage.set('Bu aktiviteyi silmek istediğinizden emin misiniz?');
    this.deleteCallback = () => {
      const missions = this.okrService.missions();
      for (const mission of missions) {
        for (const obj of mission.objectives) {
          for (const kr of obj.keyResults) {
            const actIndex = kr.activities.findIndex(a => a.id === activityId);
            if (actIndex !== -1) {
              kr.activities.splice(actIndex, 1);
              this.okrService.missions.set([...missions]);
              return;
            }
          }
        }
      }
    };
    this.showDeleteModal.set(true);
  }
}
