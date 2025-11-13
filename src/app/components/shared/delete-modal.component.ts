import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delete-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (isOpen) {
      <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in" (click)="onCancel()">
        <div class="glass rounded-2xl p-6 max-w-md w-full mx-4 animate-slide-in" (click)="$event.stopPropagation()">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <i class="pi pi-exclamation-triangle text-red-600 text-2xl"></i>
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800">{{ title }}</h3>
              <p class="text-sm text-gray-600 mt-1">{{ message }}</p>
            </div>
          </div>
          
          <div class="flex gap-3 mt-6">
            <button 
              (click)="onCancel()"
              class="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-smooth"
            >
              İptal
            </button>
            <button 
              (click)="onConfirm()"
              class="flex-1 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-medium hover:shadow-lg transition-smooth"
            >
              Sil
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class DeleteModalComponent {
  @Input() isOpen = false;
  @Input() title = 'Silmek istediğinizden emin misiniz?';
  @Input() message = 'Bu işlem geri alınamaz.';
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  onConfirm() {
    this.confirm.emit();
  }

  onCancel() {
    this.cancel.emit();
  }
}
