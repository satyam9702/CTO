import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Exercise } from '../../types';
import { Trash2 } from 'lucide-react-native';

interface ExerciseCardProps {
  exercise: Exercise;
  onDelete: (id: number) => void;
  variant?: 'list' | 'grid';
}

export function ExerciseCard({ exercise, onDelete, variant = 'list' }: ExerciseCardProps) {
  return (
    <View style={[styles.container, variant === 'grid' && styles.gridContainer]}>
      <View style={styles.header}>
        <Text style={styles.title}>{exercise.name}</Text>
        <TouchableOpacity onPress={() => onDelete(exercise.id)}>
          <Trash2 size={18} stroke="#ef4444" />
        </TouchableOpacity>
      </View>
      <View style={styles.metricsRow}>
        <View style={styles.metric}>
          <Text style={styles.metricLabel}>Sets</Text>
          <Text style={styles.metricValue}>{exercise.sets}</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricLabel}>Reps</Text>
          <Text style={styles.metricValue}>{exercise.reps}</Text>
        </View>
        {exercise.weight !== null && exercise.weight !== undefined && (
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>Weight</Text>
            <Text style={styles.metricValue}>{exercise.weight} kg</Text>
          </View>
        )}
      </View>
      {exercise.notes && <Text style={styles.notes}>{exercise.notes}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  gridContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    alignItems: 'center',
    flex: 1,
  },
  metricLabel: {
    fontSize: 12,
    textTransform: 'uppercase',
    color: '#94a3b8',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  notes: {
    fontSize: 13,
    color: '#64748b',
  },
});
