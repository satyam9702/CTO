import { eq, desc, and } from 'drizzle-orm';
import { getDatabase, schema } from '../database';
import { Workout, Exercise, WorkoutCompletion, WorkoutFrequency } from '../types';

export class WorkoutRepository {
  async getAll(): Promise<Workout[]> {
    const { db } = await getDatabase();
    const results = await db.select().from(schema.workouts).orderBy(desc(schema.workouts.createdAt));

    return results.map(workout => ({
      id: workout.id,
      name: workout.name,
      description: workout.description,
      frequency: workout.frequency as WorkoutFrequency,
      estimatedDuration: workout.estimatedDuration,
      estimatedCalories: workout.estimatedCalories,
      createdAt: workout.createdAt,
      updatedAt: workout.updatedAt,
    }));
  }

  async getById(id: number): Promise<Workout | null> {
    const { db } = await getDatabase();
    const results = await db.select().from(schema.workouts).where(eq(schema.workouts.id, id));
    
    if (results.length === 0) return null;

    const workout = results[0];

    return {
      id: workout.id,
      name: workout.name,
      description: workout.description,
      frequency: workout.frequency as WorkoutFrequency,
      estimatedDuration: workout.estimatedDuration,
      estimatedCalories: workout.estimatedCalories,
      createdAt: workout.createdAt,
      updatedAt: workout.updatedAt,
    };
  }

  async create(workout: Omit<Workout, 'id'>): Promise<Workout> {
    const { db } = await getDatabase();
    const result = await db.insert(schema.workouts).values(workout).returning();
    const created = result[0];

    return {
      id: created.id,
      name: created.name,
      description: created.description,
      frequency: created.frequency as WorkoutFrequency,
      estimatedDuration: created.estimatedDuration,
      estimatedCalories: created.estimatedCalories,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
    };
  }

  async update(id: number, workout: Partial<Omit<Workout, 'id' | 'createdAt'>>): Promise<Workout | null> {
    const { db } = await getDatabase();
    const result = await db
      .update(schema.workouts)
      .set({
        ...workout,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(schema.workouts.id, id))
      .returning();

    if (result.length === 0) return null;

    const updated = result[0];

    return {
      id: updated.id,
      name: updated.name,
      description: updated.description,
      frequency: updated.frequency as WorkoutFrequency,
      estimatedDuration: updated.estimatedDuration,
      estimatedCalories: updated.estimatedCalories,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
    };
  }

  async delete(id: number): Promise<boolean> {
    const { db } = await getDatabase();
    const result = await db.delete(schema.workouts).where(eq(schema.workouts.id, id)).returning();
    return result.length > 0;
  }

  async getExercises(workoutId: number): Promise<Exercise[]> {
    const { db } = await getDatabase();
    const results = await db
      .select()
      .from(schema.exercises)
      .where(eq(schema.exercises.workoutId, workoutId))
      .orderBy(schema.exercises.order);

    return results.map(exercise => ({
      id: exercise.id,
      workoutId: exercise.workoutId,
      name: exercise.name,
      sets: exercise.sets,
      reps: exercise.reps,
      weight: exercise.weight,
      notes: exercise.notes,
      order: exercise.order,
    }));
  }

  async createExercise(exercise: Omit<Exercise, 'id'>): Promise<Exercise> {
    const { db } = await getDatabase();
    const result = await db.insert(schema.exercises).values(exercise).returning();
    const created = result[0];

    return {
      id: created.id,
      workoutId: created.workoutId,
      name: created.name,
      sets: created.sets,
      reps: created.reps,
      weight: created.weight,
      notes: created.notes,
      order: created.order,
    };
  }

  async deleteExercise(id: number): Promise<boolean> {
    const { db } = await getDatabase();
    const result = await db.delete(schema.exercises).where(eq(schema.exercises.id, id)).returning();
    return result.length > 0;
  }

  async createCompletion(completion: Omit<WorkoutCompletion, 'id'>): Promise<WorkoutCompletion> {
    const { db } = await getDatabase();
    const result = await db.insert(schema.workoutCompletions).values(completion).returning();
    const created = result[0];

    return {
      id: created.id,
      workoutId: created.workoutId,
      completionDate: created.completionDate,
      duration: created.duration,
      caloriesBurned: created.caloriesBurned,
      notes: created.notes,
      createdAt: created.createdAt,
    };
  }

  async getCompletions(workoutId: number): Promise<WorkoutCompletion[]> {
    const { db } = await getDatabase();
    const results = await db
      .select()
      .from(schema.workoutCompletions)
      .where(eq(schema.workoutCompletions.workoutId, workoutId))
      .orderBy(desc(schema.workoutCompletions.completionDate));

    return results.map(completion => ({
      id: completion.id,
      workoutId: completion.workoutId,
      completionDate: completion.completionDate,
      duration: completion.duration,
      caloriesBurned: completion.caloriesBurned,
      notes: completion.notes,
      createdAt: completion.createdAt,
    }));
  }
}
