import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OkrService } from '../services/okr.service';

@Component({
  selector: 'app-team-performance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6 animate-fade-in" style="height: calc(100vh - 120px);">
      <div class="space-y-6 overflow-auto">
        <div class="flex items-center justify-between">
          <h1 class="text-3xl font-bold text-gray-800">Takım Skor Kartları</h1>
        </div>

        <!-- İstatistik Kartları -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <!-- Toplam Görev -->
          <div class="glass rounded-xl p-4 hover:shadow-lg transition-all">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Toplam Görev</p>
                <p class="text-3xl font-bold text-gray-800">{{ getStats().total }}</p>
              </div>
              <div class="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <i class="pi pi-list text-blue-600 text-xl"></i>
              </div>
            </div>
          </div>

          <!-- Key Results -->
          <div class="glass rounded-xl p-4 hover:shadow-lg transition-all">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Key Results</p>
                <p class="text-3xl font-bold text-green-600">{{ getStats().keyResults }}</p>
              </div>
              <div class="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                <i class="pi pi-check-circle text-green-600 text-xl"></i>
              </div>
            </div>
          </div>

          <!-- Aktiviteler -->
          <div class="glass rounded-xl p-4 hover:shadow-lg transition-all">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Aktiviteler</p>
                <p class="text-3xl font-bold text-orange-600">{{ getStats().activities }}</p>
              </div>
              <div class="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                <i class="pi pi-bolt text-orange-600 text-xl"></i>
              </div>
            </div>
          </div>

          <!-- Ortalama İlerleme -->
          <div class="glass rounded-xl p-4 hover:shadow-lg transition-all">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Ort. İlerleme</p>
                <p class="text-3xl font-bold text-purple-600">{{ getStats().avgProgress }}%</p>
              </div>
              <div class="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                <i class="pi pi-chart-line text-purple-600 text-xl"></i>
              </div>
            </div>
          </div>
        </div>

        <div class="glass rounded-xl p-4 flex items-center gap-4">
          <span class="font-semibold text-gray-700">Filtre:</span>
          <select [(ngModel)]="selectedFilter" class="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb]">
            <option value="team">Takımım</option>
            @for (member of getTeamMembers(); track member.id) {
              <option [value]="member.name">{{ member.name }}</option>
            }
          </select>
        </div>

        <!-- Tablo -->
        <div class="glass rounded-xl overflow-hidden">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white">
              <tr>
                <th class="px-4 py-3 text-left font-semibold text-sm">Başlık</th>
                <th class="px-4 py-3 text-left font-semibold text-sm w-40">Sorumlu</th>
                <th class="px-4 py-3 text-center font-semibold text-sm w-32">Ağırlık</th>
                <th class="px-4 py-3 text-left font-semibold text-sm w-40">İlerleme</th>
                <th class="px-4 py-3 text-center font-semibold text-sm w-32">Durum</th>
                <th class="px-4 py-3 text-center font-semibold text-sm w-24">Skor</th>
                <th class="px-4 py-3 text-center font-semibold text-sm w-32">Kalibrasyon</th>
              </tr>
            </thead>
            <tbody class="bg-white">
              @for (item of getFilteredItems(); track item.id) {
                <tr class="border-b border-gray-100 hover:bg-blue-50">
                  <td class="px-4 py-3">
                    <div class="flex items-start gap-2">
                      <span class="px-2 py-1 rounded-full text-xs font-medium flex-shrink-0" 
                            [class]="item.type === 'kr' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'">
                        {{ item.type === 'kr' ? 'KR' : 'Aktivite' }}
                      </span>
                      <div>
                        <div class="font-medium text-gray-800">{{ item.title }}</div>
                        <div class="text-xs text-gray-500 mt-1">{{ item.parent }}</div>
                      </div>
                    </div>
                  </td>
                  <td class="px-4 py-3">
                    <div class="flex items-center gap-2">
                      <div class="w-8 h-8 rounded-full bg-gradient-to-r from-[#0076cb] to-[#005a9f] flex items-center justify-center text-white font-bold text-xs">
                        {{ getInitials(item.owner) }}
                      </div>
                      <span class="text-sm text-gray-700">{{ item.owner }}</span>
                    </div>
                  </td>
                  <td class="px-4 py-3 text-center">
                    <span class="text-sm font-semibold text-gray-700">{{ item.weight }}%</span>
                  </td>
                  <td class="px-4 py-3">
                    <div class="flex items-center gap-2">
                      <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div class="h-full rounded-full" [style.width.%]="item.progress" [class]="getProgressColor(item.progress)"></div>
                      </div>
                      <span class="text-xs font-bold text-gray-600 w-10">{{ item.progress }}%</span>
                    </div>
                  </td>
                  <td class="px-4 py-3 text-center">
                    <span class="px-2 py-1 rounded-full text-xs font-medium" [class]="getStatusClass(item.status)">
                      {{ getStatusText(item.status) }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-center">
                    <span class="text-lg font-bold" [class]="getScoreColor(item.score)">{{ item.score }}</span>
                  </td>
                  <td class="px-4 py-3 text-center">
                    <span class="text-sm font-semibold text-gray-700">{{ item.calibration }}</span>
                  </td>
                </tr>
              }
              
              <!-- Toplam Satırı -->
              <tr class="bg-gray-50 font-bold">
                <td class="px-4 py-3" colspan="5">TOPLAM</td>
                <td class="px-4 py-3 text-center">
                  <span class="text-xl" [class]="getScoreColor(getTotalScore())">{{ getTotalScore() }}</span>
                </td>
                <td class="px-4 py-3 text-center">
                  <span class="text-sm">{{ getTotalCalibration() }}</span>
                </td>
              </tr>
            </tbody>
          </table>

          @if (getFilteredItems().length === 0) {
            <div class="p-12 text-center">
              <i class="pi pi-inbox text-6xl text-gray-300 mb-4"></i>
              <h3 class="text-xl font-bold text-gray-600 mb-2">Henüz Görev Yok</h3>
              <p class="text-gray-500">Seçilen filtrede görev bulunmuyor.</p>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class TeamPerformanceComponent {
  okrService = inject(OkrService);
  readonly currentUser = 'Ahmet Yılmaz';
  selectedFilter = signal<string>('team');

  getUserTeam() {
    return this.okrService.employees().find(e => e.name === this.currentUser)?.team || '';
  }

  getTeamMembers() {
    const team = this.getUserTeam();
    return this.okrService.employees().filter(e => e.team === team);
  }

  getFilteredItems() {
    const filter = this.selectedFilter();
    const items: any[] = [];
    
    this.okrService.missions().forEach(mission => {
      mission.objectives.forEach(obj => {
        obj.keyResults.forEach(kr => {
          // Filtre mantığı: "team" ise takımdaki herkes, değilse sadece seçilen kişi
          const shouldInclude = filter === 'team' 
            ? kr.team === this.getUserTeam()
            : kr.owner === filter;
            
          if (shouldInclude) {
            items.push({
              id: kr.id,
              type: 'kr',
              title: kr.title,
              parent: `${mission.title} > ${obj.title}`,
              owner: kr.owner,
              weight: 10,
              progress: kr.progress,
              status: kr.status,
              score: this.calculateScore(kr.progress),
              calibration: kr.progress >= 70 ? '1' : kr.progress >= 40 ? '0.7' : '0.5'
            });
          }
          
          kr.activities.forEach(act => {
            const shouldIncludeAct = filter === 'team'
              ? act.team === this.getUserTeam()
              : act.owner === filter;
              
            if (shouldIncludeAct) {
              const actProgress = act.status === 'done' ? 100 : act.status === 'in-progress' ? 50 : 0;
              items.push({
                id: act.id,
                type: 'activity',
                title: act.title,
                parent: `${mission.title} > ${obj.title} > ${kr.title}`,
                owner: act.owner,
                weight: 5,
                progress: actProgress,
                status: act.status === 'done' ? 'on-track' : act.status === 'in-progress' ? 'at-risk' : 'behind',
                score: this.calculateScore(actProgress),
                calibration: actProgress >= 70 ? '1' : actProgress >= 40 ? '0.7' : '0.5'
              });
            }
          });
        });
      });
    });
    
    return items;
  }

  calculateScore(progress: number): number {
    return Number((progress / 10).toFixed(1));
  }

  getTotalScore(): number {
    const items = this.getFilteredItems();
    const total = items.reduce((sum, item) => sum + item.score, 0);
    return Number(total.toFixed(1));
  }

  getTotalCalibration(): number {
    const items = this.getFilteredItems();
    if (items.length === 0) return 0;
    const total = items.reduce((sum, item) => sum + parseFloat(item.calibration), 0);
    return Number((total / items.length).toFixed(1));
  }

  getInitials(name: string): string {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  }

  getStatusClass(status: string): string {
    const classes: any = {
      'on-track': 'bg-green-100 text-green-700',
      'at-risk': 'bg-yellow-100 text-yellow-700',
      'behind': 'bg-red-100 text-red-700',
      'todo': 'bg-gray-100 text-gray-700',
      'in-progress': 'bg-blue-100 text-blue-700',
      'done': 'bg-green-100 text-green-700'
    };
    return classes[status] || '';
  }

  getStatusText(status: string): string {
    const texts: any = {
      'on-track': 'Hedefte',
      'at-risk': 'Dikkat',
      'behind': 'Gecikmiş',
      'todo': 'Yapılacak',
      'in-progress': 'Devam Ediyor',
      'done': 'Tamamlandı'
    };
    return texts[status] || status;
  }

  getProgressColor(progress: number): string {
    if (progress >= 70) return 'bg-gradient-to-r from-green-400 to-green-600';
    if (progress >= 40) return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
    return 'bg-gradient-to-r from-red-400 to-red-600';
  }

  getScoreColor(score: number): string {
    if (score >= 7) return 'text-green-600';
    if (score >= 4) return 'text-yellow-600';
    return 'text-red-600';
  }

  getStats() {
    const items = this.getFilteredItems();
    const keyResults = items.filter(i => i.type === 'kr').length;
    const activities = items.filter(i => i.type === 'activity').length;
    const avgProgress = items.length > 0 
      ? Math.round(items.reduce((sum, item) => sum + item.progress, 0) / items.length)
      : 0;
    
    return {
      total: items.length,
      keyResults,
      activities,
      avgProgress
    };
  }
}
