import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Switch, Platform,
} from 'react-native';

const C = {
  bg: '#0A0A0F',
  bgCard: '#13131A',
  bgElevated: '#1C1C27',
  accent: '#6C63FF',
  teal: '#00D4AA',
  coral: '#FF6B6B',
  text: '#F0F0FF',
  textSecondary: '#9B9BAA',
  textMuted: '#5A5A6E',
  border: 'rgba(255,255,255,0.06)',
  borderMedium: 'rgba(255,255,255,0.12)',
};

type Units = 'metric' | 'imperial';

interface SettingToggleProps {
  label: string;
  description: string;
  value: boolean;
  onToggle: () => void;
}

function SettingToggle({ label, description, value, onToggle }: SettingToggleProps) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingInfo}>
        <Text style={styles.settingLabel}>{label}</Text>
        <Text style={styles.settingDesc}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: C.bgElevated, true: C.accent }}
        thumbColor="#fff"
      />
    </View>
  );
}

export default function SettingsScreen() {
  const [units, setUnits] = useState<Units>('metric');
  const [showConfidence, setShowConfidence] = useState(true);
  const [enableHaptics, setEnableHaptics] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>UNITS</Text>
          <View style={styles.unitSelector}>
            <TouchableOpacity
              style={[styles.unitOption, units === 'metric' && styles.unitOptionActive]}
              onPress={() => setUnits('metric')}
              activeOpacity={0.8}
            >
              <Text style={[styles.unitText, units === 'metric' && styles.unitTextActive]}>
                Metric
              </Text>
              <Text style={styles.unitDetail}>g, cm³, g/cm³</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.unitOption, units === 'imperial' && styles.unitOptionActive]}
              onPress={() => setUnits('imperial')}
              activeOpacity={0.8}
            >
              <Text style={[styles.unitText, units === 'imperial' && styles.unitTextActive]}>
                Imperial
              </Text>
              <Text style={styles.unitDetail}>oz, fl oz, lb/ft³</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>DISPLAY</Text>
          <View style={styles.settingsGroup}>
            <SettingToggle
              label="Confidence Intervals"
              description="Show prediction uncertainty ranges"
              value={showConfidence}
              onToggle={() => setShowConfidence(!showConfidence)}
            />
            <View style={styles.divider} />
            <SettingToggle
              label="Haptic Feedback"
              description="Vibrate on scan completion"
              value={enableHaptics}
              onToggle={() => setEnableHaptics(!enableHaptics)}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>MODEL</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Architecture</Text>
              <Text style={styles.infoValue}>EfficientNet-B1</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Task</Text>
              <Text style={styles.infoValue}>Multi-task Regression</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Outputs</Text>
              <Text style={styles.infoValue}>Weight, Volume, Density</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Dataset</Text>
              <Text style={styles.infoValue}>Nutrition5k</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Input Size</Text>
              <Text style={styles.infoValue}>224 × 224 px</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ABOUT</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Version</Text>
              <Text style={styles.infoValue}>1.0.0</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Inference</Text>
              <Text style={[styles.infoValue, { color: C.teal }]}>On-Device</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { paddingTop: 60, paddingHorizontal: 24, paddingBottom: 16 },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: C.text,
    letterSpacing: -0.5,
    fontFamily: Platform.OS === 'web' ? 'Inter, system-ui, sans-serif' : undefined,
  },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },
  section: { marginBottom: 28 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: C.textMuted,
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  unitSelector: { flexDirection: 'row', gap: 10 },
  unitOption: {
    flex: 1,
    backgroundColor: C.bgCard,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  unitOptionActive: {
    borderColor: C.accent,
    backgroundColor: 'rgba(108,99,255,0.08)',
  },
  unitText: { fontSize: 16, fontWeight: '700', color: C.textSecondary, marginBottom: 4 },
  unitTextActive: { color: C.accent },
  unitDetail: { fontSize: 11, color: C.textMuted },
  settingsGroup: {
    backgroundColor: C.bgCard,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  settingInfo: { flex: 1, marginRight: 12 },
  settingLabel: { fontSize: 15, fontWeight: '600', color: C.text, marginBottom: 2 },
  settingDesc: { fontSize: 12, color: C.textMuted },
  divider: { height: 1, backgroundColor: C.border, marginHorizontal: 16 },
  infoCard: {
    backgroundColor: C.bgCard,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  infoLabel: { fontSize: 14, color: C.textSecondary },
  infoValue: { fontSize: 14, fontWeight: '600', color: C.text },
});
