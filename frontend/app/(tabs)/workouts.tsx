import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { workoutAPI } from '../../src/services/api';
import { Workout } from '../../src/types';
import { useAuth } from '../../src/contexts/AuthContext';
import { useLanguage } from '../../src/contexts/LanguageContext';

const FOCUS_AREAS_CONFIG = [
  { id: 'full_body', key: 'fullBody', icon: 'body', color: '#FF6B35' },
  { id: 'upper_body', key: 'upperBody', icon: 'fitness', color: '#4CAF50' },
  { id: 'lower_body', key: 'lowerBody', icon: 'walk', color: '#2196F3' },
  { id: 'core', key: 'core', icon: 'ellipse', color: '#FFD700' },
  { id: 'cardio', key: 'cardio', icon: 'heart', color: '#E91E63' },
];

export default function WorkoutsScreen() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  const [recentWorkouts, setRecentWorkouts] = useState<Workout[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadWorkouts = async () => {
    try {
      const workouts = await workoutAPI.getAll(10);
      setRecentWorkouts(workouts);
    } catch (error) {
      console.error('Failed to load workouts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    loadWorkouts();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadWorkouts();
    setRefreshing(false);
  }, []);

  const generateWorkout = async (focusArea?: string) => {
    setIsGenerating(true);
    try {
      const workout = await workoutAPI.generate(focusArea);
      router.push(`/workout/${workout.id}`);
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Failed to generate workout';
      if (message.includes('Premium')) {
        Alert.alert(
          'Premium Required',
          'You\'ve reached your free workout limit. Upgrade to Premium for unlimited AI workouts!',
          [
            { text: 'Later', style: 'cancel' },
            { text: 'Upgrade', onPress: () => router.push('/premium') },
          ]
        );
      } else {
        Alert.alert('Error', message);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF6B35" />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{t.workouts}</Text>
          <Text style={styles.subtitle}>{t.aiPoweredPlans}</Text>
        </View>

        {/* Generate Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.generateWorkout}</Text>
          <Text style={styles.sectionSubtitle}>{t.chooseFocusArea}</Text>
          
          <View style={styles.focusGrid}>
            {FOCUS_AREAS_CONFIG.map((area) => (
              <TouchableOpacity
                key={area.id}
                style={[styles.focusCard, { borderColor: area.color }]}
                onPress={() => generateWorkout(area.id)}
                disabled={isGenerating}
              >
                <View style={[styles.focusIcon, { backgroundColor: `${area.color}20` }]}>
                  <Ionicons name={area.icon as any} size={28} color={area.color} />
                </View>
                <Text style={styles.focusLabel}>{(t as any)[area.key] || area.key}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Quick Generate */}
          <TouchableOpacity
            style={[styles.quickGenerateBtn, isGenerating && styles.btnDisabled]}
            onPress={() => generateWorkout()}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <>
                <Ionicons name="flash" size={24} color="#FFF" />
                <Text style={styles.quickGenerateText}>{t.quickGenerate}</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Recent Workouts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.recentWorkouts}</Text>
          
          {isLoading ? (
            <ActivityIndicator color="#FF6B35" style={{ marginTop: 20 }} />
          ) : recentWorkouts.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="barbell-outline" size={48} color="#333" />
              <Text style={styles.emptyText}>{t.noWorkoutsYet}</Text>
              <Text style={styles.emptySubtext}>{t.generateFirstWorkout}</Text>
            </View>
          ) : (
            recentWorkouts.map((workout) => (
              <TouchableOpacity
                key={workout.id}
                style={styles.workoutCard}
                onPress={() => router.push(`/workout/${workout.id}`)}
              >
                <View style={styles.workoutInfo}>
                  <Text style={styles.workoutName}>{workout.name}</Text>
                  <View style={styles.workoutMeta}>
                    <View style={styles.metaItem}>
                      <Ionicons name="time-outline" size={14} color="#888" />
                      <Text style={styles.metaText}>{workout.total_duration} min</Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Ionicons name="fitness-outline" size={14} color="#888" />
                      <Text style={styles.metaText}>{workout.exercises.length} {t.exercises}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.workoutStatus}>
                  {workout.completed ? (
                    <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                  ) : (
                    <Ionicons name="chevron-forward" size={24} color="#888" />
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 16,
  },
  focusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  focusCard: {
    width: '31%',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  focusIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  focusLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFF',
    textAlign: 'center',
  },
  quickGenerateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    borderRadius: 16,
    padding: 18,
    marginTop: 16,
    gap: 8,
  },
  btnDisabled: {
    opacity: 0.7,
  },
  quickGenerateText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  workoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 6,
  },
  workoutMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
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
