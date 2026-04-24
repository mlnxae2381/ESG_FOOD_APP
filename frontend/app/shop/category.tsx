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

const CATEGORIES = [
  { name: '전체', icon: 'grid-outline', color: '#616161' },
  { name: '과일', icon: 'nutrition-outline', color: '#E65100' },
  { name: '채소', icon: 'leaf-outline', color: '#2E7D32' },
  { name: '축산', icon: 'flame-outline', color: '#C62828' },
  { name: '수산', icon: 'fish-outline', color: '#0277BD' },
  { name: '곡물', icon: 'restaurant-outline', color: '#6A1B9A' },
  { name: '가공식품', icon: 'cube-outline', color: '#00695C' },
];

export default function CategoryScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [selected, setSelected] = useState('전체');

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products`)
      .then(res => res.json())
      .then(data => setProducts(data.products || []))
      .catch(() => {});
  }, []);

  const filtered = selected === '전체'
    ? products
    : products.filter(p => p.category === selected);

  const getCatStyle = (cat: string) => {
    const c = CATEGORIES.find(c => c.name === cat);
    return c || CATEGORIES[0];
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat.name}
            style={[styles.chip, selected === cat.name && { backgroundColor: cat.color }]}
            onPress={() => setSelected(cat.name)}
          >
            <Ionicons name={cat.icon as any} size={16} color={selected === cat.name ? '#fff' : cat.color} />
            <Text style={[styles.chipText, selected === cat.name && { color: '#fff' }]}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.resultCount}>{filtered.length}개 상품</Text>

      <ScrollView style={styles.list}>
        {filtered.map(p => {
          const s = getCatStyle(p.category);
          return (
            <TouchableOpacity key={p.id} style={styles.item} onPress={() => router.push(`/product/${p.id}`)}>
              <View style={[styles.itemIcon, { backgroundColor: s.color + '15' }]}>
                <Ionicons name={s.icon as any} size={24} color={s.color} />
              </View>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{p.name}</Text>
                <Text style={styles.itemRegion}>{p.region} · {p.season}</Text>
              </View>
              <View style={styles.itemRight}>
                <Text style={styles.itemPrice}>{p.price.toLocaleString()}원</Text>
                {p.rating && (
                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={11} color="#FFA726" />
                    <Text style={styles.ratingText}>{p.rating}</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  chipRow: { paddingHorizontal: 12, paddingVertical: 12, maxHeight: 56 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: Colors.backgroundGray, marginRight: 8,
  },
  chipText: { fontSize: 13, color: Colors.text, fontWeight: '500' },
  resultCount: { fontSize: 13, color: Colors.textSecondary, paddingHorizontal: 16, marginBottom: 8 },
  list: { flex: 1, paddingHorizontal: 16 },
  item: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  itemIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '600', color: Colors.text },
  itemRegion: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  itemRight: { alignItems: 'flex-end' },
  itemPrice: { fontSize: 15, fontWeight: 'bold', color: Colors.text },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 2 },
  ratingText: { fontSize: 11, color: Colors.textSecondary },
});
