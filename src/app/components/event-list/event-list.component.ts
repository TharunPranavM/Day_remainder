import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Event, EventType } from '../../models/event.model';
import { EventService } from '../../services/event.service';
import { EventCardComponent } from '../event-card/event-card.component';
import { CustomDropdownComponent, DropdownOption } from '../custom-dropdown/custom-dropdown.component';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, FormsModule, EventCardComponent, CustomDropdownComponent],
  template: `
    <div class="container mx-auto px-6 py-8">
      <!-- Filter Accordion -->
      <div *ngIf="events.length > 0" class="mb-8 relative z-50">
        <button 
          (click)="toggleFilters()"
          class="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 bg-opacity-20 backdrop-blur-md rounded-2xl shadow-lg p-4 border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
          <div class="flex items-center justify-between text-white">
            <div class="flex items-center gap-3">
              <span class="text-2xl">🔍</span>
              <span class="font-bold text-lg">Filter Events</span>
            </div>
            <svg 
              class="w-6 h-6 transition-transform duration-300"
              [class.rotate-180]="showFilters"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </div>
        </button>
        
        <div 
          *ngIf="showFilters" 
          class="mt-4 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 bg-opacity-20 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-white border-opacity-20 accordion-content overflow-visible">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-bold text-white mb-2 flex items-center gap-2">
                <span>📅</span>
                <span>Filter by Month</span>
              </label>
              <app-custom-dropdown
                [options]="monthOptions"
                [selectedValue]="selectedMonth"
                [placeholder]="'All Months'"
                [headerText]="'All Months'"
                (selectionChange)="onMonthChange($event)">
              </app-custom-dropdown>
            </div>
            <div>
              <label class="block text-sm font-bold text-white mb-2 flex items-center gap-2">
                <span>🎯</span>
                <span>Filter by Type</span>
              </label>
              <app-custom-dropdown
                [options]="typeOptions"
                [selectedValue]="selectedType"
                [placeholder]="'All Types'"
                [headerText]="'All Types'"
                (selectionChange)="onTypeChange($event)">
              </app-custom-dropdown>
            </div>
            <div>
              <label class="block text-sm font-bold text-white mb-2 flex items-center gap-2">
                <span>🔎</span>
                <span>Search by Name</span>
              </label>
              <input 
                type="text"
                [(ngModel)]="searchQuery"
                (input)="applyFilters()"
                placeholder="Type to search..."
                class="w-full px-4 py-3 rounded-xl bg-white bg-opacity-20 border border-white border-opacity-30 text-white font-medium placeholder-pink-200 focus:ring-2 focus:ring-pink-400 focus:border-transparent backdrop-blur-sm transition-all hover:bg-opacity-30" />
            </div>
          </div>
        </div>
      </div>

      <!-- Event Grid -->
      <div *ngIf="filteredEvents.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        <app-event-card
          *ngFor="let event of filteredEvents"
          [event]="event"
          (editEvent)="onEditEvent($event)"
          (deleteEvent)="onDeleteEvent($event)"
          class="animate__animated animate__fadeInUp">
        </app-event-card>
      </div>

      <!-- Empty State -->
      <div *ngIf="filteredEvents.length === 0" class="flex items-center justify-center min-h-[60vh]">
        <div class="text-center max-w-2xl mx-auto">
          <!-- Glassmorphic Card -->
          <div class="bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-12 border border-white border-opacity-20 shadow-2xl">
            <!-- Calendar Icon -->
            <div class="mb-8 flex justify-center">
              <div class="w-24 h-24 rounded-full bg-white bg-opacity-10 backdrop-blur-sm flex items-center justify-center border border-white border-opacity-20">
                <svg class="w-12 h-12 text-pink-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
              </div>
            </div>

            <h2 class="text-4xl font-bold text-white mb-4">No events yet</h2>
            <p class="text-pink-200 text-lg mb-8">Start tracking your special moments by adding your first event</p>
            
            <button 
              (click)="openAddEventModal()"
              class="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-105">
              <span class="text-2xl">+</span>
              <span>Add Your First Event</span>
            </button>
          </div>

          <!-- Decorative Elements -->
          <div class="mt-12 flex justify-center items-center gap-8">
            <div class="text-6xl animate-bounce" style="animation-duration: 2s;">💗</div>
            <div class="text-6xl animate-bounce" style="animation-duration: 2.5s; animation-delay: 0.2s;">🎁</div>
            <div class="text-6xl animate-bounce" style="animation-duration: 2s; animation-delay: 0.4s;">🎂</div>
            <div class="text-6xl animate-bounce" style="animation-duration: 2.5s; animation-delay: 0.6s;">🎉</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class EventListComponent implements OnInit {
  @Output() addEvent = new EventEmitter<void>();
  @Output() editEvent = new EventEmitter<Event>();

  events: Event[] = [];
  filteredEvents: Event[] = [];
  
  selectedMonth: string | number = '';
  selectedType: string | number = '';
  searchQuery = '';
  showFilters = false;

  months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  eventTypes = Object.values(EventType);

  monthOptions: DropdownOption[] = [];
  typeOptions: DropdownOption[] = [];

  constructor(private eventService: EventService) {
    this.initializeDropdownOptions();
  }

  initializeDropdownOptions(): void {
    this.monthOptions = [
      { label: 'All Months', value: '' },
      ...this.months.map((month, index) => ({
        label: month,
        value: index + 1
      }))
    ];

    this.typeOptions = [
      { label: 'All Types', value: '' },
      ...this.eventTypes.map(type => ({
        label: type,
        value: type
      }))
    ];
  }

  ngOnInit(): void {
    this.eventService.events$.subscribe(events => {
      this.events = events;
      this.applyFilters();
    });
  }

  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }

  onMonthChange(value: string | number): void {
    this.selectedMonth = value;
    this.applyFilters();
  }

  onTypeChange(value: string | number): void {
    this.selectedType = value;
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredEvents = this.events.filter(event => {
      const monthMatch = !this.selectedMonth || event.date.month === Number(this.selectedMonth);
      const typeMatch = !this.selectedType || event.eventType === this.selectedType;
      const searchMatch = !this.searchQuery || 
        event.name.toLowerCase().includes(this.searchQuery.toLowerCase());
      
      return monthMatch && typeMatch && searchMatch;
    });
  }

  openAddEventModal(): void {
    this.addEvent.emit();
  }

  onEditEvent(event: Event): void {
    this.editEvent.emit(event);
  }

  onDeleteEvent(event: Event): void {
    this.eventService.deleteEvent(event.id);
  }
}
