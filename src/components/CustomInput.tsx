// src/components/CustomInput.tsx
import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  StyleSheet, 
  TextInputProps, 
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';

interface CustomInputProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
}

export default function CustomInput({ 
  label, 
  error, 
  isPassword = false, 
  ...props 
}: CustomInputProps) {
  const [isSecure, setIsSecure] = useState(isPassword);
  const { isDarkMode } = useThemeStore();
  
  const themeColors = {
    label: isDarkMode ? '#E5E7EB' : '#374151',
    inputBg: isDarkMode ? '#1F2937' : '#F9FAFB',
    inputBorder: isDarkMode ? '#4B5563' : '#D1D5DB',
    inputText: isDarkMode ? '#F9FAFB' : '#111827',
    iconColor: isDarkMode ? '#9CA3AF' : '#6B7280',
    placeholderColor: isDarkMode ? '#6B7280' : '#9CA3AF',
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: themeColors.label }]}>{label}</Text>
      
      <View style={[
        styles.inputContainer, 
        { backgroundColor: themeColors.inputBg, borderColor: themeColors.inputBorder },
        error ? styles.inputError : null
      ]}>
        <TextInput
          style={[styles.input, { color: themeColors.inputText }]}
          secureTextEntry={isSecure}
          placeholderTextColor={themeColors.placeholderColor}
          // Tambahkan baris di bawah ini untuk mematikan huruf besar otomatis pada password
          autoCapitalize={isPassword ? 'none' : props.autoCapitalize} 
          {...props}
        />
        
        {/* Tombol Mata (Show/Hide Password) */}
        {isPassword && (
          <TouchableOpacity 
            onPress={() => setIsSecure(!isSecure)} 
            style={styles.eyeIcon}
          >
            <Ionicons 
              name={isSecure ? 'eye-off' : 'eye'} 
              size={20} 
              color={themeColors.iconColor} 
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Pesan Error Validasi */}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16, width: '100%' },
  label: { fontSize: 14, fontWeight: '500', marginBottom: 6 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
  },
  inputError: { borderColor: '#EF4444' }, // Warna merah jika ada error
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 14,
  },
  eyeIcon: { padding: 12 },
  errorText: { fontSize: 12, color: '#EF4444', marginTop: 4 },
});