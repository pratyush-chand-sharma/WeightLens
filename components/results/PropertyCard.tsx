import React, { useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  interpolate,
} from "react-native-reanimated";
import { Colors } from "../../constants/Colors";

interface Props {
  label: string;           // "WEIGHT" | "VOLUME" | "DENSITY"
  value: number;           // numeric value
  unit: string;            // "grams" | "cm³" | "g/cm³"
  confidence: number;      // 0–1 confidence score
  range: [number, number]; // [min, max] confidence interval
  color: string;           // accent color from Colors
  glowColor: string;
  delay?: number;          // animation delay in ms
  onPress?: () => void;
}

export function PropertyCard({
  label, value, unit, confidence, range, color, glowColor, delay = 0, onPress
}: Props) {
  const translateY = useSharedValue(60);
  const opacity    = useSharedValue(0);
  const progress   = useSharedValue(0);
  const scale      = useSharedValue(0.95);

  useEffect(() => {
    translateY.value = withDelay(delay, withSpring(0, { damping: 15 }));
    opacity.value    = withDelay(delay, withTiming(1, { duration: 400 }));
    scale.value      = withDelay(delay, withSpring(1, { damping: 12 }));
    progress.value   = withDelay(delay + 400, withTiming(confidence, { duration: 800 }));
  }, [value, confidence]);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  const barStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const formatValue = (v: number, u: string) => {
    if (u === "g/cm³") return v.toFixed(3);
    if (v >= 1000) return `${(v / 1000).toFixed(2)}k`;
    return v % 1 === 0 ? v.toString() : v.toFixed(1);
  };

  return (
    <Animated.View style={[styles.card, cardStyle, { borderColor: `${color}30` }]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.inner}>
        {/* Glow effect */}
        <View style={[styles.glow, { backgroundColor: glowColor }]} />

        {/* Label */}
        <Text style={[styles.label, { color }]}>{label}</Text>

        {/* Value */}
        <Text style={styles.value}>{formatValue(value, unit)}</Text>
        <Text style={[styles.unit, { color: `${color}AA` }]}>{unit}</Text>

        {/* Confidence bar */}
        <View style={styles.barTrack}>
          <Animated.View style={[styles.barFill, barStyle, { backgroundColor: color }]} />
        </View>
        <Text style={styles.confidence}>{Math.round(confidence * 100)}% confidence</Text>

        {/* Range */}
        <Text style={styles.range}>
          {range[0].toFixed(unit === "g/cm³" ? 2 : 0)}–{range[1].toFixed(unit === "g/cm³" ? 2 : 0)} {unit}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: Colors.bg.secondary,
    overflow: "hidden",
    marginHorizontal: 4,
  },
  inner: {
    padding: 16,
    alignItems: "center",
  },
  glow: {
    position: "absolute",
    top: -20,
    width: 100,
    height: 100,
    borderRadius: 50,
    opacity: 0.15,
  },
  label: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  value: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.text.primary,
    marginBottom: 2,
  },
  unit: {
    fontSize: 12,
    fontWeight: "500",
    marginBottom: 12,
  },
  barTrack: {
    width: "100%",
    height: 4,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 2,
    overflow: "hidden",
    marginBottom: 6,
  },
  barFill: {
    height: 4,
    borderRadius: 2,
  },
  confidence: {
    fontSize: 10,
    color: Colors.text.tertiary,
    marginBottom: 4,
  },
  range: {
    fontSize: 9,
    color: Colors.text.tertiary,
    textAlign: "center",
  },
});
