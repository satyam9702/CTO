import { getDatabase, schema } from '../database';
import { TaskPriority } from '../types';

export type ProductivitySnapshot = {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionRate: number;
  priorityBreakdown: Record<TaskPriority, number>;
  notesCount: number;
  pinnedNotes: number;
  activeHabits: number;
  habitCompletionRate: number;
  totalWorkouts: number;
  workoutsCompletedThisMonth: number;
};

export class StatisticsRepository {
  async getSnapshot(): Promise<ProductivitySnapshot> {
    const { db } = await getDatabase();
    const tasks = await db.select().from(schema.tasks);
    const notes = await db.select().from(schema.notes);
    const habits = await db.select().from(schema.habits);
    const habitEntries = await db.select().from(schema.habitCompletions);
    const workouts = await db.select().from(schema.workouts);
    const workoutCompletions = await db.select().from(schema.workoutCompletions);

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.status === 'Completed').length;
    const pendingTasks = totalTasks - completedTasks;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const priorityBreakdown = tasks.reduce<Record<TaskPriority, number>>(
      (acc, task) => {
        if (task.priority === 'High') acc.High += 1;
        if (task.priority === 'Medium') acc.Medium += 1;
        if (task.priority === 'Low') acc.Low += 1;
        return acc;
      },
      { High: 0, Medium: 0, Low: 0 }
    );

    const notesCount = notes.length;
    const pinnedNotes = notes.filter(note => note.isPinned).length;

    const activeHabits = habits.length;

    const now = new Date();
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const habitCompletionRate = habits.length > 0
      ? Math.round(
          (habitEntries.filter(entry => new Date(entry.completionDate) >= currentMonthStart).length /
            (habits.length * now.getDate())) *
            100
        )
      : 0;

    const totalWorkouts = workouts.length;
    const workoutsCompletedThisMonth = workoutCompletions.filter(completion => {
      const date = new Date(completion.completionDate);
      return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
    }).length;

    return {
      totalTasks,
      completedTasks,
      pendingTasks,
      completionRate,
      priorityBreakdown,
      notesCount,
      pinnedNotes,
      activeHabits,
      habitCompletionRate,
      totalWorkouts,
      workoutsCompletedThisMonth,
    };
  }
}
