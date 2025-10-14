import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { TaskPriority, TaskStatus } from '../../types';
import { priorityColors, statusColors } from '../../utils/colors';

type TaskFiltersProps = {
  status: TaskStatus | undefined;
  onStatusChange: (status: TaskStatus | undefined) => void;
  onAddTask: () => void;
};

const statusOptions: (TaskStatus | 'All')[] = ['All', 'Pending', 'Completed'];

export function TaskFilters({ status, onStatusChange, onAddTask }: TaskFiltersProps) {
  return (
    <View style={styles.container}>
      <View style={styles.filtersRow}>
        {statusOptions.map(option => {
          const isActive = (status === undefined && option === 'All') || status === option;
          return (
            <TouchableOpacity
              key={option}
              style={[styles.filterButton, isActive && styles.filterButtonActive]}
              onPress={() => onStatusChange(option === 'All' ? undefined : option)}
            >
              <Text
                style={[styles.filterText, isActive && styles.filterTextActive]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.priorityLegend}>
        {(Object.keys(priorityColors) as TaskPriority[]).map(priority => (
          <View key={priority} style={styles.priorityItem}>
            <View style={[styles.priorityDot, { backgroundColor: priorityColors[priority] }]} />
            <Text style={styles.priorityText}>{priority}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.addButton} onPress={onAddTask}>
        <Text style={styles.addButtonText}>+ Add Task</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    backgroundColor: '#f8fafc',
  },
  filtersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#cbd5f5',
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#475569',
  },
  filterTextActive: {
    color: '#ffffff',
    fontWeight: '600',
  },
  priorityLegend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  priorityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priorityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  priorityText: {
    fontSize: 12,
    color: '#475569',
  },
  addButton: {
    paddingVertical: 12,
    backgroundColor: '#6366f1',
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
});
