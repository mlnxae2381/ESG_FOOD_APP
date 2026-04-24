import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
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
  unit: string;
  image?: string;
  rating?: number;
  sales?: number;
};

const getCategoryStyle = (category: string) => {
  if (category === '과일') return { icon: 'nutrition-outline', color: '#E65100', bg: '#FFF3E0' };
  if (category === '축산') return { icon: 'flame-outline', color: '#C62828', bg: '#FCE4EC' };
  return { icon: 'leaf-outline', color: '#2E7D32', bg: '#E8F5E9' };
};

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/products/${id}`);
        const data = await res.json();
        if (!data.error) setProduct(data);
      } catch (e) {
        console.error('상품 로드 실패:', e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>상품을 불러오는 중...</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>상품을 찾을 수 없습니다</Text>
      </View>
    );
  }

  const originalPrice = Math.round(product.price * 1.3);
  const discount = 30;
  const memberPrice = Math.round(product.price * 0.93);
  const point = Math.round(product.price * 0.04);

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* 상품 이미지 */}
        {product.image ? (
          <Image source={{ uri: product.image }} style={styles.imageBox} />
        ) : (
          <View style={[styles.imageBox, { backgroundColor: getCategoryStyle(product.category).bg }]}>
            <Ionicons
              name={getCategoryStyle(product.category).icon as any}
              size={72}
              color={getCategoryStyle(product.category).color}
            />
          </View>
        )}

        {/* 가격 정보 */}
        <View style={styles.priceSection}>
          <View style={styles.priceRow}>
            <Text style={styles.discount}>{discount}%</Text>
            <Text style={styles.originalPrice}>{originalPrice.toLocaleString()}원</Text>
            <Text style={styles.currentPrice}>{product.price.toLocaleString()}원</Text>
          </View>

          {/* 회원가 */}
          <View style={styles.memberRow}>
            <Text style={styles.memberIcon}>✓</Text>
            <Text style={styles.memberLabel}>고마운 마님 회원가</Text>
            <Text style={styles.memberPrice}>{memberPrice.toLocaleString()}원</Text>
          </View>

          {/* 적용 혜택 */}
          <View style={styles.benefitRow}>
            <Text style={styles.benefitLabel}>적용된 최대 혜택</Text>
            <Text style={styles.benefitValue}>- 1,000원</Text>
          </View>
          <View style={styles.benefitDetail}>
            <Text style={styles.benefitDetailText}>[신규회원] 1,000원 할인쿠폰</Text>
            <Text style={styles.benefitDetailValue}>1,000원</Text>
          </View>

          {/* 적립금 */}
          <View style={styles.pointSection}>
            <Text style={styles.pointLabel}>받을 수 있는 최대 적립금</Text>
            <Text style={styles.pointValue}>+ {point.toLocaleString()}원</Text>
          </View>
          <View style={styles.benefitDetail}>
            <Text style={styles.benefitDetailText}>배송완료 즉시 적립</Text>
            <Text style={styles.benefitDetailValue}>{Math.round(point * 0.4).toLocaleString()}원</Text>
          </View>
          <View style={styles.benefitDetail}>
            <Text style={styles.benefitDetailText}>후기작성 즉시 적립</Text>
            <Text style={styles.benefitDetailValue}>최대 {Math.round(point * 0.6).toLocaleString()}원</Text>
          </View>
        </View>

        {/* 상품 정보 */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>상품 정보</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>원산지</Text>
            <Text style={styles.infoValue}>{product.region}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>상품구성</Text>
            <Text style={styles.infoValue}>{product.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>상품용량</Text>
            <Text style={styles.infoValue}>{product.unit}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>제철</Text>
            <Text style={styles.infoValue}>{product.season}</Text>
          </View>
        </View>

        {/* 배송 정보 */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>배송 정보</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>배송비</Text>
            <Text style={styles.infoValue}>무료배송</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>배송지역</Text>
            <Text style={styles.infoValue}>제주및 도서산간 배송불가 상품</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>택배사</Text>
            <Text style={styles.infoValue}>우체국택배</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>배송기간</Text>
            <Text style={styles.infoValue}>평일기준 2일 소요됩니다.</Text>
          </View>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* 하단 고정 버튼 */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.wishBtn}>
          <Ionicons name="heart-outline" size={22} color={Colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyBtn}>
          <Text style={styles.buyBtnText}>구매하기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { fontSize: 14, color: Colors.textSecondary },
  // 이미지
  imageBox: {
    height: 300,
    backgroundColor: Colors.backgroundGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // 가격
  priceSection: { padding: 16, borderBottomWidth: 8, borderBottomColor: Colors.backgroundGray },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  discount: { fontSize: 20, fontWeight: 'bold', color: Colors.priceRed },
  originalPrice: { fontSize: 14, color: Colors.textLight, textDecorationLine: 'line-through' },
  currentPrice: { fontSize: 22, fontWeight: 'bold', color: Colors.text },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  memberIcon: { fontSize: 14, color: Colors.memberGreen, marginRight: 6, fontWeight: 'bold' },
  memberLabel: { flex: 1, fontSize: 14, color: Colors.text },
  memberPrice: { fontSize: 18, fontWeight: 'bold', color: Colors.memberGreen },
  benefitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  benefitLabel: { fontSize: 13, color: Colors.text },
  benefitValue: { fontSize: 13, fontWeight: 'bold', color: Colors.priceRed },
  benefitDetail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    paddingLeft: 16,
  },
  benefitDetailText: { fontSize: 12, color: Colors.textSecondary },
  benefitDetailValue: { fontSize: 12, color: Colors.textSecondary },
  pointSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: 4,
  },
  pointLabel: { fontSize: 13, color: Colors.text },
  pointValue: { fontSize: 13, fontWeight: 'bold', color: Colors.blue },
  // 상품/배송 정보
  infoSection: { padding: 16, borderBottomWidth: 8, borderBottomColor: Colors.backgroundGray },
  infoTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  infoRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  infoLabel: { width: 80, fontSize: 13, color: Colors.textSecondary },
  infoValue: { flex: 1, fontSize: 13, color: Colors.text },
  // 하단 바
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    padding: 8,
  },
  wishBtn: {
    width: 56,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginRight: 8,
  },
  buyBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
  },
  buyBtnText: { color: Colors.white, fontSize: 16, fontWeight: 'bold' },
});
