import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { HabitCompletion } from '../../types';
import { getDaysInMonth, getFirstDayOfMonth, formatDateISO, getMonthName } from '../../utils/dateHelpers';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';

type MonthlyCalendarProps = {
  year: number;
  month: number;
  completions: HabitCompletion[];
  onToggleDay: (date: string) => void;
  onMonthChange: (direction: 'prev' | 'next') => void;
  habitColor: string;
};

export function MonthlyCalendar({
  year,
  month,
  completions,
  onToggleDay,
  onMonthChange,
  habitColor,
}: MonthlyCalendarProps) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const today = new Date();

  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const isDateCompleted = (day: number) => {
    const date = formatDateISO(new Date(year, month, day));
    return completions.some(c => c.completionDate === date);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onMonthChange('prev')} style={styles.navButton}>
          <ChevronLeft size={24} stroke="#6366f1" />
        </TouchableOpacity>
        <Text style={styles.monthTitle}>
          {getMonthName(month)} {year}
        </Text>
        <TouchableOpacity onPress={() => onMonthChange('next')} style={styles.navButton}>
          <ChevronRight size={24} stroke="#6366f1" />
        </TouchableOpacity>
      </View>

      <View style={styles.weekDays}>
        {days.map(day => (
          <Text key={day} style={styles.weekDay}>
            {day}
          </Text>
        ))}
      </View>

      <View style={styles.calendarGrid}>
        {Array.from({ length: firstDay }, (_, i) => (
          <View key={`empty-${i}`} style={styles.emptyDay} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const date = new Date(year, month, day);
          const completed = isDateCompleted(day);
          const isToday =
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear();

          return (
            <TouchableOpacity
              key={day}
              style={[
                styles.day,
                completed && [styles.completedDay, { backgroundColor: habitColor }],
                isToday && styles.todayBorder,
              ]}
              onPress={() => onToggleDay(formatDateISO(date))}
            >
              <Text style={[styles.dayText, completed && styles.completedDayText]}>{day}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
  navButton: {
    padding: 4,
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  weekDay: {
    width: 40,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  emptyDay: {
    width: 40,
    height: 40,
  },
  day: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
  },
  completedDay: {
    backgroundColor: '#22c55e',
  },
  todayBorder: {
    borderWidth: 2,
    borderColor: '#6366f1',
  },
  dayText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#475569',
  },
  completedDayText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
