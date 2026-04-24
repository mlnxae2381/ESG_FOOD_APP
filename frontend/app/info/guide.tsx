import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const SECTIONS = [
  {
    title: '이음농장이란?',
    icon: 'leaf-outline',
    color: Colors.primary,
    content: '이음농장은 지역 농가와 소비자를 직접 연결하는 로컬푸드 플랫폼입니다. 중간 유통 과정을 줄여 농가에는 합리적인 수입을, 소비자에는 신선한 식재료를 합리적인 가격에 제공합니다.',
  },
  {
    title: '공동구매',
    icon: 'people-outline',
    color: '#6A1B9A',
    content: '이웃과 함께 모여 구매하면 최대 30% 할인된 가격에 구매할 수 있습니다. 배송비도 함께 나눠 더 절약됩니다. 모집 인원 미달 시 자동 환불됩니다.',
  },
  {
    title: '못난이 농산물',
    icon: 'heart-outline',
    color: '#E65100',
    content: '외관상 흠집이 있지만 맛과 영양은 동일한 농산물을 30~50% 할인된 가격에 판매합니다. 환경도 보호하고 농가 소득도 지키는 착한 소비입니다.',
  },
  {
    title: '멤버십 등급',
    icon: 'diamond-outline',
    color: '#F57F17',
    content: '새싹 → 열매 → 수확 → 농장주 4단계 등급으로 구성됩니다. 등급이 올라갈수록 더 많은 할인, 적립, 무료배송 혜택을 받으실 수 있습니다.',
  },
  {
    title: '배송 안내',
    icon: 'car-outline',
    color: '#1565C0',
    content: '산지에서 직접 수확 후 출고되어 최상의 신선도를 보장합니다. 평일 기준 2~3일 이내 배송되며, 신선식품은 냉장/냉동 포장으로 발송됩니다.',
  },
  {
    title: 'ESG 활동',
    icon: 'earth-outline',
    color: '#00695C',
    content: '이음농장은 로컬 소비를 통한 탄소 발자국 감소, 친환경 포장재 사용, 푸드 업사이클링을 실천합니다. 마이페이지에서 나의 ESG 활동 현황을 확인할 수 있습니다.',
  },
  {
    title: '포인트 & 쿠폰',
    icon: 'wallet-outline',
    color: '#F57F17',
    content: '구매 시 결제금액의 1~5%가 포인트로 적립됩니다. 후기 작성, 친구 초대, ESG 활동 참여로도 추가 적립이 가능합니다. 포인트는 1P = 1원으로 사용 가능합니다.',
  },
];

export default function GuideScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>이음농장 이용안내</Text>
        <Text style={styles.headerSub}>지역과 사람을 잇는 로컬푸드 플랫폼</Text>
      </View>

      {SECTIONS.map((s, i) => (
        <View key={i} style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.cardIcon, { backgroundColor: s.color + '15' }]}>
              <Ionicons name={s.icon as any} size={22} color={s.color} />
            </View>
            <Text style={styles.cardTitle}>{s.title}</Text>
          </View>
          <Text style={styles.cardContent}>{s.content}</Text>
        </View>
      ))}

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  header: {
    backgroundColor: Colors.primary, padding: 24, alignItems: 'center',
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20,
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  headerSub: { fontSize: 13, color: '#E8F5E9', marginTop: 4 },
  card: {
    margin: 16, marginBottom: 0, backgroundColor: Colors.white,
    borderRadius: 12, padding: 16, borderWidth: 1, borderColor: Colors.border,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 10 },
  cardIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
  cardContent: { fontSize: 14, color: Colors.textSecondary, lineHeight: 22 },
});
