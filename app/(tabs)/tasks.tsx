import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Modal,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DateTimePickerAndroid, DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Task, TaskPriority, TaskStatus } from '../../src/types';
import { TaskRepository } from '../../src/repositories/TaskRepository';
import { TaskItem } from '../../src/components/tasks/TaskItem';
import { TaskFilters } from '../../src/components/tasks/TaskFilters';
import { WeeklyCalendar } from '../../src/components/tasks/WeeklyCalendar';
import { formatDate, formatTime } from '../../src/utils/dateHelpers';
import { CalendarClock, X } from 'lucide-react-native';

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filterStatus, setFilterStatus] = useState<TaskStatus | undefined>();
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'Medium' as TaskPriority,
    category: '',
    dueDate: '',
  });

  const taskRepository = new TaskRepository();

  useEffect(() => {
    loadTasks();
  }, [filterStatus]);

  const loadTasks = async () => {
    try {
      const data = await taskRepository.getAll(filterStatus);
      setTasks(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleTask = async (task: Task) => {
    const newStatus: TaskStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    await taskRepository.update(task.id, { status: newStatus });
    loadTasks();
  };

  const handleDeleteTask = async (id: number) => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await taskRepository.delete(id);
          loadTasks();
        },
      },
    ]);
  };

  const handleAddTask = async () => {
    if (!newTask.title.trim()) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }

    const now = new Date().toISOString();
    await taskRepository.create({
      title: newTask.title,
      description: newTask.description || null,
      priority: newTask.priority,
      category: newTask.category || null,
      status: 'Pending',
      dueDate: newTask.dueDate || null,
      timeAssignment: null,
      createdAt: now,
      updatedAt: now,
    });

    setNewTask({
      title: '',
      description: '',
      priority: 'Medium',
      category: '',
      dueDate: '',
    });
    setModalVisible(false);
    loadTasks();
  };

  const showDatePicker = () => {
    const initialDate = newTask.dueDate ? new Date(newTask.dueDate) : new Date();

    DateTimePickerAndroid.open({
      value: initialDate,
      onChange: (event: DateTimePickerEvent, selectedDate?: Date) => {
        if (event.type !== 'set' || !selectedDate) {
          return;
        }

        DateTimePickerAndroid.open({
          value: selectedDate,
          mode: 'time',
          is24Hour: true,
          onChange: (timeEvent: DateTimePickerEvent, selectedTime?: Date) => {
            if (timeEvent.type !== 'set' || !selectedTime) {
              return;
            }

            const scheduled = new Date(selectedDate);
            scheduled.setHours(selectedTime.getHours());
            scheduled.setMinutes(selectedTime.getMinutes());
            scheduled.setSeconds(0);
            scheduled.setMilliseconds(0);

            setNewTask({ ...newTask, dueDate: scheduled.toISOString() });
          },
        });
      },
      mode: 'date',
      is24Hour: true,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <TaskFilters
        status={filterStatus}
        onStatusChange={setFilterStatus}
        onAddTask={() => setModalVisible(true)}
      />

      <WeeklyCalendar tasks={tasks} />

      <FlatList
        data={tasks}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={handleToggleTask} onDelete={handleDeleteTask} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {loading ? 'Loading tasks...' : 'No tasks found. Add a new task to get started!'}
            </Text>
          </View>
        }
        contentContainerStyle={tasks.length === 0 ? styles.listEmpty : styles.list}
      />

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Task</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} stroke="#64748b" />
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Task title *"
              value={newTask.title}
              onChangeText={text => setNewTask({ ...newTask, title: text })}
            />

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Description"
              value={newTask.description}
              onChangeText={text => setNewTask({ ...newTask, description: text })}
              multiline
              numberOfLines={3}
            />

            <TextInput
              style={styles.input}
              placeholder="Category"
              value={newTask.category}
              onChangeText={text => setNewTask({ ...newTask, category: text })}
            />

            <View style={styles.dateRow}>
              <TouchableOpacity
                style={[styles.input, styles.dateButton]}
                onPress={showDatePicker}
              >
                <CalendarClock size={20} stroke="#64748b" />
                <Text style={[styles.dateButtonText, newTask.dueDate && styles.dateButtonTextActive]}>
                  {newTask.dueDate
                    ? `${formatDate(newTask.dueDate)} · ${formatTime(newTask.dueDate)}`
                    : 'Set due date & time'}
                </Text>
              </TouchableOpacity>
              {newTask.dueDate && (
                <TouchableOpacity style={styles.clearDateButton} onPress={() => setNewTask({ ...newTask, dueDate: '' })}>
                  <Text style={styles.clearDateText}>Clear</Text>
                </TouchableOpacity>
              )}
            </View>

            <Text style={styles.label}>Priority</Text>
            <View style={styles.priorityButtons}>
              {(['High', 'Medium', 'Low'] as TaskPriority[]).map(priority => (
                <TouchableOpacity
                  key={priority}
                  style={[
                    styles.priorityButton,
                    newTask.priority === priority && styles.priorityButtonActive,
                  ]}
                  onPress={() => setNewTask({ ...newTask, priority })}
                >
                  <Text
                    style={[
                      styles.priorityButtonText,
                      newTask.priority === priority && styles.priorityButtonTextActive,
                    ]}
                  >
                    {priority}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.submitButton} onPress={handleAddTask}>
              <Text style={styles.submitButtonText}>Add Task</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    minHeight: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    fontSize: 16,
    color: '#1e293b',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 8,
    marginTop: 4,
  },
  priorityButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    alignItems: 'center',
  },
  priorityButtonActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  priorityButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#475569',
  },
  priorityButtonTextActive: {
    color: '#ffffff',
  },
  submitButton: {
    backgroundColor: '#6366f1',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  dateRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  dateButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  dateButtonText: {
    fontSize: 15,
    color: '#94a3b8',
  },
  dateButtonTextActive: {
    color: '#1e293b',
  },
  clearDateButton: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
  },
  clearDateText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
});
