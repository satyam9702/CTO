import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Habit } from '../../types';
import { Flame, Pencil, Trash2 } from 'lucide-react-native';
import { formatDate } from '../../utils/dateHelpers';

type HabitCardProps = {
  habit: Habit;
  streak: number;
  completionRate: number;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export function HabitCard({ habit, streak, completionRate, onPress, onEdit, onDelete }: HabitCardProps) {
  return (
    <TouchableOpacity style={[styles.container, { borderLeftColor: habit.color }]} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={[styles.icon, { backgroundColor: `${habit.color}20` }] }>
            <Flame size={20} stroke={habit.color} />
          </View>
          <View>
            <Text style={styles.title}>{habit.name}</Text>
            {habit.description && <Text style={styles.subtitle}>{habit.description}</Text>}
          </View>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity onPress={onEdit} style={styles.actionButton}>
            <Pencil size={18} stroke="#6366f1" />
          </TouchableOpacity>
          <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
            <Trash2 size={18} stroke="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{streak} days</Text>
          <Text style={styles.metricLabel}>Current Streak</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{completionRate}%</Text>
          <Text style={styles.metricLabel}>Monthly Progress</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{formatDate(habit.createdAt)}</Text>
          <Text style={styles.metricLabel}>Started</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderLeftWidth: 4,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    alignItems: 'flex-start',
    gap: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  metricLabel: {
    fontSize: 12,
    color: '#94a3b8',
    textTransform: 'uppercase',
  },
});
