// src/screens/CartScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCartStore, CartItem } from '../store/useCartStore';
import { useOrderStore } from '../store/useOrderStore';
import { useThemeStore } from '../store/useThemeStore';
import { formatToRupiah } from '../utils/format';
import CustomButton from '../components/CustomButton';
import CustomModal from '../components/CustomModal';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function CartScreen({ navigation }: any) {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCartStore();
  const { addOrder } = useOrderStore();
  const { isDarkMode } = useThemeStore();
  const insets = useSafeAreaInsets();

  // State untuk 2 Modal Berbeda
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const theme = {
    bg: isDarkMode ? '#111827' : '#F9FAFB',
    card: isDarkMode ? '#1F2937' : '#FFFFFF',
    text: isDarkMode ? '#F9FAFB' : '#111827',
    textMuted: isDarkMode ? '#9CA3AF' : '#6B7280',
    border: isDarkMode ? '#374151' : '#E5E7EB',
    btnBg: isDarkMode ? '#374151' : '#F9FAFB',
    primary: isDarkMode ? '#60A5FA' : '#2563EB',
  };

  const handleCheckout = () => {
    setShowConfirmModal(true); // 1. Tampilkan konfirmasi dulu
  };

  const processPayment = () => {
    setShowConfirmModal(false); // 2. Tutup konfirmasi
    // Simpan pesanan ke riwayat
    const newOrder = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      total: getTotalPrice(),
      items: [...cartItems],
      status: 'Diproses' as const
    };
    addOrder(newOrder);

    // Beri jeda 500ms agar transisi modal terasa halus (seolah sistem sedang memproses)
    setTimeout(() => {
      setShowSuccessModal(true); // 3. Tampilkan sukses
    }, 500);
  };

  const finishCheckout = () => {
    setShowSuccessModal(false); // 4. Tutup modal sukses
    clearCart(); // 5. Kosongkan keranjang
    navigation.navigate('HomeStack'); // 6. Kembali ke Home
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItemWrapper}>
      {/* Tombol Hapus (Di belakang ScrollView) */}
      <View style={styles.hiddenActionContainer}>
        <TouchableOpacity style={styles.deleteActionBtn} onPress={() => removeFromCart(item.id)}>
          <Ionicons name="trash" size={24} color="#FFFFFF" />
          <Text style={styles.deleteActionText}>Hapus</Text>
        </TouchableOpacity>
      </View>

      {/* Konten Utama (Bisa digeser) */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToOffsets={[0, 80]} // 80 adalah lebar tombol hapus
        decelerationRate="fast"
        contentContainerStyle={{ width: SCREEN_WIDTH - 32 + 80 }} // Lebar konten + lebar ruang geser
      >
        <View style={[styles.cartItem, { backgroundColor: theme.card, width: SCREEN_WIDTH - 32 }]}>
          <Image source={{ uri: item.thumbnail }} style={styles.itemImage} />
          <View style={styles.itemDetails}>
            <Text style={[styles.itemTitle, { color: theme.text }]} numberOfLines={2}>{item.title}</Text>
            <Text style={styles.itemPrice}>{formatToRupiah(item.price)}</Text>
            <View style={styles.actionRow}>
              <View style={[styles.quantityContainer, { borderColor: theme.border }]}>
                <TouchableOpacity style={[styles.qtyBtn, { backgroundColor: theme.btnBg }]} onPress={() => updateQuantity(item.id, -1)}>
                  <Ionicons name="remove" size={16} color={theme.text} />
                </TouchableOpacity>
                <Text style={[styles.qtyText, { color: theme.text }]}>{item.quantity}</Text>
                <TouchableOpacity style={[styles.qtyBtn, { backgroundColor: theme.btnBg }]} onPress={() => updateQuantity(item.id, 1)}>
                  <Ionicons name="add" size={16} color={theme.text} />
                </TouchableOpacity>
              </View>
              {/* Tombol tong sampah lama dihapus, diganti swipe-to-delete */}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );

  if (cartItems.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.bg }]}>
        <Ionicons name="cart-outline" size={80} color={theme.textMuted} />
        <Text style={[styles.emptyTitle, { color: theme.text }]}>Keranjang Kosong</Text>
        <Text style={[styles.emptySubtitle, { color: theme.textMuted }]}>Ayo cari barang bekas yang kamu butuhkan!</Text>
        <CustomButton title="Mulai Belanja" onPress={() => navigation.navigate('HomeStack')} style={{ width: 200, marginTop: 24 }} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      <View style={[styles.bottomBar, { 
        backgroundColor: theme.card, 
        borderTopColor: theme.border,
        paddingBottom: Math.max(insets.bottom, 12) 
      }]}>
        <View style={styles.summarySection}>
          <Text style={[styles.summaryLabel, { color: theme.textMuted }]}>Total Pembayaran</Text>
          <Text style={[styles.summaryValue, { color: theme.primary }]}>{formatToRupiah(getTotalPrice())}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout} activeOpacity={0.8}>
          <Text style={styles.checkoutBtnText}>Checkout</Text>
          <Ionicons name="chevron-forward" size={18} color="#FFFFFF" style={{ marginLeft: 4 }} />
        </TouchableOpacity>
      </View>

      {/* MODAL 1: KONFIRMASI */}
      <CustomModal
        visible={showConfirmModal}
        title="Konfirmasi Pesanan"
        message={`Total tagihan belanja Anda adalah ${formatToRupiah(getTotalPrice())}. Lanjutkan pembayaran?`}
        iconName="wallet"
        iconColor="#F59E0B" // Warna Kuning/Orange (Peringatan/Tunggu)
        primaryBtnText="Bayar Sekarang"
        onPrimaryPress={processPayment}
        secondaryBtnText="Batal"
        onSecondaryPress={() => setShowConfirmModal(false)}
      />

      {/* MODAL 2: SUKSES */}
      <CustomModal
        visible={showSuccessModal}
        title="Pembayaran Berhasil!"
        message="Terima kasih telah berbelanja di KampusMarket. Penjual akan segera memproses pesanan Anda."
        iconName="checkmark-circle"
        iconColor="#10B981" // Warna Hijau (Sukses)
        primaryBtnText="Kembali ke Beranda"
        onPrimaryPress={finishCheckout}
      />
    </View>
  );
}

