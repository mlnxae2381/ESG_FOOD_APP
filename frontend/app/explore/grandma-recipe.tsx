import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const RECIPES = [
  { id: '1', title: '할머니표 김장김치', region: '전남 해남', desc: '3대째 이어진 해남식 김장법', difficulty: '중', time: '3시간' },
  { id: '2', title: '시골 된장찌개', region: '충남 예산', desc: '직접 담근 된장으로 끓이는 정통 방식', difficulty: '하', time: '30분' },
  { id: '3', title: '고추장 제육볶음', region: '전북 순창', desc: '순창 고추장으로 만든 매콤달콤 제육', difficulty: '하', time: '25분' },
  { id: '4', title: '나주곰탕', region: '전남 나주', desc: '24시간 우려낸 깊은 사골 국물', difficulty: '상', time: '24시간' },
  { id: '5', title: '안동찜닭', region: '경북 안동', desc: '안동 할머니의 비법 간장 양념', difficulty: '중', time: '1시간' },
  { id: '6', title: '제주 갈치조림', region: '제주', desc: '제주 은갈치로 만드는 칼칼한 조림', difficulty: '중', time: '40분' },
  { id: '7', title: '담양 떡갈비', region: '전남 담양', desc: '대나무 숯불에 구운 전통 떡갈비', difficulty: '중', time: '1시간' },
  { id: '8', title: '강릉 초당두부', region: '강원 강릉', desc: '바닷물로 만든 부드러운 초당두부', difficulty: '상', time: '2시간' },
];

const getDifficultyColor = (d: string) => {
  if (d === '하') return '#2E7D32';
  if (d === '중') return '#F57F17';
  return '#C62828';
};

export default function GrandmaRecipeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.banner}>
        <Ionicons name="heart-circle" size={36} color="#fff" />
        <Text style={styles.bannerTitle}>할머니 레시피</Text>
        <Text style={styles.bannerSub}>세대를 이어온 지역 전통 요리법</Text>
      </View>

      <View style={styles.section}>
        {RECIPES.map(r => (
          <TouchableOpacity key={r.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{r.title}</Text>
              <View style={[styles.diffBadge, { backgroundColor: getDifficultyColor(r.difficulty) + '15' }]}>
                <Text style={[styles.diffText, { color: getDifficultyColor(r.difficulty) }]}>난이도 {r.difficulty}</Text>
              </View>
            </View>
            <Text style={styles.cardDesc}>{r.desc}</Text>
            <View style={styles.cardMeta}>
              <View style={styles.metaItem}>
                <Ionicons name="location-outline" size={14} color={Colors.textSecondary} />
                <Text style={styles.metaText}>{r.region}</Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="time-outline" size={14} color={Colors.textSecondary} />
                <Text style={styles.metaText}>{r.time}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  banner: {
    backgroundColor: '#F57F17', padding: 24, alignItems: 'center',
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20,
  },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 8 },
  bannerSub: { fontSize: 13, color: '#FFF9C4', marginTop: 4 },
  section: { padding: 16 },
  card: {
    backgroundColor: Colors.white, borderRadius: 12, padding: 16,
    marginBottom: 10, borderWidth: 1, borderColor: Colors.border,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: Colors.text, flex: 1 },
  diffBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  diffText: { fontSize: 11, fontWeight: 'bold' },
  cardDesc: { fontSize: 13, color: Colors.textSecondary, marginBottom: 10 },
  cardMeta: { flexDirection: 'row', gap: 16 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 12, color: Colors.textSecondary },
});
