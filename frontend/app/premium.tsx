import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Linking,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../src/contexts/AuthContext';
import { useLanguage } from '../src/contexts/LanguageContext';
import { subscriptionAPI } from '../src/services/api';

export default function PremiumScreen() {
  const router = useRouter();
  const { user, refreshUser } = useAuth();
  const { t } = useLanguage();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');
  const [isLoading, setIsLoading] = useState(false);

  const FEATURES = [
    { icon: 'infinite', title: t.unlimitedWorkouts },
    { icon: 'analytics', title: t.advancedAnalytics },
    { icon: 'flash', title: t.priorityAI },
    { icon: 'trophy', title: t.exclusiveChallenges },
    { icon: 'notifications', title: t.smartNotifications },
    { icon: 'remove-circle', title: t.noAds },
  ];

  const handleSubscribe = async () => {
    setIsLoading(true);
    try {
      // Get origin URL for Stripe redirect - always use window.location.origin
      let originUrl = '';
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        originUrl = window.location.origin;
      } else {
        // For native, use the web preview URL for Stripe redirect
        originUrl = window?.location?.origin || '';
      }
      
      const result = await subscriptionAPI.createCheckout(selectedPlan, originUrl);
      
      if (result.url) {
        // Open Stripe checkout
        if (Platform.OS === 'web') {
          window.location.href = result.url;
        } else {
          await Linking.openURL(result.url);
        }
      }
    } catch (error: any) {
      Alert.alert(t.error, error?.response?.data?.detail || 'Failed to create checkout session.');
    } finally {
      setIsLoading(false);
    }
  };

  if (user?.is_premium) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.premiumActiveContainer}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.premiumActiveContent}>
            <View style={styles.diamondCircle}>
              <Ionicons name="diamond" size={60} color="#FFD700" />
            </View>
            <Text style={styles.premiumActiveTitle}>{t.youArePremium}</Text>
            <Text style={styles.premiumActiveSubtitle}>
              {t.enjoyUnlimitedAccess}
            </Text>
            <View style={styles.featureList}>
              {FEATURES.slice(0, 3).map((feature, index) => (
                <View key={index} style={styles.featureItemSmall}>
                  <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                  <Text style={styles.featureTextSmall}>{feature.title}</Text>
                </View>
              ))}
            </View>
          </View>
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
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>

        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.diamondCircle}>
            <Ionicons name="diamond" size={48} color="#FFD700" />
          </View>
          <Text style={styles.heroTitle}>{t.goPremium}</Text>
          <Text style={styles.heroSubtitle}>
            {t.enjoyUnlimitedAccess}
          </Text>
        </View>

        {/* Plan Selection */}
        <View style={styles.plansContainer}>
          <TouchableOpacity
            style={[
              styles.planCard,
              selectedPlan === 'monthly' && styles.planCardSelected,
            ]}
            onPress={() => setSelectedPlan('monthly')}
          >
            <Text style={styles.planName}>{t.monthly}</Text>
            <Text style={styles.planPrice}>$9.99</Text>
            <Text style={styles.planPeriod}>{t.perMonth}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.planCard,
              selectedPlan === 'yearly' && styles.planCardSelected,
            ]}
            onPress={() => setSelectedPlan('yearly')}
          >
            <View style={styles.saveBadge}>
              <Text style={styles.saveText}>{t.save50}</Text>
            </View>
            <Text style={styles.planName}>{t.yearly}</Text>
            <Text style={styles.planPrice}>$59.99</Text>
            <Text style={styles.planPeriod}>{t.perYear}</Text>
            <Text style={styles.planMonthly}>$4.99{t.perMonth}</Text>
          </TouchableOpacity>
        </View>

        {/* Features */}
        <View style={styles.featuresSection}>
          <Text style={styles.featuresTitle}>{t.premiumFeatures}</Text>
          {FEATURES.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name={feature.icon as any} size={24} color="#FF6B35" />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={[styles.subscribeBtn, isLoading && styles.subscribeBtnDisabled]}
          onPress={handleSubscribe}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.subscribeBtnText}>
              {t.startPremium} - {selectedPlan === 'monthly' ? '$9.99/mo' : '$59.99/yr'}
            </Text>
          )}
        </TouchableOpacity>

        <Text style={styles.disclaimer}>
          {t.mockPayment}
        </Text>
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
    padding: 20,
    paddingBottom: 40,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  hero: {
    alignItems: 'center',
    marginVertical: 24,
  },
  diamondCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFD700',
    marginTop: 16,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
  },
  plansContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  planCard: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  planCardSelected: {
    borderColor: '#FFD700',
    backgroundColor: 'rgba(255, 215, 0, 0.05)',
  },
  saveBadge: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  saveText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFF',
  },
  planName: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  planPrice: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  planPeriod: {
    fontSize: 12,
    color: '#666',
  },
  planMonthly: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 4,
  },
  featuresSection: {
    marginBottom: 24,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 107, 53, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureContent: {
    flex: 1,
    marginLeft: 12,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },
  featureDescription: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  subscribeBtn: {
    backgroundColor: '#FFD700',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
  },
  subscribeBtnDisabled: {
    opacity: 0.7,
  },
  subscribeBtnText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  disclaimer: {
    textAlign: 'center',
    fontSize: 12,
    color: '#666',
    marginTop: 12,
  },
  premiumActiveContainer: {
    flex: 1,
    padding: 20,
  },
  premiumActiveContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumActiveTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFD700',
    marginTop: 24,
  },
  premiumActiveSubtitle: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  featureList: {
    width: '100%',
  },
  featureItemSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    gap: 12,
  },
  featureTextSmall: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },
});
