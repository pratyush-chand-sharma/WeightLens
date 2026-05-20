import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Platform, Image,
} from 'react-native';
import { useRouter } from 'expo-router';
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
  borderMedium: 'rgba(255,255,255,0.12)',
  warning: '#FFB347',
};

function formatTimeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function HistoryScreen() {
  const router = useRouter();
  const { scans, deleteScan, toggleFavorite, clearHistory } = useScanStore();

  if (scans.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>History</Text>
          <Text style={styles.subtitle}>{scans.length} scans</Text>
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🔍</Text>
          <Text style={styles.emptyTitle}>No scans yet</Text>
          <Text style={styles.emptyText}>
            Scan an object to see its physical properties appear here
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>History</Text>
          <Text style={styles.subtitle}>{scans.length} scans</Text>
        </View>
        {scans.length > 0 && (
          <TouchableOpacity onPress={clearHistory} style={styles.clearButton} activeOpacity={0.7}>
            <Text style={styles.clearButtonText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {scans.map((scan) => (
          <TouchableOpacity
            key={scan.id}
            style={styles.scanCard}
            onPress={() => router.push(`/result/${scan.id}`)}
            activeOpacity={0.8}
          >
            <View style={styles.scanCardLeft}>
              {scan.imageUri ? (
                <Image source={{ uri: scan.imageUri }} style={styles.thumbnail} />
              ) : (
                <View style={[styles.thumbnail, styles.thumbnailPlaceholder]}>
                  <Text style={{ fontSize: 20 }}>📷</Text>
                </View>
              )}
            </View>

            <View style={styles.scanCardCenter}>
              <Text style={styles.scanCategory}>{scan.category}</Text>
              <View style={styles.propRow}>
                <View style={styles.propItem}>
                  <View style={[styles.propDot, { backgroundColor: C.accent }]} />
                  <Text style={styles.propValue}>{Number(scan.properties.weightG).toFixed(0)}g</Text>
                </View>
                <View style={styles.propItem}>
                  <View style={[styles.propDot, { backgroundColor: C.teal }]} />
                  <Text style={styles.propValue}>{Number(scan.properties.volumeCm3).toFixed(1)}cm³</Text>
                </View>
                <View style={styles.propItem}>
                  <View style={[styles.propDot, { backgroundColor: C.coral }]} />
                  <Text style={styles.propValue}>{Number(scan.properties.densityGcm3).toFixed(2)}</Text>
                </View>
              </View>
              <Text style={styles.scanTime}>{formatTimeAgo(scan.timestamp)}</Text>
            </View>

            <View style={styles.scanCardRight}>
              <TouchableOpacity
                onPress={(e) => { e.stopPropagation(); toggleFavorite(scan.id); }}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={{ fontSize: 18 }}>{scan.isFavorite ? '⭐' : '☆'}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={(e) => { e.stopPropagation(); deleteScan(scan.id); }}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={{ fontSize: 14, color: C.coral }}>✕</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: C.text,
    letterSpacing: -0.5,
    fontFamily: Platform.OS === 'web' ? "Inter, system-ui, sans-serif" : undefined,
  },
  subtitle: { fontSize: 14, color: C.textSecondary, marginTop: 2 },
  clearButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255,107,107,0.12)',
    borderRadius: 8,
  },
  clearButtonText: { fontSize: 12, fontWeight: '600', color: C.coral },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  emptyEmoji: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: C.text, marginBottom: 8 },
  emptyText: { fontSize: 14, color: C.textMuted, textAlign: 'center', maxWidth: 260 },
  list: { paddingHorizontal: 24, paddingBottom: 40, gap: 10 },
  scanCard: {
    flexDirection: 'row',
    backgroundColor: C.bgCard,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    gap: 12,
  },
  scanCardLeft: {},
  thumbnail: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: C.bgElevated,
  },
  thumbnailPlaceholder: { justifyContent: 'center', alignItems: 'center' },
  scanCardCenter: { flex: 1, gap: 4 },
  scanCategory: {
    fontSize: 15,
    fontWeight: '700',
    color: C.text,
    textTransform: 'capitalize',
  },
  propRow: { flexDirection: 'row', gap: 10 },
  propItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  propDot: { width: 6, height: 6, borderRadius: 3 },
  propValue: { fontSize: 11, color: C.textSecondary, fontWeight: '500' },
  scanTime: { fontSize: 11, color: C.textMuted },
  scanCardRight: { gap: 12, alignItems: 'center' },
});
