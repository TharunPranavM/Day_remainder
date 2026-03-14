import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Event } from '../models/event.model';
import { StorageService } from './storage.service';
import { EventService } from './event.service';
import { differenceInMinutes, parse, format } from 'date-fns';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private permissionGranted = false;
  private checkInterval: any;
  private currentNotificationSubject = new BehaviorSubject<{ event: Event; yearsCount: number } | null>(null);
  public currentNotification$: Observable<{ event: Event; yearsCount: number } | null> = 
    this.currentNotificationSubject.asObservable();

  constructor(
    private storageService: StorageService,
    private eventService: EventService,
    private toastr: ToastrService
  ) {}

  async requestPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      console.warn('This browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      this.permissionGranted = true;
      return true;
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      this.permissionGranted = permission === 'granted';
      return this.permissionGranted;
    }

    return false;
  }

  startNotificationCheck(): void {
    this.checkInterval = setInterval(() => {
      this.checkAndFireNotifications();
    }, 60000);
    
    this.checkAndFireNotifications();
  }

  stopNotificationCheck(): void {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
    }
  }

  checkAndFireNotifications(): void {
    const settings = this.storageService.loadSettings();
    
    if (!settings.notificationsEnabled) {
      return;
    }

    const todaysEvents = this.eventService.getTodaysEvents();
    const notificationState = this.storageService.loadNotificationState();
    const now = new Date();

    todaysEvents.forEach(event => {
      if (this.shouldNotify(event, settings.reminderTime, settings.notificationInterval, notificationState)) {
        const yearsCount = this.eventService.calculateYearsElapsed(event);
        this.fireNotification(event, yearsCount);
        this.updateLastNotified(event.id);
      }
    });
  }

  shouldNotify(
    event: Event,
    reminderTime: string,
    intervalMinutes: number,
    notificationState: { [eventId: string]: string }
  ): boolean {
    const now = new Date();
    const reminderDateTime = parse(reminderTime, 'HH:mm', now);
    
    const lastNotified = notificationState[event.id];
    
    if (!lastNotified) {
      return now >= reminderDateTime;
    }

    const lastNotifiedDate = new Date(lastNotified);
    const minutesSinceLastNotification = differenceInMinutes(now, lastNotifiedDate);

    return minutesSinceLastNotification >= intervalMinutes;
  }

  fireNotification(event: Event, yearsCount: number): void {
    const message = this.buildNotificationMessage(event, yearsCount);

    if (this.permissionGranted && Notification.permission === 'granted') {
      new Notification('DayRemainder 🎊', {
        body: message,
        icon: event.image || '/favicon.ico',
        tag: event.id
      });
    }

    this.currentNotificationSubject.next({ event, yearsCount });

    this.toastr.success(message, `${event.name}'s ${event.eventType}`, {
      timeOut: 10000,
      closeButton: true,
      progressBar: true
    });
  }

  buildNotificationMessage(event: Event, yearsCount: number): string {
    let yearsText = '';
    
    switch (event.eventType) {
      case 'Birthday':
        yearsText = `Turning ${yearsCount}!`;
        break;
      case 'Wedding Anniversary':
      case 'Work Anniversary':
        yearsText = `${yearsCount}${this.getOrdinalSuffix(yearsCount)} Anniversary!`;
        break;
      case 'Graduation':
      case 'Memorial Day':
      case 'Friendship Day':
        yearsText = `${yearsCount} years ago`;
        break;
      default:
        yearsText = `${yearsCount} years`;
    }

    return `${event.name}'s ${event.eventType} — ${yearsText}! ${event.description}`;
  }

  updateLastNotified(eventId: string): void {
    const notificationState = this.storageService.loadNotificationState();
    notificationState[eventId] = new Date().toISOString();
    this.storageService.saveNotificationState(notificationState);
  }

  snoozeNotification(eventId: string): void {
    this.updateLastNotified(eventId);
    this.currentNotificationSubject.next(null);
  }

  dismissNotification(): void {
    this.currentNotificationSubject.next(null);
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
