import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { WorkoutFrequency, Workout } from '../../types';

interface WorkoutFormProps {
  workout: Workout | null;
  onClose: () => void;
  onSave: (data: {
    name: string;
    description: string;
    frequency: WorkoutFrequency;
    estimatedDuration?: number;
    estimatedCalories?: number;
  }) => void;
}

const frequencies: WorkoutFrequency[] = ['Daily', 'Weekly', 'Monthly'];

export function WorkoutForm({ workout, onClose, onSave }: WorkoutFormProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [frequency, setFrequency] = useState<WorkoutFrequency>('Weekly');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');

  useEffect(() => {
    if (workout) {
      setName(workout.name);
      setDescription(workout.description ?? '');
      setFrequency(workout.frequency);
      setDuration(workout.estimatedDuration?.toString() ?? '');
      setCalories(workout.estimatedCalories?.toString() ?? '');
    } else {
      setName('');
      setDescription('');
      setFrequency('Weekly');
      setDuration('');
      setCalories('');
    }
  }, [workout]);

  const handleSave = () => {
    onSave({
      name,
      description,
      frequency,
      estimatedDuration: duration ? parseInt(duration, 10) : undefined,
      estimatedCalories: calories ? parseInt(calories, 10) : undefined,
    });
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{workout ? 'Edit Workout' : 'New Workout'}</Text>

          <TextInput
            style={styles.input}
            placeholder="Workout name"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
            multiline
          />

          <Text style={styles.sectionLabel}>Frequency</Text>
          <View style={styles.frequencyRow}>
            {frequencies.map(item => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.frequencyButton,
                  frequency === item && styles.frequencyButtonActive,
                ]}
                onPress={() => setFrequency(item)}
              >
                <Text
                  style={[
                    styles.frequencyText,
                    frequency === item && styles.frequencyTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.row}>
            <View style={styles.halfInputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Duration (min)"
                keyboardType="numeric"
                value={duration}
                onChangeText={setDuration}
              />
            </View>
            <View style={styles.halfInputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Calories"
                keyboardType="numeric"
                value={calories}
                onChangeText={setCalories}
              />
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.secondaryButton} onPress={onClose}>
            <Text style={styles.secondaryButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.primaryButton} onPress={handleSave}>
            <Text style={styles.primaryButtonText}>Save Workout</Text>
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
    padding: 16,
  },
  container: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    overflow: 'hidden',
  },
  content: {
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0f172a',
    backgroundColor: '#f8fafc',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInputContainer: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  frequencyRow: {
    flexDirection: 'row',
    gap: 12,
  },
  frequencyButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    alignItems: 'center',
  },
  frequencyButtonActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  frequencyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  frequencyTextActive: {
    color: '#ffffff',
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#f8fafc',
    gap: 12,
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
