import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { profileAPI } from '../src/services/api';
import { useAuth } from '../src/contexts/AuthContext';
import { useLanguage } from '../src/contexts/LanguageContext';

const TIME_OPTIONS = [
  { value: 15, label: '15 min' },
  { value: 30, label: '30 min' },
  { value: 45, label: '45 min' },
  { value: 60, label: '60 min' },
];

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const [fitnessLevel, setFitnessLevel] = useState('');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);
  const [availableTime, setAvailableTime] = useState(30);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { refreshUser } = useAuth();
  const { t } = useLanguage();

  const FITNESS_LEVELS = [
    { id: 'beginner', label: t.beginner, desc: t.beginnerDesc, icon: 'walk' },
    { id: 'intermediate', label: t.intermediate, desc: t.intermediateDesc, icon: 'bicycle' },
    { id: 'advanced', label: t.advanced, desc: t.advancedDesc, icon: 'fitness' },
  ];

  const GOALS = [
    { id: 'weight_loss', label: t.weightLoss, icon: 'trending-down' },
    { id: 'muscle_gain', label: t.muscleGain, icon: 'barbell' },
    { id: 'endurance', label: t.endurance, icon: 'heart' },
    { id: 'flexibility', label: t.flexibility, icon: 'body' },
    { id: 'general', label: t.generalFitness, icon: 'pulse' },
  ];

  const EQUIPMENT = [
    { id: 'none', label: t.bodyweightOnly, icon: 'person' },
    { id: 'dumbbells', label: t.dumbbells, icon: 'barbell' },
    { id: 'resistance_bands', label: t.resistanceBands, icon: 'git-branch' },
    { id: 'full_gym', label: t.fullGym, icon: 'home' },
  ];

  const toggleGoal = (id: string) => {
    setSelectedGoals((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const toggleEquipment = (id: string) => {
    setSelectedEquipment((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const handleFinish = async () => {
    setIsLoading(true);
    try {
      await profileAPI.update({
        fitness_level: fitnessLevel,
        goals: selectedGoals,
        equipment: selectedEquipment,
        available_time: availableTime,
      });
      await refreshUser();
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert(t.error, t.error);
    } finally {
      setIsLoading(false);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 0:
        return !!fitnessLevel;
      case 1:
        return selectedGoals.length > 0;
      case 2:
        return selectedEquipment.length > 0;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const getStepTitle = () => {
    switch (step) {
      case 0: return t.onboardingTitle1;
      case 1: return t.onboardingTitle2;
      case 2: return t.onboardingTitle3;
      case 3: return t.onboardingTitle4;
      default: return '';
    }
  };

  const getStepSubtitle = () => {
    switch (step) {
      case 0: return t.onboardingSubtitle1;
      case 1: return t.onboardingSubtitle2;
      case 2: return t.onboardingSubtitle3;
      case 3: return t.onboardingSubtitle4;
      default: return '';
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>{getStepTitle()}</Text>
            <Text style={styles.stepSubtitle}>{getStepSubtitle()}</Text>
            {FITNESS_LEVELS.map((level) => (
              <TouchableOpacity
                key={level.id}
                style={[
                  styles.optionCard,
                  fitnessLevel === level.id && styles.optionCardSelected,
                ]}
                onPress={() => setFitnessLevel(level.id)}
              >
                <Ionicons
                  name={level.icon as any}
                  size={28}
                  color={fitnessLevel === level.id ? '#FF6B35' : '#888'}
                />
                <View style={styles.optionText}>
                  <Text style={styles.optionLabel}>{level.label}</Text>
                  <Text style={styles.optionDesc}>{level.desc}</Text>
                </View>
                {fitnessLevel === level.id && (
                  <Ionicons name="checkmark-circle" size={24} color="#FF6B35" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        );
      case 1:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>{getStepTitle()}</Text>
            <Text style={styles.stepSubtitle}>{getStepSubtitle()}</Text>
            {GOALS.map((goal) => (
              <TouchableOpacity
                key={goal.id}
                style={[
                  styles.optionCard,
                  selectedGoals.includes(goal.id) && styles.optionCardSelected,
                ]}
                onPress={() => toggleGoal(goal.id)}
              >
                <Ionicons
                  name={goal.icon as any}
                  size={28}
                  color={selectedGoals.includes(goal.id) ? '#FF6B35' : '#888'}
                />
                <Text
                  style={[
                    styles.optionLabel,
                    { flex: 1, marginLeft: 16 },
                  ]}
                >
                  {goal.label}
                </Text>
                {selectedGoals.includes(goal.id) && (
                  <Ionicons name="checkmark-circle" size={24} color="#FF6B35" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        );
      case 2:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>{getStepTitle()}</Text>
            <Text style={styles.stepSubtitle}>{getStepSubtitle()}</Text>
            {EQUIPMENT.map((eq) => (
              <TouchableOpacity
                key={eq.id}
                style={[
                  styles.optionCard,
                  selectedEquipment.includes(eq.id) && styles.optionCardSelected,
                ]}
                onPress={() => toggleEquipment(eq.id)}
              >
                <Ionicons
                  name={eq.icon as any}
                  size={28}
                  color={selectedEquipment.includes(eq.id) ? '#FF6B35' : '#888'}
                />
                <Text
                  style={[
                    styles.optionLabel,
                    { flex: 1, marginLeft: 16 },
                  ]}
                >
                  {eq.label}
                </Text>
                {selectedEquipment.includes(eq.id) && (
                  <Ionicons name="checkmark-circle" size={24} color="#FF6B35" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        );
      case 3:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>{getStepTitle()}</Text>
            <Text style={styles.stepSubtitle}>{getStepSubtitle()}</Text>
            <View style={styles.timeGrid}>
              {TIME_OPTIONS.map((time) => (
                <TouchableOpacity
                  key={time.value}
                  style={[
                    styles.timeCard,
                    availableTime === time.value && styles.timeCardSelected,
                  ]}
                  onPress={() => setAvailableTime(time.value)}
                >
                  <Text
                    style={[
                      styles.timeLabel,
                      availableTime === time.value && styles.timeLabelSelected,
                    ]}
                  >
                    {time.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressContainer}>
        {[0, 1, 2, 3].map((i) => (
          <View
            key={i}
            style={[
              styles.progressDot,
              i <= step && styles.progressDotActive,
            ]}
          />
        ))}
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {renderStep()}
      </ScrollView>

      <View style={styles.footer}>
        {step > 0 && (
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => setStep(step - 1)}
          >
            <Ionicons name="arrow-back" size={24} color="#FF6B35" />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[
            styles.nextBtn,
            !canProceed() && styles.nextBtnDisabled,
          ]}
          onPress={() => (step < 3 ? setStep(step + 1) : handleFinish())}
          disabled={!canProceed() || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.nextBtnText}>
              {step < 3 ? t.continue : t.getStarted}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#333',
  },
  progressDotActive: {
    backgroundColor: '#FF6B35',
    width: 24,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
  },
  stepContent: {},
  stepTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 24,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionCardSelected: {
    borderColor: '#FF6B35',
    backgroundColor: 'rgba(255, 107, 53, 0.1)',
  },
  optionText: {
    flex: 1,
    marginLeft: 16,
  },
  optionLabel: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  optionDesc: {
    fontSize: 14,
    color: '#888',
    marginTop: 2,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  timeCard: {
    width: '47%',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  timeCardSelected: {
    borderColor: '#FF6B35',
    backgroundColor: 'rgba(255, 107, 53, 0.1)',
  },
  timeLabel: {
    fontSize: 20,
    fontWeight: '700',
    color: '#888',
  },
  timeLabelSelected: {
    color: '#FF6B35',
  },
  footer: {
    flexDirection: 'row',
    padding: 24,
    gap: 12,
  },
  backBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtn: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtnDisabled: {
    opacity: 0.5,
  },
  nextBtnText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
