import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarService } from '../../services/sidebar.service';

interface MenuItem {
  label: string;
  route: string;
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
        @for (item of menuItems; track item.route) {
          <a 
            [routerLink]="item.route"
            routerLinkActive="bg-gradient-to-r from-[#0076cb] to-[#005a9f] text-white shadow-md active-link"
            class="block px-4 py-3 rounded-lg transition-smooth hover:bg-gray-100 font-medium text-gray-700"
            (click)="onMenuClick()"
          >
            {{ item.label }}
          </a>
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
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'OKR Yönetimi', route: '/okr' },
    { label: 'Dönem Yönetimi', route: '/periods' },
    { label: 'Takımlar', route: '/teams' },
    { label: 'Personel', route: '/employees' },
    { label: 'Roller & Yetkilendirme', route: '/roles' },
    { label: 'Raporlar', route: '/reports' },
    { label: 'Ayarlar', route: '/settings' }
  ];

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
