import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';
import { useLanguage } from '../../src/contexts/LanguageContext';
import { statsAPI, workoutAPI, achievementAPI } from '../../src/services/api';
import { DashboardStats, Workout, Achievement } from '../../src/types';
import PremiumBanner from '../../src/components/PremiumBanner';

export default function HomeScreen() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [todayWorkout, setTodayWorkout] = useState<Workout | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [statsData, workoutData, achievementsData] = await Promise.all([
        statsAPI.getDashboard(),
        workoutAPI.getToday(),
        achievementAPI.getAll(),
      ]);
      setStats(statsData);
      setTodayWorkout(workoutData);
      setAchievements(achievementsData);
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, []);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B35" />
        </View>
      </SafeAreaView>
    );
  }

  const unlockedAchievements = achievements.filter((a) => a.unlocked);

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
          <View>
            <Text style={styles.greeting}>{t.welcomeBack}</Text>
            <Text style={styles.userName}>{user?.name || 'Athlete'}</Text>
          </View>
          <TouchableOpacity style={styles.notificationBtn}>
            <Ionicons name="notifications-outline" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Streak Card */}
        <View style={styles.streakCard}>
          <View style={styles.streakIcon}>
            <Ionicons name="flame" size={32} color="#FF6B35" />
          </View>
          <View style={styles.streakInfo}>
            <Text style={styles.streakNumber}>{stats?.streak || 0}</Text>
            <Text style={styles.streakLabel}>{t.dayStreak}</Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats?.total_workouts || 0}</Text>
              <Text style={styles.statLabel}>{t.total}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats?.week_workouts || 0}</Text>
              <Text style={styles.statLabel}>{t.thisWeek}</Text>
            </View>
          </View>
        </View>

        {/* Premium Banner */}
        {!user?.is_premium && <PremiumBanner />}

        {/* Today's Workout */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.todaysWorkout}</Text>
          {todayWorkout ? (
            <TouchableOpacity
              style={styles.workoutCard}
              onPress={() => router.push(`/workout/${todayWorkout.id}`)}
            >
              <View style={styles.workoutHeader}>
                <View style={styles.workoutBadge}>
                  <Ionicons name="flash" size={16} color="#FFD700" />
                </View>
                <Text style={styles.workoutName}>{todayWorkout.name}</Text>
              </View>
              <Text style={styles.workoutDesc}>{todayWorkout.description}</Text>
              <View style={styles.workoutMeta}>
                <View style={styles.metaItem}>
                  <Ionicons name="time-outline" size={16} color="#888" />
                  <Text style={styles.metaText}>{todayWorkout.total_duration} min</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="fitness-outline" size={16} color="#888" />
                  <Text style={styles.metaText}>{todayWorkout.exercises.length} {t.exercises}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="speedometer-outline" size={16} color="#888" />
                  <Text style={styles.metaText}>{todayWorkout.difficulty}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.startBtn}
                onPress={() => router.push(`/workout/${todayWorkout.id}`)}
              >
                <Text style={styles.startBtnText}>{t.startWorkout}</Text>
                <Ionicons name="play" size={18} color="#FFF" />
              </TouchableOpacity>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.generateCard}
              onPress={() => router.push('/workouts')}
            >
              <Ionicons name="add-circle" size={48} color="#FF6B35" />
              <Text style={styles.generateText}>{t.generateNewWorkout}</Text>
              <Text style={styles.generateSubtext}>{t.personalizedWithAI}</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.quickActions}</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push('/workouts')}
            >
              <Ionicons name="barbell" size={28} color="#FF6B35" />
              <Text style={styles.actionText}>{t.newWorkout}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push('/progress')}
            >
              <Ionicons name="analytics" size={28} color="#4CAF50" />
              <Text style={styles.actionText}>{t.logProgress}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push('/achievements')}
            >
              <Ionicons name="trophy" size={28} color="#FFD700" />
              <Text style={styles.actionText}>{t.achievements}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push('/history')}
            >
              <Ionicons name="time" size={28} color="#2196F3" />
              <Text style={styles.actionText}>{t.history}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Achievements */}
        {unlockedAchievements.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t.recentAchievements}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {unlockedAchievements.slice(0, 5).map((achievement) => (
                <View key={achievement.id} style={styles.achievementCard}>
                  <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                  <Text style={styles.achievementName}>{achievement.name}</Text>
                </View>
              ))}
            </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  greeting: {
    fontSize: 14,
    color: '#888',
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  streakCard: {
    backgroundColor: '#1A1A1A',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  streakIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  streakInfo: {
    marginLeft: 16,
  },
  streakNumber: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FF6B35',
  },
  streakLabel: {
    fontSize: 14,
    color: '#888',
  },
  statsRow: {
    flexDirection: 'row',
    marginLeft: 'auto',
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#333',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 16,
  },
  workoutCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    padding: 20,
  },
  workoutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  workoutBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  workoutName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
  },
  workoutDesc: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
  },
  workoutMeta: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: '#888',
  },
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
  },
  startBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  generateCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#333',
    borderStyle: 'dashed',
  },
  generateText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginTop: 12,
  },
  generateSubtext: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '47%',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
    marginTop: 8,
  },
  achievementCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginRight: 12,
    width: 100,
  },
  achievementIcon: {
    fontSize: 32,
  },
  achievementName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFF',
    marginTop: 8,
    textAlign: 'center',
  },
});