// ... (Biarkan kode StyleSheet Anda tetap sama seperti sebelumnya) ...
const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyTitle: { fontSize: 20, fontWeight: 'bold', marginTop: 16 },
  emptySubtitle: { fontSize: 14, textAlign: 'center', marginTop: 8 },
  listContent: { padding: 16, paddingBottom: 120 },
  cartItemWrapper: { marginBottom: 12, position: 'relative' },
  hiddenActionContainer: { 
    position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, 
    backgroundColor: '#EF4444', borderRadius: 12, 
    justifyContent: 'center', alignItems: 'center' 
  },
  deleteActionBtn: { alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' },
  deleteActionText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold', marginTop: 4 },
  cartItem: { flexDirection: 'row', borderRadius: 12, padding: 12, shadowColor: '#000', shadowOpacity: 0.1, elevation: 2 },
  itemImage: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#4B5563', marginRight: 12 },
  itemDetails: { flex: 1, justifyContent: 'space-between' },
  itemTitle: { fontSize: 14, fontWeight: '600' },
  itemPrice: { fontSize: 14, fontWeight: 'bold', color: '#3B82F6', marginTop: 4 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 8 },
  qtyBtn: { padding: 6, borderRadius: 8 },
  qtyText: { paddingHorizontal: 12, fontSize: 14, fontWeight: 'bold' },
  bottomBar: { 
    position: 'absolute', bottom: 0, width: '100%', 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 16, 
    borderTopWidth: 1, elevation: 15,
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 8,
  },
  summarySection: { flex: 1 },
  summaryLabel: { fontSize: 12, fontWeight: '600', marginBottom: 2 },
  summaryValue: { fontSize: 18, fontWeight: '900' },
  checkoutBtn: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#10B981', 
    paddingVertical: 14, paddingHorizontal: 24, 
    borderRadius: 30, 
    shadowColor: '#10B981', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5,
  },
  checkoutBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});