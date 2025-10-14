import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Note, NoteColor } from '../../types';
import { noteThemes } from '../../utils/colors';

interface NoteEditorProps {
  visible: boolean;
  note: Note | null;
  onClose: () => void;
  onSave: (note: { title: string; content: string; color: NoteColor; isPinned: boolean }) => void;
}

export function NoteEditor({ visible, note, onClose, onSave }: NoteEditorProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState<NoteColor>('#6366f1');
  const [isPinned, setIsPinned] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setColor(note.color);
      setIsPinned(note.isPinned);
    } else {
      setTitle('');
      setContent('');
      setColor('#6366f1');
      setIsPinned(false);
    }
  }, [note, visible]);

  if (!visible) return null;

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({ title, content, color, isPinned });
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.contentContainer}>
          <Text style={styles.header}>{note ? 'Edit Note' : 'New Note'}</Text>

          <TextInput
            style={styles.input}
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
          />

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Write your note here..."
            value={content}
            onChangeText={setContent}
            multiline
            numberOfLines={6}
          />

          <Text style={styles.label}>Color Theme</Text>
          <View style={styles.colorGrid}>
            {noteThemes.map(theme => (
              <TouchableOpacity
                key={theme}
                style={[
                  styles.colorOption,
                  { backgroundColor: theme },
                  color === theme && styles.selectedColor,
                ]}
                onPress={() => setColor(theme as NoteColor)}
              />
            ))}
          </View>

          <TouchableOpacity
            style={[styles.pinButton, isPinned && styles.pinButtonActive]}
            onPress={() => setIsPinned(prev => !prev)}
          >
            <Text style={[styles.pinButtonText, isPinned && styles.pinButtonTextActive]}>
              {isPinned ? 'Unpin Note' : 'Pin Note'}
            </Text>
          </TouchableOpacity>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.secondaryButton} onPress={onClose}>
            <Text style={styles.secondaryButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.primaryButton} onPress={handleSave}>
            <Text style={styles.primaryButtonText}>Save Note</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    width: '100%',
    maxHeight: '90%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    overflow: 'hidden',
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0f172a',
    marginBottom: 16,
    backgroundColor: '#f8fafc',
  },
  textArea: {
    minHeight: 160,
    textAlignVertical: 'top',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 10,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 12,
  },
  selectedColor: {
    borderWidth: 3,
    borderColor: '#ffffff',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  pinButton: {
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#6366f1',
    alignItems: 'center',
    marginBottom: 24,
  },
  pinButtonActive: {
    backgroundColor: '#6366f1',
  },
  pinButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6366f1',
  },
  pinButtonTextActive: {
    color: '#ffffff',
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    backgroundColor: '#f8fafc',
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#475569',
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#6366f1',
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});
