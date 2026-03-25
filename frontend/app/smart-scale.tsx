import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../src/contexts/LanguageContext';
import { scaleAPI } from '../src/services/api';

export default function SmartScaleScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [manualMode, setManualMode] = useState(false);
  const [reading, setReading] = useState({
    weight: '',
    body_fat: '',
    muscle_mass: '',
    water_percentage: '',
  });

  const handleConnect = async () => {
    if (Platform.OS === 'web') {
      // Web Bluetooth API
      try {
        setIsConnecting(true);
        if ('bluetooth' in navigator) {
          const device = await (navigator as any).bluetooth.requestDevice({
            filters: [{ services: ['weight_scale'] }],
            optionalServices: ['body_composition'],
          });
          
          if (device) {
            setIsConnected(true);
            Alert.alert(
              t.connected || 'Conectado',
              `${t.connectedTo || 'Conectado a'}: ${device.name || 'Smart Scale'}`
            );
          }
        } else {
          Alert.alert(
            t.bluetoothNotAvailable || 'Bluetooth não disponível',
            t.useManualMode || 'Use o modo manual para inserir os dados'
          );
          setManualMode(true);
        }
      } catch (error: any) {
        if (error.name !== 'NotFoundError') {
          Alert.alert(
            t.connectionError || 'Erro de conexão',
            t.useManualMode || 'Use o modo manual para inserir os dados'
          );
        }
        setManualMode(true);
      } finally {
        setIsConnecting(false);
      }
    } else {
      // Native: Prompt manual mode
      Alert.alert(
        t.smartScale || 'Balança Inteligente',
        t.bluetoothNativeInfo || 'Para conectar via Bluetooth, use a versão nativa do app. Por enquanto, insira os dados manualmente.',
        [
          { text: t.cancel || 'Cancelar', style: 'cancel' },
          { text: t.manualEntry || 'Entrada Manual', onPress: () => setManualMode(true) },
        ]
      );
    }
  };

  const handleSaveReading = async () => {
    if (!reading.weight) {
      Alert.alert(t.error || 'Erro', t.weightRequired || 'Peso é obrigatório');
      return;
    }

    setIsSaving(true);
    try {
      await scaleAPI.saveReading({
        weight: parseFloat(reading.weight),
        body_fat: reading.body_fat ? parseFloat(reading.body_fat) : null,
        muscle_mass: reading.muscle_mass ? parseFloat(reading.muscle_mass) : null,
        water_percentage: reading.water_percentage ? parseFloat(reading.water_percentage) : null,
        device_name: isConnected ? 'Bluetooth Scale' : 'Manual Entry',
      });

      Alert.alert(
        t.success || 'Sucesso',
        t.readingSaved || 'Leitura salva com sucesso!',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch (error) {
      Alert.alert(t.error || 'Erro', t.saveFailed || 'Falha ao salvar leitura');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.title}>{t.smartScale || 'Balança Inteligente'}</Text>
        </View>

        {/* Connection Card */}
        {!manualMode && !isConnected && (
          <View style={styles.connectionCard}>
            <View style={styles.scaleIcon}>
              <Ionicons name="bluetooth" size={48} color="#2196F3" />
            </View>
            <Text style={styles.connectTitle}>{t.connectScale || 'Conectar Balança'}</Text>
            <Text style={styles.connectDesc}>
              {t.connectScaleDesc || 'Conecte sua balança inteligente via Bluetooth para sincronizar automaticamente'}
            </Text>
            <TouchableOpacity
              style={styles.connectBtn}
              onPress={handleConnect}
              disabled={isConnecting}
            >
              {isConnecting ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <>
                  <Ionicons name="bluetooth" size={20} color="#FFF" />
                  <Text style={styles.connectBtnText}>{t.searchDevices || 'Buscar Dispositivos'}</Text>
                </>
              )}
            </TouchableOpacity>
            <TouchableOpacity style={styles.manualBtn} onPress={() => setManualMode(true)}>
              <Text style={styles.manualBtnText}>{t.manualEntry || 'Entrada Manual'}</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Manual Entry / Connected Form */}
        {(manualMode || isConnected) && (
          <View style={styles.formCard}>
            <View style={styles.formHeader}>
              <Ionicons name={isConnected ? 'bluetooth' : 'create'} size={24} color={isConnected ? '#4CAF50' : '#FF6B35'} />
              <Text style={styles.formTitle}>
                {isConnected ? (t.connectedDevice || 'Dispositivo Conectado') : (t.manualEntry || 'Entrada Manual')}
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{t.weightKg || 'Peso (kg)'} *</Text>
              <TextInput
                style={styles.input}
                value={reading.weight}
                onChangeText={(v) => setReading({ ...reading, weight: v })}
                keyboardType="decimal-pad"
                placeholder="75.0"
                placeholderTextColor="#555"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{t.bodyFatPercent || 'Gordura (%)'}</Text>
              <TextInput
                style={styles.input}
                value={reading.body_fat}
                onChangeText={(v) => setReading({ ...reading, body_fat: v })}
                keyboardType="decimal-pad"
                placeholder="18.0"
                placeholderTextColor="#555"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{t.muscleMass || 'Massa Muscular (kg)'}</Text>
              <TextInput
                style={styles.input}
                value={reading.muscle_mass}
                onChangeText={(v) => setReading({ ...reading, muscle_mass: v })}
                keyboardType="decimal-pad"
                placeholder="35.0"
                placeholderTextColor="#555"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{t.waterPercentage || 'Hidratação (%)'}</Text>
              <TextInput
                style={styles.input}
                value={reading.water_percentage}
                onChangeText={(v) => setReading({ ...reading, water_percentage: v })}
                keyboardType="decimal-pad"
                placeholder="55.0"
                placeholderTextColor="#555"
              />
            </View>

            <TouchableOpacity
              style={[styles.saveBtn, isSaving && { opacity: 0.6 }]}
              onPress={handleSaveReading}
              disabled={isSaving}
            >
              {isSaving ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.saveBtnText}>{t.saveReading || 'Salvar Leitura'}</Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Compatible Devices */}
        <View style={styles.compatSection}>
          <Text style={styles.sectionTitle}>{t.compatibleDevices || 'Dispositivos Compatíveis'}</Text>
          {['Xiaomi Mi Scale 2', 'Renpho ES-CS20M', 'Eufy Smart Scale P2', 'Withings Body+'].map((device) => (
            <View key={device} style={styles.deviceItem}>
              <Ionicons name="hardware-chip" size={20} color="#666" />
              <Text style={styles.deviceName}>{device}</Text>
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
  connectionCard: { backgroundColor: '#1A1A1A', borderRadius: 20, padding: 32, alignItems: 'center', marginBottom: 24 },
  scaleIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#2196F320', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  connectTitle: { fontSize: 22, fontWeight: '800', color: '#FFF', marginBottom: 8 },
  connectDesc: { fontSize: 14, color: '#999', textAlign: 'center', marginBottom: 24 },
  connectBtn: { flexDirection: 'row', backgroundColor: '#2196F3', borderRadius: 12, paddingHorizontal: 24, paddingVertical: 14, alignItems: 'center', gap: 8, marginBottom: 12 },
  connectBtnText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  manualBtn: { padding: 12 },
  manualBtnText: { fontSize: 14, color: '#FF6B35', fontWeight: '600' },
  formCard: { backgroundColor: '#1A1A1A', borderRadius: 20, padding: 20, marginBottom: 24 },
  formHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  formTitle: { fontSize: 18, fontWeight: '700', color: '#FFF' },
  inputGroup: { marginBottom: 16 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: '#CCC', marginBottom: 6 },
  input: { backgroundColor: '#0A0A0A', borderRadius: 12, padding: 14, fontSize: 16, color: '#FFF', borderWidth: 1, borderColor: '#333' },
  saveBtn: { backgroundColor: '#FF6B35', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 8 },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  compatSection: { marginBottom: 40 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#FFF', marginBottom: 12 },
  deviceItem: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, backgroundColor: '#1A1A1A', borderRadius: 12, marginBottom: 8 },
  deviceName: { fontSize: 14, color: '#CCC' },
});
