import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Note, NoteColor } from '../../src/types';
import { NoteRepository } from '../../src/repositories/NoteRepository';
import { NoteCard } from '../../src/components/notes/NoteCard';
import { NoteEditor } from '../../src/components/notes/NoteEditor';
import { Plus, Search } from 'lucide-react-native';

export default function NotesScreen() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditorVisible, setIsEditorVisible] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

  const noteRepository = new NoteRepository();

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const data = await noteRepository.getAll();
      setNotes(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadNotes();
      return;
    }
    const results = await noteRepository.search(searchQuery);
    setNotes(results);
  };

  const handleAddNote = () => {
    setSelectedNote(null);
    setIsEditorVisible(true);
  };

  const handleEditNote = (note: Note) => {
    setSelectedNote(note);
    setIsEditorVisible(true);
  };

  const handleSaveNote = async (noteData: {
    title: string;
    content: string;
    color: NoteColor;
    isPinned: boolean;
  }) => {
    const now = new Date().toISOString();

    if (selectedNote) {
      await noteRepository.update(selectedNote.id, {
        title: noteData.title,
        content: noteData.content,
        color: noteData.color,
        isPinned: noteData.isPinned,
        updatedAt: now,
      });
    } else {
      await noteRepository.create({
        title: noteData.title,
        content: noteData.content,
        color: noteData.color,
        isPinned: noteData.isPinned,
        createdAt: now,
        updatedAt: now,
      });
    }

    setIsEditorVisible(false);
    setSelectedNote(null);
    loadNotes();
  };

  const handleDeleteNote = async (id: number) => {
    Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await noteRepository.delete(id);
          loadNotes();
        },
      },
    ]);
  };

  const handleTogglePin = async (id: number) => {
    await noteRepository.togglePin(id);
    loadNotes();
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      handleSearch();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.searchBar}>
        <View style={styles.searchContainer}>
          <Search size={20} stroke="#94a3b8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search notes..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddNote}>
          <Plus size={24} stroke="#ffffff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={handleEditNote}
            onDelete={handleDeleteNote}
            onTogglePin={handleTogglePin}
          />
        )}
        numColumns={2}
        columnWrapperStyle={styles.row}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {loading ? 'Loading notes...' : 'No notes found. Create your first note!'}
            </Text>
          </View>
        }
        contentContainerStyle={notes.length === 0 ? styles.listEmpty : styles.list}
      />

      <NoteEditor
        visible={isEditorVisible}
        note={selectedNote}
        onClose={() => {
          setIsEditorVisible(false);
          setSelectedNote(null);
        }}
        onSave={handleSaveNote}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  searchBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1e293b',
  },
  addButton: {
    width: 48,
    height: 48,
    backgroundColor: '#6366f1',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: 8,
  },
  listEmpty: {
    flexGrow: 1,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#94a3b8',
    textAlign: 'center',
  },
});
