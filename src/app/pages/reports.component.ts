import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OkrService } from '../services/okr.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-800">Raporlar & Analizler</h1>
        <button class="px-6 py-3 bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white rounded-xl font-medium hover:shadow-lg flex items-center gap-2">
          <i class="pi pi-download"></i>
          Rapor İndir
        </button>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="glass rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <i class="pi pi-flag text-white text-xl"></i>
            </div>
            <span class="text-xs text-gray-500">+12%</span>
          </div>
          <h3 class="text-3xl font-bold text-gray-800 mb-1">{{ okrService.missions().length }}</h3>
          <p class="text-sm text-gray-500">Toplam Misyon</p>
        </div>

        <div class="glass rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <i class="pi pi-check-circle text-white text-xl"></i>
            </div>
            <span class="text-xs text-green-600">Aktif</span>
          </div>
          <h3 class="text-3xl font-bold text-green-600 mb-1">{{ getOnTrackCount() }}</h3>
          <p class="text-sm text-gray-500">Hedefte</p>
        </div>

        <div class="glass rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <i class="pi pi-exclamation-triangle text-white text-xl"></i>
            </div>
            <span class="text-xs text-yellow-600">Dikkat</span>
          </div>
          <h3 class="text-3xl font-bold text-yellow-600 mb-1">{{ getAtRiskCount() }}</h3>
          <p class="text-sm text-gray-500">Risk Altında</p>
        </div>

        <div class="glass rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <i class="pi pi-chart-line text-white text-xl"></i>
            </div>
            <span class="text-xs text-purple-600">Ortalama</span>
          </div>
          <h3 class="text-3xl font-bold text-purple-600 mb-1">{{ getAverageProgress() }}%</h3>
          <p class="text-sm text-gray-500">Genel İlerleme</p>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Pie Chart - Status Distribution -->
        <div class="glass rounded-2xl p-6">
          <h2 class="text-xl font-bold text-gray-800 mb-6">Durum Dağılımı</h2>
          <div class="flex items-center justify-center">
            <div class="relative w-64 h-64">
              <!-- Pie Chart SVG -->
              <svg viewBox="0 0 200 200" class="transform -rotate-90">
                <!-- On Track Slice -->
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  [attr.stroke-dasharray]="(isLoaded() ? getOnTrackPercentage() : 0) * 5.03 + ' 502'"
                  stroke-dashoffset="0"
                  class="stroke-green-500 transition-all duration-2000 ease-out"
                  stroke-width="40"
                />
                <!-- At Risk Slice -->
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  [attr.stroke-dasharray]="(isLoaded() ? getAtRiskPercentage() : 0) * 5.03 + ' 502'"
                  [attr.stroke-dashoffset]="-(isLoaded() ? getOnTrackPercentage() : 0) * 5.03"
                  class="stroke-yellow-500 transition-all duration-2000 ease-out"
                  stroke-width="40"
                  style="transition-delay: 0.3s"
                />
                <!-- Behind Slice -->
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  [attr.stroke-dasharray]="(isLoaded() ? getBehindPercentage() : 0) * 5.03 + ' 502'"
                  [attr.stroke-dashoffset]="-(isLoaded() ? (getOnTrackPercentage() + getAtRiskPercentage()) : 0) * 5.03"
                  class="stroke-red-500 transition-all duration-2000 ease-out"
                  stroke-width="40"
                  style="transition-delay: 0.6s"
                />
              </svg>
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-center">
                  <div class="text-3xl font-bold text-gray-800">{{ getTotalKRCount() }}</div>
                  <div class="text-sm text-gray-500">Toplam KR</div>
                </div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-4 mt-6">
            <div class="text-center">
              <div class="w-4 h-4 bg-green-500 rounded-full mx-auto mb-2"></div>
              <div class="text-2xl font-bold text-green-600">{{ getOnTrackCount() }}</div>
              <div class="text-xs text-gray-500">Hedefte</div>
            </div>
            <div class="text-center">
              <div class="w-4 h-4 bg-yellow-500 rounded-full mx-auto mb-2"></div>
              <div class="text-2xl font-bold text-yellow-600">{{ getAtRiskCount() }}</div>
              <div class="text-xs text-gray-500">Dikkat</div>
            </div>
            <div class="text-center">
              <div class="w-4 h-4 bg-red-500 rounded-full mx-auto mb-2"></div>
              <div class="text-2xl font-bold text-red-600">{{ getBehindCount() }}</div>
              <div class="text-xs text-gray-500">Gecikmiş</div>
            </div>
          </div>
        </div>

        <!-- Bar Chart - Team Performance -->
        <div class="glass rounded-2xl p-6">
          <h2 class="text-xl font-bold text-gray-800 mb-6">Takım Karşılaştırması</h2>
          <div class="space-y-4">
            @for (team of okrService.teams(); track team.id) {
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-medium text-gray-700">{{ team.name }}</span>
                  <span class="text-sm font-bold" [class]="getProgressTextColor(team.completionRate)">
                    {{ team.completionRate }}%
                  </span>
                </div>
                <div class="relative h-8 bg-gray-200 rounded-lg overflow-hidden">
                  <div 
                    class="absolute inset-y-0 left-0 rounded-lg transition-all duration-2000 ease-out flex items-center justify-end pr-2"
                    [style.width.%]="isLoaded() ? team.completionRate : 0"
                    [class]="getProgressGradient(team.completionRate)"
                  >
                    <span class="text-xs font-bold text-white">{{ team.completionRate }}%</span>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Line Chart - Progress Over Time -->
      <div class="glass rounded-2xl p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">İlerleme Trendi</h2>
        <div class="relative h-64">
          <div class="absolute inset-0 flex items-end justify-between gap-2 px-4">
            @for (mission of okrService.missions(); track mission.id; let i = $index) {
              <div class="flex-1 flex flex-col items-center group">
                <div class="relative w-full">
                  <div 
                    class="w-full bg-gradient-to-t from-[#0076cb] to-blue-400 rounded-t-lg transition-all duration-1500 ease-out hover:from-blue-600 hover:to-blue-500 cursor-pointer"
                    [style.height.px]="isLoaded() ? mission.progress * 2 : 0"
                    [style.transition-delay]="i * 100 + 'ms'"
                  >
                    <div class="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      {{ mission.progress }}%
                    </div>
                  </div>
                </div>
                <div class="text-xs text-gray-500 mt-2 text-center">M{{ i + 1 }}</div>
              </div>
            }
          </div>
          <!-- Y-axis labels -->
          <div class="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-400 pr-2">
            <span>100%</span>
            <span>75%</span>
            <span>50%</span>
            <span>25%</span>
            <span>0%</span>
          </div>
        </div>
      </div>

      <!-- Flow Chart - Mission Hierarchy -->
      <div class="glass rounded-2xl p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Misyon Hiyerarşisi</h2>
        <div class="space-y-8">
          @for (mission of okrService.missions(); track mission.id; let mIndex = $index) {
            <div class="relative">
              <!-- Mission Node -->
              <div class="flex items-start gap-4">
                <div class="flex flex-col items-center">
                  <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    M{{ mIndex + 1 }}
                  </div>
                  @if (mission.objectives.length > 0) {
                    <div class="w-0.5 h-8 bg-blue-300"></div>
                  }
                </div>
                <div class="flex-1">
                  <div class="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border-l-4 border-blue-500">
                    <h3 class="font-bold text-gray-800 mb-1">{{ mission.title }}</h3>
                    <div class="flex items-center gap-4 text-xs text-gray-600">
                      <span>{{ mission.objectives.length }} Objektif</span>
                      <div class="flex-1 h-2 bg-white rounded-full overflow-hidden max-w-xs">
                        <div 
                          class="h-full rounded-full transition-all duration-500"
                          [style.width.%]="mission.progress"
                          [class]="getProgressGradient(mission.progress)"
                        ></div>
                      </div>
                      <span class="font-bold text-blue-600">{{ mission.progress }}%</span>
                    </div>
                  </div>

                  <!-- Objectives -->
                  @if (mission.objectives.length > 0) {
                    <div class="ml-8 mt-4 space-y-4">
                      @for (objective of mission.objectives; track objective.id; let oIndex = $index) {
                        <div class="flex items-start gap-4">
                          <div class="flex flex-col items-center">
                            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                              O{{ oIndex + 1 }}
                            </div>
                            @if (objective.keyResults.length > 0) {
                              <div class="w-0.5 h-6 bg-purple-300"></div>
                            }
                          </div>
                          <div class="flex-1">
                            <div class="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-3 border-l-4 border-purple-500">
                              <h4 class="font-semibold text-gray-800 text-sm mb-1">{{ objective.title }}</h4>
                              <div class="flex items-center gap-3 text-xs text-gray-600">
                                <span>{{ objective.owner }}</span>
                                <span>{{ objective.keyResults.length }} KR</span>
                                <div class="flex-1 h-1.5 bg-white rounded-full overflow-hidden max-w-xs">
                                  <div 
                                    class="h-full rounded-full transition-all duration-500"
                                    [style.width.%]="objective.progress"
                                    [class]="getProgressGradient(objective.progress)"
                                  ></div>
                                </div>
                                <span class="font-bold text-purple-600">{{ objective.progress }}%</span>
                              </div>
                            </div>

                            <!-- Key Results -->
                            @if (objective.keyResults.length > 0) {
                              <div class="ml-6 mt-3 space-y-2">
                                @for (kr of objective.keyResults; track kr.id; let krIndex = $index) {
                                  <div class="flex items-center gap-3 bg-white rounded-lg p-2 border-l-2 border-green-300 hover:shadow-md transition-shadow">
                                    <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white text-xs font-bold">
                                      {{ krIndex + 1 }}
                                    </div>
                                    <span class="text-xs text-gray-700 flex-1">{{ kr.title }}</span>
                                    <div class="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                      <div 
                                        class="h-full rounded-full transition-all duration-500"
                                        [style.width.%]="kr.progress"
                                        [class]="getProgressGradient(kr.progress)"
                                      ></div>
                                    </div>
                                    <span class="text-xs font-bold" [class]="getProgressTextColor(kr.progress)">{{ kr.progress }}%</span>
                                    <i [class]="getStatusIcon(kr.status)"></i>
                                  </div>
                                }
                              </div>
                            }
                          </div>
                        </div>
                      }
                    </div>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Radial Progress Charts -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="glass rounded-2xl p-6 text-center">
          <div class="relative inline-block">
            <svg class="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="#e5e7eb" stroke-width="12" fill="none" />
              <circle 
                cx="64" 
                cy="64" 
                r="56" 
                stroke="#10b981" 
                stroke-width="12" 
                fill="none"
                [attr.stroke-dasharray]="(isLoaded() ? getOnTrackPercentage() : 0) * 3.52 + ' 352'"
                class="transition-all duration-2000 ease-out"
              />
            </svg>
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="text-2xl font-bold text-green-600">{{ Math.round(getOnTrackPercentage()) }}%</div>
            </div>
          </div>
          <h3 class="text-lg font-bold text-gray-800 mt-4">Hedefte</h3>
          <p class="text-sm text-gray-500">{{ getOnTrackCount() }} Key Result</p>
        </div>

        <div class="glass rounded-2xl p-6 text-center">
          <div class="relative inline-block">
            <svg class="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="#e5e7eb" stroke-width="12" fill="none" />
              <circle 
                cx="64" 
                cy="64" 
                r="56" 
                stroke="#f59e0b" 
                stroke-width="12" 
                fill="none"
                [attr.stroke-dasharray]="(isLoaded() ? getAtRiskPercentage() : 0) * 3.52 + ' 352'"
                class="transition-all duration-2000 ease-out"
                style="transition-delay: 0.3s"
              />
            </svg>
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="text-2xl font-bold text-yellow-600">{{ Math.round(getAtRiskPercentage()) }}%</div>
            </div>
          </div>
          <h3 class="text-lg font-bold text-gray-800 mt-4">Dikkat</h3>
          <p class="text-sm text-gray-500">{{ getAtRiskCount() }} Key Result</p>
        </div>

        <div class="glass rounded-2xl p-6 text-center">
          <div class="relative inline-block">
            <svg class="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="#e5e7eb" stroke-width="12" fill="none" />
              <circle 
                cx="64" 
                cy="64" 
                r="56" 
                stroke="#ef4444" 
                stroke-width="12" 
                fill="none"
                [attr.stroke-dasharray]="(isLoaded() ? getBehindPercentage() : 0) * 3.52 + ' 352'"
                class="transition-all duration-2000 ease-out"
                style="transition-delay: 0.6s"
              />
            </svg>
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="text-2xl font-bold text-red-600">{{ Math.round(getBehindPercentage()) }}%</div>
            </div>
          </div>
          <h3 class="text-lg font-bold text-gray-800 mt-4">Gecikmiş</h3>
          <p class="text-sm text-gray-500">{{ getBehindCount() }} Key Result</p>
        </div>
      </div>
    </div>
      <!-- Additional Charts -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Donut Chart - Completion Rate -->
        <div class="glass rounded-2xl p-6">
          <h2 class="text-xl font-bold text-gray-800 mb-6">Tamamlanma Oranı</h2>
          <div class="flex items-center justify-center">
            <div class="relative w-64 h-64">
              <svg viewBox="0 0 200 200" class="transform -rotate-90">
                <circle cx="100" cy="100" r="70" stroke="#e5e7eb" stroke-width="30" fill="none" />
                <circle 
                  cx="100" 
                  cy="100" 
                  r="70" 
                  stroke="url(#gradient1)" 
                  stroke-width="30" 
                  fill="none"
                  [attr.stroke-dasharray]="(isLoaded() ? getAverageProgress() : 0) * 4.4 + ' 440'"
                  stroke-linecap="round"
                  class="transition-all duration-2500 ease-out"
                />
                <defs>
                  <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#0076cb;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#00c6ff;stop-opacity:1" />
                  </linearGradient>
                </defs>
              </svg>
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-center">
                  <div class="text-4xl font-bold text-[#0076cb]">{{ getAverageProgress() }}%</div>
                  <div class="text-sm text-gray-500 mt-1">Ortalama</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Stacked Bar Chart - Team Breakdown -->
        <div class="glass rounded-2xl p-6">
          <h2 class="text-xl font-bold text-gray-800 mb-6">Takım Detay Analizi</h2>
          <div class="space-y-4">
            @for (team of okrService.teams(); track team.id) {
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-medium text-gray-700">{{ team.name }}</span>
                  <span class="text-xs text-gray-500">{{ team.memberCount }} üye</span>
                </div>
                <div class="relative h-10 bg-gray-200 rounded-lg overflow-hidden">
                  <div class="absolute inset-0 flex">
                    <div 
                      class="bg-green-500 flex items-center justify-center text-white text-xs font-bold transition-all duration-2000 ease-out"
                      [style.width.%]="isLoaded() ? team.completionRate * 0.7 : 0"
                      title="Tamamlanan"
                    >
                      @if (team.completionRate * 0.7 > 10) {
                        {{ Math.round(team.completionRate * 0.7) }}%
                      }
                    </div>
                    <div 
                      class="bg-yellow-500 flex items-center justify-center text-white text-xs font-bold transition-all duration-2000 ease-out"
                      [style.width.%]="isLoaded() ? team.completionRate * 0.2 : 0"
                      style="transition-delay: 0.3s"
                      title="Devam Eden"
                    >
                      @if (team.completionRate * 0.2 > 10) {
                        {{ Math.round(team.completionRate * 0.2) }}%
                      }
                    </div>
                    <div 
                      class="bg-red-500 flex items-center justify-center text-white text-xs font-bold transition-all duration-2000 ease-out"
                      [style.width.%]="isLoaded() ? team.completionRate * 0.1 : 0"
                      style="transition-delay: 0.6s"
                      title="Geciken"
                    >
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>
          <div class="flex items-center justify-center gap-6 mt-6 text-xs">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 bg-green-500 rounded"></div>
              <span class="text-gray-600">Tamamlanan</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 bg-yellow-500 rounded"></div>
              <span class="text-gray-600">Devam Eden</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 bg-red-500 rounded"></div>
              <span class="text-gray-600">Geciken</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Area Chart - Trend Analysis -->
      <div class="glass rounded-2xl p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Performans Trend Analizi</h2>
        <div class="relative h-80">
          <div class="absolute inset-0 flex items-end justify-between gap-1 px-4">
            @for (mission of okrService.missions(); track mission.id; let i = $index) {
              <div class="flex-1 flex flex-col items-center group relative">
                <!-- Area fill -->
                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-200 to-transparent opacity-50 transition-all duration-1500 ease-out group-hover:opacity-70"
                     [style.height.px]="isLoaded() ? mission.progress * 3 : 0"
                     [style.transition-delay]="i * 100 + 'ms'">
                </div>
                <!-- Line point -->
                <div class="absolute w-3 h-3 bg-[#0076cb] rounded-full border-2 border-white shadow-lg transition-all duration-1500 ease-out group-hover:scale-150"
                     [style.bottom.px]="isLoaded() ? mission.progress * 3 - 6 : -6"
                     [style.transition-delay]="i * 100 + 'ms'">
                </div>
                <!-- Tooltip -->
                <div class="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap z-10"
                     [style.bottom.px]="mission.progress * 3 + 10">
                  <div class="font-bold">{{ mission.title }}</div>
                  <div class="text-blue-300">{{ mission.progress }}%</div>
                </div>
                <div class="text-xs text-gray-500 mt-2">M{{ i + 1 }}</div>
              </div>
            }
          </div>
          <!-- Grid lines -->
          <div class="absolute inset-0 flex flex-col justify-between pointer-events-none">
            @for (line of [100, 75, 50, 25, 0]; track line) {
              <div class="border-t border-gray-200 border-dashed"></div>
            }
          </div>
          <!-- Y-axis -->
          <div class="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-400 pr-2">
            <span>100%</span>
            <span>75%</span>
            <span>50%</span>
            <span>25%</span>
            <span>0%</span>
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
    
    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    .animate-slide-in-left {
      animation: slideInLeft 0.6s ease-out forwards;
      opacity: 0;
    }
    
    @keyframes scaleIn {
      from {
        opacity: 0;
        transform: scale(0.8);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
    .animate-scale-in {
      animation: scaleIn 0.6s ease-out forwards;
      opacity: 0;
    }

    .duration-2000 {
      transition-duration: 2000ms;
    }

    .duration-2500 {
      transition-duration: 2500ms;
    }

    .duration-1500 {
      transition-duration: 1500ms;
    }
  `]
})
export class ReportsComponent {
  okrService = inject(OkrService);
  Math = Math;
  isLoaded = signal(false);

  ngOnInit() {
    // Trigger animations after component loads
    setTimeout(() => {
      this.isLoaded.set(true);
    }, 100);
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

  getOnTrackCount(): number {
    let count = 0;
    this.okrService.missions().forEach(m => {
      m.objectives.forEach(o => {
        count += o.keyResults.filter(kr => kr.status === 'on-track').length;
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

  getTotalKRCount(): number {
    let count = 0;
    this.okrService.missions().forEach(m => {
      m.objectives.forEach(o => {
        count += o.keyResults.length;
      });
    });
    return count || 1;
  }

  getOnTrackPercentage(): number {
    return (this.getOnTrackCount() / this.getTotalKRCount()) * 100;
  }

  getAtRiskPercentage(): number {
    return (this.getAtRiskCount() / this.getTotalKRCount()) * 100;
  }

  getBehindPercentage(): number {
    return (this.getBehindCount() / this.getTotalKRCount()) * 100;
  }

  getAverageProgress(): number {
    const missions = this.okrService.missions();
    if (missions.length === 0) return 0;
    const total = missions.reduce((sum, m) => sum + m.progress, 0);
    return Math.round(total / missions.length);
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

  getTotalKRForMission(mission: any): number {
    return mission.objectives.reduce((sum: number, obj: any) => sum + obj.keyResults.length, 0);
  }

  getStatusIcon(status: string): string {
    const icons = {
      'on-track': 'pi pi-check-circle text-green-500',
      'at-risk': 'pi pi-exclamation-triangle text-yellow-500',
      'behind': 'pi pi-times-circle text-red-500'
    };
    return icons[status as keyof typeof icons] || 'pi pi-circle text-gray-400';
  }
}
