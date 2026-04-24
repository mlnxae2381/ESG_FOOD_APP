import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const HISTORY = [
  { id: '1', title: '회원가입 축하 포인트', amount: '+500', date: '2026.04.15', type: 'earn' },
  { id: '2', title: '첫 구매 적립', amount: '+200', date: '2026.04.15', type: 'earn' },
  { id: '3', title: '후기 작성 적립', amount: '+100', date: '2026.04.15', type: 'earn' },
];

export default function PointScreen() {
  return (
    <View style={styles.container}>
      {/* 포인트 현황 */}
      <View style={styles.header}>
        <Text style={styles.headerLabel}>보유 포인트</Text>
        <Text style={styles.headerAmount}>800 P</Text>
        <View style={styles.headerRow}>
          <View style={styles.headerItem}>
            <Text style={styles.headerSubLabel}>적립 예정</Text>
            <Text style={styles.headerSubValue}>0 P</Text>
          </View>
          <View style={styles.headerDivider} />
          <View style={styles.headerItem}>
            <Text style={styles.headerSubLabel}>소멸 예정</Text>
            <Text style={styles.headerSubValue}>0 P</Text>
          </View>
        </View>
      </View>

      {/* 적립 안내 */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>포인트 적립 안내</Text>
        <View style={styles.infoRow}>
          <Ionicons name="cart-outline" size={18} color={Colors.primary} />
          <Text style={styles.infoText}>구매 시 결제금액의 1~5% 적립</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="create-outline" size={18} color={Colors.primary} />
          <Text style={styles.infoText}>후기 작성 시 100P 적립 (포토후기 200P)</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="people-outline" size={18} color={Colors.primary} />
          <Text style={styles.infoText}>친구 초대 시 3,000P 적립</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="leaf-outline" size={18} color={Colors.primary} />
          <Text style={styles.infoText}>ESG 활동 참여 시 추가 적립</Text>
        </View>
      </View>

      {/* 포인트 내역 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>포인트 내역</Text>
        <ScrollView>
          {HISTORY.map(h => (
            <View key={h.id} style={styles.historyItem}>
              <View style={styles.historyInfo}>
                <Text style={styles.historyTitle}>{h.title}</Text>
                <Text style={styles.historyDate}>{h.date}</Text>
              </View>
              <Text style={[styles.historyAmount, { color: h.type === 'earn' ? Colors.primary : Colors.priceRed }]}>
                {h.amount}P
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  header: {
    backgroundColor: Colors.primary, padding: 24, alignItems: 'center',
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20,
  },
  headerLabel: { fontSize: 14, color: '#E8F5E9' },
  headerAmount: { fontSize: 36, fontWeight: 'bold', color: '#fff', marginTop: 4 },
  headerRow: { flexDirection: 'row', marginTop: 16, width: '100%' },
  headerItem: { flex: 1, alignItems: 'center' },
  headerSubLabel: { fontSize: 12, color: '#C8E6C9' },
  headerSubValue: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginTop: 4 },
  headerDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.3)' },
  infoCard: {
    margin: 16, backgroundColor: Colors.white, borderRadius: 12,
    padding: 16, borderWidth: 1, borderColor: Colors.border,
  },
  infoTitle: { fontSize: 15, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
  infoText: { fontSize: 13, color: Colors.text },
  section: { paddingHorizontal: 16 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  historyItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white,
    padding: 14, borderRadius: 10, marginBottom: 8,
    borderWidth: 1, borderColor: Colors.border,
  },
  historyInfo: { flex: 1 },
  historyTitle: { fontSize: 14, fontWeight: '500', color: Colors.text },
  historyDate: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  historyAmount: { fontSize: 16, fontWeight: 'bold' },
});
