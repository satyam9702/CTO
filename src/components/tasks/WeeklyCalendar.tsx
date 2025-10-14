import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Task } from '../../types';
import { getCurrentWeekDates, isSameDay } from '../../utils/dateHelpers';
import { priorityColors } from '../../utils/colors';

type WeeklyCalendarProps = {
  tasks: Task[];
};

export function WeeklyCalendar({ tasks }: WeeklyCalendarProps) {
  const weekDates = getCurrentWeekDates();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>This Week</Text>
      <View style={styles.weekRow}>
        {weekDates.map(date => {
          const dayTasks = tasks.filter(task => task.dueDate && isSameDay(task.dueDate, date));
          return (
            <View key={date.toISOString()} style={styles.dayColumn}>
              <Text style={styles.dayLabel}>{date.toLocaleDateString('en-US', { weekday: 'short' })}</Text>
              <Text style={styles.dateLabel}>{date.getDate()}</Text>
              <View style={styles.tasksContainer}>
                {dayTasks.slice(0, 3).map(task => (
                  <View key={task.id} style={[styles.taskDot, { backgroundColor: priorityColors[task.priority] }]} />
                ))}
                {dayTasks.length > 3 && (
                  <Text style={styles.moreText}>+{dayTasks.length - 3}</Text>
                )}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayColumn: {
    alignItems: 'center',
    gap: 6,
  },
  dayLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  dateLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  tasksContainer: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 16,
  },
  taskDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  moreText: {
    fontSize: 10,
    color: '#94a3b8',
  },
});
