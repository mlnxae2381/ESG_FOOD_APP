import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const COUPONS = [
  { id: '1', title: '신규회원 환영 쿠폰', discount: '1,000원', min: '5,000원 이상', period: '가입 후 30일', used: false },
  { id: '2', title: '첫 구매 할인', discount: '2,000원', min: '15,000원 이상', period: '가입 후 7일', used: false },
  { id: '3', title: '공동구매 할인', discount: '10%', min: '20,000원 이상', period: '2026.04.30까지', used: false },
  { id: '4', title: '제철 과일 특별 쿠폰', discount: '3,000원', min: '20,000원 이상', period: '2026.04.30까지', used: false },
  { id: '5', title: '무료배송 쿠폰', discount: '배송비 무료', min: '10,000원 이상', period: '2026.05.31까지', used: false },
];

export default function CouponScreen() {
  return (
    <View style={styles.container}>
      {/* 쿠폰 등록 */}
      <View style={styles.registerRow}>
        <View style={styles.registerInput}>
          <Text style={styles.registerPlaceholder}>쿠폰 코드를 입력하세요</Text>
        </View>
        <TouchableOpacity style={styles.registerBtn}>
          <Text style={styles.registerBtnText}>등록</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.countText}>보유 쿠폰 {COUPONS.length}장</Text>

      <ScrollView style={styles.list}>
        {COUPONS.map(c => (
          <View key={c.id} style={styles.couponCard}>
            <View style={styles.couponLeft}>
              <Text style={styles.couponDiscount}>{c.discount}</Text>
              <Text style={styles.couponMin}>({c.min} 구매 시)</Text>
            </View>
            <View style={styles.couponDivider} />
            <View style={styles.couponRight}>
              <Text style={styles.couponTitle}>{c.title}</Text>
              <Text style={styles.couponPeriod}>{c.period}</Text>
              <TouchableOpacity style={styles.useBtn}>
                <Text style={styles.useBtnText}>사용하기</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  registerRow: { flexDirection: 'row', padding: 16, gap: 8, backgroundColor: Colors.white },
  registerInput: {
    flex: 1, backgroundColor: Colors.backgroundGray, borderRadius: 8,
    paddingHorizontal: 14, paddingVertical: 12,
  },
  registerPlaceholder: { color: Colors.textLight, fontSize: 14 },
  registerBtn: { backgroundColor: Colors.primary, borderRadius: 8, paddingHorizontal: 20, justifyContent: 'center' },
  registerBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  countText: { fontSize: 14, fontWeight: '600', color: Colors.text, padding: 16, paddingBottom: 8 },
  list: { flex: 1, paddingHorizontal: 16 },
  couponCard: {
    flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 12,
    marginBottom: 10, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border,
  },
  couponLeft: {
    width: 100, backgroundColor: '#E8F5E9', alignItems: 'center',
    justifyContent: 'center', padding: 12,
  },
  couponDiscount: { fontSize: 18, fontWeight: 'bold', color: Colors.primary },
  couponMin: { fontSize: 10, color: Colors.primaryDark, marginTop: 2, textAlign: 'center' },
  couponDivider: { width: 1, borderStyle: 'dashed', borderWidth: 0.5, borderColor: Colors.border },
  couponRight: { flex: 1, padding: 14 },
  couponTitle: { fontSize: 14, fontWeight: '600', color: Colors.text },
  couponPeriod: { fontSize: 12, color: Colors.textSecondary, marginTop: 4 },
  useBtn: {
    alignSelf: 'flex-start', marginTop: 8, borderWidth: 1,
    borderColor: Colors.primary, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 4,
  },
  useBtnText: { fontSize: 12, color: Colors.primary, fontWeight: '600' },
});
