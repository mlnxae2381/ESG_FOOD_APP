import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const MEALKITS = [
  { id: '1', name: '횡성 한우 불고기 세트', region: '강원 횡성', price: 25000, servings: '2인분', time: '20분', icon: 'flame-outline', color: '#C62828' },
  { id: '2', name: '해남 고구마 닭볶음탕', region: '전남 해남', price: 18000, servings: '2~3인분', time: '30분', icon: 'leaf-outline', color: '#2E7D32' },
  { id: '3', name: '제주 흑돼지 김치찌개', region: '제주', price: 15000, servings: '2인분', time: '25분', icon: 'flame-outline', color: '#C62828' },
  { id: '4', name: '통영 굴 미역국', region: '경남 통영', price: 12000, servings: '2인분', time: '20분', icon: 'fish-outline', color: '#0277BD' },
  { id: '5', name: '순창 고추장 비빔밥', region: '전북 순창', price: 10000, servings: '1인분', time: '15분', icon: 'restaurant-outline', color: '#6A1B9A' },
  { id: '6', name: '나주 배 갈비찜', region: '전남 나주', price: 28000, servings: '3인분', time: '40분', icon: 'nutrition-outline', color: '#E65100' },
  { id: '7', name: '논산 딸기 샐러드', region: '충남 논산', price: 9000, servings: '1인분', time: '10분', icon: 'nutrition-outline', color: '#E65100' },
  { id: '8', name: '춘천 닭갈비 세트', region: '강원 춘천', price: 16000, servings: '2인분', time: '20분', icon: 'flame-outline', color: '#C62828' },
];

export default function MealkitScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.banner}>
        <Ionicons name="cube" size={32} color="#fff" />
        <Text style={styles.bannerTitle}>지역 특산물 밀키트</Text>
        <Text style={styles.bannerSub}>신선한 지역 재료로 만든 간편 요리 세트</Text>
      </View>

      <View style={styles.section}>
        {MEALKITS.map(kit => (
          <TouchableOpacity key={kit.id} style={styles.card}>
            <View style={[styles.cardIcon, { backgroundColor: kit.color + '15' }]}>
              <Ionicons name={kit.icon as any} size={28} color={kit.color} />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{kit.name}</Text>
              <Text style={styles.cardRegion}>{kit.region}</Text>
              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Ionicons name="people-outline" size={13} color={Colors.textSecondary} />
                  <Text style={styles.metaText}>{kit.servings}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="time-outline" size={13} color={Colors.textSecondary} />
                  <Text style={styles.metaText}>{kit.time}</Text>
                </View>
              </View>
            </View>
            <Text style={styles.cardPrice}>{kit.price.toLocaleString()}원</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  banner: {
    backgroundColor: '#00695C', padding: 24, alignItems: 'center',
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20,
  },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 8 },
  bannerSub: { fontSize: 13, color: '#B2DFDB', marginTop: 4 },
  section: { padding: 16 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white,
    borderRadius: 12, padding: 14, marginBottom: 10,
    borderWidth: 1, borderColor: Colors.border,
  },
  cardIcon: { width: 56, height: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 15, fontWeight: '600', color: Colors.text },
  cardRegion: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  metaRow: { flexDirection: 'row', gap: 12, marginTop: 6 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  metaText: { fontSize: 12, color: Colors.textSecondary },
  cardPrice: { fontSize: 15, fontWeight: 'bold', color: Colors.text },
});
