// src/screens/ProfileScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Alert, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore'; // <-- Import Theme Store
import CustomButton from '../components/CustomButton';

export default function ProfileScreen({ navigation }: any) {
  const { user, logout } = useAuthStore();
  const { isDarkMode, toggleTheme } = useThemeStore(); // <-- Panggil state tema
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Definisikan warna dinamis berdasarkan state isDarkMode
  const themeColors = {
    background: isDarkMode ? '#111827' : '#F9FAFB',
    card: isDarkMode ? '#1F2937' : '#FFFFFF',
    textPrimary: isDarkMode ? '#F9FAFB' : '#111827',
    textSecondary: isDarkMode ? '#9CA3AF' : '#6B7280',
    divider: isDarkMode ? '#374151' : '#F3F4F6',
  };

  const handleLogout = () => {
    Alert.alert("Konfirmasi", "Yakin ingin keluar?", [
      { text: "Batal", style: "cancel" },
      { text: "Keluar", style: "destructive", onPress: async () => {
        setIsLoggingOut(true);
        await logout();
        setIsLoggingOut(false);
      }}
    ]);
  };

  if (!user) return null;

  return (
    <ScrollView 
      contentContainerStyle={[styles.container, { backgroundColor: themeColors.background }]} 
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={[styles.imageContainer, { borderColor: themeColors.card }]}>
          <Image source={{ uri: user.image }} style={styles.profileImage} />
        </View>
        <Text style={[styles.nameText, { color: themeColors.textPrimary }]}>
          {user.firstName} {user.lastName}
        </Text>
        <Text style={[styles.usernameText, { color: themeColors.textSecondary }]}>@{user.username}</Text>
      </View>

      <View style={[styles.infoCard, { backgroundColor: themeColors.card }]}>
        <Text style={[styles.sectionTitle, { color: themeColors.textPrimary }]}>Pengaturan</Text>
        
        {/* Toggle Dark Mode */}
        <View style={styles.settingRow}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name={isDarkMode ? 'moon' : 'sunny'} size={20} color={isDarkMode ? '#FBBF24' : '#F59E0B'} />
            <Text style={[styles.infoValue, { color: themeColors.textPrimary, marginLeft: 12 }]}>
              Mode Gelap
            </Text>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleTheme}
            trackColor={{ false: '#D1D5DB', true: '#3B82F6' }}
            thumbColor={'#FFFFFF'}
          />
        </View>

        <View style={[styles.divider, { backgroundColor: themeColors.divider }]} />

        <View style={styles.settingRow}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="mail-outline" size={20} color={themeColors.textSecondary} />
            <Text style={[styles.infoValue, { color: themeColors.textPrimary, marginLeft: 12 }]}>
              {user.email}
            </Text>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: themeColors.divider }]} />

        {/* Menu Riwayat Pesanan */}
        <TouchableOpacity 
          style={styles.settingRow} 
          onPress={() => navigation.navigate('OrderHistory')}
        >
          <View style={styles.settingLabelContainer}>
            <Ionicons name="receipt-outline" size={20} color={themeColors.textSecondary} />
            <Text style={[styles.infoValue, { color: themeColors.textPrimary, marginLeft: 12 }]}>
              Riwayat Pesanan
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={themeColors.textSecondary} />
        </TouchableOpacity>

      </View>

      <View style={styles.actionContainer}>
        <CustomButton title="Keluar Akun" onPress={handleLogout} variant="outline" isLoading={isLoggingOut} />
        <Text style={[styles.versionText, { color: themeColors.textSecondary }]}>KampusMarket v1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20 },
  header: { alignItems: 'center', marginTop: 20, marginBottom: 32 },
  imageContainer: {
    width: 120, height: 120, borderRadius: 60,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 16, borderWidth: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 5,
  },
  profileImage: { width: 112, height: 112, borderRadius: 56 },
  nameText: { fontSize: 24, fontWeight: 'bold' },
  usernameText: { fontSize: 16, marginTop: 4 },
  infoCard: { borderRadius: 16, padding: 20, marginBottom: 32, elevation: 2 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 16 },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 8 },
  settingLabelContainer: { flexDirection: 'row', alignItems: 'center' },
  infoValue: { fontSize: 14, fontWeight: '500' },
  divider: { height: 1, marginVertical: 12 },
  actionContainer: { flex: 1, justifyContent: 'flex-end', marginBottom: 20 },
  versionText: { textAlign: 'center', fontSize: 12, marginTop: 16 },
});