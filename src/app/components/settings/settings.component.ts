import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { StorageService } from '../../services/storage.service';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div 
      *ngIf="isOpen"
      class="fixed inset-0 bg-black bg-opacity-70 z-50 backdrop-blur-sm"
      (click)="onClose()">
      <div 
        class="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white bg-opacity-95 backdrop-blur-xl shadow-2xl transform transition-transform duration-300 border-l border-white border-opacity-30"
        [class.translate-x-0]="isOpen"
        [class.translate-x-full]="!isOpen"
        (click)="$event.stopPropagation()">
        <div class="h-full flex flex-col">
          <div class="p-6 border-b border-slate-200">
            <div class="flex items-center justify-between">
              <h2 class="text-2xl font-extrabold bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                Settings
              </h2>
              <button 
                (click)="onClose()"
                class="text-slate-400 hover:text-slate-600 text-2xl">
                ×
              </button>
            </div>
          </div>

          <div class="flex-1 overflow-y-auto p-6">
            <form [formGroup]="settingsForm">
              <div class="mb-6">
                <label class="block text-sm font-medium text-slate-700 mb-2">
                  ⏰ When should we remind you each day?
                </label>
                <input 
                  type="time"
                  formControlName="reminderTime"
                  class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent" />
              </div>

              <div class="mb-6">
                <label class="block text-sm font-medium text-slate-700 mb-2">
                  🔔 Notification Interval
                </label>
                <select 
                  formControlName="notificationInterval"
                  class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent">
                  <option [value]="15">Every 15 minutes</option>
                  <option [value]="30">Every 30 minutes</option>
                  <option [value]="60">Every 1 hour</option>
                  <option [value]="180">Every 3 hours</option>
                </select>
                <p class="text-xs text-slate-500 mt-1">
                  How often to remind you about today's events
                </p>
              </div>

              <div class="mb-6">
                <label class="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="checkbox"
                    formControlName="notificationsEnabled"
                    class="w-5 h-5 text-violet-600 rounded focus:ring-2 focus:ring-violet-500" />
                  <span class="text-sm font-medium text-slate-700">
                    Enable Notifications
                  </span>
                </label>
              </div>

              <button 
                type="button"
                (click)="onSave()"
                class="w-full px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform mb-4">
                Save Settings
              </button>
            </form>

            <div class="border-t border-slate-200 pt-6 mt-6">
              <h3 class="text-lg font-bold text-slate-700 mb-4">Danger Zone</h3>
              <button 
                (click)="confirmClearAll()"
                class="w-full px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors">
                Clear All Events
              </button>
              <p class="text-xs text-slate-500 mt-2">
                This will permanently delete all your events
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div 
      *ngIf="showConfirmDialog"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <h3 class="text-xl font-bold text-slate-800 mb-4">Are you sure?</h3>
        <p class="text-slate-600 mb-6">
          This will permanently delete all your events. This action cannot be undone.
        </p>
        <div class="flex gap-4">
          <button 
            (click)="showConfirmDialog = false"
            class="flex-1 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-300 transition-colors">
            Cancel
          </button>
          <button 
            (click)="clearAllEvents()"
            class="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors">
            Delete All
          </button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class SettingsComponent implements OnInit {
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();

  settingsForm!: FormGroup;
  showConfirmDialog = false;

  constructor(
    private fb: FormBuilder,
    private storageService: StorageService,
    private eventService: EventService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadSettings();
  }

  initForm(): void {
    this.settingsForm = this.fb.group({
      reminderTime: ['09:00', Validators.required],
      notificationInterval: [30, Validators.required],
      notificationsEnabled: [true]
    });
  }

  loadSettings(): void {
    const settings = this.storageService.loadSettings();
    this.settingsForm.patchValue(settings);
  }

  onSave(): void {
    if (this.settingsForm.invalid) return;

    const settings = this.settingsForm.value;
    this.storageService.saveSettings(settings);
    this.onClose();
  }

  confirmClearAll(): void {
    this.showConfirmDialog = true;
  }

  clearAllEvents(): void {
    this.storageService.clearAllData();
    this.eventService.loadEvents();
    this.showConfirmDialog = false;
    this.onClose();
  }

  onClose(): void {
    this.close.emit();
  }
}
