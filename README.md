# DayRemainder 🎊

A joyful Angular application that helps you never miss a special day! Track birthdays, anniversaries, and other important events with beautiful animations and timely notifications.

## Features

- 🎂 Track multiple event types (Birthdays, Anniversaries, Graduations, etc.)
- 🔔 Browser notifications with customizable reminder times
- 📱 Progressive Web App (PWA) support
- 🎨 Beautiful, animated UI with Tailwind CSS
- 💾 Local storage for all data (no backend required)
- 🔍 Filter events by month, type, or search by name
- 📸 Upload custom images for each event
- ⚙️ Customizable notification settings

## Tech Stack

- Angular 21+ (Standalone Components)
- Tailwind CSS 3
- date-fns for date calculations
- ngx-toastr for toast notifications
- animate.css for animations
- Angular PWA for offline support

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Usage

1. **Add an Event**: Click the floating "+" button to add a new event
2. **Edit an Event**: Click on any event card to edit its details
3. **Filter Events**: Use the filter bar to find specific events
4. **Configure Settings**: Click the gear icon to customize notification preferences
5. **Allow Notifications**: Grant browser notification permission to receive reminders

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── add-event/          # Modal for adding/editing events
│   │   ├── event-card/         # Individual event card display
│   │   ├── event-list/         # Main dashboard with event grid
│   │   ├── notification-popup/ # In-app notification popup
│   │   └── settings/           # Settings side drawer
│   ├── models/
│   │   └── event.model.ts      # TypeScript interfaces and enums
│   ├── services/
│   │   ├── event.service.ts    # Event CRUD operations
│   │   ├── notification.service.ts # Notification scheduling
│   │   └── storage.service.ts  # localStorage abstraction
│   └── app.ts                  # Root component
```

## Acknowledgments

Built with ❤️ using Angular and Tailwind CSS
