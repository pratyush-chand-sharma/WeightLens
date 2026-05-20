import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Platform, Image,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useScanStore } from '../../store/useScanStore';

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
};

export default function ResultScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const scan = useScanStore((s) => s.scans.find((sc) => sc.id === id));

  if (!scan) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🔍</Text>
          <Text style={styles.emptyTitle}>Scan not found</Text>
        </View>
      </View>
    );
  }

  const cards = [
    {
      label: 'WEIGHT',
      value: scan.properties.weightG,
      unit: 'grams',
      range: scan.properties.weightConfidence,
      color: C.accent,
      glow: 'rgba(108,99,255,0.15)',
    },
    {
      label: 'VOLUME',
      value: scan.properties.volumeCm3,
      unit: 'cm³',
      range: scan.properties.volumeConfidence,
      color: C.teal,
      glow: 'rgba(0,212,170,0.15)',
    },
    {
      label: 'DENSITY',
      value: scan.properties.densityGcm3,
      unit: 'g/cm³',
      range: scan.properties.densityConfidence,
      color: C.coral,
      glow: 'rgba(255,107,107,0.15)',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scan Result</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {scan.imageUri && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: scan.imageUri }} style={styles.image} resizeMode="cover" />
          </View>
        )}

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{scan.category}</Text>
          <Text style={styles.confidenceText}>
            {Math.round(scan.categoryConfidence * 100)}% confidence
          </Text>
        </View>

        <View style={styles.cardsContainer}>
          {cards.map((card) => (
            <View key={card.label} style={[styles.propertyCard, { borderColor: `${card.color}30` }]}>
              <View style={[styles.glowDot, { backgroundColor: card.glow }]} />
              <Text style={[styles.cardLabel, { color: card.color }]}>{card.label}</Text>
              <Text style={styles.cardValue}>
                {card.unit === 'g/cm³' ? card.value.toFixed(3) : card.value.toFixed(1)}
              </Text>
              <Text style={[styles.cardUnit, { color: `${card.color}AA` }]}>{card.unit}</Text>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    { backgroundColor: card.color, width: '85%' },
                  ]}
                />
              </View>
              <Text style={styles.rangeText}>
                {card.range[0].toFixed(card.unit === 'g/cm³' ? 2 : 0)}–
                {card.range[1].toFixed(card.unit === 'g/cm³' ? 2 : 0)} {card.unit}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.timestampRow}>
          <Text style={styles.timestampText}>
            Scanned {new Date(scan.timestamp).toLocaleString()}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: {
    paddingTop: 52,
    paddingHorizontal: 20,
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: { padding: 8 },
  backText: { fontSize: 16, fontWeight: '600', color: C.accent },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: C.text,
    fontFamily: Platform.OS === 'web' ? 'Inter, system-ui, sans-serif' : undefined,
  },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 60 },
  imageContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: C.border,
  },
  image: { width: '100%', height: 240 },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: C.bgCard,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 20,
  },
  categoryText: {
    fontSize: 18,
    fontWeight: '700',
    color: C.text,
    textTransform: 'capitalize',
    marginBottom: 2,
  },
  confidenceText: { fontSize: 12, color: C.textMuted },
  cardsContainer: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  propertyCard: {
    flex: 1,
    backgroundColor: C.bgCard,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    overflow: 'hidden',
  },
  glowDot: {
    position: 'absolute',
    top: -16,
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  cardLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, marginBottom: 8 },
  cardValue: { fontSize: 26, fontWeight: '800', color: C.text, marginBottom: 2 },
  cardUnit: { fontSize: 11, fontWeight: '500', marginBottom: 12 },
  barTrack: {
    width: '100%',
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 6,
  },
  barFill: { height: 3, borderRadius: 2 },
  rangeText: { fontSize: 9, color: C.textMuted, textAlign: 'center' },
  timestampRow: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: C.bgCard,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
  },
  timestampText: { fontSize: 12, color: C.textMuted, textAlign: 'center' },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: C.text },
});
