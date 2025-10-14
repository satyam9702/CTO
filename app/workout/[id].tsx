import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, FlatList } from 'react-native';
import { useLocalSearchParams, useFocusEffect } from 'expo-router';
import { WorkoutRepository } from '../../src/repositories/WorkoutRepository';
import { Workout, Exercise, WorkoutCompletion } from '../../src/types';
import { ExerciseCard } from '../../src/components/workouts/ExerciseCard';
import { ExerciseForm } from '../../src/components/workouts/ExerciseForm';
import { CompletionForm } from '../../src/components/workouts/CompletionForm';
import { Clock, Flame, LayoutGrid, List, Trophy } from 'lucide-react-native';
import { formatDate, formatTime } from '../../src/utils/dateHelpers';

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const workoutId = Number(id);

  const [workout, setWorkout] = useState<Workout | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [completions, setCompletions] = useState<WorkoutCompletion[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [showExerciseForm, setShowExerciseForm] = useState(false);
  const [showCompletionForm, setShowCompletionForm] = useState(false);

  const workoutRepository = new WorkoutRepository();

  const loadWorkout = async () => {
    const details = await workoutRepository.getById(workoutId);
    const exercisesList = await workoutRepository.getExercises(workoutId);
    const completionList = await workoutRepository.getCompletions(workoutId);
    setWorkout(details);
    setExercises(exercisesList);
    setCompletions(completionList);
  };

  useEffect(() => {
    if (!Number.isNaN(workoutId)) {
      loadWorkout();
    }
  }, [workoutId]);

  useFocusEffect(
    useCallback(() => {
      loadWorkout();
    }, [workoutId])
  );

  const handleAddExercise = async (data: {
    name: string;
    sets: number;
    reps: number;
    weight?: number;
    notes?: string;
  }) => {
    if (!data.name.trim()) {
      Alert.alert('Error', 'Please enter an exercise name');
      return;
    }

    await workoutRepository.createExercise({
      workoutId,
      name: data.name,
      sets: data.sets,
      reps: data.reps,
      weight: data.weight,
      notes: data.notes,
      order: exercises.length,
    });

    setShowExerciseForm(false);
    loadWorkout();
  };

  const handleDeleteExercise = async (exerciseId: number) => {
    Alert.alert('Delete Exercise', 'Are you sure you want to delete this exercise?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await workoutRepository.deleteExercise(exerciseId);
          loadWorkout();
        },
      },
    ]);
  };

  const handleLogCompletion = async (data: {
    duration?: number;
    caloriesBurned?: number;
    notes?: string;
  }) => {
    await workoutRepository.createCompletion({
      workoutId,
      completionDate: new Date().toISOString(),
      duration: data.duration,
      caloriesBurned: data.caloriesBurned,
      notes: data.notes ?? null,
      createdAt: new Date().toISOString(),
    });

    setShowCompletionForm(false);
    loadWorkout();
  };

  const completionsThisMonth = completions.filter(completion => {
    const completionDate = new Date(completion.completionDate);
    const now = new Date();
    return (
      completionDate.getFullYear() === now.getFullYear() &&
      completionDate.getMonth() === now.getMonth()
    );
  }).length;

  const totalDuration = completions.reduce((acc, completion) => acc + (completion.duration ?? 0), 0);
  const totalCalories = completions.reduce((acc, completion) => acc + (completion.caloriesBurned ?? 0), 0);

  if (!workout) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading workout...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerCard}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>{workout.name}</Text>
            <View style={styles.frequencyBadge}>
              <Text style={styles.frequencyText}>{workout.frequency}</Text>
            </View>
          </View>
          {workout.description && <Text style={styles.description}>{workout.description}</Text>}

          <View style={styles.metricsRow}>
            <View style={styles.metricCard}>
              <Clock size={20} stroke="#6366f1" />
              <View>
                <Text style={styles.metricLabel}>Total Duration</Text>
                <Text style={styles.metricValue}>{totalDuration} min</Text>
              </View>
            </View>
            <View style={styles.metricCard}>
              <Flame size={20} stroke="#f97316" />
              <View>
                <Text style={styles.metricLabel}>Calories Burned</Text>
                <Text style={styles.metricValue}>{totalCalories} cal</Text>
              </View>
            </View>
            <View style={styles.metricCard}>
              <Trophy size={20} stroke="#22c55e" />
              <View>
                <Text style={styles.metricLabel}>This Month</Text>
                <Text style={styles.metricValue}>{completionsThisMonth} sessions</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={() => setShowCompletionForm(true)}>
            <Text style={styles.primaryButtonText}>Log Completion</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Exercises</Text>
          <View style={styles.sectionActions}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => setViewMode(prev => (prev === 'list' ? 'grid' : 'list'))}
            >
              {viewMode === 'list' ? <LayoutGrid size={20} stroke="#64748b" /> : <List size={20} stroke="#64748b" />}
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton} onPress={() => setShowExerciseForm(true)}>
              <Text style={styles.secondaryButtonText}>Add Exercise</Text>
            </TouchableOpacity>
          </View>
        </View>

        {exercises.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No exercises yet. Add your first exercise to build this workout.</Text>
          </View>
        ) : viewMode === 'list' ? (
          <View style={styles.exerciseList}>
            {exercises.map(exercise => (
              <ExerciseCard key={exercise.id} exercise={exercise} onDelete={handleDeleteExercise} />
            ))}
          </View>
        ) : (
          <View style={styles.exerciseGrid}>
            {exercises.map(exercise => (
              <ExerciseCard key={exercise.id} exercise={exercise} onDelete={handleDeleteExercise} variant="grid" />
            ))}
          </View>
        )}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Completions</Text>
        </View>

        {completions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No completions logged yet. Tap "Log Completion" to track your progress.</Text>
          </View>
        ) : (
          <View style={styles.completionList}>
            {completions.map(completion => (
              <View key={completion.id} style={styles.completionCard}>
                <View style={styles.completionHeader}>
                  <Text style={styles.completionDate}>{formatDate(completion.completionDate)}</Text>
                  <Text style={styles.completionTime}>{formatTime(completion.completionDate)}</Text>
                </View>
                <View style={styles.completionMetrics}>
                  {completion.duration && (
                    <View style={styles.completionMetric}>
                      <Clock size={16} stroke="#6366f1" />
                      <Text style={styles.completionMetricText}>{completion.duration} min</Text>
                    </View>
                  )}
                  {completion.caloriesBurned && (
                    <View style={styles.completionMetric}>
                      <Flame size={16} stroke="#f97316" />
                      <Text style={styles.completionMetricText}>{completion.caloriesBurned} cal</Text>
                    </View>
                  )}
                </View>
                {completion.notes && <Text style={styles.completionNotes}>{completion.notes}</Text>}
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <ExerciseForm
        visible={showExerciseForm}
        onClose={() => setShowExerciseForm(false)}
        onSave={handleAddExercise}
      />

      <CompletionForm
        visible={showCompletionForm}
        onClose={() => setShowCompletionForm(false)}
        onSave={handleLogCompletion}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    fontSize: 16,
    color: '#94a3b8',
  },
  headerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1e293b',
  },
  description: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
  frequencyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#6366f1',
  },
  frequencyText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 12,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  metricCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 12,
  },
  metricLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  primaryButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
  },
  sectionActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  secondaryButton: {
    backgroundColor: '#eef2ff',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  secondaryButtonText: {
    color: '#6366f1',
    fontWeight: '600',
  },
  iconButton: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: '#e2e8f0',
  },
  exerciseList: {
    gap: 12,
  },
  exerciseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  emptyState: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
  },
  completionList: {
    gap: 12,
  },
  completionCard: {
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
  completionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  completionDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  completionTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  completionMetrics: {
    flexDirection: 'row',
    gap: 12,
  },
  completionMetric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  completionMetricText: {
    fontSize: 13,
    color: '#475569',
  },
  completionNotes: {
    fontSize: 13,
    color: '#64748b',
  },
});
