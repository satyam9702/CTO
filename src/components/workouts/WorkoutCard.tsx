import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Workout } from '../../types';
import { Dumbbell, Clock, Flame, ChevronRight } from 'lucide-react-native';

type WorkoutCardProps = {
  workout: Workout;
  onPress: () => void;
  variant?: 'list' | 'grid';
};

const frequencyColors: Record<string, string> = {
  Daily: '#22c55e',
  Weekly: '#f59e0b',
  Monthly: '#0ea5e9',
};

export function WorkoutCard({ workout, onPress, variant = 'list' }: WorkoutCardProps) {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        variant === 'list' ? styles.listContainer : styles.gridContainer,
      ]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.iconContainer}>
        <Dumbbell size={28} stroke="#6366f1" />
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {workout.name}
        </Text>
        {workout.description && (
          <Text style={styles.description} numberOfLines={variant === 'grid' ? 3 : 2}>
            {workout.description}
          </Text>
        )}

        <View style={styles.footer}>
          <View style={[styles.frequencyBadge, { backgroundColor: frequencyColors[workout.frequency] }]}>
            <Text style={styles.frequencyText}>{workout.frequency}</Text>
          </View>

          {workout.estimatedDuration && (
            <View style={styles.metric}>
              <Clock size={14} stroke="#64748b" />
              <Text style={styles.metricText}>{workout.estimatedDuration} min</Text>
            </View>
          )}

          {workout.estimatedCalories && (
            <View style={styles.metric}>
              <Flame size={14} stroke="#f97316" />
              <Text style={styles.metricText}>{workout.estimatedCalories} cal</Text>
            </View>
          )}
        </View>
      </View>

      <ChevronRight size={24} stroke="#94a3b8" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  listContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 6,
  },
  gridContainer: {
    flexDirection: 'column',
    alignItems: 'stretch',
    flex: 1,
    margin: 6,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#eef2ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    gap: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
  description: {
    fontSize: 14,
    color: '#64748b',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  frequencyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  frequencyText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metricText: {
    fontSize: 12,
    color: '#64748b',
  },
});
