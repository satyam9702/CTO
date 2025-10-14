import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckCircle2, NotebookPen, Flame, Dumbbell, CalendarDays } from 'lucide-react-native';
import { StatisticsRepository, ProductivitySnapshot } from '../../src/repositories/StatisticsRepository';
import { DonutChart } from '../../src/components/statistics/DonutChart';
import { StatCard } from '../../src/components/statistics/StatCard';

export default function DashboardScreen() {
  const [snapshot, setSnapshot] = useState<ProductivitySnapshot | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const statisticsRepository = new StatisticsRepository();

  const loadSnapshot = async () => {
    const data = await statisticsRepository.getSnapshot();
    setSnapshot(data);
  };

  useEffect(() => {
    loadSnapshot();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSnapshot();
    setRefreshing(false);
  };

  if (!snapshot) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading analytics...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Text style={styles.header}>Productivity Insights</Text>

        <View style={styles.statsGrid}>
          <StatCard
            title="Completion Rate"
            value={`${snapshot.completionRate}%`}
            subtitle={`${snapshot.completedTasks} completed / ${snapshot.totalTasks} total`}
            icon={CheckCircle2}
            iconColor="#22c55e"
          />
          <StatCard
            title="Notes"
            value={snapshot.notesCount}
            subtitle={`${snapshot.pinnedNotes} pinned notes`}
            icon={NotebookPen}
            iconColor="#6366f1"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Task Priority Breakdown</Text>
          <DonutChart
            high={snapshot.priorityBreakdown.High}
            medium={snapshot.priorityBreakdown.Medium}
            low={snapshot.priorityBreakdown.Low}
          />
        </View>

        <View style={styles.statsGrid}>
          <StatCard
            title="Active Habits"
            value={snapshot.activeHabits}
            subtitle={`Monthly completion ${snapshot.habitCompletionRate}%`}
            icon={Flame}
            iconColor="#f97316"
          />
          <StatCard
            title="Workouts"
            value={snapshot.totalWorkouts}
            subtitle={`${snapshot.workoutsCompletedThisMonth} completed this month`}
            icon={Dumbbell}
            iconColor="#0ea5e9"
          />
        </View>

        <View style={styles.highlightCard}>
          <CalendarDays size={28} stroke="#6366f1" />
          <View style={styles.highlightContent}>
            <Text style={styles.highlightTitle}>Stay Consistent</Text>
            <Text style={styles.highlightText}>
              Completing habits daily increases your streaks and overall productivity. Keep up the momentum!
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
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
  header: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1e293b',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
  highlightCard: {
    flexDirection: 'row',
    backgroundColor: '#eef2ff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    gap: 12,
  },
  highlightContent: {
    flex: 1,
    gap: 4,
  },
  highlightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#312e81',
  },
  highlightText: {
    fontSize: 14,
    color: '#4338ca',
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
});
