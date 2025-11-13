import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarService } from '../../services/sidebar.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="fixed top-0 left-0 lg:left-64 right-0 h-16 glass shadow-md z-40 flex items-center justify-between px-6">
      <!-- Hamburger Menu (Mobile) -->
      <button (click)="toggleSidebar()" class="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-smooth">
        <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
      
      <div class="flex-1 max-w-xl">
        <div class="relative">
          <input 
            type="text" 
            placeholder="Ara..." 
            class="w-full px-4 py-2 pl-10 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0076cb] transition-smooth"
          />
          <i class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
        </div>
      </div>
      
      <div class="flex items-center gap-4">
        <button class="relative p-2 rounded-xl hover:bg-gray-100 transition-smooth">
          <i class="pi pi-bell text-gray-600 text-xl"></i>
          @if (notificationCount() > 0) {
            <span class="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {{ notificationCount() }}
            </span>
          }
        </button>
        
        <div class="w-10 h-10 rounded-full bg-gradient-to-r from-[#0076cb] to-[#005a9f] flex items-center justify-center text-white font-bold cursor-pointer hover:shadow-lg transition-smooth text-sm">
          AU
        </div>
      </div>
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeaderComponent {
  notificationCount = signal(3);
  sidebarService = inject(SidebarService);

  toggleSidebar() {
    this.sidebarService.toggle();
  }
}
