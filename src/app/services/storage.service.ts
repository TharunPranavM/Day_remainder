import { Injectable } from '@angular/core';
import { Event, AppSettings, NotificationState, STORAGE_KEYS } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly DEFAULT_SETTINGS: AppSettings = {
    reminderTime: '09:00',
    notificationInterval: 30,
    notificationsEnabled: true
  };

  saveEvents(events: Event[]): void {
    try {
      const json = JSON.stringify(events);
      localStorage.setItem(STORAGE_KEYS.EVENTS, json);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        console.error('Storage quota exceeded. Unable to save events.');
        throw new Error('Storage quota exceeded');
      }
      console.error('Failed to save events:', error);
      throw error;
    }
  }

  loadEvents(): Event[] {
    try {
      const json = localStorage.getItem(STORAGE_KEYS.EVENTS);
      if (!json) {
        return [];
      }
      return JSON.parse(json) as Event[];
    } catch (error) {
      console.error('Failed to load events:', error);
      return [];
    }
  }

  saveSettings(settings: AppSettings): void {
    try {
      const json = JSON.stringify(settings);
      localStorage.setItem(STORAGE_KEYS.SETTINGS, json);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        console.error('Storage quota exceeded. Unable to save settings.');
        throw new Error('Storage quota exceeded');
      }
      console.error('Failed to save settings:', error);
      throw error;
    }
  }

  loadSettings(): AppSettings {
    try {
      const json = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!json) {
        return { ...this.DEFAULT_SETTINGS };
      }
      return JSON.parse(json) as AppSettings;
    } catch (error) {
      console.error('Failed to load settings:', error);
      return { ...this.DEFAULT_SETTINGS };
    }
  }

  saveNotificationState(state: NotificationState): void {
    try {
      const json = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEYS.NOTIFIED, json);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        console.error('Storage quota exceeded. Unable to save notification state.');
        throw new Error('Storage quota exceeded');
      }
      console.error('Failed to save notification state:', error);
      throw error;
    }
  }

  loadNotificationState(): NotificationState {
    try {
      const json = localStorage.getItem(STORAGE_KEYS.NOTIFIED);
      if (!json) {
        return {};
      }
      return JSON.parse(json) as NotificationState;
    } catch (error) {
      console.error('Failed to load notification state:', error);
      return {};
    }
  }

  clearAllData(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.EVENTS);
      localStorage.removeItem(STORAGE_KEYS.SETTINGS);
      localStorage.removeItem(STORAGE_KEYS.NOTIFIED);
    } catch (error) {
      console.error('Failed to clear data:', error);
      throw error;
    }
  }
}
