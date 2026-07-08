import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useAuthStore } from '../store/useAuthStore';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Selamat Datang di KampusMarket',
    description: 'Tempat terbaik untuk mencari dan menjual barang bekas kebutuhan kampus dengan harga bersahabat.',
    icon: '🛍️'
  },
  {
    id: '2',
    title: 'Transaksi Mudah & Aman',
    description: 'Berkomunikasi langsung dengan penjual dari kampus yang sama. Lebih hemat ongkir dan terpercaya.',
    icon: '🤝'
  },
  {
    id: '3',
    title: 'Mulai Sekarang',
    description: 'Temukan buku, elektronik, dan berbagai perlengkapan kuliahmu di sini.',
    icon: '🚀'
  }
];

export default function OnboardingScreen({ navigation }: any) {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const completeOnboarding = useAuthStore(state => state.completeOnboarding);

  const handleNext = () => {
    if (activeSlide < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({ x: (activeSlide + 1) * width, animated: true });
    } else {
      completeOnboarding();
      navigation.replace('Login');
    }
  };

  const handleSkip = () => {
    completeOnboarding();
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
        <Text style={styles.skipText}>Lewati</Text>
      </TouchableOpacity>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={(e) => {
          const slide = Math.round(e.nativeEvent.contentOffset.x / width);
          if (slide !== activeSlide) setActiveSlide(slide);
        }}
        scrollEventThrottle={16}
      >
        {SLIDES.map((slide) => (
          <View key={slide.id} style={styles.slide}>
            <Text style={styles.emoji}>{slide.icon}</Text>
            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.description}>{slide.description}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, activeSlide === i && styles.activeDot]} />
          ))}
        </View>
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextText}>
            {activeSlide === SLIDES.length - 1 ? 'Mulai' : 'Selanjutnya'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  skipBtn: { position: 'absolute', top: 50, right: 20, zIndex: 10 },
  skipText: { color: '#6B7280', fontSize: 16, fontWeight: 'bold' },
  slide: { width, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emoji: { fontSize: 100, marginBottom: 40 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111827', textAlign: 'center', marginBottom: 16 },
  description: { fontSize: 16, color: '#6B7280', textAlign: 'center', lineHeight: 24 },
  footer: { padding: 40, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pagination: { flexDirection: 'row' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#D1D5DB', marginHorizontal: 4 },
  activeDot: { backgroundColor: '#2563EB', width: 24 },
  nextBtn: { backgroundColor: '#2563EB', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 24 },
  nextText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});
