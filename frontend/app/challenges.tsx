import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../src/contexts/LanguageContext';
import { engagementAPI } from '../src/services/api';

export default function ChallengesScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [challenges, setChallenges] = useState<any[]>([]);
  const [engagementStats, setEngagementStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [challengeData, statsData] = await Promise.all([
        engagementAPI.getWeeklyChallenges(),
        engagementAPI.getStats(),
      ]);
      setChallenges(challengeData);
      setEngagementStats(statsData);
    } catch (error) {
      console.log('Error loading challenges:', error);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  const completedCount = challenges.filter(c => c.completed).length;
  const totalXP = challenges.filter(c => c.completed).reduce((sum: number, c: any) => sum + c.xp, 0);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#FF6B35" style={{ flex: 1 }} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadData(); }} tintColor="#FF6B35" />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <View>
            <Text style={styles.title}>{t.weeklyChallenges || 'Desafios Semanais'}</Text>
            <Text style={styles.subtitle}>{completedCount}/{challenges.length} {t.completed || 'completos'}</Text>
          </View>
        </View>

        {/* XP & Level Card */}
        {engagementStats && (
          <View style={styles.levelCard}>
            <View style={styles.levelInfo}>
              <Text style={styles.levelNumber}>{t.level || 'Nível'} {engagementStats.level}</Text>
              <Text style={styles.xpText}>{engagementStats.total_xp} XP</Text>
            </View>
            <View style={styles.xpBarContainer}>
              <View style={[styles.xpBar, { width: `${Math.min(100, (engagementStats.xp_current_level / engagementStats.xp_for_next_level) * 100)}%` }]} />
            </View>
            <Text style={styles.xpToNext}>
              {engagementStats.xp_for_next_level - engagementStats.xp_current_level} XP {t.toNextLevel || 'para próximo nível'}
            </Text>
            
            <View style={styles.streakRow}>
              <View style={styles.streakItem}>
                <Ionicons name="flame" size={20} color="#FF6B35" />
                <Text style={styles.streakValue}>{engagementStats.streak}</Text>
                <Text style={styles.streakLabel}>{t.currentStreak || 'Sequência'}</Text>
              </View>
              <View style={styles.streakDivider} />
              <View style={styles.streakItem}>
                <Ionicons name="trophy" size={20} color="#FFD700" />
                <Text style={styles.streakValue}>{engagementStats.best_streak}</Text>
                <Text style={styles.streakLabel}>{t.bestStreak || 'Melhor'}</Text>
              </View>
              <View style={styles.streakDivider} />
              <View style={styles.streakItem}>
                <Ionicons name="medal" size={20} color="#4CAF50" />
                <Text style={styles.streakValue}>{engagementStats.achievements_unlocked}</Text>
                <Text style={styles.streakLabel}>{t.achievements || 'Conquistas'}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Weekly XP Earned */}
        <View style={styles.weeklyXP}>
          <Ionicons name="star" size={20} color="#FFD700" />
          <Text style={styles.weeklyXPText}>+{totalXP} XP {t.earnedThisWeek || 'esta semana'}</Text>
        </View>

        {/* Challenges List */}
        <View style={styles.challengesList}>
          {challenges.map((challenge, index) => (
            <View key={challenge.id || index} style={[styles.challengeCard, challenge.completed && styles.challengeCompleted]}>
              <View style={[styles.challengeIcon, challenge.completed && styles.challengeIconCompleted]}>
                <Ionicons 
                  name={challenge.completed ? 'checkmark' : (challenge.icon as any) || 'flame'} 
                  size={24} 
                  color={challenge.completed ? '#FFF' : '#FF6B35'} 
                />
              </View>
              <View style={styles.challengeContent}>
                <Text style={styles.challengeName}>{challenge.name}</Text>
                <Text style={styles.challengeDesc}>{challenge.description}</Text>
                <View style={styles.progressRow}>
                  <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${challenge.progress_percent}%` }]} />
                  </View>
                  <Text style={styles.progressLabel}>{challenge.current}/{challenge.target}</Text>
                </View>
              </View>
              <View style={styles.xpBadge}>
                <Text style={styles.xpBadgeText}>+{challenge.xp}</Text>
                <Text style={styles.xpBadgeLabel}>XP</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  scrollView: { flex: 1, padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1A1A1A', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFF' },
  subtitle: { fontSize: 14, color: '#999', marginTop: 2 },
  levelCard: { backgroundColor: '#1A1A1A', borderRadius: 16, padding: 20, marginBottom: 16 },
  levelInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  levelNumber: { fontSize: 22, fontWeight: '800', color: '#FF6B35' },
  xpText: { fontSize: 16, fontWeight: '700', color: '#FFD700' },
  xpBarContainer: { height: 8, backgroundColor: '#333', borderRadius: 4, overflow: 'hidden' },
  xpBar: { height: '100%', backgroundColor: '#FF6B35', borderRadius: 4 },
  xpToNext: { fontSize: 12, color: '#666', marginTop: 6 },
  streakRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#333' },
  streakItem: { alignItems: 'center' },
  streakValue: { fontSize: 20, fontWeight: '800', color: '#FFF', marginTop: 4 },
  streakLabel: { fontSize: 11, color: '#666', marginTop: 2 },
  streakDivider: { width: 1, backgroundColor: '#333' },
  weeklyXP: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 12, backgroundColor: '#1A1A0A', borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: '#FFD70033' },
  weeklyXPText: { fontSize: 16, fontWeight: '700', color: '#FFD700', marginLeft: 8 },
  challengesList: { gap: 12, paddingBottom: 40 },
  challengeCard: { flexDirection: 'row', backgroundColor: '#1A1A1A', borderRadius: 16, padding: 16, alignItems: 'center' },
  challengeCompleted: { borderWidth: 1, borderColor: '#4CAF5044' },
  challengeIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#FF6B3520', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  challengeIconCompleted: { backgroundColor: '#4CAF50' },
  challengeContent: { flex: 1, marginRight: 8 },
  challengeName: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  challengeDesc: { fontSize: 12, color: '#999', marginTop: 2 },
  progressRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  progressBarBg: { flex: 1, height: 6, backgroundColor: '#333', borderRadius: 3, overflow: 'hidden', marginRight: 8 },
  progressBarFill: { height: '100%', backgroundColor: '#FF6B35', borderRadius: 3 },
  progressLabel: { fontSize: 11, color: '#999', width: 36, textAlign: 'right' },
  xpBadge: { alignItems: 'center', backgroundColor: '#FFD70015', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  xpBadgeText: { fontSize: 14, fontWeight: '800', color: '#FFD700' },
  xpBadgeLabel: { fontSize: 10, color: '#FFD700' },
});
