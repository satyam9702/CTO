import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Note } from '../../types';
import { formatDate } from '../../utils/dateHelpers';
import { Pin, Trash2 } from 'lucide-react-native';

type NoteCardProps = {
  note: Note;
  onPress: (note: Note) => void;
  onDelete: (id: number) => void;
  onTogglePin: (id: number) => void;
};

export function NoteCard({ note, onPress, onDelete, onTogglePin }: NoteCardProps) {
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: note.color }]}
      onPress={() => onPress(note)}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onTogglePin(note.id)} style={styles.iconButton}>
          <Pin size={18} stroke="#ffffff" fill={note.isPinned ? '#ffffff' : 'transparent'} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(note.id)} style={styles.iconButton}>
          <Trash2 size={18} stroke="#ffffff" />
        </TouchableOpacity>
      </View>
      
      <Text style={styles.title} numberOfLines={2}>
        {note.title}
      </Text>
      
      <Text style={styles.content} numberOfLines={4}>
        {note.content}
      </Text>
      
      <Text style={styles.date}>{formatDate(note.updatedAt)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 8,
    minHeight: 140,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  iconButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
  },
  content: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
    flex: 1,
  },
  date: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 8,
  },
});
