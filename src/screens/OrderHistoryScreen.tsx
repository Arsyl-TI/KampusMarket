import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useOrderStore, Order } from '../store/useOrderStore';
import { useThemeStore } from '../store/useThemeStore';
import { Ionicons } from '@expo/vector-icons';
import { formatToRupiah } from '../utils/format';

export default function OrderHistoryScreen({ navigation }: any) {
  const { orders } = useOrderStore();
  const { isDarkMode } = useThemeStore();

  const theme = {
    bg: isDarkMode ? '#111827' : '#F9FAFB',
    card: isDarkMode ? '#1F2937' : '#FFFFFF',
    text: isDarkMode ? '#F9FAFB' : '#111827',
    textMuted: isDarkMode ? '#9CA3AF' : '#6B7280',
    border: isDarkMode ? '#374151' : '#E5E7EB',
    primary: isDarkMode ? '#60A5FA' : '#2563EB',
  };

  const renderItem = ({ item }: { item: Order }) => {
    const orderDate = new Date(item.date).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
    return (
      <View style={[styles.orderCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.headerRow}>
          <View style={styles.dateInfo}>
            <Ionicons name="calendar-outline" size={16} color={theme.textMuted} />
            <Text style={[styles.dateText, { color: theme.textMuted }]}>{orderDate}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
        
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        
        <View style={styles.bodyRow}>
          <View style={styles.itemSummary}>
            <Text style={[styles.itemTitle, { color: theme.text }]} numberOfLines={1}>
              {item.items[0]?.title}
            </Text>
            {item.items.length > 1 && (
              <Text style={[styles.itemCount, { color: theme.textMuted }]}>
                +{item.items.length - 1} produk lainnya
              </Text>
            )}
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <View style={styles.footerRow}>
          <Text style={[styles.totalLabel, { color: theme.textMuted }]}>Total Belanja</Text>
          <Text style={[styles.totalValue, { color: theme.primary }]}>{formatToRupiah(item.total)}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="receipt-outline" size={64} color={theme.textMuted} />
          <Text style={[styles.emptyText, { color: theme.text }]}>Belum ada transaksi</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { padding: 16 },
  orderCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  dateInfo: { flexDirection: 'row', alignItems: 'center' },
  dateText: { marginLeft: 8, fontSize: 12 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  statusText: { color: '#3B82F6', fontSize: 12, fontWeight: 'bold' },
  divider: { height: 1, marginVertical: 12 },
  bodyRow: { flexDirection: 'row', alignItems: 'center' },
  itemSummary: { flex: 1 },
  itemTitle: { fontSize: 16, fontWeight: 'bold' },
  itemCount: { fontSize: 12, marginTop: 4 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 14 },
  totalValue: { fontSize: 16, fontWeight: 'bold' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { marginTop: 16, fontSize: 16 },
});
