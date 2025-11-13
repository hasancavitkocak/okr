import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OkrService } from '../services/okr.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <!-- Welcome Header -->
      <div class="glass rounded-2xl p-8 bg-white">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-4xl font-bold mb-2 text-gray-800">Hoş Geldiniz</h1>
            <p class="text-gray-600">İşte bugünkü OKR performansınız</p>
          </div>
          <div class="text-right">
            <div class="text-sm text-gray-500">{{ getCurrentDate() }}</div>
            <div class="text-2xl font-bold mt-1 text-gray-800">{{ getCurrentTime() }}</div>
          </div>
        </div>
      </div>

      <!-- KPI Cards with Animation -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:scale-150 transition-transform duration-500"></div>
          <div class="relative">
            <div class="flex items-center justify-between mb-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <i class="pi pi-flag text-white text-2xl"></i>
              </div>
              <span class="text-xs px-2 py-1 bg-blue-100 text-blue-600 rounded-full font-semibold">+12%</span>
            </div>
            <h3 class="text-4xl font-bold text-gray-800 mb-2">{{ okrService.missions().length }}</h3>
            <p class="text-sm text-gray-500">Toplam Misyon</p>
          </div>
        </div>

        <div class="glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-green-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:scale-150 transition-transform duration-500"></div>
          <div class="relative">
            <div class="flex items-center justify-between mb-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <i class="pi pi-check-circle text-white text-2xl"></i>
              </div>
              <span class="text-xs px-2 py-1 bg-green-100 text-green-600 rounded-full font-semibold">Aktif</span>
            </div>
            <h3 class="text-4xl font-bold text-green-600 mb-2">{{ getActivePeriodCount() }}</h3>
            <p class="text-sm text-gray-500">Aktif Dönem</p>
          </div>
        </div>

        <div class="glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-purple-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:scale-150 transition-transform duration-500"></div>
          <div class="relative">
            <div class="flex items-center justify-between mb-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <i class="pi pi-users text-white text-2xl"></i>
              </div>
              <span class="text-xs px-2 py-1 bg-purple-100 text-purple-600 rounded-full font-semibold">{{ okrService.teams().length }}</span>
            </div>
            <h3 class="text-4xl font-bold text-purple-600 mb-2">{{ okrService.employees().length }}</h3>
            <p class="text-sm text-gray-500">Toplam Personel</p>
          </div>
        </div>

        <div class="glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-orange-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:scale-150 transition-transform duration-500"></div>
          <div class="relative">
            <div class="flex items-center justify-between mb-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <i class="pi pi-chart-line text-white text-2xl"></i>
              </div>
              <span class="text-xs px-2 py-1 bg-orange-100 text-orange-600 rounded-full font-semibold">Ort.</span>
            </div>
            <h3 class="text-4xl font-bold text-orange-600 mb-2">{{ getAverageProgress() }}%</h3>
            <p class="text-sm text-gray-500">Genel İlerleme</p>
          </div>
        </div>
      </div>

      <!-- Team Performance Chart -->
      <div class="glass rounded-2xl p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-gray-800">Takım Performansı</h2>
          <button class="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-smooth">
            <i class="pi pi-filter text-gray-600"></i>
          </button>
        </div>
        <div class="space-y-6">
          @for (team of okrService.teams(); track team.id) {
            <div class="group">
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0076cb] to-[#005a9f] flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform">
                    {{ getInitials(team.name) }}
                  </div>
                  <div>
                    <h3 class="font-bold text-gray-800">{{ team.name }}</h3>
                    <p class="text-xs text-gray-500">{{ team.memberCount }} üye • {{ team.leader }}</p>
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-3xl font-bold" [class]="getProgressTextColor(team.completionRate)">
                    {{ team.completionRate }}%
                  </div>
                  <p class="text-xs text-gray-500">Tamamlanma</p>
                </div>
              </div>
              <div class="relative h-4 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  class="absolute inset-y-0 left-0 rounded-full transition-all duration-2000 ease-out"
                  [style.width.%]="isLoaded() ? team.completionRate : 0"
                  [class]="getProgressGradient(team.completionRate)"
                ></div>
                <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-shimmer"></div>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Active Missions Grid -->
      <div class="glass rounded-2xl p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-gray-800">Aktif Misyonlar</h2>
          <a href="/okr" class="text-sm text-[#0076cb] hover:underline font-medium">Tümünü Gör →</a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (mission of okrService.missions().slice(0, 6); track mission.id) {
            <div class="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <div class="flex items-start justify-between mb-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform">
                  <i class="pi pi-flag"></i>
                </div>
                <span class="text-xs px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-semibold">
                  {{ mission.objectives.length }} Obj
                </span>
              </div>
              <h3 class="font-bold text-gray-800 mb-2 line-clamp-1">{{ mission.title }}</h3>
              <p class="text-sm text-gray-500 mb-4 line-clamp-2">{{ mission.description }}</p>
              <div class="flex items-center justify-between text-xs text-gray-500 mb-3">
                <span class="flex items-center gap-1">
                  <i class="pi pi-calendar"></i>
                  {{ getPeriodName(mission.periodId) }}
                </span>
                <span class="flex items-center gap-1">
                  <i class="pi pi-check-square"></i>
                  {{ getTotalKeyResults(mission) }} KR
                </span>
              </div>
              <div class="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  class="absolute inset-y-0 left-0 rounded-full transition-all duration-1500 ease-out"
                  [style.width.%]="isLoaded() ? mission.progress : 0"
                  [class]="getProgressGradient(mission.progress)"
                ></div>
              </div>
              <div class="mt-2 text-right">
                <span class="text-sm font-bold" [class]="getProgressTextColor(mission.progress)">
                  {{ mission.progress }}%
                </span>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="glass rounded-2xl p-6">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg">
              <i class="pi pi-check-circle text-white text-3xl"></i>
            </div>
            <div>
              <div class="text-3xl font-bold text-green-600">{{ getOnTrackCount() }}</div>
              <div class="text-sm text-gray-500">Hedefte</div>
            </div>
          </div>
        </div>

        <div class="glass rounded-2xl p-6">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow-lg">
              <i class="pi pi-exclamation-triangle text-white text-3xl"></i>
            </div>
            <div>
              <div class="text-3xl font-bold text-yellow-600">{{ getAtRiskCount() }}</div>
              <div class="text-sm text-gray-500">Dikkat Gerekli</div>
            </div>
          </div>
        </div>

        <div class="glass rounded-2xl p-6">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg">
              <i class="pi pi-times-circle text-white text-3xl"></i>
            </div>
            <div>
              <div class="text-3xl font-bold text-red-600">{{ getBehindCount() }}</div>
              <div class="text-sm text-gray-500">Gecikmiş</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
    .animate-shimmer {
      animation: shimmer 2s infinite;
    }
    
    .duration-2000 {
      transition-duration: 2000ms;
    }
    
    .duration-1500 {
      transition-duration: 1500ms;
    }
  `]
})
export class DashboardComponent {
  okrService = inject(OkrService);
  currentTime = signal(new Date());
  isLoaded = signal(false);

  constructor() {
    setInterval(() => {
      this.currentTime.set(new Date());
    }, 1000);
  }

  ngOnInit() {
    setTimeout(() => {
      this.isLoaded.set(true);
    }, 100);
  }

  getCurrentDate(): string {
    return this.currentTime().toLocaleDateString('tr-TR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }

  getCurrentTime(): string {
    return this.currentTime().toLocaleTimeString('tr-TR', { 
      hour: '2-digit', 
      minute: '2-digit'
    });
  }

  getInitials(name: string): string {
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  }

  getProgressGradient(progress: number): string {
    if (progress >= 70) return 'bg-gradient-to-r from-green-400 to-green-600';
    if (progress >= 40) return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
    return 'bg-gradient-to-r from-red-400 to-red-600';
  }

  getProgressTextColor(progress: number): string {
    if (progress >= 70) return 'text-green-600';
    if (progress >= 40) return 'text-yellow-600';
    return 'text-red-600';
  }

  getPeriodName(periodId: string): string {
    return this.okrService.periods().find(p => p.id === periodId)?.name || 'N/A';
  }

  getTotalKeyResults(mission: any): number {
    return mission.objectives.reduce((sum: number, obj: any) => sum + obj.keyResults.length, 0);
  }

  getAverageProgress(): number {
    const missions = this.okrService.missions();
    if (missions.length === 0) return 0;
    const total = missions.reduce((sum, m) => sum + m.progress, 0);
    return Math.round(total / missions.length);
  }

  getActivePeriodCount(): number {
    return this.okrService.periods().filter(p => p.isActive).length;
  }

  getOnTrackCount(): number {
    let count = 0;
    this.okrService.missions().forEach(m => {
      m.objectives.forEach(o => {
        count += o.keyResults.filter(kr => kr.status === 'on-track').length;
      });
    });
    return count;
  }

  getAtRiskCount(): number {
    let count = 0;
    this.okrService.missions().forEach(m => {
      m.objectives.forEach(o => {
        count += o.keyResults.filter(kr => kr.status === 'at-risk').length;
      });
    });
    return count;
  }

  getBehindCount(): number {
    let count = 0;
    this.okrService.missions().forEach(m => {
      m.objectives.forEach(o => {
        count += o.keyResults.filter(kr => kr.status === 'behind').length;
      });
    });
    return count;
  }
}
