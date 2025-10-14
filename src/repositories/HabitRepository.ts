import { and, eq, desc, gte, lte } from 'drizzle-orm';
import { getDatabase, schema } from '../database';
import { Habit, HabitCompletion } from '../types';

export class HabitRepository {
  async getAll(): Promise<Habit[]> {
    const { db } = await getDatabase();
    const results = await db.select().from(schema.habits).orderBy(desc(schema.habits.createdAt));

    return results.map(habit => ({
      id: habit.id,
      name: habit.name,
      description: habit.description,
      color: habit.color,
      createdAt: habit.createdAt,
    }));
  }

  async create(habit: Omit<Habit, 'id'>): Promise<Habit> {
    const { db } = await getDatabase();
    const result = await db.insert(schema.habits).values(habit).returning();
    const created = result[0];

    return {
      id: created.id,
      name: created.name,
      description: created.description,
      color: created.color,
      createdAt: created.createdAt,
    };
  }

  async update(id: number, habit: Partial<Omit<Habit, 'id' | 'createdAt'>>): Promise<Habit | null> {
    const { db } = await getDatabase();
    const result = await db
      .update(schema.habits)
      .set(habit)
      .where(eq(schema.habits.id, id))
      .returning();

    if (result.length === 0) return null;

    const updated = result[0];

    return {
      id: updated.id,
      name: updated.name,
      description: updated.description,
      color: updated.color,
      createdAt: updated.createdAt,
    };
  }

  async delete(id: number): Promise<boolean> {
    const { db } = await getDatabase();
    const result = await db.delete(schema.habits).where(eq(schema.habits.id, id)).returning();
    return result.length > 0;
  }

  async getCompletionsForHabit(habitId: number, monthStart: string, monthEnd: string): Promise<HabitCompletion[]> {
    const { db } = await getDatabase();

    const results = await db
      .select()
      .from(schema.habitCompletions)
      .where(
        and(
          eq(schema.habitCompletions.habitId, habitId),
          gte(schema.habitCompletions.completionDate, monthStart),
          lte(schema.habitCompletions.completionDate, monthEnd)
        )
      )
      .orderBy(desc(schema.habitCompletions.completionDate));

    return results.map(completion => ({
      id: completion.id,
      habitId: completion.habitId,
      completionDate: completion.completionDate,
      createdAt: completion.createdAt,
    }));
  }

  async toggleCompletion(habitId: number, date: string): Promise<void> {
    const { db } = await getDatabase();

    const existing = await db
      .select()
      .from(schema.habitCompletions)
      .where(
        and(
          eq(schema.habitCompletions.habitId, habitId),
          eq(schema.habitCompletions.completionDate, date)
        )
      );

    if (existing.length > 0) {
      await db
        .delete(schema.habitCompletions)
        .where(
          and(
            eq(schema.habitCompletions.habitId, habitId),
            eq(schema.habitCompletions.completionDate, date)
          )
        );
      return;
    }

    await db.insert(schema.habitCompletions).values({
      habitId,
      completionDate: date,
      createdAt: new Date().toISOString(),
    });
  }
}
