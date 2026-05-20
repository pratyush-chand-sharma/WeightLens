import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';

const C = {
  bg: '#0A0A0F',
  bgCard: '#13131A',
  border: 'rgba(255,255,255,0.06)',
  accent: '#6C63FF',
  muted: '#5A5A6E',
  tabActive: '#6C63FF',
};

function TabIcon({ label, emoji, focused }: { label: string; emoji: string; focused: boolean }) {
  return (
    <View style={styles.tabIcon}>
      <Text style={[styles.emoji, focused && styles.emojiActive]}>{emoji}</Text>
      <Text style={[styles.tabLabel, focused ? styles.tabLabelActive : styles.tabLabelInactive]}>
        {label}
      </Text>
      {focused && <View style={styles.indicator} />}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: C.bgCard,
          borderTopColor: C.border,
          borderTopWidth: 1,
          height: Platform.OS === 'web' ? 64 : 72,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'web' ? 8 : 12,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="history"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="📋" label="History" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="camera"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="⚡" label="Scan" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="⚙️" label="Settings" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    position: 'relative',
  },
  emoji: {
    fontSize: 18,
    opacity: 0.45,
  },
  emojiActive: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.5,
    fontFamily: Platform.OS === 'web' ? 'Inter, system-ui, sans-serif' : undefined,
  },
  tabLabelActive: {
    color: C.tabActive,
  },
  tabLabelInactive: {
    color: C.muted,
  },
  indicator: {
    position: 'absolute',
    top: -10,
    width: 16,
    height: 2,
    borderRadius: 1,
    backgroundColor: C.tabActive,
  },
});
