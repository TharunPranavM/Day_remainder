export interface Event {
  id: string;
  name: string;
  image: string;
  date: {
    day: number;
    month: number;
    year: number;
  };
  eventType: EventType;
  description: string;
  createdAt: string;
}

export enum EventType {
  BIRTHDAY = 'Birthday',
  WEDDING = 'Wedding Anniversary',
  WORK = 'Work Anniversary',
  GRADUATION = 'Graduation',
  MEMORIAL = 'Memorial Day',
  FRIENDSHIP = 'Friendship Day',
  CUSTOM = 'Custom Event'
}

export interface AppSettings {
  reminderTime: string;
  notificationInterval: number;
  notificationsEnabled: boolean;
}

export interface NotificationState {
  [eventId: string]: string;
}

export const STORAGE_KEYS = {
  EVENTS: 'dayremainder_events',
  SETTINGS: 'dayremainder_settings',
  NOTIFIED: 'dayremainder_notified'
} as const;
