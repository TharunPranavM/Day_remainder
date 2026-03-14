import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-notification-popup',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      *ngIf="event"
      class="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full mx-4 animate__animated animate__bounceInDown">
      <div class="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl shadow-2xl p-6 text-white relative overflow-hidden">
        <div class="confetti-burst"></div>
        
        <div class="relative z-10">
          <div class="flex items-center gap-4 mb-4">
            <img 
              *ngIf="event.image" 
              [src]="event.image" 
              [alt]="event.name"
              class="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-lg" />
            <div 
              *ngIf="!event.image"
              class="w-16 h-16 rounded-full bg-white text-violet-600 flex items-center justify-center text-2xl font-bold ring-4 ring-white shadow-lg">
              {{ event.name.charAt(0).toUpperCase() }}
            </div>
            <div class="flex-1">
              <h3 class="text-2xl font-extrabold">{{ event.name }}</h3>
              <p class="text-violet-100">{{ event.eventType }}</p>
            </div>
          </div>

          <div class="bg-white bg-opacity-20 rounded-lg p-4 mb-4">
            <p class="text-xl font-bold mb-2">{{ getYearsMessage() }}</p>
            <p class="text-sm">{{ event.description }}</p>
          </div>

          <div class="flex gap-3">
            <button 
              (click)="onSnooze()"
              class="flex-1 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg font-semibold transition-all">
              Snooze
            </button>
            <button 
              (click)="onDismiss()"
              class="flex-1 px-4 py-2 bg-white text-violet-600 hover:bg-opacity-90 rounded-lg font-semibold transition-all">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .confetti-burst {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: 
        radial-gradient(circle at 20% 50%, rgba(255, 215, 0, 0.3) 0%, transparent 50%),
        radial-gradient(circle at 80% 50%, rgba(255, 105, 180, 0.3) 0%, transparent 50%),
        radial-gradient(circle at 50% 20%, rgba(135, 206, 250, 0.3) 0%, transparent 50%);
      animation: confetti 2s ease-out;
    }

    @keyframes confetti {
      0% {
        transform: scale(0) rotate(0deg);
        opacity: 1;
      }
      100% {
        transform: scale(2) rotate(360deg);
        opacity: 0;
      }
    }
  `]
})
export class NotificationPopupComponent {
  @Input() event: Event | null = null;
  @Input() yearsCount = 0;
  @Output() dismiss = new EventEmitter<void>();
  @Output() snooze = new EventEmitter<void>();

  getYearsMessage(): string {
    if (!this.event) return '';

    switch (this.event.eventType) {
      case 'Birthday':
        return `🎂 Turning ${this.yearsCount}!`;
      case 'Wedding Anniversary':
      case 'Work Anniversary':
        return `🎊 ${this.yearsCount}${this.getOrdinalSuffix(this.yearsCount)} Anniversary!`;
      case 'Graduation':
      case 'Memorial Day':
      case 'Friendship Day':
        return `✨ ${this.yearsCount} years ago`;
      default:
        return `🎉 ${this.yearsCount} years`;
    }
  }

  onDismiss(): void {
    this.dismiss.emit();
  }

  onSnooze(): void {
    this.snooze.emit();
  }

  private getOrdinalSuffix(num: number): string {
    const j = num % 10;
    const k = num % 100;
    if (j === 1 && k !== 11) return 'st';
    if (j === 2 && k !== 12) return 'nd';
    if (j === 3 && k !== 13) return 'rd';
    return 'th';
  }
}
