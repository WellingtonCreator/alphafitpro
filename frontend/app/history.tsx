import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { workoutAPI } from '../src/services/api';
import { Workout } from '../src/types';
import { format } from 'date-fns';
import { useLanguage } from '../src/contexts/LanguageContext';

export default function HistoryScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async () => {
    try {
      const data = await workoutAPI.getAll(50);
      setWorkouts(data);
    } catch (error) {
      console.error('Failed to load workouts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const completedWorkouts = workouts.filter((w) => w.completed);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B35" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.title}>{t.workoutHistoryTitle}</Text>
            <Text style={styles.subtitle}>
              {completedWorkouts.length} {t.workoutsCompleted}
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
            <Text style={styles.statNumber}>{completedWorkouts.length}</Text>
            <Text style={styles.statLabel}>{t.completed}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="list" size={24} color="#2196F3" />
            <Text style={styles.statNumber}>{workouts.length}</Text>
            <Text style={styles.statLabel}>{t.total}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="time" size={24} color="#FF6B35" />
            <Text style={styles.statNumber}>
              {workouts.reduce((sum, w) => sum + (w.completed ? w.total_duration : 0), 0)}
            </Text>
            <Text style={styles.statLabel}>{t.min}</Text>
          </View>
        </View>

        {/* Workouts List */}
        <View style={styles.workoutsList}>
          <Text style={styles.sectionTitle}>{t.allWorkouts}</Text>
          {workouts.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="barbell-outline" size={48} color="#333" />
              <Text style={styles.emptyText}>{t.noWorkoutsYet}</Text>
              <Text style={styles.emptySubtext}>{t.generateFirstWorkout}</Text>
            </View>
          ) : (
            workouts.map((workout) => (
              <TouchableOpacity
                key={workout.id}
                style={styles.workoutCard}
                onPress={() => router.push(`/workout/${workout.id}`)}
              >
                <View style={styles.workoutDate}>
                  <Text style={styles.dateDay}>
                    {format(new Date(workout.generated_at), 'dd')}
                  </Text>
                  <Text style={styles.dateMonth}>
                    {format(new Date(workout.generated_at), 'MMM')}
                  </Text>
                </View>
                <View style={styles.workoutInfo}>
                  <Text style={styles.workoutName}>{workout.name}</Text>
                  <View style={styles.workoutMeta}>
                    <Text style={styles.metaText}>{workout.total_duration} min</Text>
                    <Text style={styles.metaText}>•</Text>
                    <Text style={styles.metaText}>{workout.exercises.length} {t.exercises}</Text>
                    <Text style={styles.metaText}>•</Text>
                    <Text style={styles.metaText}>{workout.difficulty}</Text>
                  </View>
                </View>
                <View style={styles.workoutStatus}>
                  {workout.completed ? (
                    <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                  ) : (
                    <Ionicons name="ellipse-outline" size={24} color="#444" />
                  )}
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    marginLeft: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  workoutsList: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 16,
  },
  workoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  workoutDate: {
    width: 48,
    alignItems: 'center',
  },
  dateDay: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  dateMonth: {
    fontSize: 12,
    color: '#888',
  },
  workoutInfo: {
    flex: 1,
    marginLeft: 16,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  workoutMeta: {
    flexDirection: 'row',
    marginTop: 4,
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    color: '#888',
  },
  workoutStatus: {
    marginLeft: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
});
