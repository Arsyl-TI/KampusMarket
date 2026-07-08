// src/components/CustomModal.tsx
import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';

interface CustomModalProps {
  visible: boolean;
  title: string;
  message: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  primaryBtnText: string;
  onPrimaryPress: () => void;
  secondaryBtnText?: string;
  onSecondaryPress?: () => void;
}

export default function CustomModal({
  visible,
  title,
  message,
  iconName = 'checkmark-circle', // Ikon default: sukses
  iconColor = '#10B981', // Warna default: hijau sukses
  primaryBtnText,
  onPrimaryPress,
  secondaryBtnText,
  onSecondaryPress,
}: CustomModalProps) {
  const { isDarkMode } = useThemeStore();

  const theme = {
    bg: isDarkMode ? '#1F2937' : '#FFFFFF',
    text: isDarkMode ? '#F9FAFB' : '#111827',
    textMuted: isDarkMode ? '#9CA3AF' : '#6B7280',
    primaryBtnBg: iconColor, // Tombol utama mengikuti warna ikon
    secondaryBtnBg: isDarkMode ? '#374151' : '#F3F4F6',
  };

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      {/* Latar Belakang Gelap Transparan */}
      <View style={styles.overlay}>
        
        {/* Kotak Popup Utama */}
        <View style={[styles.modalContainer, { backgroundColor: theme.bg }]}>
          
          {/* Ikon Lingkaran Melayang */}
          <View style={[styles.iconContainer, { backgroundColor: `${iconColor}15` }]}>
            <Ionicons name={iconName} size={48} color={iconColor} />
          </View>

          <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
          <Text style={[styles.message, { color: theme.textMuted }]}>{message}</Text>

          {/* Deretan Tombol */}
          <View style={styles.actionRow}>
            {secondaryBtnText && onSecondaryPress && (
              <TouchableOpacity 
                style={[styles.btn, styles.secondaryBtn, { backgroundColor: theme.secondaryBtnBg }]} 
                onPress={onSecondaryPress}
              >
                <Text style={[styles.secondaryBtnText, { color: theme.text }]}>{secondaryBtnText}</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity 
              style={[styles.btn, styles.primaryBtn, { backgroundColor: theme.primaryBtnBg }]} 
              onPress={onPrimaryPress}
            >
              <Text style={styles.primaryBtnText}>{primaryBtnText}</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Gelap dengan opacity 60%
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  message: { fontSize: 14, textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  
  actionRow: { flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
  btn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  primaryBtn: { marginLeft: 8 },
  secondaryBtn: { marginRight: 8 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  secondaryBtnText: { fontSize: 14, fontWeight: 'bold' },
});