import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Event, EventType } from '../models/event.model';
import { StorageService } from './storage.service';
import { differenceInDays, setYear, setMonth, setDate, isToday } from 'date-fns';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private eventsSubject = new BehaviorSubject<Event[]>([]);
  public events$: Observable<Event[]> = this.eventsSubject.asObservable();

  constructor(private storageService: StorageService) {
    this.loadEvents();
  }

  loadEvents(): void {
    const events = this.storageService.loadEvents();
    this.eventsSubject.next(events);
  }

  addEvent(event: Omit<Event, 'id' | 'createdAt'>): void {
    const newEvent: Event = {
      ...event,
      id: this.generateUUID(),
      createdAt: new Date().toISOString()
    };
    const events = [...this.eventsSubject.value, newEvent];
    this.eventsSubject.next(events);
    this.storageService.saveEvents(events);
  }

  updateEvent(id: string, updates: Partial<Event>): void {
    const events = this.eventsSubject.value.map(event =>
      event.id === id ? { ...event, ...updates } : event
    );
    this.eventsSubject.next(events);
    this.storageService.saveEvents(events);
  }

  deleteEvent(id: string): void {
    const events = this.eventsSubject.value.filter(event => event.id !== id);
    this.eventsSubject.next(events);
    this.storageService.saveEvents(events);
  }

  getEventById(id: string): Event | undefined {
    return this.eventsSubject.value.find(event => event.id === id);
  }

  getTodaysEvents(): Event[] {
    const today = new Date();
    return this.eventsSubject.value.filter(event => {
      const eventDate = new Date(today.getFullYear(), event.date.month - 1, event.date.day);
      return isToday(eventDate);
    });
  }

  calculateYearsElapsed(event: Event): number {
    const currentYear = new Date().getFullYear();
    return currentYear - event.date.year;
  }

  calculateDaysUntil(event: Event): number {
    const today = new Date();
    const currentYear = today.getFullYear();
    
    let eventDate = setYear(
      setMonth(
        setDate(today, event.date.day),
        event.date.month - 1
      ),
      currentYear
    );

    if (differenceInDays(eventDate, today) < 0) {
      eventDate = setYear(eventDate, currentYear + 1);
    }

    return differenceInDays(eventDate, today);
  }

  createDemoEvent(): Event {
    const today = new Date();
    return {
      id: this.generateUUID(),
      name: 'Priya',
      image: '',
      date: {
        day: today.getDate(),
        month: today.getMonth() + 1,
        year: today.getFullYear() - 28
      },
      eventType: EventType.BIRTHDAY,
      description: 'Happy Birthday! 🎂 Wishing you an amazing day filled with joy!',
      createdAt: new Date().toISOString()
    };
  }

  private generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}
