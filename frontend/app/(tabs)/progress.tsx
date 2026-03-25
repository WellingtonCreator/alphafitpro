import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  TextInput,
  Alert,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-gifted-charts';
import { progressAPI } from '../../src/services/api';
import { ProgressEntry } from '../../src/types';
import { format } from 'date-fns';
import { useLanguage } from '../../src/contexts/LanguageContext';

export default function ProgressScreen() {
  const { t } = useLanguage();
  const [progressEntries, setProgressEntries] = useState<ProgressEntry[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newWeight, setNewWeight] = useState('');
  const [newBodyFat, setNewBodyFat] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const loadData = async () => {
    try {
      const [entries, statsData] = await Promise.all([
        progressAPI.getAll(30),
        progressAPI.getStats(),
      ]);
      setProgressEntries(entries);
      setStats(statsData);
    } catch (error) {
      console.error('Failed to load progress:', error);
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

  const handleAddProgress = async () => {
    if (!newWeight && !newBodyFat) {
      Alert.alert('Error', 'Please enter at least one value');
      return;
    }

    setIsAdding(true);
    try {
      await progressAPI.add({
        weight: newWeight ? parseFloat(newWeight) : undefined,
        body_fat: newBodyFat ? parseFloat(newBodyFat) : undefined,
      });
      setShowAddModal(false);
      setNewWeight('');
      setNewBodyFat('');
      await loadData();
      Alert.alert('Success', 'Progress logged!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save progress');
    } finally {
      setIsAdding(false);
    }
  };

  const getChartData = () => {
    const sortedEntries = [...progressEntries]
      .filter(e => e.weight)
      .reverse()
      .slice(-10);
    
    return sortedEntries.map((entry, index) => ({
      value: entry.weight || 0,
      label: format(new Date(entry.date), 'dd/MM'),
      dataPointText: entry.weight?.toString(),
    }));
  };

  const getTrendIcon = () => {
    if (!stats?.trend) return null;
    switch (stats.trend) {
      case 'decreasing':
        return <Ionicons name="trending-down" size={20} color="#4CAF50" />;
      case 'increasing':
        return <Ionicons name="trending-up" size={20} color="#FF6B35" />;
      default:
        return <Ionicons name="remove" size={20} color="#888" />;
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

  const chartData = getChartData();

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
          <Text style={styles.title}>{t.progress}</Text>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => setShowAddModal(true)}
          >
            <Ionicons name="add" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>{t.currentWeight}</Text>
            <Text style={styles.statValue}>
              {stats?.current_weight ? `${stats.current_weight} kg` : '--'}
            </Text>
            <View style={styles.trendRow}>
              {getTrendIcon()}
              <Text style={styles.trendText}>
                {stats?.weight_change
                  ? `${stats.weight_change > 0 ? '+' : ''}${stats.weight_change} kg`
                  : t.noChange}
              </Text>
            </View>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>{t.bodyFat}</Text>
            <Text style={styles.statValue}>
              {stats?.current_body_fat ? `${stats.current_body_fat}%` : '--'}
            </Text>
            <Text style={styles.entriesText}>
              {stats?.entries_count || 0} {t.entriesLogged}
            </Text>
          </View>
        </View>

        {/* Weight Chart */}
        {chartData.length > 1 && (
          <View style={styles.chartSection}>
            <Text style={styles.sectionTitle}>{t.weightTrend}</Text>
            <View style={styles.chartContainer}>
              <LineChart
                data={chartData}
                width={300}
                height={200}
                color="#FF6B35"
                thickness={3}
                dataPointsColor="#FF6B35"
                dataPointsRadius={5}
                startFillColor="rgba(255, 107, 53, 0.3)"
                endFillColor="rgba(255, 107, 53, 0.01)"
                startOpacity={0.9}
                endOpacity={0.1}
                areaChart
                curved
                yAxisColor="#333"
                xAxisColor="#333"
                yAxisTextStyle={{ color: '#888', fontSize: 10 }}
                xAxisLabelTextStyle={{ color: '#888', fontSize: 10 }}
                hideRules
                spacing={40}
              />
            </View>
          </View>
        )}

        {/* Recent Entries */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.recentEntries}</Text>
          {progressEntries.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="analytics-outline" size={48} color="#333" />
              <Text style={styles.emptyText}>{t.noProgressYet}</Text>
              <Text style={styles.emptySubtext}>{t.tapToAdd}</Text>
            </View>
          ) : (
            progressEntries.slice(0, 10).map((entry) => (
              <View key={entry.id} style={styles.entryCard}>
                <View style={styles.entryDate}>
                  <Text style={styles.entryDay}>{format(new Date(entry.date), 'dd')}</Text>
                  <Text style={styles.entryMonth}>{format(new Date(entry.date), 'MMM')}</Text>
                </View>
                <View style={styles.entryData}>
                  {entry.weight && (
                    <View style={styles.entryItem}>
                      <Ionicons name="scale-outline" size={16} color="#888" />
                      <Text style={styles.entryValue}>{entry.weight} kg</Text>
                    </View>
                  )}
                  {entry.body_fat && (
                    <View style={styles.entryItem}>
                      <Ionicons name="body-outline" size={16} color="#888" />
                      <Text style={styles.entryValue}>{entry.body_fat}%</Text>
                    </View>
                  )}
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      {/* Add Progress Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t.logProgressTitle}</Text>
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Ionicons name="close" size={24} color="#888" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{t.weightKg}</Text>
              <TextInput
                style={styles.input}
                value={newWeight}
                onChangeText={setNewWeight}
                placeholder="75.5"
                placeholderTextColor="#666"
                keyboardType="decimal-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{t.bodyFatPercent}</Text>
              <TextInput
                style={styles.input}
                value={newBodyFat}
                onChangeText={setNewBodyFat}
                placeholder="18.5"
                placeholderTextColor="#666"
                keyboardType="decimal-pad"
              />
            </View>

            <TouchableOpacity
              style={[styles.saveBtn, isAdding && styles.saveBtnDisabled]}
              onPress={handleAddProgress}
              disabled={isAdding}
            >
              {isAdding ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.saveBtnText}>{t.saveProgress}</Text>
              )}
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
  },
  statLabel: {
    fontSize: 13,
    color: '#888',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  trendText: {
    fontSize: 13,
    color: '#888',
  },
  entriesText: {
    fontSize: 13,
    color: '#888',
    marginTop: 8,
  },
  chartSection: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 16,
  },
  chartContainer: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  entryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  entryDate: {
    width: 50,
    alignItems: 'center',
  },
  entryDay: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  entryMonth: {
    fontSize: 12,
    color: '#888',
  },
  entryData: {
    flex: 1,
    flexDirection: 'row',
    gap: 16,
    marginLeft: 16,
  },
  entryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  entryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1A1A1A',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#0A0A0A',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#FFF',
    borderWidth: 1,
    borderColor: '#333',
  },
  saveBtn: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  saveBtnDisabled: {
    opacity: 0.7,
  },
  saveBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
});
