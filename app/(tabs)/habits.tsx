import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Alert, Modal, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Habit, HabitCompletion } from '../../src/types';
import { HabitRepository } from '../../src/repositories/HabitRepository';
import { HabitCard } from '../../src/components/habits/HabitCard';
import { MonthlyCalendar } from '../../src/components/habits/MonthlyCalendar';
import { HabitForm } from '../../src/components/habits/HabitForm';
import { Plus, X } from 'lucide-react-native';
import { formatDateISO } from '../../src/utils/dateHelpers';

export default function HabitsScreen() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [completionsByHabit, setCompletionsByHabit] = useState<Record<number, HabitCompletion[]>>({});
  const [calendarCompletions, setCalendarCompletions] = useState<HabitCompletion[]>([]);
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [loading, setLoading] = useState(true);

  const habitRepository = new HabitRepository();

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const data = await habitRepository.getAll();
      setHabits(data);
      await loadAllCompletions(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load habits');
    } finally {
      setLoading(false);
    }
  };

  const loadAllCompletions = async (habitList: Habit[]) => {
    const today = new Date();
    const monthStart = formatDateISO(new Date(today.getFullYear(), today.getMonth(), 1));
    const monthEnd = formatDateISO(new Date(today.getFullYear(), today.getMonth() + 1, 0));
    
    const completionsMap: Record<number, HabitCompletion[]> = {};
    for (const habit of habitList) {
      const data = await habitRepository.getCompletionsForHabit(habit.id, monthStart, monthEnd);
      completionsMap[habit.id] = data;
    }
    setCompletionsByHabit(completionsMap);
  };

  const loadCalendarCompletions = async (habit: Habit) => {
    const monthStart = formatDateISO(new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1));
    const monthEnd = formatDateISO(
      new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 0)
    );
    const data = await habitRepository.getCompletionsForHabit(habit.id, monthStart, monthEnd);
    setCalendarCompletions(data);
  };

  const handleViewHabit = (habit: Habit) => {
    setSelectedHabit(habit);
    setShowCalendar(true);
    loadCalendarCompletions(habit);
  };

  const handleAddHabit = () => {
    setEditingHabit(null);
    setShowForm(true);
  };

  const handleEditHabit = (habit: Habit) => {
    setEditingHabit(habit);
    setShowForm(true);
  };

  const handleDeleteHabit = (habit: Habit) => {
    Alert.alert('Delete Habit', 'Are you sure you want to delete this habit?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await habitRepository.delete(habit.id);
          loadHabits();
        },
      },
    ]);
  };

  const handleSaveHabit = async (data: { name: string; description: string; color: string }) => {
    if (!data.name.trim()) {
      Alert.alert('Error', 'Please enter a habit name');
      return;
    }

    if (editingHabit) {
      await habitRepository.update(editingHabit.id, data);
    } else {
      await habitRepository.create({
        ...data,
        createdAt: new Date().toISOString(),
      });
    }

    setShowForm(false);
    setEditingHabit(null);
    loadHabits();
  };

  const handleToggleCompletion = async (date: string) => {
    if (selectedHabit) {
      await habitRepository.toggleCompletion(selectedHabit.id, date);
      loadCalendarCompletions(selectedHabit);
      loadHabits();
    }
  };

  const handleMonthChange = (direction: 'prev' | 'next') => {
    const newDate = new Date(calendarDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCalendarDate(newDate);
    if (selectedHabit) {
      setTimeout(() => loadCalendarCompletions(selectedHabit), 0);
    }
  };

  const calculateStreak = (habit: Habit): number => {
    const habitCompletions = completionsByHabit[habit.id] || [];
    const today = new Date();
    let streak = 0;
    let currentDate = new Date(today);

    while (true) {
      const dateStr = formatDateISO(currentDate);
      const hasCompletion = habitCompletions.some(c => c.completionDate === dateStr);
      
      if (!hasCompletion) break;
      
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    }

    return streak;
  };

  const calculateMonthlyRate = (habit: Habit): number => {
    const habitCompletions = completionsByHabit[habit.id] || [];
    const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const monthCompletions = habitCompletions.filter(
      c => new Date(c.completionDate) >= monthStart
    );
    return Math.round((monthCompletions.length / new Date().getDate()) * 100);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Habits</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddHabit}>
          <Plus size={24} stroke="#ffffff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={habits}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <HabitCard
            habit={item}
            streak={calculateStreak(item)}
            completionRate={calculateMonthlyRate(item)}
            onPress={() => handleViewHabit(item)}
            onEdit={() => handleEditHabit(item)}
            onDelete={() => handleDeleteHabit(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {loading ? 'Loading habits...' : 'No habits yet. Start building better habits today!'}
            </Text>
          </View>
        }
        contentContainerStyle={habits.length === 0 ? styles.listEmpty : styles.list}
      />

      {showForm && (
        <HabitForm
          habit={editingHabit}
          onClose={() => {
            setShowForm(false);
            setEditingHabit(null);
          }}
          onSave={handleSaveHabit}
        />
      )}

      <Modal visible={showCalendar} animationType="slide" onRequestClose={() => setShowCalendar(false)}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{selectedHabit?.name}</Text>
            <TouchableOpacity onPress={() => setShowCalendar(false)}>
              <X size={24} stroke="#64748b" />
            </TouchableOpacity>
          </View>
          <MonthlyCalendar
            year={calendarDate.getFullYear()}
            month={calendarDate.getMonth()}
            completions={calendarCompletions}
            onToggleDay={handleToggleCompletion}
            onMonthChange={handleMonthChange}
            habitColor={selectedHabit?.color ?? '#22c55e'}
          />
        </SafeAreaView>
      </Modal>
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
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
  },
});
