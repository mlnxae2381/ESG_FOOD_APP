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
};

export default function UglyProduceScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products?category=채소`)
      .then(res => res.json())
      .then(data => setProducts(data.products || []))
      .catch(() => {});
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.banner}>
        <Ionicons name="heart" size={32} color="#fff" />
        <Text style={styles.bannerTitle}>못생겨도 맛은 최고!</Text>
        <Text style={styles.bannerSub}>외관만 다를 뿐, 맛과 영양은 동일한 농산물을 30~50% 할인가에</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="leaf-outline" size={24} color={Colors.primary} />
            <Text style={styles.infoLabel}>환경 보호</Text>
            <Text style={styles.infoDesc}>폐기되는 농산물 감소</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="wallet-outline" size={24} color="#F57F17" />
            <Text style={styles.infoLabel}>합리적 가격</Text>
            <Text style={styles.infoDesc}>최대 50% 할인</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="people-outline" size={24} color="#1565C0" />
            <Text style={styles.infoLabel}>농가 소득</Text>
            <Text style={styles.infoDesc}>버려지는 수입 회복</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>지금 구매 가능한 못난이 농산물</Text>
        {products.map(p => {
          const uglyPrice = Math.round(p.price * 0.6);
          return (
            <TouchableOpacity key={p.id} style={styles.card} onPress={() => router.push(`/product/${p.id}`)}>
              <View style={styles.cardLeft}>
                <View style={styles.cardIcon}>
                  <Ionicons name="leaf-outline" size={28} color={Colors.primary} />
                </View>
              </View>
              <View style={styles.cardInfo}>
                <View style={styles.uglyBadge}>
                  <Text style={styles.uglyBadgeText}>못난이 할인</Text>
                </View>
                <Text style={styles.cardName}>{p.name}</Text>
                <Text style={styles.cardRegion}>{p.region}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.originalPrice}>{p.price.toLocaleString()}원</Text>
                  <Text style={styles.uglyPrice}>{uglyPrice.toLocaleString()}원</Text>
                  <Text style={styles.discountRate}>40%</Text>
                </View>
              </View>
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
    backgroundColor: '#E65100', padding: 24, alignItems: 'center',
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20,
  },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 8 },
  bannerSub: { fontSize: 13, color: '#FFCC80', marginTop: 4, textAlign: 'center' },
  infoCard: { margin: 16, backgroundColor: Colors.white, borderRadius: 12, padding: 16 },
  infoRow: { flexDirection: 'row' },
  infoItem: { flex: 1, alignItems: 'center', gap: 4 },
  infoLabel: { fontSize: 13, fontWeight: 'bold', color: Colors.text },
  infoDesc: { fontSize: 11, color: Colors.textSecondary, textAlign: 'center' },
  section: { paddingHorizontal: 16 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  card: {
    flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 12,
    padding: 14, marginBottom: 10, borderWidth: 1, borderColor: Colors.border,
  },
  cardLeft: { marginRight: 14 },
  cardIcon: {
    width: 56, height: 56, borderRadius: 14, backgroundColor: '#E8F5E9',
    alignItems: 'center', justifyContent: 'center',
  },
  cardInfo: { flex: 1 },
  uglyBadge: { backgroundColor: '#FFF3E0', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, alignSelf: 'flex-start', marginBottom: 4 },
  uglyBadgeText: { fontSize: 11, color: '#E65100', fontWeight: 'bold' },
  cardName: { fontSize: 15, fontWeight: '600', color: Colors.text },
  cardRegion: { fontSize: 12, color: Colors.textSecondary, marginTop: 2, marginBottom: 6 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  originalPrice: { fontSize: 13, color: Colors.textLight, textDecorationLine: 'line-through' },
  uglyPrice: { fontSize: 16, fontWeight: 'bold', color: '#E65100' },
  discountRate: { fontSize: 12, fontWeight: 'bold', color: Colors.priceRed },
});
