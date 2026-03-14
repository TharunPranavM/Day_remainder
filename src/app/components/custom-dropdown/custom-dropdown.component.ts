import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DropdownOption {
  label: string;
  value: string | number;
}

@Component({
  selector: 'app-custom-dropdown',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative z-[60]">
      <!-- Gradient border wrapper when open -->
      <div *ngIf="isOpen" class="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl p-[2px]">
        <div class="bg-white rounded-xl h-full"></div>
      </div>
      
      <button
        type="button"
        (click)="toggleDropdown()"
        [ngClass]="{
          'bg-white text-gray-800 relative z-10': isOpen,
          'bg-white bg-opacity-20 border-2 border-white border-opacity-30 text-white backdrop-blur-sm hover:bg-opacity-30': !isOpen
        }"
        class="w-full px-4 py-3 rounded-xl text-left font-medium transition-all flex items-center justify-between">
        <span>{{ getSelectedLabel() }}</span>
        <svg 
          class="w-5 h-5 transition-transform duration-200"
          [class.rotate-180]="isOpen"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>

      <div 
        *ngIf="isOpen"
        class="absolute z-[200] w-full mt-2 bg-white rounded-xl shadow-2xl overflow-hidden dropdown-menu border border-gray-200">
        <div class="px-4 py-2 bg-gray-100 text-gray-600 text-sm font-semibold border-b border-gray-200">
          {{ headerText }}
        </div>
        <div class="max-h-60 overflow-y-auto">
          <button
            *ngFor="let option of options"
            type="button"
            (click)="selectOption(option)"
            [class.bg-pink-50]="option.value === selectedValue"
            class="w-full px-4 py-3 text-left text-gray-800 hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 transition-all duration-150 border-b border-gray-100 last:border-b-0">
            <span [class.font-semibold]="option.value === selectedValue" [class.text-pink-600]="option.value === selectedValue">
              {{ option.label }}
            </span>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CustomDropdownComponent {
  @Input() options: DropdownOption[] = [];
  @Input() selectedValue: string | number = '';
  @Input() placeholder = 'Select...';
  @Input() headerText = 'Select an option';
  @Output() selectionChange = new EventEmitter<string | number>();

  isOpen = false;

  toggleDropdown(): void {
    this.isOpen = !this.isOpen;
  }

  selectOption(option: DropdownOption): void {
    this.selectedValue = option.value;
    this.selectionChange.emit(option.value);
    this.isOpen = false;
  }

  getSelectedLabel(): string {
    const selected = this.options.find(opt => opt.value === this.selectedValue);
    return selected ? selected.label : this.placeholder;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event): void {
    const target = event.target as HTMLElement;
    if (!target.closest('app-custom-dropdown')) {
      this.isOpen = false;
    }
  }
}
