import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const EVENTS = [
  { id: '1', title: '봄맞이 제철 과일 특가전', desc: '딸기, 참외 등 봄 제철 과일 최대 30% 할인', badge: '진행중', color: Colors.primary, period: '2026.04.01 ~ 04.30' },
  { id: '2', title: '신규회원 첫 구매 무료배송', desc: '가입 후 7일 이내 첫 주문 시 무료배송', badge: '진행중', color: '#1565C0', period: '상시' },
  { id: '3', title: '공동구매 친구 초대 이벤트', desc: '친구 초대 시 양쪽 모두 3,000P 적립', badge: '진행중', color: '#6A1B9A', period: '2026.04.01 ~ 05.31' },
  { id: '4', title: '로컬푸드 후기왕 선발', desc: '베스트 후기 작성자에게 10만원 상품권', badge: '진행중', color: '#E65100', period: '2026.04.15 ~ 04.30' },
  { id: '5', title: '못난이 농산물 체험단 모집', desc: '못난이 농산물 체험 후 후기 작성', badge: '모집중', color: '#AD1457', period: '2026.05.01 ~ 05.15' },
];

export default function EventScreen() {
  return (
    <ScrollView style={styles.container}>
      {EVENTS.map(e => (
        <TouchableOpacity key={e.id} style={styles.card}>
          <View style={[styles.iconBox, { backgroundColor: e.color + '15' }]}>
            <Ionicons name="gift" size={28} color={e.color} />
          </View>
          <View style={styles.cardInfo}>
            <View style={styles.cardHeader}>
              <View style={[styles.badge, { backgroundColor: e.color }]}>
                <Text style={styles.badgeText}>{e.badge}</Text>
              </View>
            </View>
            <Text style={styles.cardTitle}>{e.title}</Text>
            <Text style={styles.cardDesc}>{e.desc}</Text>
            <Text style={styles.cardPeriod}>{e.period}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray, padding: 16 },
  card: {
    flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 12,
    padding: 16, marginBottom: 12, borderWidth: 1, borderColor: Colors.border,
  },
  iconBox: { width: 56, height: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  cardInfo: { flex: 1 },
  cardHeader: { flexDirection: 'row', marginBottom: 4 },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  badgeText: { fontSize: 11, color: '#fff', fontWeight: 'bold' },
  cardTitle: { fontSize: 15, fontWeight: '600', color: Colors.text, marginTop: 4 },
  cardDesc: { fontSize: 13, color: Colors.textSecondary, marginTop: 4 },
  cardPeriod: { fontSize: 11, color: Colors.textLight, marginTop: 6 },
});
