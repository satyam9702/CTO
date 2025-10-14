# Productivity App - Offline All-in-One Productivity Suite

A fully offline, all-in-one productivity Android app built with React Native and Expo.

## Features

### 📝 Task Management
- Create, edit, and delete tasks
- Priority levels (High, Medium, Low) with color coding
- Task categories and time assignments
- Filter by status (All, Completed, Pending)
- Weekly calendar view for task scheduling
- Completion tracking and analytics

### 📔 Notes
- Create and organize notes with rich content
- 8 color themes for visual organization
- Pin important notes to the top
- Search functionality to quickly find notes
- Edit and delete capabilities
- Beautiful card-based layout

### 📊 Statistics Dashboard
- Real-time task analytics
- Interactive charts for priority breakdown
- Completion rate tracking
- Visual progress indicators
- Habit and workout statistics
- Productivity insights

### 📅 Habit Tracker
- Create and manage multiple habits
- Monthly calendar view with visual tracking
- Green highlights for completed days
- Current streak calculation
- Monthly progress with percentage
- Navigate between months
- Customizable habit colors

### 💪 Workout Management
- Create custom workouts
- Add exercises with sets, reps, and weights
- Track workout completions
- Frequency badges (Daily, Weekly, Monthly)
- Duration and calorie estimates
- Quick workout logging

## Technology Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Database**: SQLite with Drizzle ORM
- **Navigation**: Expo Router
- **UI**: React Native components with custom styling
- **Icons**: Lucide React Native

## Architecture

### Offline-First
100% offline functionality with local SQLite database - no internet connection required!

### Clean Architecture
- Repository pattern for data access
- Type-safe with full TypeScript implementation
- Modular component-based architecture
- Separation of concerns (database, repositories, components, screens)

### Project Structure
```
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── tasks.tsx
│   │   ├── notes.tsx
│   │   ├── dashboard.tsx
│   │   ├── habits.tsx
│   │   └── workouts.tsx
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Entry point
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── tasks/
│   │   ├── notes/
│   │   ├── statistics/
│   │   ├── habits/
│   │   └── workouts/
│   ├── database/          # Database schema and setup
│   │   ├── schema.ts
│   │   └── index.ts
│   ├── repositories/      # Data access layer
│   │   ├── TaskRepository.ts
│   │   ├── NoteRepository.ts
│   │   ├── HabitRepository.ts
│   │   ├── WorkoutRepository.ts
│   │   └── StatisticsRepository.ts
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   └── utils/             # Helper functions
│       ├── dateHelpers.ts
│       └── colors.ts
└── assets/                # Images and fonts
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd productivity-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on Android:
```bash
npm run android
```

## Database Schema

### Tasks
- id, title, description
- priority (High/Medium/Low)
- category, status (Pending/Completed)
- dueDate, timeAssignment
- createdAt, updatedAt

### Notes
- id, title, content
- color, isPinned
- createdAt, updatedAt

### Habits
- id, name, description
- color, createdAt

### Habit Completions
- id, habitId, completionDate
- createdAt

### Workouts
- id, name, description
- frequency (Daily/Weekly/Monthly)
- estimatedDuration, estimatedCalories
- createdAt, updatedAt

### Exercises
- id, workoutId, name
- sets, reps, weight
- notes, order

### Workout Completions
- id, workoutId, completionDate
- duration, caloriesBurned
- notes, createdAt

## Features in Detail

### Task Management
Tasks support priority levels with color coding (Red for High, Yellow for Medium, Green for Low). The weekly calendar view helps visualize tasks scheduled for the current week. Tasks can be filtered by status and organized by categories.

### Notes
Notes feature a beautiful card-based layout with 8 different color themes. Users can pin important notes to keep them at the top and use the search functionality to quickly find specific notes.

### Statistics Dashboard
The dashboard provides a comprehensive overview of your productivity with real-time analytics, completion rates, and visual charts showing task distribution by priority.

### Habit Tracker
The habit tracker includes a monthly calendar view where completed days are highlighted in green. It calculates current streaks and monthly progress percentages to help maintain consistency.

### Workout Management
Workouts can be organized with frequency badges and include detailed exercise information. Users can quickly log workout completions with duration and calorie tracking.

## Color Palette

- **Primary**: #6366f1 (Indigo)
- **Success**: #22c55e (Green)
- **Warning**: #f59e0b (Amber)
- **Danger**: #ef4444 (Red)
- **Info**: #0ea5e9 (Sky)

## Development

### Adding New Features
1. Create database schema in `src/database/schema.ts`
2. Add repository in `src/repositories/`
3. Create type definitions in `src/types/index.ts`
4. Build UI components in `src/components/`
5. Implement screen in `app/`

### Best Practices
- Use TypeScript for type safety
- Follow the repository pattern for data access
- Keep components small and focused
- Use async/await for database operations
- Implement proper error handling
- Add loading states for better UX

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
