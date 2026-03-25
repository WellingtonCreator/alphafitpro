import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { workoutAPI } from '../../src/services/api';
import { Workout } from '../../src/types';
import { useLanguage } from '../../src/contexts/LanguageContext';

export default function WorkoutDetailScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCompleting, setIsCompleting] = useState(false);

  useEffect(() => {
    loadWorkout();
  }, [id]);

  const loadWorkout = async () => {
    try {
      const workouts = await workoutAPI.getAll(50);
      const found = workouts.find((w) => w.id === id);
      setWorkout(found || null);
    } catch (error) {
      console.error('Failed to load workout:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleComplete = async () => {
    if (!workout) return;
    setIsCompleting(true);
    try {
      const result = await workoutAPI.complete(workout.id);
      Alert.alert(
        t.workoutComplete,
        `${t.greatJob} ${t.streakNow} ${result.streak}!`,
        [{ text: t.awesome, onPress: () => router.back() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to complete workout');
    } finally {
      setIsCompleting(false);
    }
  };

  const startExercise = (exerciseIndex: number) => {
    if (workout) {
      router.push(`/exercise/${workout.id}?index=${exerciseIndex}`);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B35" />
        </View>
      </SafeAreaView>
    );
  }

  if (!workout) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Workout not found</Text>
          <TouchableOpacity style={styles.backBtnError} onPress={() => router.back()}>
            <Text style={styles.backBtnText}>Go Back</Text>
          </TouchableOpacity>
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
            <Text style={styles.workoutName}>{workout.name}</Text>
            <Text style={styles.workoutDesc}>{workout.description}</Text>
          </View>
        </View>

        {/* Meta Info */}
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={20} color="#FF6B35" />
            <Text style={styles.metaText}>{workout.total_duration} min</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="fitness-outline" size={20} color="#4CAF50" />
            <Text style={styles.metaText}>{workout.exercises.length} {t.exercises}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="speedometer-outline" size={20} color="#2196F3" />
            <Text style={styles.metaText}>{workout.difficulty}</Text>
          </View>
        </View>

        {/* Exercises List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.exercises}</Text>
          {workout.exercises.map((exercise, index) => (
            <TouchableOpacity
              key={exercise.id}
              style={styles.exerciseCard}
              onPress={() => startExercise(index)}
            >
              <View style={styles.exerciseNumber}>
                <Text style={styles.exerciseNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <View style={styles.exerciseMeta}>
                  {exercise.sets && exercise.reps && (
                    <Text style={styles.exerciseMetaText}>
                      {exercise.sets} × {exercise.reps} reps
                    </Text>
                  )}
                  {exercise.duration_seconds && !exercise.reps && (
                    <Text style={styles.exerciseMetaText}>
                      {exercise.duration_seconds}s
                    </Text>
                  )}
                  <Text style={styles.exerciseMetaText}>• {exercise.muscle_group}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#444" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Complete Button */}
        {!workout.completed && (
          <TouchableOpacity
            style={[styles.completeBtn, isCompleting && styles.completeBtnDisabled]}
            onPress={handleComplete}
            disabled={isCompleting}
          >
            {isCompleting ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <>
                <Ionicons name="checkmark-circle" size={24} color="#FFF" />
                <Text style={styles.completeBtnText}>{t.markAsComplete}</Text>
              </>
            )}
          </TouchableOpacity>
        )}

        {workout.completed && (
          <View style={styles.completedBadge}>
            <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
            <Text style={styles.completedText}>{t.workoutCompleted}</Text>
          </View>
        )}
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#888',
    marginBottom: 16,
  },
  backBtnError: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backBtnText: {
    color: '#FFF',
    fontWeight: '600',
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
    alignItems: 'flex-start',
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
    flex: 1,
    marginLeft: 16,
  },
  workoutName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
  },
  workoutDesc: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    justifyContent: 'space-around',
  },
  metaItem: {
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: '#FFF',
    fontWeight: '600',
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 16,
  },
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 8,
  },
  exerciseNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseNumberText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  exerciseInfo: {
    flex: 1,
    marginLeft: 12,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  exerciseMeta: {
    flexDirection: 'row',
    marginTop: 4,
    gap: 4,
  },
  exerciseMetaText: {
    fontSize: 13,
    color: '#888',
  },
  completeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    borderRadius: 16,
    padding: 18,
    marginTop: 24,
    gap: 8,
  },
  completeBtnDisabled: {
    opacity: 0.7,
  },
  completeBtnText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
    borderRadius: 16,
    padding: 18,
    marginTop: 24,
    gap: 8,
  },
  completedText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4CAF50',
  },
});
