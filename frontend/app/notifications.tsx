import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../src/contexts/LanguageContext';
import { notificationAPI } from '../src/services/api';

export default function NotificationsScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [prefs, setPrefs] = useState({
    workout_reminders: true,
    achievement_alerts: true,
    weekly_summary: true,
    motivation_quotes: true,
    reminder_time: '08:00',
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const data = await notificationAPI.getPreferences();
      setPrefs(data);
    } catch (error) {
      console.log('Error loading preferences:', error);
    }
  };

  const togglePref = async (key: string) => {
    const newPrefs = { ...prefs, [key]: !(prefs as any)[key] };
    setPrefs(newPrefs);
    
    try {
      await notificationAPI.updatePreferences(newPrefs);
    } catch (error) {
      // Revert on error
      setPrefs(prefs);
      Alert.alert('Error', 'Failed to update preferences');
    }
  };

  const notificationItems = [
    {
      key: 'workout_reminders',
      icon: 'barbell',
      title: t.workoutReminders || 'Lembretes de Treino',
      description: t.workoutRemindersDesc || 'Receba lembretes diários para treinar',
      color: '#FF6B35',
    },
    {
      key: 'achievement_alerts',
      icon: 'trophy',
      title: t.achievementAlerts || 'Alertas de Conquistas',
      description: t.achievementAlertsDesc || 'Notificações quando desbloquear conquistas',
      color: '#FFD700',
    },
    {
      key: 'weekly_summary',
      icon: 'stats-chart',
      title: t.weeklySummary || 'Resumo Semanal',
      description: t.weeklySummaryDesc || 'Resumo semanal do seu progresso',
      color: '#4CAF50',
    },
    {
      key: 'motivation_quotes',
      icon: 'heart',
      title: t.motivationQuotes || 'Frases Motivacionais',
      description: t.motivationQuotesDesc || 'Mensagens de motivação diárias',
      color: '#E91E63',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.title}>{t.notifications || 'Notificações'}</Text>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Ionicons name="notifications" size={32} color="#FF6B35" />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.infoTitle}>{t.stayMotivated || 'Mantenha-se Motivado'}</Text>
            <Text style={styles.infoDesc}>
              {t.notificationsHelp || 'As notificações ajudam você a manter a consistência nos seus treinos.'}
            </Text>
          </View>
        </View>

        {/* Notification Settings */}
        <View style={styles.settingsList}>
          {notificationItems.map((item) => (
            <View key={item.key} style={styles.settingItem}>
              <View style={[styles.settingIcon, { backgroundColor: `${item.color}20` }]}>
                <Ionicons name={item.icon as any} size={22} color={item.color} />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                <Text style={styles.settingDesc}>{item.description}</Text>
              </View>
              <Switch
                value={(prefs as any)[item.key]}
                onValueChange={() => togglePref(item.key)}
                trackColor={{ false: '#333', true: '#FF6B35' }}
                thumbColor="#FFF"
              />
            </View>
          ))}
        </View>

        {/* Reminder Time */}
        <View style={styles.timeSection}>
          <Text style={styles.sectionTitle}>{t.reminderTime || 'Horário do Lembrete'}</Text>
          <View style={styles.timeOptions}>
            {['06:00', '08:00', '10:00', '18:00', '20:00'].map((time) => (
              <TouchableOpacity
                key={time}
                style={[styles.timeBtn, prefs.reminder_time === time && styles.timeBtnActive]}
                onPress={async () => {
                  const newPrefs = { ...prefs, reminder_time: time };
                  setPrefs(newPrefs);
                  try {
                    await notificationAPI.updatePreferences(newPrefs);
                  } catch (e) {}
                }}
              >
                <Text style={[styles.timeText, prefs.reminder_time === time && styles.timeTextActive]}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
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
  infoCard: { flexDirection: 'row', backgroundColor: '#1A1A1A', borderRadius: 16, padding: 16, marginBottom: 24, alignItems: 'center' },
  infoTitle: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  infoDesc: { fontSize: 13, color: '#999', marginTop: 4 },
  settingsList: { gap: 12, marginBottom: 24 },
  settingItem: { flexDirection: 'row', backgroundColor: '#1A1A1A', borderRadius: 16, padding: 16, alignItems: 'center' },
  settingIcon: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  settingContent: { flex: 1, marginRight: 12 },
  settingTitle: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  settingDesc: { fontSize: 12, color: '#999', marginTop: 2 },
  timeSection: { marginBottom: 40 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#FFF', marginBottom: 12 },
  timeOptions: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  timeBtn: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12, backgroundColor: '#1A1A1A', borderWidth: 1, borderColor: '#333' },
  timeBtnActive: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  timeText: { fontSize: 16, fontWeight: '600', color: '#999' },
  timeTextActive: { color: '#FFF' },
});
