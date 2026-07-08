// src/components/SkeletonCard.tsx
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';

export default function SkeletonCard() {
  const { isDarkMode } = useThemeStore();
  const fadeAnim = useRef(new Animated.Value(0.3)).current;

  // Animasi berkedip (Pulse Effect)
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 0.3, duration: 800, useNativeDriver: true })
      ])
    ).start();
  }, [fadeAnim]);

  const bg = isDarkMode ? '#1F2937' : '#FFFFFF';
  const shimmer = isDarkMode ? '#374151' : '#E5E7EB';

  return (
    <View style={[styles.cardContainer, { backgroundColor: bg }]}>
      <Animated.View style={[styles.image, { backgroundColor: shimmer, opacity: fadeAnim }]} />
      <View style={styles.infoContainer}>
        {/* Skeleton Kategori */}
        <Animated.View style={[styles.textShim, { width: '40%', height: 12, backgroundColor: shimmer, opacity: fadeAnim, marginBottom: 8 }]} />
        {/* Skeleton Judul (2 Baris) */}
        <Animated.View style={[styles.textShim, { width: '90%', height: 16, backgroundColor: shimmer, opacity: fadeAnim, marginBottom: 4 }]} />
        <Animated.View style={[styles.textShim, { width: '70%', height: 16, backgroundColor: shimmer, opacity: fadeAnim, marginBottom: 12 }]} />
        {/* Skeleton Harga */}
        <Animated.View style={[styles.textShim, { width: '50%', height: 20, backgroundColor: shimmer, opacity: fadeAnim }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1, borderRadius: 12, margin: 6,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
    overflow: 'hidden',
  },
  image: { width: '100%', height: 150 },
  infoContainer: { padding: 12 },
  textShim: { borderRadius: 4 },
});