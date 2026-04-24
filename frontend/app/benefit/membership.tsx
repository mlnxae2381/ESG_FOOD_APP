import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const GRADES = [
  { name: '새싹', icon: 'leaf-outline', color: '#81C784', min: 0, discount: '3%', point: '1%', shipping: '3,000원 이상' },
  { name: '열매', icon: 'nutrition-outline', color: '#4CAF50', min: 50000, discount: '5%', point: '2%', shipping: '2,000원 이상' },
  { name: '수확', icon: 'basket-outline', color: '#2E7D32', min: 150000, discount: '7%', point: '3%', shipping: '무료배송' },
  { name: '농장주', icon: 'diamond-outline', color: '#F57F17', min: 300000, discount: '10%', point: '5%', shipping: '무료배송' },
];

export default function MembershipScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* 현재 등급 */}
      <View style={styles.currentCard}>
        <View style={styles.currentIcon}>
          <Ionicons name="leaf-outline" size={36} color="#81C784" />
        </View>
        <Text style={styles.currentGrade}>새싹 등급</Text>
        <Text style={styles.currentDesc}>이번 달 구매금액: 0원</Text>
        <View style={styles.progressRow}>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: '0%' }]} />
          </View>
          <Text style={styles.progressLabel}>다음 등급까지 50,000원</Text>
        </View>
      </View>

      {/* 등급 혜택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>등급별 혜택</Text>
        {GRADES.map(g => (
          <View key={g.name} style={styles.gradeCard}>
            <View style={[styles.gradeIcon, { backgroundColor: g.color + '15' }]}>
              <Ionicons name={g.icon as any} size={28} color={g.color} />
            </View>
            <View style={styles.gradeInfo}>
              <Text style={[styles.gradeName, { color: g.color }]}>{g.name}</Text>
              <Text style={styles.gradeMin}>월 {g.min.toLocaleString()}원 이상 구매</Text>
            </View>
            <View style={styles.gradeBenefits}>
              <Text style={styles.benefitItem}>할인 {g.discount}</Text>
              <Text style={styles.benefitItem}>적립 {g.point}</Text>
              <Text style={styles.benefitItem}>{g.shipping}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* 멤버십 혜택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>멤버십 특별 혜택</Text>
        <View style={styles.benefitCard}>
          <View style={styles.benefitRow}>
            <Ionicons name="pricetag-outline" size={20} color={Colors.primary} />
            <Text style={styles.benefitText}>매월 10% 할인 쿠폰 지급</Text>
          </View>
          <View style={styles.benefitRow}>
            <Ionicons name="car-outline" size={20} color={Colors.primary} />
            <Text style={styles.benefitText}>공동구매 수수료 면제</Text>
          </View>
          <View style={styles.benefitRow}>
            <Ionicons name="gift-outline" size={20} color={Colors.primary} />
            <Text style={styles.benefitText}>생일 특별 쿠폰</Text>
          </View>
          <View style={styles.benefitRow}>
            <Ionicons name="notifications-outline" size={20} color={Colors.primary} />
            <Text style={styles.benefitText}>신상품 우선 알림</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.joinBtn}>
        <Text style={styles.joinBtnText}>멤버십 1개월 무료 체험하기</Text>
      </TouchableOpacity>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  currentCard: {
    backgroundColor: Colors.white, margin: 16, borderRadius: 16,
    padding: 24, alignItems: 'center', borderWidth: 1, borderColor: Colors.border,
  },
  currentIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#E8F5E9', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  currentGrade: { fontSize: 20, fontWeight: 'bold', color: Colors.text },
  currentDesc: { fontSize: 13, color: Colors.textSecondary, marginTop: 4 },
  progressRow: { width: '100%', marginTop: 16 },
  progressBg: { height: 8, backgroundColor: Colors.backgroundGray, borderRadius: 4 },
  progressFill: { height: 8, backgroundColor: Colors.primary, borderRadius: 4 },
  progressLabel: { fontSize: 12, color: Colors.textSecondary, marginTop: 6, textAlign: 'center' },
  section: { paddingHorizontal: 16, marginBottom: 8 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  gradeCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white,
    borderRadius: 12, padding: 14, marginBottom: 8,
    borderWidth: 1, borderColor: Colors.border,
  },
  gradeIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  gradeInfo: { flex: 1 },
  gradeName: { fontSize: 15, fontWeight: 'bold' },
  gradeMin: { fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  gradeBenefits: { alignItems: 'flex-end' },
  benefitItem: { fontSize: 12, color: Colors.textSecondary },
  benefitCard: {
    backgroundColor: Colors.white, borderRadius: 12, padding: 16,
    borderWidth: 1, borderColor: Colors.border,
  },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  benefitText: { fontSize: 14, color: Colors.text },
  joinBtn: {
    marginHorizontal: 16, backgroundColor: Colors.primary,
    borderRadius: 12, paddingVertical: 16, alignItems: 'center',
  },
  joinBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
