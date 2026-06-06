import React, { useState, useCallback, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Platform, Image, ActivityIndicator, Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useScanStore } from '../../store/useScanStore';
import { loadModels } from '../../services/inference';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';

const C = {
  bg: '#0A0A0F',
  bgCard: '#13131A',
  bgElevated: '#1C1C27',
  accent: '#6C63FF',
  accentGlow: 'rgba(108,99,255,0.15)',
  teal: '#00D4AA',
  coral: '#FF6B6B',
  amber: '#FFB347',
  text: '#F0F0FF',
  textSecondary: '#9B9BAA',
  textMuted: '#5A5A6E',
  border: 'rgba(255,255,255,0.06)',
  borderMedium: 'rgba(255,255,255,0.12)',
};

function fmt(val: number, decimals = 1): string {
  return Number(val).toFixed(decimals);
}

export default function CameraScreen() {
  const router = useRouter();
  const { runScan, saveScan, currentScan, inferenceStatus, error } = useScanStore();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);

  const handlePickImage = useCallback(async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleTakePicture = useCallback(async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 1,
      });
      if (photo) setSelectedImage(photo.uri);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleScan = useCallback(async () => {
    let imgToScan = selectedImage;
    if (!imgToScan && cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({ quality: 1 });
        if (photo) {
          setSelectedImage(photo.uri);
          imgToScan = photo.uri;
        }
      } catch (e) {
        console.error(e);
        return;
      }
    }

    if (!imgToScan) return;
    try {
      await loadModels();
      const result = await runScan(imgToScan);
      saveScan(result);
    } catch (err) {
      console.error('Scan failed:', err);
    }
  }, [selectedImage, runScan, saveScan]);

  const resetImage = () => {
    setSelectedImage(null);
  };

  const isProcessing = inferenceStatus === 'processing';

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.title}>WeightLens</Text>
              <Text style={styles.subtitle}>Point · Scan · Know</Text>
            </View>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Ready</Text>
            </View>
          </View>
        </View>

        <View style={styles.viewfinder}>
          {selectedImage ? (
            <Image source={{ uri: selectedImage }} style={styles.preview} resizeMode="cover" />
          ) : permission?.granted ? (
            <CameraView style={styles.preview} ref={cameraRef} facing="back" />
          ) : (
            <TouchableOpacity style={styles.placeholderContent} onPress={requestPermission}>
              <View style={styles.placeholderIcon}>
                <Text style={styles.placeholderEmoji}>📸</Text>
              </View>
              <Text style={styles.placeholderText}>Tap to enable camera</Text>
              <Text style={styles.placeholderHint}>Camera access is required for scanning</Text>
            </TouchableOpacity>
          )}

          <View style={styles.cornerTL} />
          <View style={styles.cornerTR} />
          <View style={styles.cornerBL} />
          <View style={styles.cornerBR} />

          {selectedImage && (
            <View style={styles.imageOverlay}>
              <Text style={styles.overlayText}>Image loaded</Text>
            </View>
          )}
        </View>

        <View style={styles.actions}>
          <View style={styles.actionRow}>
            {selectedImage ? (
              <TouchableOpacity style={styles.actionButton} onPress={resetImage} activeOpacity={0.7}>
                <Text style={styles.actionEmoji}>✕</Text>
                <Text style={styles.actionLabel}>Reset</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.actionButton} onPress={handlePickImage} activeOpacity={0.7}>
                <Text style={styles.actionEmoji}>🖼</Text>
                <Text style={styles.actionLabel}>Gallery</Text>
              </TouchableOpacity>
            )}

            {!selectedImage && permission?.granted && (
              <TouchableOpacity style={styles.actionButton} onPress={handleTakePicture} activeOpacity={0.7}>
                <Text style={styles.actionEmoji}>📸</Text>
                <Text style={styles.actionLabel}>Capture</Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            style={[styles.scanButton, (!selectedImage && !permission?.granted) && styles.scanButtonDisabled]}
            onPress={handleScan}
            disabled={(!selectedImage && !permission?.granted) || isProcessing}
            activeOpacity={0.8}
          >
            {isProcessing ? (
              <View style={styles.scanningRow}>
                <ActivityIndicator color="#fff" size="small" />
                <Text style={styles.scanButtonText}>  Analyzing...</Text>
              </View>
            ) : (
              <Text style={styles.scanButtonText}>⚡  Scan Object</Text>
            )}
          </TouchableOpacity>

          {error && inferenceStatus === 'error' && (
            <View style={styles.errorMessage}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}
        </View>

        {currentScan && inferenceStatus === 'complete' && (
          <View style={styles.resultSection}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultTitle}>Results</Text>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>
                  {currentScan.category} · {Math.round(currentScan.categoryConfidence * 100)}%
                </Text>
              </View>
            </View>

            <View style={styles.resultCards}>
              <View style={[styles.resultCard, { borderColor: 'rgba(108,99,255,0.25)' }]}>
                <Text style={[styles.cardLabel, { color: C.accent }]}>WEIGHT</Text>
                <Text style={styles.cardValue}>{fmt(currentScan.properties.weightG, 0)}</Text>
                <Text style={[styles.cardUnit, { color: 'rgba(108,99,255,0.6)' }]}>grams</Text>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: '85%', backgroundColor: C.accent }]} />
                </View>
                <Text style={styles.cardRange}>
                  {fmt(currentScan.properties.weightConfidence[0], 0)}–{fmt(currentScan.properties.weightConfidence[1], 0)} g
                </Text>
              </View>

              <View style={[styles.resultCard, { borderColor: 'rgba(0,212,170,0.25)' }]}>
                <Text style={[styles.cardLabel, { color: C.teal }]}>VOLUME</Text>
                <Text style={styles.cardValue}>{fmt(currentScan.properties.volumeCm3, 1)}</Text>
                <Text style={[styles.cardUnit, { color: 'rgba(0,212,170,0.6)' }]}>cm³</Text>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: '78%', backgroundColor: C.teal }]} />
                </View>
                <Text style={styles.cardRange}>
                  {fmt(currentScan.properties.volumeConfidence[0], 0)}–{fmt(currentScan.properties.volumeConfidence[1], 0)} cm³
                </Text>
              </View>

              <View style={[styles.resultCard, { borderColor: 'rgba(255,107,107,0.25)' }]}>
                <Text style={[styles.cardLabel, { color: C.coral }]}>DENSITY</Text>
                <Text style={styles.cardValue}>{fmt(currentScan.properties.densityGcm3, 2)}</Text>
                <Text style={[styles.cardUnit, { color: 'rgba(255,107,107,0.6)' }]}>g/cm³</Text>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: '92%', backgroundColor: C.coral }]} />
                </View>
                <Text style={styles.cardRange}>
                  {fmt(currentScan.properties.densityConfidence[0], 2)}–{fmt(currentScan.properties.densityConfidence[1], 2)}
                </Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const CORNER = {
  position: 'absolute' as const,
  width: 28,
  height: 28,
  borderColor: C.accent,
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  scrollContent: { paddingBottom: 40 },
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: C.text,
    letterSpacing: -0.5,
    fontFamily: Platform.OS === 'web' ? 'Inter, system-ui, sans-serif' : undefined,
  },
  subtitle: { fontSize: 13, color: C.textMuted, marginTop: 2, letterSpacing: 2 },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,212,170,0.08)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(0,212,170,0.15)',
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.teal },
  statusText: { fontSize: 11, fontWeight: '600', color: C.teal, letterSpacing: 0.5 },
  viewfinder: {
    marginHorizontal: 20,
    aspectRatio: 4 / 3,
    maxHeight: 400,
    borderRadius: 20,
    backgroundColor: C.bgCard,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  preview: { width: '100%', height: '100%' },
  placeholderContent: { alignItems: 'center', gap: 12 },
  placeholderIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(108,99,255,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  placeholderEmoji: { fontSize: 32 },
  placeholderText: { fontSize: 15, fontWeight: '600', color: C.textSecondary },
  placeholderHint: { fontSize: 12, color: C.textMuted, textAlign: 'center', maxWidth: 220 },
  cornerTL: { ...CORNER, top: 14, left: 14, borderTopWidth: 2.5, borderLeftWidth: 2.5, borderTopLeftRadius: 8 },
  cornerTR: { ...CORNER, top: 14, right: 14, borderTopWidth: 2.5, borderRightWidth: 2.5, borderTopRightRadius: 8 },
  cornerBL: { ...CORNER, bottom: 14, left: 14, borderBottomWidth: 2.5, borderLeftWidth: 2.5, borderBottomLeftRadius: 8 },
  cornerBR: { ...CORNER, bottom: 14, right: 14, borderBottomWidth: 2.5, borderRightWidth: 2.5, borderBottomRightRadius: 8 },
  imageOverlay: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  overlayText: { fontSize: 10, color: '#fff', fontWeight: '600', letterSpacing: 0.5 },
  actions: { paddingHorizontal: 20, paddingTop: 16, gap: 10 },
  actionRow: { flexDirection: 'row', gap: 10 },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: C.bgElevated,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: C.borderMedium,
    gap: 8,
  },
  actionEmoji: { fontSize: 16 },
  actionLabel: { fontSize: 14, fontWeight: '600', color: C.text },
  scanButton: {
    backgroundColor: C.accent,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: C.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
  },
  scanButtonDisabled: { opacity: 0.35 },
  scanButtonText: { fontSize: 15, fontWeight: '700', color: '#fff', letterSpacing: 0.3 },
  scanningRow: { flexDirection: 'row', alignItems: 'center' },
  errorMessage: {
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(255,107,107,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,107,107,0.25)',
  },
  errorText: {
    fontSize: 13,
    color: C.coral,
    textAlign: 'center',
  },
  resultSection: { paddingHorizontal: 20, paddingTop: 24 },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  resultTitle: { fontSize: 18, fontWeight: '700', color: C.text },
  categoryBadge: {
    backgroundColor: 'rgba(108,99,255,0.08)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(108,99,255,0.15)',
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: C.accent,
    textTransform: 'capitalize',
  },
  resultCards: { flexDirection: 'row', gap: 8 },
  resultCard: {
    flex: 1,
    backgroundColor: C.bgCard,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
  },
  cardLabel: { fontSize: 9, fontWeight: '700', letterSpacing: 1.5, marginBottom: 6 },
  cardValue: { fontSize: 22, fontWeight: '800', color: C.text, marginBottom: 2 },
  cardUnit: { fontSize: 10, fontWeight: '500', marginBottom: 10 },
  barTrack: {
    width: '100%',
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 6,
  },
  barFill: { height: 3, borderRadius: 2 },
  cardRange: { fontSize: 9, color: C.textMuted, textAlign: 'center' },
});
