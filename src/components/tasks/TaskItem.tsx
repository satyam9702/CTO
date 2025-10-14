import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../../types';
import { priorityColors } from '../../utils/colors';
import { formatDate } from '../../utils/dateHelpers';
import { CheckCircle, Circle, Clock, Tag, Trash2 } from 'lucide-react-native';

type TaskItemProps = {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: number) => void;
};

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const priorityColor = priorityColors[task.priority];
  const isCompleted = task.status === 'Completed';

  return (
    <TouchableOpacity
      style={[styles.container, isCompleted && styles.completed]}
      onPress={() => onToggle(task)}
      activeOpacity={0.7}
    >
      <View style={[styles.priorityIndicator, { backgroundColor: priorityColor }]} />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconAndTitle}>
            {isCompleted ? (
              <CheckCircle size={20} stroke="#22c55e" fill="#22c55e" />
            ) : (
              <Circle size={20} stroke="#94a3b8" />
            )}
            <Text style={[styles.title, isCompleted && styles.completedText]}>
              {task.title}
            </Text>
          </View>
          <TouchableOpacity onPress={() => onDelete(task.id)} style={styles.deleteButton}>
            <Trash2 size={18} stroke="#ef4444" />
          </TouchableOpacity>
        </View>

        {task.description && (
          <Text style={styles.description} numberOfLines={2}>
            {task.description}
          </Text>
        )}

        <View style={styles.footer}>
          {task.category && (
            <View style={styles.tag}>
              <Tag size={12} stroke="#6366f1" />
              <Text style={styles.tagText}>{task.category}</Text>
            </View>
          )}
          
          {task.dueDate && (
            <View style={styles.tag}>
              <Clock size={12} stroke="#f59e0b" />
              <Text style={styles.tagText}>{formatDate(task.dueDate)}</Text>
            </View>
          )}

          <View style={[styles.priorityBadge, { backgroundColor: priorityColor }]}>
            <Text style={styles.priorityText}>{task.priority}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginVertical: 6,
    marginHorizontal: 16,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  completed: {
    opacity: 0.6,
  },
  priorityIndicator: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconAndTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#94a3b8',
  },
  deleteButton: {
    padding: 4,
  },
  description: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#f1f5f9',
    borderRadius: 6,
  },
  tagText: {
    fontSize: 12,
    color: '#64748b',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  priorityText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
});
