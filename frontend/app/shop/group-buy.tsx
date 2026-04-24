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
  sales?: number;
};

export default function GroupBuyScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products`)
      .then(res => res.json())
      .then(data => {
        const prods = data.products || [];
        setProducts(prods.sort((a: Product, b: Product) => (b.sales || 0) - (a.sales || 0)).slice(0, 20));
      })
      .catch(() => {});
  }, []);

  return (
    <ScrollView style={styles.container}>
      {/* 배너 */}
      <View style={styles.banner}>
        <Ionicons name="people" size={32} color="#fff" />
        <Text style={styles.bannerTitle}>함께 사면 더 싸게!</Text>
        <Text style={styles.bannerSub}>이웃과 함께 공동구매하고 배송비도 아끼세요</Text>
      </View>

      {/* 진행중인 공동구매 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>진행중인 공동구매</Text>
        {products.map((p, i) => {
          const progress = Math.min(Math.round(((p.sales || 0) / 500) * 100), 95);
          const discountPrice = Math.round(p.price * 0.85);
          return (
            <TouchableOpacity key={p.id} style={styles.card} onPress={() => router.push(`/product/${p.id}`)}>
              <View style={styles.cardHeader}>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>모집중</Text>
                </View>
                <Text style={styles.cardRegion}>{p.region}</Text>
              </View>
              <Text style={styles.cardName}>{p.name}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.originalPrice}>{p.price.toLocaleString()}원</Text>
                <Text style={styles.discountPrice}>{discountPrice.toLocaleString()}원</Text>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>15%</Text>
                </View>
              </View>
              {/* 진행률 바 */}
              <View style={styles.progressRow}>
                <View style={styles.progressBg}>
                  <View style={[styles.progressFill, { width: `${progress}%` }]} />
                </View>
                <Text style={styles.progressText}>{progress}%</Text>
              </View>
              <Text style={styles.participantText}>{p.sales || 0}명 참여 · 마감까지 3일</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  banner: {
    backgroundColor: Colors.primary, padding: 24, alignItems: 'center',
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20,
  },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 8 },
  bannerSub: { fontSize: 13, color: '#E8F5E9', marginTop: 4 },
  section: { padding: 16 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  card: {
    backgroundColor: Colors.white, borderRadius: 12, padding: 16,
    marginBottom: 12, borderWidth: 1, borderColor: Colors.border,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  statusBadge: { backgroundColor: '#E8F5E9', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  statusText: { fontSize: 11, color: Colors.primary, fontWeight: 'bold' },
  cardRegion: { fontSize: 12, color: Colors.textSecondary, marginLeft: 8 },
  cardName: { fontSize: 16, fontWeight: '600', color: Colors.text, marginBottom: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  originalPrice: { fontSize: 13, color: Colors.textLight, textDecorationLine: 'line-through' },
  discountPrice: { fontSize: 18, fontWeight: 'bold', color: Colors.primary },
  discountBadge: { backgroundColor: '#FFEBEE', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  discountText: { fontSize: 12, color: Colors.priceRed, fontWeight: 'bold' },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  progressBg: { flex: 1, height: 8, backgroundColor: Colors.backgroundGray, borderRadius: 4 },
  progressFill: { height: 8, backgroundColor: Colors.primary, borderRadius: 4 },
  progressText: { fontSize: 13, fontWeight: 'bold', color: Colors.primary, width: 40, textAlign: 'right' },
  participantText: { fontSize: 12, color: Colors.textSecondary, marginTop: 8 },
});
