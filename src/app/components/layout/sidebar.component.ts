import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarService } from '../../services/sidebar.service';

interface MenuItem {
  label: string;
  route?: string;
  icon?: string;
  children?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Mobile Overlay -->
    @if (isOpen()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" (click)="toggle()"></div>
    }
    
    <!-- Sidebar -->
    <aside class="sidebar fixed left-0 top-0 h-screen w-64 glass shadow-xl z-50 flex flex-col"
           [class.sidebar-open]="isOpen()">
      <div class="p-6 border-b border-gray-200">
        <h1 class="text-2xl font-bold bg-gradient-to-r from-[#0076cb] to-[#005a9f] bg-clip-text text-transparent">
          OKR Manager
        </h1>
      </div>
      
      <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
        @for (item of menuItems; track item.label) {
          @if (item.children) {
            <!-- Parent Menu with Children -->
            <div class="mb-1">
              <button 
                (click)="toggleMenu(item.label)"
                class="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-smooth hover:bg-gray-100 font-medium text-gray-700"
              >
                <div class="flex items-center gap-3">
                  <i class="pi {{ item.icon }} text-lg"></i>
                  <span>{{ item.label }}</span>
                </div>
                <i class="pi text-xs transition-transform" 
                   [class.pi-chevron-down]="isExpanded(item.label)"
                   [class.pi-chevron-right]="!isExpanded(item.label)"></i>
              </button>
              @if (isExpanded(item.label)) {
                <div class="ml-4 mt-1 space-y-1">
                  @for (child of item.children; track child.route) {
                    <a 
                      [routerLink]="child.route"
                      routerLinkActive="bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white shadow-md active-link"
                      class="flex items-center gap-3 px-4 py-2.5 rounded-lg transition-smooth hover:bg-gray-100 text-sm font-medium text-gray-700"
                      (click)="onMenuClick()"
                    >
                      <i class="pi {{ child.icon }} text-sm"></i>
                      <span>{{ child.label }}</span>
                    </a>
                  }
                </div>
              }
            </div>
          } @else {
            <!-- Regular Menu Item -->
            <a 
              [routerLink]="item.route"
              routerLinkActive="bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white shadow-md active-link"
              class="flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth hover:bg-gray-100 font-medium text-gray-700"
              (click)="onMenuClick()"
            >
              <i class="pi {{ item.icon }} text-lg"></i>
              <span>{{ item.label }}</span>
            </a>
          }
        }
      </nav>
      
      <div class="p-4 border-t border-gray-200">
        <div class="flex items-center gap-3 px-4 py-3">
          <div class="w-10 h-10 rounded-full bg-gradient-to-r from-[#0076cb] to-[#005a9f] flex items-center justify-center text-white font-bold text-sm">
            AU
          </div>
          <div>
            <p class="font-medium text-sm">Admin User</p>
            <p class="text-xs text-gray-500">admin@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    :host {
      display: block;
    }
    .active-link {
      color: white !important;
    }
    .sidebar {
      transform: translateX(-100%);
      transition: transform 0.3s ease-in-out;
    }
    .sidebar-open {
      transform: translateX(0);
    }
    @media (min-width: 1024px) {
      .sidebar {
        transform: translateX(0) !important;
      }
    }
  `]
})
export class SidebarComponent {
  sidebarService = inject(SidebarService);
  
  menuItems: MenuItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: 'pi-home' },
    { 
      label: 'Performans', 
      icon: 'pi-chart-line',
      children: [
        { label: 'Performans Kartlarım', route: '/my-performance', icon: 'pi-user' },
        { label: 'Takım Kartlarım', route: '/team-performance', icon: 'pi-users' }
      ]
    },
    { label: 'OKR Yönetimi', route: '/okr', icon: 'pi-flag' },
    { label: 'Dönem Yönetimi', route: '/periods', icon: 'pi-calendar' },
    { label: 'Takımlar', route: '/teams', icon: 'pi-users' },
    { label: 'Personel', route: '/employees', icon: 'pi-user' },
    { label: 'Roller & Yetkilendirme', route: '/roles', icon: 'pi-shield' },
    { label: 'Raporlar', route: '/reports', icon: 'pi-chart-bar' },
    { label: 'Ayarlar', route: '/settings', icon: 'pi-cog' }
  ];

  expandedMenus = new Set<string>();

  toggleMenu(label: string) {
    if (this.expandedMenus.has(label)) {
      this.expandedMenus.delete(label);
    } else {
      this.expandedMenus.add(label);
    }
  }

  isExpanded(label: string): boolean {
    return this.expandedMenus.has(label);
  }

  isOpen() {
    return this.sidebarService.isOpen();
  }

  toggle() {
    this.sidebarService.toggle();
  }

  onMenuClick() {
    // Mobilde menüyü kapat
    if (window.innerWidth < 1024) {
      this.sidebarService.close();
    }
  }
}
