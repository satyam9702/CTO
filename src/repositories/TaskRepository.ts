import { eq, and, desc } from 'drizzle-orm';
import { getDatabase, schema } from '../database';
import { Task, TaskPriority, TaskStatus } from '../types';

export class TaskRepository {
  async getAll(statusFilter?: TaskStatus): Promise<Task[]> {
    const { db } = await getDatabase();

    const results = statusFilter
      ? await db
          .select()
          .from(schema.tasks)
          .where(eq(schema.tasks.status, statusFilter))
          .orderBy(desc(schema.tasks.createdAt))
      : await db.select().from(schema.tasks).orderBy(desc(schema.tasks.createdAt));

    return results.map(task => ({
      id: task.id,
      title: task.title,
      description: task.description,
      priority: task.priority as TaskPriority,
      category: task.category,
      status: task.status as TaskStatus,
      dueDate: task.dueDate,
      timeAssignment: task.timeAssignment,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    }));
  }

  async getById(id: number): Promise<Task | null> {
    const { db } = await getDatabase();
    const results = await db.select().from(schema.tasks).where(eq(schema.tasks.id, id));
    
    if (results.length === 0) return null;
    
    const task = results[0];
    return {
      id: task.id,
      title: task.title,
      description: task.description,
      priority: task.priority as TaskPriority,
      category: task.category,
      status: task.status as TaskStatus,
      dueDate: task.dueDate,
      timeAssignment: task.timeAssignment,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    };
  }

  async create(task: Omit<Task, 'id'>): Promise<Task> {
    const { db } = await getDatabase();
    
    const result = await db.insert(schema.tasks).values({
      title: task.title,
      description: task.description,
      priority: task.priority,
      category: task.category,
      status: task.status,
      dueDate: task.dueDate,
      timeAssignment: task.timeAssignment,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    }).returning();
    
    const created = result[0];
    return {
      id: created.id,
      title: created.title,
      description: created.description,
      priority: created.priority as TaskPriority,
      category: created.category,
      status: created.status as TaskStatus,
      dueDate: created.dueDate,
      timeAssignment: created.timeAssignment,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
    };
  }

  async update(id: number, task: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task | null> {
    const { db } = await getDatabase();
    
    const result = await db.update(schema.tasks)
      .set({
        ...task,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(schema.tasks.id, id))
      .returning();
    
    if (result.length === 0) return null;
    
    const updated = result[0];
    return {
      id: updated.id,
      title: updated.title,
      description: updated.description,
      priority: updated.priority as TaskPriority,
      category: updated.category,
      status: updated.status as TaskStatus,
      dueDate: updated.dueDate,
      timeAssignment: updated.timeAssignment,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
    };
  }

  async delete(id: number): Promise<boolean> {
    const { db } = await getDatabase();
    const result = await db.delete(schema.tasks).where(eq(schema.tasks.id, id)).returning();
    return result.length > 0;
  }

  async getStatistics() {
    const { db } = await getDatabase();
    const tasks = await db.select().from(schema.tasks);
    
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = tasks.filter(t => t.status === 'Pending').length;
    const highPriority = tasks.filter(t => t.priority === 'High' && t.status === 'Pending').length;
    const mediumPriority = tasks.filter(t => t.priority === 'Medium' && t.status === 'Pending').length;
    const lowPriority = tasks.filter(t => t.priority === 'Low' && t.status === 'Pending').length;
    
    return {
      total,
      completed,
      pending,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
      byPriority: {
        high: highPriority,
        medium: mediumPriority,
        low: lowPriority,
      },
    };
  }
}
