// src/components/CustomButton.tsx
import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  ActivityIndicator, 
  TouchableOpacityProps 
} from 'react-native';
import { useThemeStore } from '../store/useThemeStore';

interface CustomButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  isLoading?: boolean;
}

export default function CustomButton({ 
  title, 
  variant = 'primary', 
  isLoading = false, 
  style, 
  disabled,
  ...props 
}: CustomButtonProps) {
  const { isDarkMode } = useThemeStore();
  const primaryColor = isDarkMode ? '#3B82F6' : '#2563EB'; // Menggunakan biru agar seragam, atau sesuaikan
  const outlineColor = isDarkMode ? '#60A5FA' : '#2563EB';
  
  // Menentukan warna background dan teks berdasarkan varian
  const getContainerStyle = () => {
    switch (variant) {
      case 'secondary': return { backgroundColor: isDarkMode ? '#374151' : '#4B5563' };
      case 'outline': return { backgroundColor: 'transparent', borderWidth: 1, borderColor: outlineColor };
      default: return { backgroundColor: primaryColor };
    }
  };

  const getTextStyle = () => {
    if (variant === 'outline') return { color: outlineColor };
    return { color: '#FFFFFF' };
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        getContainerStyle(),
        (disabled || isLoading) && styles.disabled,
        style,
      ]}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'outline' ? outlineColor : '#FFFFFF'} />
      ) : (
        <Text style={[styles.text, getTextStyle()]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginVertical: 8,
  },
  disabled: { opacity: 0.6 },
  text: { fontSize: 16, fontWeight: '600' },
});