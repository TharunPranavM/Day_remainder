import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Event, EventType } from '../../models/event.model';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="getCardClasses()">
      <div class="flex items-center gap-4">
        <img
          *ngIf="event.image"
          [src]="event.image"
          [alt]="event.name"
          class="w-16 h-16 rounded-full object-cover ring-2 ring-white ring-opacity-50 shadow-md" />
        <div
          *ngIf="!event.image"
          [class]="getDefaultAvatarClasses()"
          class="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold ring-2 ring-white ring-opacity-50 shadow-md">
          {{ getDefaultAvatar() }}
        </div>
        <div class="flex-1 cursor-pointer" (click)="onEdit()">
          <h3 class="text-lg font-bold text-white">{{ event.name }}</h3>
          <div class="flex gap-2 mt-1">
            <span [class]="getEventTypeBadgeClass()">
              {{ event.eventType }}
            </span>
          </div>
        </div>
        <button
          (click)="onDelete($event)"
          class="w-10 h-10 rounded-full bg-red-500 bg-opacity-20 hover:bg-opacity-30 text-red-300 hover:text-red-200 transition-all flex items-center justify-center border border-red-400 border-opacity-30"
          title="Delete Event">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
          </svg>
        </button>
      </div>
      <div class="mt-4 flex justify-between items-center cursor-pointer" (click)="onEdit()">
        <span [class]="getCountdownBadgeClass()">
          {{ getCountdownText() }}
        </span>
        <span class="text-sm font-medium text-pink-200">
          {{ calculateYearsCount() }}
        </span>
      </div>
    </div>
  `,
  styles: []
})
export class EventCardComponent {
  @Input() event!: Event;
  @Output() editEvent = new EventEmitter<Event>();
  @Output() deleteEvent = new EventEmitter<Event>();

  constructor(private eventService: EventService) {}

  onEdit(): void {
    this.editEvent.emit(this.event);
  }

  onDelete(event: MouseEvent): void {
    event.stopPropagation();
    if (confirm(`Are you sure you want to delete ${this.event.name}'s ${this.event.eventType}?`)) {
      this.deleteEvent.emit(this.event);
    }
  }

  getCardClasses(): string {
    const baseClasses = 'bg-white bg-opacity-10 backdrop-blur-md rounded-2xl shadow-xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-opacity-20 border border-white border-opacity-20';
    const daysUntil = this.eventService.calculateDaysUntil(this.event);
    
    if (daysUntil === 0) {
      return `${baseClasses} gradient-animate ring-4 ring-pink-400 ring-opacity-50`;
    }
    
    return baseClasses;
  }

  getEventTypeBadgeClass(): string {
    const baseClasses = 'px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm';
    
    switch (this.event.eventType) {
      case EventType.BIRTHDAY:
        return `${baseClasses} bg-pink-400 bg-opacity-30 text-pink-100 border border-pink-300 border-opacity-30`;
      case EventType.WEDDING:
        return `${baseClasses} bg-rose-400 bg-opacity-30 text-rose-100 border border-rose-300 border-opacity-30`;
      case EventType.WORK:
        return `${baseClasses} bg-blue-400 bg-opacity-30 text-blue-100 border border-blue-300 border-opacity-30`;
      case EventType.GRADUATION:
        return `${baseClasses} bg-green-400 bg-opacity-30 text-green-100 border border-green-300 border-opacity-30`;
      case EventType.MEMORIAL:
        return `${baseClasses} bg-gray-400 bg-opacity-30 text-gray-100 border border-gray-300 border-opacity-30`;
      case EventType.FRIENDSHIP:
        return `${baseClasses} bg-yellow-400 bg-opacity-30 text-yellow-100 border border-yellow-300 border-opacity-30`;
      case EventType.CUSTOM:
        return `${baseClasses} bg-violet-400 bg-opacity-30 text-violet-100 border border-violet-300 border-opacity-30`;
      default:
        return `${baseClasses} bg-slate-400 bg-opacity-30 text-slate-100 border border-slate-300 border-opacity-30`;
    }
  }

  getCountdownBadgeClass(): string {
    const baseClasses = 'px-3 py-1 rounded-full text-sm font-bold';
    const daysUntil = this.eventService.calculateDaysUntil(this.event);
    
    if (daysUntil === 0) {
      return `${baseClasses} bg-red-500 text-white animate-bounce shadow-lg`;
    } else if (daysUntil <= 7) {
      return `${baseClasses} bg-orange-400 text-white shadow-md`;
    } else if (daysUntil <= 30) {
      return `${baseClasses} bg-yellow-400 text-purple-900 shadow-md`;
    } else {
      return `${baseClasses} bg-white bg-opacity-20 text-white backdrop-blur-sm`;
    }
  }

  getCountdownText(): string {
    const daysUntil = this.eventService.calculateDaysUntil(this.event);
    
    if (daysUntil === 0) {
      return 'Today! 🎉';
    } else if (daysUntil === 1) {
      return 'Tomorrow';
    } else {
      return `in ${daysUntil} days`;
    }
  }

  getDefaultAvatar(): string {
    return this.event.name.charAt(0).toUpperCase();
  }

  getDefaultAvatarClasses(): string {
    const colors = [
      'bg-gradient-to-br from-violet-500 to-purple-600',
      'bg-gradient-to-br from-pink-500 to-rose-600',
      'bg-gradient-to-br from-blue-500 to-indigo-600',
      'bg-gradient-to-br from-green-500 to-emerald-600',
      'bg-gradient-to-br from-yellow-500 to-amber-600',
      'bg-gradient-to-br from-red-500 to-orange-600'
    ];
    
    const charCode = this.event.name.charCodeAt(0);
    const index = charCode % colors.length;
    return colors[index];
  }

  calculateYearsCount(): string {
    const yearsCount = this.eventService.calculateYearsElapsed(this.event);
    
    switch (this.event.eventType) {
      case EventType.BIRTHDAY:
        return `Turning ${yearsCount}!`;
      case EventType.WEDDING:
      case EventType.WORK:
        return `${yearsCount}${this.getOrdinalSuffix(yearsCount)} Anniversary!`;
      case EventType.GRADUATION:
      case EventType.MEMORIAL:
      case EventType.FRIENDSHIP:
        return `${yearsCount} years ago`;
      case EventType.CUSTOM:
        return `${yearsCount} years`;
      default:
        return '';
    }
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
