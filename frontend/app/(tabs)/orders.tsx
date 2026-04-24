import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { useFontSize } from '../../contexts/FontSizeContext';

const STATUS_ITEMS = [
  { label: '결제완료', count: 0, icon: 'card-outline', color: Colors.primary, route: '/order/paid' },
  { label: '배송준비', count: 0, icon: 'cube-outline', color: '#E65100', route: '/order/preparing' },
  { label: '배송중', count: 0, icon: 'car-outline', color: '#1565C0', route: '/order/shipping' },
  { label: '배송완료', count: 0, icon: 'checkmark-circle-outline', color: Colors.success, route: '/order/delivered' },
];

export default function OrdersScreen() {
  const router = useRouter();
  const { fontSize } = useFontSize();

  return (
    <View style={styles.container}>
      {/* 주문 상태 탭 */}
      <View style={styles.statusRow}>
        {STATUS_ITEMS.map((s) => (
          <TouchableOpacity
            key={s.label}
            style={styles.statusItem}
            onPress={() => router.push(s.route as any)}
          >
            <View style={[styles.statusIconWrap, { backgroundColor: s.color + '15' }]}>
              <Ionicons name={s.icon as any} size={22} color={s.color} />
            </View>
            <Text style={[styles.statusCount, { color: s.color, fontSize: fontSize(18) }]}>{s.count}</Text>
            <Text style={[styles.statusLabel, { fontSize: fontSize(12) }]}>{s.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 빈 주문 */}
      <View style={styles.emptySection}>
        <View style={styles.emptyIconWrap}>
          <Ionicons name="receipt-outline" size={52} color={Colors.textLight} />
        </View>
        <Text style={[styles.emptyText, { fontSize: fontSize(16) }]}>주문 내역이 없습니다</Text>
        <Text style={[styles.emptySub, { fontSize: fontSize(13) }]}>이음농장에서 신선한 농산물을 만나보세요</Text>
        <TouchableOpacity
          style={styles.shopBtn}
          onPress={() => router.replace('/(tabs)')}
        >
          <Ionicons name="cart-outline" size={18} color="#fff" />
          <Text style={styles.shopBtnText}>쇼핑하러 가기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  statusRow: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    paddingVertical: 20,
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  statusItem: { flex: 1, alignItems: 'center' },
  statusIconWrap: {
    width: 44, height: 44, borderRadius: 22,
    alignItems: 'center', justifyContent: 'center', marginBottom: 6,
  },
  statusCount: { fontSize: 18, fontWeight: 'bold' },
  statusLabel: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  emptySection: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyIconWrap: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: Colors.backgroundGray,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  emptyText: { fontSize: 16, fontWeight: '600', color: Colors.text },
  emptySub: { fontSize: 13, color: Colors.textSecondary, marginTop: 8 },
  shopBtn: {
    marginTop: 24, flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: Colors.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 10,
  },
  shopBtnText: { color: Colors.white, fontWeight: 'bold', fontSize: 15 },
});
