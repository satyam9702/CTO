import { eq, desc, like } from 'drizzle-orm';
import { getDatabase, schema } from '../database';
import { Note, NoteColor } from '../types';

export class NoteRepository {
  async getAll(): Promise<Note[]> {
    const { db } = await getDatabase();
    const results = await db
      .select()
      .from(schema.notes)
      .orderBy(desc(schema.notes.isPinned), desc(schema.notes.updatedAt));
    
    return results.map(note => ({
      id: note.id,
      title: note.title,
      content: note.content,
      color: note.color as NoteColor,
      isPinned: note.isPinned,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    }));
  }

  async search(query: string): Promise<Note[]> {
    const { db } = await getDatabase();
    const searchTerm = `%${query}%`;
    
    const results = await db
      .select()
      .from(schema.notes)
      .where(like(schema.notes.title, searchTerm))
      .orderBy(desc(schema.notes.isPinned), desc(schema.notes.updatedAt));
    
    return results.map(note => ({
      id: note.id,
      title: note.title,
      content: note.content,
      color: note.color as NoteColor,
      isPinned: note.isPinned,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    }));
  }

  async create(note: Omit<Note, 'id'>): Promise<Note> {
    const { db } = await getDatabase();
    
    const result = await db.insert(schema.notes).values({
      title: note.title,
      content: note.content,
      color: note.color,
      isPinned: note.isPinned,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    }).returning();
    
    const created = result[0];
    return {
      id: created.id,
      title: created.title,
      content: created.content,
      color: created.color as NoteColor,
      isPinned: created.isPinned,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
    };
  }

  async update(id: number, note: Partial<Omit<Note, 'id' | 'createdAt'>>): Promise<Note | null> {
    const { db } = await getDatabase();
    
    const result = await db.update(schema.notes)
      .set({
        ...note,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(schema.notes.id, id))
      .returning();
    
    if (result.length === 0) return null;
    
    const updated = result[0];
    return {
      id: updated.id,
      title: updated.title,
      content: updated.content,
      color: updated.color as NoteColor,
      isPinned: updated.isPinned,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
    };
  }

  async delete(id: number): Promise<boolean> {
    const { db } = await getDatabase();
    const result = await db.delete(schema.notes).where(eq(schema.notes.id, id)).returning();
    return result.length > 0;
  }

  async togglePin(id: number): Promise<Note | null> {
    const { db } = await getDatabase();
    const current = await db.select().from(schema.notes).where(eq(schema.notes.id, id));
    
    if (current.length === 0) return null;
    
    const result = await db.update(schema.notes)
      .set({
        isPinned: !current[0].isPinned,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(schema.notes.id, id))
      .returning();
    
    const updated = result[0];
    return {
      id: updated.id,
      title: updated.title,
      content: updated.content,
      color: updated.color as NoteColor,
      isPinned: updated.isPinned,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
    };
  }
}
