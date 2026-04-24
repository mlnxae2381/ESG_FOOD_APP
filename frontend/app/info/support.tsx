import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const FAQ = [
  { q: '배송은 얼마나 걸리나요?', a: '주문 후 평일 기준 2~3일 이내 배송됩니다. 산지 직송 상품의 경우 수확 후 출고되어 1~2일 추가 소요될 수 있습니다.' },
  { q: '교환/환불은 어떻게 하나요?', a: '배송 완료 후 7일 이내 교환/환불 신청이 가능합니다. 신선식품의 경우 수령 당일 사진과 함께 고객센터로 문의해주세요.' },
  { q: '공동구매는 어떻게 참여하나요?', a: '공동구매 페이지에서 진행중인 상품을 선택하고 참여하기를 누르시면 됩니다. 모집 인원 달성 시 할인가로 구매됩니다.' },
  { q: '멤버십 등급은 어떻게 올라가나요?', a: '매월 구매 금액에 따라 자동으로 등급이 산정됩니다. 새싹 → 열매 → 수확 → 농장주 순으로 올라갑니다.' },
  { q: '포인트 유효기간이 있나요?', a: '포인트는 적립일로부터 1년간 유효합니다. 소멸 예정 포인트는 마이페이지에서 확인 가능합니다.' },
];

export default function SupportScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* 연락처 */}
      <View style={styles.contactCard}>
        <Text style={styles.contactTitle}>이음농장 고객센터</Text>
        <View style={styles.contactRow}>
          <TouchableOpacity style={styles.contactItem} onPress={() => Linking.openURL('tel:061-930-9971')}>
            <View style={[styles.contactIcon, { backgroundColor: '#E8F5E9' }]}>
              <Ionicons name="call" size={22} color={Colors.primary} />
            </View>
            <Text style={styles.contactLabel}>전화 문의</Text>
            <Text style={styles.contactValue}>061-930-9971</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contactItem}>
            <View style={[styles.contactIcon, { backgroundColor: '#E3F2FD' }]}>
              <Ionicons name="chatbubble" size={22} color="#1565C0" />
            </View>
            <Text style={styles.contactLabel}>채팅 상담</Text>
            <Text style={styles.contactValue}>평일 9~18시</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contactItem} onPress={() => Linking.openURL('mailto:help@eum-farm.kr')}>
            <View style={[styles.contactIcon, { backgroundColor: '#FFF3E0' }]}>
              <Ionicons name="mail" size={22} color="#E65100" />
            </View>
            <Text style={styles.contactLabel}>이메일</Text>
            <Text style={styles.contactValue}>문의하기</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.businessHours}>운영시간: 평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00)</Text>
      </View>

      {/* FAQ */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>자주 묻는 질문</Text>
        {FAQ.map((f, i) => (
          <View key={i} style={styles.faqItem}>
            <View style={styles.faqQ}>
              <Text style={styles.faqQMark}>Q</Text>
              <Text style={styles.faqQText}>{f.q}</Text>
            </View>
            <View style={styles.faqA}>
              <Text style={styles.faqAMark}>A</Text>
              <Text style={styles.faqAText}>{f.a}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  contactCard: {
    backgroundColor: Colors.white, margin: 16, borderRadius: 12,
    padding: 20, borderWidth: 1, borderColor: Colors.border,
  },
  contactTitle: { fontSize: 17, fontWeight: 'bold', color: Colors.text, marginBottom: 16, textAlign: 'center' },
  contactRow: { flexDirection: 'row', gap: 12 },
  contactItem: { flex: 1, alignItems: 'center' },
  contactIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  contactLabel: { fontSize: 13, fontWeight: '600', color: Colors.text },
  contactValue: { fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  businessHours: { fontSize: 12, color: Colors.textSecondary, textAlign: 'center', marginTop: 16 },
  section: { paddingHorizontal: 16 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  faqItem: {
    backgroundColor: Colors.white, borderRadius: 12, padding: 16,
    marginBottom: 10, borderWidth: 1, borderColor: Colors.border,
  },
  faqQ: { flexDirection: 'row', marginBottom: 10 },
  faqQMark: { fontSize: 14, fontWeight: 'bold', color: Colors.primary, marginRight: 8, width: 20 },
  faqQText: { fontSize: 14, fontWeight: '600', color: Colors.text, flex: 1 },
  faqA: { flexDirection: 'row', paddingTop: 10, borderTopWidth: 1, borderTopColor: Colors.border },
  faqAMark: { fontSize: 14, fontWeight: 'bold', color: Colors.textSecondary, marginRight: 8, width: 20 },
  faqAText: { fontSize: 13, color: Colors.textSecondary, flex: 1, lineHeight: 20 },
});
