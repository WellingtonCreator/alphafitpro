import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { workoutAPI } from '../../src/services/api';
import { Workout, Exercise } from '../../src/types';
import ExerciseVideoPlayer from '../../src/components/ExerciseVideoPlayer';
import { useLanguage } from '../../src/contexts/LanguageContext';

const { width } = Dimensions.get('window');

export default function ExerciseScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { id, index } = useLocalSearchParams<{ id: string; index: string }>();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [currentIndex, setCurrentIndex] = useState(parseInt(index || '0', 10));
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isResting, setIsResting] = useState(false);
  const progressAnim = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    loadWorkout();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [id]);

  const loadWorkout = async () => {
    try {
      const workouts = await workoutAPI.getAll(50);
      const found = workouts.find((w) => w.id === id);
      setWorkout(found || null);
      if (found) {
        const ex = found.exercises[currentIndex];
        setTimeLeft(ex?.duration_seconds || 45);
      }
    } catch (error) {
      console.error('Failed to load workout:', error);
    }
  };

  useEffect(() => {
    if (workout) {
      const ex = workout.exercises[currentIndex];
      if (!isResting) {
        setTimeLeft(ex?.duration_seconds || 45);
      }
      progressAnim.setValue(0);
    }
  }, [currentIndex, workout]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Animate progress
      const currentExercise = workout?.exercises[currentIndex];
      const totalTime = isResting
        ? (currentExercise?.rest_seconds || 30)
        : (currentExercise?.duration_seconds || 45);
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: totalTime * 1000,
        useNativeDriver: false,
      }).start();
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      progressAnim.stopAnimation();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const handleTimerComplete = () => {
    setIsRunning(false);
    if (isResting) {
      // Move to next exercise
      if (workout && currentIndex < workout.exercises.length - 1) {
        setIsResting(false);
        setCurrentIndex(currentIndex + 1);
      } else {
        // Workout complete
        router.back();
      }
    } else {
      // Start rest period
      const currentExercise = workout?.exercises[currentIndex];
      setIsResting(true);
      setTimeLeft(currentExercise?.rest_seconds || 30);
      setIsRunning(true);
    }
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const skipToNext = () => {
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    
    if (workout && currentIndex < workout.exercises.length - 1) {
      setIsResting(false);
      setCurrentIndex(currentIndex + 1);
    } else {
      router.back();
    }
  };

  const goToPrevious = () => {
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    
    if (currentIndex > 0) {
      setIsResting(false);
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (!workout) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const currentExercise = workout.exercises[currentIndex];
  const totalTime = isResting
    ? (currentExercise?.rest_seconds || 30)
    : (currentExercise?.duration_seconds || 45);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.progressText}>
          {currentIndex + 1} / {workout.exercises.length}
        </Text>
        <View style={styles.placeholder} />
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <Animated.View style={[styles.progressBar, { width: progressWidth }]} />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {isResting ? (
          <View style={styles.restContainer}>
            <Ionicons name="hourglass-outline" size={80} color="#4CAF50" />
            <Text style={styles.restTitle}>{t.rest}</Text>
            <Text style={styles.nextUp}>{t.nextUp}: {workout.exercises[currentIndex + 1]?.name || t.done}</Text>
          </View>
        ) : (
          <View style={styles.exerciseContainer}>
            {/* Video Player */}
            {currentExercise.video_id ? (
              <ExerciseVideoPlayer
                videoId={currentExercise.video_id}
                videoUrl={currentExercise.video_url}
                thumbnailUrl={currentExercise.video_thumbnail}
                exerciseName={currentExercise.name}
              />
            ) : (
              <View style={styles.videoPlaceholder}>
                <Ionicons name="videocam" size={64} color="#444" />
                <Text style={styles.videoText}>{t.exerciseDemo}</Text>
              </View>
            )}

            <Text style={styles.exerciseName}>{currentExercise.name}</Text>
            <Text style={styles.exerciseDesc}>{currentExercise.description}</Text>

            {currentExercise.sets && currentExercise.reps && (
              <View style={styles.setsReps}>
                <View style={styles.setsRepsItem}>
                  <Text style={styles.setsRepsNumber}>{currentExercise.sets}</Text>
                  <Text style={styles.setsRepsLabel}>{t.sets}</Text>
                </View>
                <View style={styles.setsRepsDivider} />
                <View style={styles.setsRepsItem}>
                  <Text style={styles.setsRepsNumber}>{currentExercise.reps}</Text>
                  <Text style={styles.setsRepsLabel}>{t.reps}</Text>
                </View>
              </View>
            )}

            {/* Instructions */}
            {currentExercise.instructions.length > 0 && (
              <View style={styles.instructions}>
                {currentExercise.instructions.map((instruction, i) => (
                  <View key={i} style={styles.instructionItem}>
                    <View style={styles.instructionBullet}>
                      <Text style={styles.instructionNumber}>{i + 1}</Text>
                    </View>
                    <Text style={styles.instructionText}>{instruction}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Timer */}
      <View style={styles.timerContainer}>
        <Text style={[styles.timer, isResting && styles.timerRest]}>
          {Math.floor(timeLeft / 60).toString().padStart(2, '0')}:
          {(timeLeft % 60).toString().padStart(2, '0')}
        </Text>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.controlBtn, currentIndex === 0 && styles.controlBtnDisabled]}
          onPress={goToPrevious}
          disabled={currentIndex === 0}
        >
          <Ionicons name="play-skip-back" size={28} color={currentIndex === 0 ? '#444' : '#FFF'} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.playBtn, isResting && styles.playBtnRest]}
          onPress={toggleTimer}
        >
          <Ionicons name={isRunning ? 'pause' : 'play'} size={40} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlBtn} onPress={skipToNext}>
          <Ionicons name="play-skip-forward" size={28} color="#FFF" />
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFF',
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  placeholder: {
    width: 44,
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: '#1A1A1A',
    marginHorizontal: 20,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#FF6B35',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  restContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  restTitle: {
    fontSize: 40,
    fontWeight: '800',
    color: '#4CAF50',
    marginTop: 16,
  },
  nextUp: {
    fontSize: 16,
    color: '#888',
    marginTop: 8,
  },
  exerciseContainer: {
    flex: 1,
    paddingTop: 24,
  },
  videoPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  videoText: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  exerciseName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
    textAlign: 'center',
  },
  exerciseDesc: {
    fontSize: 15,
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
  },
  setsReps: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    gap: 32,
  },
  setsRepsItem: {
    alignItems: 'center',
  },
  setsRepsNumber: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FF6B35',
  },
  setsRepsLabel: {
    fontSize: 14,
    color: '#888',
  },
  setsRepsDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#333',
  },
  instructions: {
    marginTop: 24,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  instructionBullet: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  instructionNumber: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFF',
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: '#CCC',
    lineHeight: 20,
  },
  timerContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  timer: {
    fontSize: 64,
    fontWeight: '800',
    color: '#FF6B35',
    fontVariant: ['tabular-nums'],
  },
  timerRest: {
    color: '#4CAF50',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
    gap: 24,
  },
  controlBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlBtnDisabled: {
    opacity: 0.5,
  },
  playBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playBtnRest: {
    backgroundColor: '#4CAF50',
  },
});
