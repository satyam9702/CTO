import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const tasks = sqliteTable('tasks', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  description: text('description'),
  priority: text('priority', { enum: ['High', 'Medium', 'Low'] }).notNull().default('Medium'),
  category: text('category'),
  status: text('status', { enum: ['Pending', 'Completed'] }).notNull().default('Pending'),
  dueDate: text('due_date'),
  timeAssignment: text('time_assignment'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const notes = sqliteTable('notes', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  content: text('content').notNull(),
  color: text('color').notNull().default('#6366f1'),
  isPinned: integer('is_pinned', { mode: 'boolean' }).notNull().default(false),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const habits = sqliteTable('habits', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  description: text('description'),
  color: text('color').notNull().default('#6366f1'),
  createdAt: text('created_at').notNull(),
});

export const habitCompletions = sqliteTable('habit_completions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  habitId: integer('habit_id').notNull().references(() => habits.id, { onDelete: 'cascade' }),
  completionDate: text('completion_date').notNull(),
  createdAt: text('created_at').notNull(),
});

export const workouts = sqliteTable('workouts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  description: text('description'),
  frequency: text('frequency', { enum: ['Daily', 'Weekly', 'Monthly'] }).notNull().default('Weekly'),
  estimatedDuration: integer('estimated_duration'),
  estimatedCalories: integer('estimated_calories'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const exercises = sqliteTable('exercises', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  workoutId: integer('workout_id').notNull().references(() => workouts.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  sets: integer('sets').notNull(),
  reps: integer('reps').notNull(),
  weight: real('weight'),
  notes: text('notes'),
  order: integer('order').notNull().default(0),
});

export const workoutCompletions = sqliteTable('workout_completions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  workoutId: integer('workout_id').notNull().references(() => workouts.id, { onDelete: 'cascade' }),
  completionDate: text('completion_date').notNull(),
  duration: integer('duration'),
  caloriesBurned: integer('calories_burned'),
  notes: text('notes'),
  createdAt: text('created_at').notNull(),
});
