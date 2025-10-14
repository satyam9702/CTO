export type TaskPriority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'Pending' | 'Completed';

export type Task = {
  id: number;
  title: string;
  description?: string | null;
  priority: TaskPriority;
  category?: string | null;
  status: TaskStatus;
  dueDate?: string | null;
  timeAssignment?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type NoteColor =
  | '#1f2937'
  | '#6366f1'
  | '#ec4899'
  | '#f59e0b'
  | '#10b981'
  | '#0ea5e9'
  | '#f97316'
  | '#a855f7';

export type Note = {
  id: number;
  title: string;
  content: string;
  color: NoteColor;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Habit = {
  id: number;
  name: string;
  description?: string | null;
  color: string;
  createdAt: string;
};

export type HabitCompletion = {
  id: number;
  habitId: number;
  completionDate: string;
  createdAt: string;
};

export type WorkoutFrequency = 'Daily' | 'Weekly' | 'Monthly';

export type Workout = {
  id: number;
  name: string;
  description?: string | null;
  frequency: WorkoutFrequency;
  estimatedDuration?: number | null;
  estimatedCalories?: number | null;
  createdAt: string;
  updatedAt: string;
};

export type Exercise = {
  id: number;
  workoutId: number;
  name: string;
  sets: number;
  reps: number;
  weight?: number | null;
  notes?: string | null;
  order: number;
};

export type WorkoutCompletion = {
  id: number;
  workoutId: number;
  completionDate: string;
  duration?: number | null;
  caloriesBurned?: number | null;
  notes?: string | null;
  createdAt: string;
};
