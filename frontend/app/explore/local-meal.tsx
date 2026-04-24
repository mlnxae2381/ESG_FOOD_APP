import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const REGIONS = [
  {
    name: '강원도',
    color: '#1565C0',
    meals: [
      { title: '감자옹심이', desc: '평창 감자로 만든 쫄깃한 옹심이' },
      { title: '막국수', desc: '메밀 면에 시원한 육수를 곁들인 강원 대표 면요리' },
      { title: '황태해장국', desc: '인제 황태로 끓인 시원한 해장국' },
    ],
  },
  {
    name: '전라도',
    color: '#2E7D32',
    meals: [
      { title: '나주곰탕', desc: '24시간 우린 깊은 사골 국물의 진수' },
      { title: '보리밥정식', desc: '보리밥에 곁들이는 20가지 반찬 한상차림' },
      { title: '갓김치볶음밥', desc: '여수 갓김치로 만든 매콤한 볶음밥' },
    ],
  },
  {
    name: '경상도',
    color: '#E65100',
    meals: [
      { title: '안동찜닭', desc: '간장 양념에 졸인 안동식 닭찜' },
      { title: '대구 막창', desc: '숯불에 구운 고소한 대구식 막창' },
      { title: '통영 충무김밥', desc: '꼬들꼬들한 김밥에 무김치와 오징어무침' },
    ],
  },
  {
    name: '충청도',
    color: '#6A1B9A',
    meals: [
      { title: '올갱이국', desc: '다슬기로 끓인 충청도 대표 해장국' },
      { title: '호두과자', desc: '천안 명물 바삭한 호두과자' },
      { title: '청국장찌개', desc: '직접 띄운 청국장으로 끓인 구수한 찌개' },
    ],
  },
  {
    name: '제주도',
    color: '#00838F',
    meals: [
      { title: '돔베고기', desc: '삶은 흑돼지를 도마 위에 올려 먹는 향토요리' },
      { title: '갈치조림', desc: '제주 은갈치에 무를 넣고 매콤하게 조린 요리' },
      { title: '빙떡', desc: '메밀 반죽에 무채를 넣어 만든 제주 전통 떡' },
    ],
  },
];

export default function LocalMealScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.banner}>
        <Ionicons name="home" size={32} color="#fff" />
        <Text style={styles.bannerTitle}>지역별 집밥</Text>
        <Text style={styles.bannerSub}>각 지역의 대표 가정식을 만나보세요</Text>
      </View>

      {REGIONS.map(region => (
        <View key={region.name} style={styles.regionCard}>
          <View style={styles.regionHeader}>
            <View style={[styles.regionBadge, { backgroundColor: region.color }]}>
              <Ionicons name="location" size={14} color="#fff" />
            </View>
            <Text style={[styles.regionName, { color: region.color }]}>{region.name}</Text>
          </View>
          {region.meals.map((meal, i) => (
            <TouchableOpacity key={i} style={styles.mealItem}>
              <View style={styles.mealInfo}>
                <Text style={styles.mealTitle}>{meal.title}</Text>
                <Text style={styles.mealDesc}>{meal.desc}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.textLight} />
            </TouchableOpacity>
          ))}
        </View>
      ))}
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  banner: {
    backgroundColor: '#00838F', padding: 24, alignItems: 'center',
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20,
  },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 8 },
  bannerSub: { fontSize: 13, color: '#B2EBF2', marginTop: 4 },
  regionCard: {
    backgroundColor: Colors.white, margin: 16, marginBottom: 0,
    borderRadius: 12, padding: 16, borderWidth: 1, borderColor: Colors.border,
  },
  regionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 8 },
  regionBadge: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  regionName: { fontSize: 17, fontWeight: 'bold' },
  mealItem: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: Colors.border,
  },
  mealInfo: { flex: 1 },
  mealTitle: { fontSize: 15, fontWeight: '600', color: Colors.text },
  mealDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
});
