import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Event, EventType } from '../../models/event.model';
import { EventService } from '../../services/event.service';
import { CustomDropdownComponent, DropdownOption } from '../custom-dropdown/custom-dropdown.component';

@Component({
  selector: 'app-add-event',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CustomDropdownComponent],
  template: `
    <div 
      *ngIf="isOpen"
      class="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 backdrop-blur-md"
      (click)="onOverlayClick($event)">
      <div 
        class="relative bg-gradient-to-br from-purple-900 via-pink-900 to-rose-900 bg-opacity-40 backdrop-blur-2xl rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate__animated animate__zoomIn border-2 border-pink-400 border-opacity-30"
        (click)="$event.stopPropagation()">
        
        <div class="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 opacity-10 rounded-3xl pointer-events-none"></div>
        
        <div class="relative p-8">
          <div class="flex items-center gap-4 mb-8">
            <div class="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-3xl shadow-lg">
              {{ editMode ? '✏️' : '✨' }}
            </div>
            <div>
              <h2 class="text-4xl font-extrabold text-white mb-1">
                {{ editMode ? 'Edit Event' : 'Create New Event' }}
              </h2>
              <p class="text-pink-200">{{ editMode ? 'Update your special moment' : 'Add a special moment to remember' }}</p>
            </div>
          </div>

          <form [formGroup]="eventForm" (ngSubmit)="onSubmit()">
            <div class="mb-6">
              <label class="block text-sm font-bold text-white mb-3 flex items-center gap-2">
                <span>📸</span>
                <span>Event Image</span>
              </label>
              <div class="flex items-center gap-6">
                <div 
                  *ngIf="imagePreview"
                  class="w-28 h-28 rounded-2xl overflow-hidden ring-4 ring-pink-400 ring-opacity-50 shadow-xl">
                  <img [src]="imagePreview" alt="Preview" class="w-full h-full object-cover" />
                </div>
                <div 
                  *ngIf="!imagePreview"
                  class="w-28 h-28 rounded-2xl bg-white bg-opacity-10 backdrop-blur-sm flex items-center justify-center text-4xl border-2 border-dashed border-pink-300 border-opacity-50">
                  🖼️
                </div>
                <div class="flex-1">
                  <input 
                    type="file"
                    accept="image/*"
                    (change)="onImageUpload($event)"
                    class="w-full px-4 py-3 bg-white bg-opacity-20 border-2 border-white border-opacity-30 rounded-xl text-white font-medium focus:ring-2 focus:ring-pink-400 focus:border-transparent backdrop-blur-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-pink-500 file:text-white file:font-semibold hover:file:bg-pink-600 transition-all" />
                  <p *ngIf="imageSizeError" class="text-red-300 text-sm mt-2 font-medium">{{ imageSizeError }}</p>
                </div>
              </div>
            </div>

            <div class="mb-6">
              <label class="block text-sm font-bold text-white mb-3 flex items-center gap-2">
                <span>👤</span>
                <span>Name *</span>
              </label>
              <input 
                type="text"
                formControlName="name"
                placeholder="Enter name"
                class="w-full px-4 py-3 bg-white bg-opacity-20 border-2 border-white border-opacity-30 rounded-xl text-white font-medium placeholder-pink-200 focus:ring-2 focus:ring-pink-400 focus:border-transparent backdrop-blur-sm transition-all" />
              <p *ngIf="eventForm.get('name')?.invalid && eventForm.get('name')?.touched" 
                 class="text-red-300 text-sm mt-2 font-medium flex items-center gap-2">
                <span>⚠️</span>
                <span>Oops! Name cannot be empty</span>
              </p>
            </div>

            <div class="grid grid-cols-3 gap-4 mb-6">
              <div>
                <label class="block text-sm font-bold text-white mb-3">Day *</label>
                <input
                  type="number"
                  formControlName="day"
                  min="1"
                  max="31"
                  placeholder="1-31"
                  class="w-full px-4 py-3 bg-white bg-opacity-20 border-2 border-white border-opacity-30 rounded-xl text-white font-medium placeholder-pink-200 focus:ring-2 focus:ring-pink-400 focus:border-transparent backdrop-blur-sm transition-all" />
                <p *ngIf="eventForm.get('day')?.invalid && eventForm.get('day')?.touched"
                   class="text-red-300 text-xs mt-1">Invalid day</p>
              </div>
              <div class="relative z-30">
                <label class="block text-sm font-bold text-white mb-3">Month *</label>
                <app-custom-dropdown
                  [options]="monthOptions"
                  [selectedValue]="eventForm.get('month')?.value"
                  [placeholder]="'Select Month'"
                  [headerText]="'Select Month'"
                  (selectionChange)="onMonthChange($event)">
                </app-custom-dropdown>
                <p *ngIf="eventForm.get('month')?.invalid && eventForm.get('month')?.touched"
                   class="text-red-300 text-xs mt-1">Select month</p>
              </div>
              <div>
                <label class="block text-sm font-bold text-white mb-3">Year *</label>
                <input
                  type="number"
                  formControlName="year"
                  min="1900"
                  [max]="currentYear"
                  placeholder="e.g. 1995"
                  class="w-full px-4 py-3 bg-white bg-opacity-20 border-2 border-white border-opacity-30 rounded-xl text-white font-medium placeholder-pink-200 focus:ring-2 focus:ring-pink-400 focus:border-transparent backdrop-blur-sm transition-all" />
                <p *ngIf="eventForm.get('year')?.invalid && eventForm.get('year')?.touched"
                   class="text-red-300 text-xs mt-1">Invalid year</p>
              </div>
            </div>

            <div class="mb-6 relative z-20">
              <label class="block text-sm font-bold text-white mb-3 flex items-center gap-2">
                <span>🎯</span>
                <span>Event Type *</span>
              </label>
              <app-custom-dropdown
                [options]="typeOptions"
                [selectedValue]="eventForm.get('eventType')?.value"
                [placeholder]="'Select Event Type'"
                [headerText]="'Select Event Type'"
                (selectionChange)="onTypeChange($event)">
              </app-custom-dropdown>
              <p *ngIf="eventForm.get('eventType')?.invalid && eventForm.get('eventType')?.touched"
                 class="text-red-300 text-sm mt-2 font-medium">Please select an event type</p>
            </div>

            <div class="mb-8">
              <label class="block text-sm font-bold text-white mb-3 flex items-center gap-2">
                <span>📝</span>
                <span>Description</span>
              </label>
              <textarea 
                formControlName="description"
                rows="3"
                placeholder="This text will appear in the notification"
                class="w-full px-4 py-3 bg-white bg-opacity-20 border-2 border-white border-opacity-30 rounded-xl text-white font-medium placeholder-pink-200 focus:ring-2 focus:ring-pink-400 focus:border-transparent backdrop-blur-sm resize-none transition-all"></textarea>
            </div>

            <div class="flex gap-4">
              <button 
                type="button"
                (click)="onCancel()"
                class="flex-1 px-6 py-4 bg-white bg-opacity-10 hover:bg-opacity-20 text-white rounded-xl font-bold text-lg transition-all backdrop-blur-sm border-2 border-white border-opacity-20">
                Cancel
              </button>
              <button 
                type="submit"
                [disabled]="eventForm.invalid"
                class="flex-1 px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
                {{ editMode ? '💾 Save Changes' : '✨ Create Event' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class AddEventComponent implements OnInit {
  @Input() isOpen = false;
  @Input() editMode = false;
  @Input() existingEvent: Event | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<void>();

  eventForm!: FormGroup;
  imagePreview = '';
  imageSizeError = '';
  currentYear = new Date().getFullYear();

  months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  eventTypes = Object.values(EventType);

  monthOptions: DropdownOption[] = [];
  typeOptions: DropdownOption[] = [];

  constructor(
    private fb: FormBuilder,
    private eventService: EventService
  ) {
    this.initializeDropdownOptions();
  }

  initializeDropdownOptions(): void {
    this.monthOptions = this.months.map((month, index) => ({
      label: month,
      value: index + 1
    }));

    this.typeOptions = this.eventTypes.map(type => ({
      label: type,
      value: type
    }));
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.eventForm = this.fb.group({
      name: ['', Validators.required],
      day: ['', [Validators.required, Validators.min(1), Validators.max(31)]],
      month: ['', Validators.required],
      year: ['', [Validators.required, Validators.min(1900), Validators.max(this.currentYear)]],
      eventType: ['', Validators.required],
      description: [''],
      image: ['']
    });

    if (this.editMode && this.existingEvent) {
      this.eventForm.patchValue({
        name: this.existingEvent.name,
        day: this.existingEvent.date.day,
        month: this.existingEvent.date.month,
        year: this.existingEvent.date.year,
        eventType: this.existingEvent.eventType,
        description: this.existingEvent.description,
        image: this.existingEvent.image
      });
      this.imagePreview = this.existingEvent.image;
    }
  }

  onImageUpload(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    if (!this.validateImageSize(file)) {
      this.imageSizeError = 'Image size must be less than 2MB';
      return;
    }

    this.imageSizeError = '';
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.imagePreview = e.target.result;
      this.eventForm.patchValue({ image: e.target.result });
    };
    reader.readAsDataURL(file);
  }

  onMonthChange(value: string | number): void {
    this.eventForm.patchValue({ month: value });
  }

  onTypeChange(value: string | number): void {
    this.eventForm.patchValue({ eventType: value });
  }

  validateImageSize(file: File): boolean {
    const maxSize = 2 * 1024 * 1024;
    return file.size <= maxSize;
  }

  onSubmit(): void {
    if (this.eventForm.invalid) return;

    const formValue = this.eventForm.value;
    const eventData = {
      name: formValue.name,
      image: formValue.image || '',
      date: {
        day: parseInt(formValue.day),
        month: parseInt(formValue.month),
        year: parseInt(formValue.year)
      },
      eventType: formValue.eventType,
      description: formValue.description || ''
    };

    if (this.editMode && this.existingEvent) {
      this.eventService.updateEvent(this.existingEvent.id, eventData);
    } else {
      this.eventService.addEvent(eventData);
    }

    this.save.emit();
    this.resetForm();
  }

  onCancel(): void {
    this.resetForm();
    this.close.emit();
  }

  onOverlayClick(event: MouseEvent): void {
    this.onCancel();
  }

  resetForm(): void {
    this.eventForm.reset();
    this.imagePreview = '';
    this.imageSizeError = '';
  }
}
