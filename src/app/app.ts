import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Event } from './models/event.model';
import { NotificationService } from './services/notification.service';
import { EventListComponent } from './components/event-list/event-list.component';
import { AddEventComponent } from './components/add-event/add-event.component';
import { SettingsComponent } from './components/settings/settings.component';
import { NotificationPopupComponent } from './components/notification-popup/notification-popup.component';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    EventListComponent,
    AddEventComponent,
    SettingsComponent,
    NotificationPopupComponent
  ],
  template: `
    <div class="min-h-screen gradient-bg relative overflow-hidden">
      <!-- Starfield effect -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div *ngFor="let star of stars" 
             class="star" 
             [style.left.%]="star.x" 
             [style.top.%]="star.y"
             [style.animation-delay.s]="star.delay">
        </div>
      </div>

      <!-- Header -->
      <nav class="relative z-10 px-6 py-6">
        <div class="container mx-auto flex items-center justify-between">
          <div class="flex items-center gap-4">
            <button 
              (click)="openSettings()"
              class="flex items-center gap-2 px-4 py-2 bg-white bg-opacity-10 hover:bg-opacity-20 text-white rounded-lg transition-all backdrop-blur-sm">
              <span class="text-xl">⚙️</span>
              <span class="font-semibold">Settings</span>
            </button>
          </div>
          
          <div class="absolute left-1/2 transform -translate-x-1/2 text-center">
            <h1 class="text-5xl font-extrabold text-white mb-1 tracking-tight">DayRemainder</h1>
            <p class="text-pink-200 text-sm">Never miss a special moment again</p>
          </div>

          <div class="flex items-center gap-4">
            <button 
              (click)="openAddEventModal()"
              class="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105">
              <span class="text-xl">+</span>
              <span>Add Event</span>
            </button>
          </div>
        </div>
      </nav>

      <!-- Permission Banner -->
      <div 
        *ngIf="showPermissionBanner && !permissionGranted"
        class="relative z-10 mx-6 mb-6">
        <div class="container mx-auto">
          <div class="bg-yellow-400 bg-opacity-20 backdrop-blur-md border border-yellow-300 border-opacity-30 rounded-2xl px-6 py-4 flex items-center justify-between">
            <p class="text-white font-medium">
              Hey! 🎉 Mind if we remind you about special days?
            </p>
            <div class="flex gap-3">
              <button 
                (click)="requestNotificationPermission()"
                class="px-5 py-2 bg-yellow-400 text-purple-900 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
                Allow
              </button>
              <button 
                (click)="dismissPermissionBanner()"
                class="px-5 py-2 bg-white bg-opacity-20 text-white rounded-lg font-semibold hover:bg-opacity-30 transition-colors">
                Later
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <main class="relative z-10">
        <app-event-list 
          (addEvent)="openAddEventModal()"
          (editEvent)="openEditEventModal($event)">
        </app-event-list>
      </main>

      <!-- Language Selector (Bottom Right) -->
      <div class="fixed bottom-6 right-6 z-20">
        <button class="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all">
          <span class="font-semibold text-gray-700">EN</span>
          <span class="text-xl">🌐</span>
        </button>
      </div>

      <!-- Modals and Popups -->
      <app-add-event 
        [isOpen]="showAddEventModal"
        [editMode]="editMode"
        [existingEvent]="selectedEvent"
        (close)="closeAddEventModal()"
        (save)="closeAddEventModal()">
      </app-add-event>

      <app-settings 
        [isOpen]="showSettings"
        (close)="closeSettings()">
      </app-settings>

      <app-notification-popup 
        *ngIf="currentNotification"
        [event]="currentNotification.event"
        [yearsCount]="currentNotification.yearsCount"
        (dismiss)="dismissNotification()"
        (snooze)="snoozeNotification()">
      </app-notification-popup>
    </div>
  `,
  styles: []
})
export class App implements OnInit {
  showAddEventModal = false;
  showSettings = false;
  showPermissionBanner = true;
  permissionGranted = false;
  editMode = false;
  selectedEvent: Event | null = null;
  currentNotification: { event: Event; yearsCount: number } | null = null;
  stars: { x: number; y: number; delay: number }[] = [];

  constructor(private notificationService: NotificationService) {
    this.generateStars();
  }

  generateStars(): void {
    for (let i = 0; i < 100; i++) {
      this.stars.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 3
      });
    }
  }

  async ngOnInit(): Promise<void> {
    this.permissionGranted = await this.notificationService.requestPermission();
    
    if (this.permissionGranted) {
      this.showPermissionBanner = false;
      this.notificationService.startNotificationCheck();
    }

    this.notificationService.currentNotification$.subscribe(notification => {
      this.currentNotification = notification;
    });
  }

  async requestNotificationPermission(): Promise<void> {
    this.permissionGranted = await this.notificationService.requestPermission();
    
    if (this.permissionGranted) {
      this.showPermissionBanner = false;
      this.notificationService.startNotificationCheck();
    }
  }

  dismissPermissionBanner(): void {
    this.showPermissionBanner = false;
  }

  openAddEventModal(): void {
    this.editMode = false;
    this.selectedEvent = null;
    this.showAddEventModal = true;
  }

  openEditEventModal(event: Event): void {
    this.editMode = true;
    this.selectedEvent = event;
    this.showAddEventModal = true;
  }

  closeAddEventModal(): void {
    this.showAddEventModal = false;
    this.editMode = false;
    this.selectedEvent = null;
  }

  openSettings(): void {
    this.showSettings = true;
  }

  closeSettings(): void {
    this.showSettings = false;
  }

  dismissNotification(): void {
    this.notificationService.dismissNotification();
  }

  snoozeNotification(): void {
    if (this.currentNotification) {
      this.notificationService.snoozeNotification(this.currentNotification.event.id);
    }
  }
}
