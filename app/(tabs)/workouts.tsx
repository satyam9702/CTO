import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Workout } from '../../src/types';
import { WorkoutRepository } from '../../src/repositories/WorkoutRepository';
import { WorkoutCard } from '../../src/components/workouts/WorkoutCard';
import { WorkoutForm } from '../../src/components/workouts/WorkoutForm';
import { Plus, LayoutGrid, List } from 'lucide-react-native';
import { router } from 'expo-router';

export default function WorkoutsScreen() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const workoutRepository = new WorkoutRepository();

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async () => {
    try {
      const data = await workoutRepository.getAll();
      setWorkouts(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load workouts');
    } finally {
      setLoading(false);
    }
  };

  const handleAddWorkout = () => {
    setEditingWorkout(null);
    setShowForm(true);
  };

  const handleSaveWorkout = async (data: {
    name: string;
    description: string;
    frequency: 'Daily' | 'Weekly' | 'Monthly';
    estimatedDuration?: number;
    estimatedCalories?: number;
  }) => {
    if (!data.name.trim()) {
      Alert.alert('Error', 'Please enter a workout name');
      return;
    }

    const now = new Date().toISOString();

    if (editingWorkout) {
      await workoutRepository.update(editingWorkout.id, {
        name: data.name,
        description: data.description,
        frequency: data.frequency,
        estimatedDuration: data.estimatedDuration,
        estimatedCalories: data.estimatedCalories,
        updatedAt: now,
      });
    } else {
      await workoutRepository.create({
        name: data.name,
        description: data.description,
        frequency: data.frequency,
        estimatedDuration: data.estimatedDuration ?? null,
        estimatedCalories: data.estimatedCalories ?? null,
        createdAt: now,
        updatedAt: now,
      });
    }

    setShowForm(false);
    setEditingWorkout(null);
    loadWorkouts();
  };

  const handleViewWorkout = (workout: Workout) => {
    router.push(`/workout/${workout.id}`);
  };

  const handleManageWorkout = (workout: Workout) => {
    Alert.alert(workout.name, 'Manage workout', [
      {
        text: 'Edit',
        onPress: () => {
          setEditingWorkout(workout);
          setShowForm(true);
        },
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await workoutRepository.delete(workout.id);
          loadWorkouts();
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Workouts</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setViewMode(prev => (prev === 'list' ? 'grid' : 'list'))}
          >
            {viewMode === 'list' ? (
              <LayoutGrid size={20} stroke="#6366f1" />
            ) : (
              <List size={20} stroke="#6366f1" />
            )}
          </TouchableOpacity>
          <TouchableOpacity style={styles.addButton} onPress={handleAddWorkout}>
            <Plus size={24} stroke="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>

      {viewMode === 'list' ? (
        <FlatList
          data={workouts}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <WorkoutCard workout={item} onPress={() => handleViewWorkout(item)} variant="list" />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {loading
                  ? 'Loading workouts...'
                  : 'No workouts yet. Create your first workout routine!'}
              </Text>
            </View>
          }
          contentContainerStyle={workouts.length === 0 ? styles.listEmpty : styles.list}
        />
      ) : (
        <FlatList
          data={workouts}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <WorkoutCard workout={item} onPress={() => handleViewWorkout(item)} variant="grid" />
          )}
          numColumns={2}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {loading
                  ? 'Loading workouts...'
                  : 'No workouts yet. Create your first workout routine!'}
              </Text>
            </View>
          }
          contentContainerStyle={workouts.length === 0 ? styles.listEmpty : styles.list}
        />
      )}

      {showForm && (
        <WorkoutForm
          workout={editingWorkout}
          onClose={() => {
            setShowForm(false);
            setEditingWorkout(null);
          }}
          onSave={handleSaveWorkout}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1e293b',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#eef2ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    width: 48,
    height: 48,
    backgroundColor: '#6366f1',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    paddingVertical: 8,
  },
  gridRow: {
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  listEmpty: {
    flexGrow: 1,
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
