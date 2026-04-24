import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { API_BASE_URL } from '../../constants/api';

type Product = {
  id: string;
  name: string;
  region: string;
  price: number;
  category: string;
  season: string;
  rating?: number;
};

const SEASONS = [
  { name: '봄', icon: 'flower-outline', color: '#E91E63', months: '3~5월' },
  { name: '여름', icon: 'sunny-outline', color: '#FF9800', months: '6~8월' },
  { name: '가을', icon: 'leaf-outline', color: '#E65100', months: '9~11월' },
  { name: '겨울', icon: 'snow-outline', color: '#1565C0', months: '12~2월' },
];

function getCurrentSeason(): string {
  const month = new Date().getMonth() + 1;
  if (month >= 3 && month <= 5) return '봄';
  if (month >= 6 && month <= 8) return '여름';
  if (month >= 9 && month <= 11) return '가을';
  return '겨울';
}

export default function SeasonalScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [selected, setSelected] = useState(getCurrentSeason());

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products`)
      .then(res => res.json())
      .then(data => setProducts(data.products || []))
      .catch(() => {});
  }, []);

  const filtered = products.filter(p => p.season === selected);
  const currentSeason = SEASONS.find(s => s.name === selected)!;

  return (
    <View style={styles.container}>
      {/* 시즌 탭 */}
      <View style={styles.seasonRow}>
        {SEASONS.map(s => (
          <TouchableOpacity
            key={s.name}
            style={[styles.seasonTab, selected === s.name && { borderBottomColor: s.color }]}
            onPress={() => setSelected(s.name)}
          >
            <Ionicons name={s.icon as any} size={20} color={selected === s.name ? s.color : Colors.textLight} />
            <Text style={[styles.seasonText, selected === s.name && { color: s.color, fontWeight: 'bold' }]}>{s.name}</Text>
            <Text style={styles.seasonMonths}>{s.months}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 안내 */}
      <View style={[styles.infoBanner, { backgroundColor: currentSeason.color + '10' }]}>
        <Ionicons name="information-circle-outline" size={18} color={currentSeason.color} />
        <Text style={[styles.infoText, { color: currentSeason.color }]}>
          지금은 {selected}! 제철 식재료로 더 신선하고 저렴하게 즐기세요
        </Text>
      </View>

      <Text style={styles.resultCount}>{filtered.length}개 제철 식재료</Text>

      <ScrollView style={styles.list}>
        {filtered.map(p => (
          <TouchableOpacity key={p.id} style={styles.item} onPress={() => router.push(`/product/${p.id}`)}>
            <View style={[styles.itemIcon, { backgroundColor: currentSeason.color + '15' }]}>
              <Ionicons name={currentSeason.icon as any} size={22} color={currentSeason.color} />
            </View>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{p.name}</Text>
              <Text style={styles.itemRegion}>{p.region}</Text>
            </View>
            <Text style={styles.itemPrice}>{p.price.toLocaleString()}원</Text>
          </TouchableOpacity>
        ))}
        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Ionicons name={currentSeason.icon as any} size={48} color={Colors.textLight} />
            <Text style={styles.emptyText}>{selected} 제철 식재료가 없습니다</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  seasonRow: { flexDirection: 'row', backgroundColor: Colors.white, borderBottomWidth: 1, borderBottomColor: Colors.border },
  seasonTab: {
    flex: 1, alignItems: 'center', paddingVertical: 14, gap: 2,
    borderBottomWidth: 2, borderBottomColor: 'transparent',
  },
  seasonText: { fontSize: 13, color: Colors.textSecondary },
  seasonMonths: { fontSize: 10, color: Colors.textLight },
  infoBanner: { flexDirection: 'row', alignItems: 'center', gap: 6, margin: 16, padding: 12, borderRadius: 8 },
  infoText: { fontSize: 13, flex: 1 },
  resultCount: { fontSize: 13, color: Colors.textSecondary, paddingHorizontal: 16, marginBottom: 4 },
  list: { flex: 1, paddingHorizontal: 16 },
  item: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  itemIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '600', color: Colors.text },
  itemRegion: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  itemPrice: { fontSize: 15, fontWeight: 'bold', color: Colors.text },
  empty: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 14, color: Colors.textSecondary, marginTop: 12 },
});
