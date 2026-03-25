import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../src/contexts/AuthContext';
import { useLanguage } from '../src/contexts/LanguageContext';
import { subscriptionAPI } from '../src/services/api';

export default function PaymentSuccessScreen() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const { t } = useLanguage();
  const params = useLocalSearchParams<{ session_id: string }>();
  const [status, setStatus] = useState<'checking' | 'success' | 'failed'>('checking');
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    let sessionId = params.session_id;
    
    // For web, also check URL params
    if (Platform.OS === 'web' && !sessionId) {
      const urlParams = new URLSearchParams(window.location.search);
      sessionId = urlParams.get('session_id') || '';
    }

    if (sessionId) {
      pollPaymentStatus(sessionId);
    } else {
      setStatus('failed');
    }
  }, []);

  const pollPaymentStatus = async (sessionId: string, attempt = 0) => {
    const maxAttempts = 5;
    
    if (attempt >= maxAttempts) {
      setStatus('failed');
      return;
    }

    try {
      const result = await subscriptionAPI.checkStatus(sessionId);
      
      if (result.payment_status === 'paid') {
        setStatus('success');
        await refreshUser();
        // Auto-redirect after 3 seconds
        setTimeout(() => router.replace('/(tabs)'), 3000);
        return;
      }
      
      // Keep polling
      setAttempts(attempt + 1);
      setTimeout(() => pollPaymentStatus(sessionId, attempt + 1), 2000);
    } catch (error) {
      if (attempt < maxAttempts - 1) {
        setTimeout(() => pollPaymentStatus(sessionId, attempt + 1), 2000);
      } else {
        setStatus('failed');
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {status === 'checking' && (
          <>
            <ActivityIndicator size="large" color="#FF6B35" />
            <Text style={styles.title}>{t.checkingPayment || 'Verificando pagamento...'}</Text>
            <Text style={styles.subtitle}>{t.pleaseWait || 'Por favor, aguarde...'}</Text>
          </>
        )}
        
        {status === 'success' && (
          <>
            <View style={styles.successCircle}>
              <Ionicons name="checkmark" size={64} color="#FFF" />
            </View>
            <Text style={styles.successTitle}>{t.welcomeToPremium}</Text>
            <Text style={styles.subtitle}>{t.premiumActivated}</Text>
            <Text style={styles.redirectText}>{t.redirecting || 'Redirecionando...'}</Text>
          </>
        )}

        {status === 'failed' && (
          <>
            <View style={styles.failCircle}>
              <Ionicons name="close" size={64} color="#FFF" />
            </View>
            <Text style={styles.failTitle}>{t.paymentFailed || 'Falha no pagamento'}</Text>
            <Text style={styles.subtitle}>{t.tryAgain || 'Tente novamente'}</Text>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: '700', color: '#FFF', marginTop: 24, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#999', marginTop: 8, textAlign: 'center' },
  successCircle: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: '#4CAF50', justifyContent: 'center', alignItems: 'center',
  },
  successTitle: { fontSize: 28, fontWeight: '800', color: '#4CAF50', marginTop: 24 },
  failCircle: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: '#F44336', justifyContent: 'center', alignItems: 'center',
  },
  failTitle: { fontSize: 28, fontWeight: '800', color: '#F44336', marginTop: 24 },
  redirectText: { fontSize: 14, color: '#666', marginTop: 24 },
});
