import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { API_BASE_URL } from '../../constants/api';
import { useFontSize } from '../../contexts/FontSizeContext';

type Recipe = {
  id: string;
  title: string;
  category: string;
  method: string;
  image: string;
  nutrition: { calories: string };
};

type Product = {
  id: string;
  name: string;
  region: string;
  price: number;
  category: string;
  season: string;
  image?: string;
  sales?: number;
  rating?: number;
};

// 카테고리별 색상 & 아이콘
const CATEGORY_STYLE: Record<string, { bg: string; color: string; icon: string }> = {
  '과일': { bg: '#FFF3E0', color: '#E65100', icon: 'nutrition-outline' },
  '채소': { bg: '#E8F5E9', color: '#2E7D32', icon: 'leaf-outline' },
  '축산': { bg: '#FCE4EC', color: '#C62828', icon: 'flame-outline' },
};

function getProductStyle(category: string) {
  return CATEGORY_STYLE[category] || { bg: '#F5F5F5', color: '#616161', icon: 'cube-outline' };
}

export default function HomeScreen() {
  const router = useRouter();
  const { fontSize } = useFontSize();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'홈' | '베스트' | '레시피 백과'>('홈');

  useEffect(() => {
    async function load() {
      try {
        const [recipeRes, productRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/recipes?size=6`),
          fetch(`${API_BASE_URL}/api/products`),
        ]);
        const recipeData = await recipeRes.json();
        const productData = await productRes.json();
        setRecipes(recipeData.recipes || []);
        setProducts(productData.products || []);
      } catch (e) {
        console.error('API 로드 실패:', e);
      }
    }
    load();
  }, []);

  const categories = [
    { name: '전국 특산물', icon: 'map-outline' as const, color: '#1565C0' },
    { name: '이벤트', icon: 'gift-outline' as const, color: '#AD1457' },
    { name: '농산물', icon: 'leaf-outline' as const, color: '#2E7D32' },
    { name: '과일', icon: 'nutrition-outline' as const, color: '#E65100' },
    { name: '수산물', icon: 'fish-outline' as const, color: '#0277BD' },
    { name: '축산물', icon: 'flame-outline' as const, color: '#C62828' },
    { name: '반찬', icon: 'restaurant-outline' as const, color: '#6A1B9A' },
    { name: '간편요리', icon: 'fast-food-outline' as const, color: '#F57F17' },
    { name: '간식/음료', icon: 'cafe-outline' as const, color: '#00695C' },
  ];

  // 베스트: 판매량 순 정렬
  const bestProducts = [...products].sort((a, b) => (b.sales || 0) - (a.sales || 0));

  const renderProductCard = (product: Product, rank?: number) => {
    const style = getProductStyle(product.category);
    return (
      <TouchableOpacity
        key={product.id}
        style={styles.productCard}
        onPress={() => router.push(`/product/${product.id}`)}
      >
        <View style={[styles.productImageBox, { backgroundColor: style.bg }]}>
          {product.image ? (
            <Image source={{ uri: product.image }} style={styles.productImage} />
          ) : (
            <Ionicons name={style.icon as any} size={40} color={style.color} />
          )}
          {product.season === '봄' && (
            <View style={styles.seasonBadge}>
              <Text style={styles.seasonBadgeText}>제철</Text>
            </View>
          )}
          {rank != null && (
            <View style={styles.rankBadge}>
              <Text style={styles.rankBadgeText}>{rank}</Text>
            </View>
          )}
        </View>
        <Text style={[styles.productName, { fontSize: fontSize(13) }]} numberOfLines={2}>{product.name}</Text>
        <Text style={[styles.productRegion, { fontSize: fontSize(11) }]}>{product.region}</Text>
        <View style={styles.productBottom}>
          <Text style={[styles.productPrice, { fontSize: fontSize(14) }]}>{product.price.toLocaleString()}원</Text>
          {product.rating && (
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={11} color="#FFA726" />
              <Text style={styles.ratingText}>{product.rating}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  // 베스트 탭 콘텐츠
  const renderBestTab = () => (
    <>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontSize: fontSize(17) }]}>실시간 인기 특산물 TOP</Text>
        <Text style={[styles.sectionSub, { fontSize: fontSize(12) }]}>판매량 기준으로 정렬됩니다</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {bestProducts.slice(0, 5).map((p, i) => renderProductCard(p, i + 1))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontSize: fontSize(17) }]}>평점 높은 특산물</Text>
        {[...products]
          .sort((a, b) => (b.rating || 0) - (a.rating || 0))
          .slice(0, 5)
          .map((product, i) => {
            const style = getProductStyle(product.category);
            return (
              <TouchableOpacity
                key={product.id}
                style={styles.bestListItem}
                onPress={() => router.push(`/product/${product.id}`)}
              >
                <Text style={styles.bestRank}>{i + 1}</Text>
                <View style={[styles.bestItemIcon, { backgroundColor: style.bg }]}>
                  {product.image ? (
                    <Image source={{ uri: product.image }} style={styles.bestItemImage} />
                  ) : (
                    <Ionicons name={style.icon as any} size={24} color={style.color} />
                  )}
                </View>
                <View style={styles.bestItemInfo}>
                  <Text style={[styles.bestItemName, { fontSize: fontSize(14) }]}>{product.name}</Text>
                  <Text style={[styles.bestItemRegion, { fontSize: fontSize(12) }]}>{product.region}</Text>
                </View>
                <View style={styles.bestItemRight}>
                  <Text style={[styles.bestItemPrice, { fontSize: fontSize(14) }]}>{product.price.toLocaleString()}원</Text>
                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={12} color="#FFA726" />
                    <Text style={styles.ratingText}>{product.rating}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
      </View>
    </>
  );

  // 홈 탭 콘텐츠
  const renderHomeTab = () => (
    <>
      {/* 카테고리별로 장보기 */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontSize: fontSize(17) }]}>카테고리별로 장보기</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.name}
              style={styles.categoryItem}
              onPress={() => {
                if (cat.name === '전국 특산물') router.push('/(tabs)/map');
              }}
            >
              <View style={[styles.categoryIcon, { backgroundColor: cat.color + '15' }]}>
                <Ionicons name={cat.icon} size={24} color={cat.color} />
              </View>
              <Text style={[styles.categoryName, { fontSize: fontSize(11) }]}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* 이번 주 인기 공동구매 */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontSize: fontSize(17) }]}>이번 주 인기 공동구매 구경가기</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {products.slice(0, 4).map((product) => renderProductCard(product))}
        </ScrollView>
      </View>

      {/* 멤버십 배너 */}
      <TouchableOpacity style={styles.memberBanner}>
        <View style={styles.memberBannerRow}>
          <Ionicons name="diamond-outline" size={24} color="#F57F17" />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={[styles.memberTitle, { fontSize: fontSize(14) }]}>이음농장 멤버십 1개월 무료체험</Text>
            <Text style={[styles.memberDesc, { fontSize: fontSize(12), lineHeight: fontSize(18) }]}>
              무료배송, 매월 10% 할인 쿠폰, 공동구매 수수료 면제
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* 오늘의 레시피 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { fontSize: fontSize(17) }]}>오늘의 레시피</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/recipe')}>
            <Text style={styles.moreText}>더보기 &gt;</Text>
          </TouchableOpacity>
        </View>
        {recipes.slice(0, 4).map((recipe) => (
          <TouchableOpacity
            key={recipe.id}
            style={styles.recipeCard}
            onPress={() => router.push(`/recipe/${recipe.id}`)}
          >
            {recipe.image ? (
              <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
            ) : (
              <View style={[styles.recipeImage, styles.recipeImagePlaceholder]}>
                <Ionicons name="restaurant-outline" size={28} color={Colors.textSecondary} />
              </View>
            )}
            <View style={styles.recipeInfo}>
              <Text style={[styles.recipeTitle, { fontSize: fontSize(14) }]} numberOfLines={2}>{recipe.title}</Text>
              <Text style={[styles.recipeMeta, { fontSize: fontSize(12) }]}>{recipe.category} · {recipe.method}</Text>
              <Text style={[styles.recipeCal, { fontSize: fontSize(12) }]}>{recipe.nutrition.calories}kcal</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 20 }} />
    </>
  );

  return (
    <ScrollView style={styles.container}>
      {/* 상단 탭 */}
      <View style={styles.tabRow}>
        {(['홈', '베스트', '레시피 백과'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => {
              if (tab === '레시피 백과') {
                router.push('/(tabs)/recipe');
              } else {
                setActiveTab(tab);
              }
            }}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive, { fontSize: fontSize(14) }]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === '홈' ? renderHomeTab() : renderBestTab()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  // 상단 탭
  tabRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.white,
  },
  tab: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: Colors.primary },
  tabText: { fontSize: 14, color: Colors.textSecondary },
  tabTextActive: { color: Colors.primary, fontWeight: 'bold' },
  // 섹션
  section: { paddingHorizontal: 16, paddingTop: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: Colors.text, marginBottom: 4 },
  sectionSub: { fontSize: 12, color: Colors.textSecondary, marginBottom: 12 },
  moreText: { fontSize: 13, color: Colors.textSecondary },
  // 카테고리
  categoryItem: { alignItems: 'center', marginRight: 16, width: 64 },
  categoryIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  categoryName: { fontSize: 11, color: Colors.text, fontWeight: '500', textAlign: 'center' },
  // 상품 카드
  productCard: {
    width: 140,
    marginRight: 12,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  productImageBox: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  seasonBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  seasonBadgeText: { fontSize: 10, color: Colors.white, fontWeight: 'bold' },
  rankBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FF6D00',
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankBadgeText: { fontSize: 11, color: '#fff', fontWeight: 'bold' },
  productName: { fontSize: 13, fontWeight: '600', color: Colors.text, paddingHorizontal: 8, paddingTop: 8 },
  productRegion: { fontSize: 11, color: Colors.textSecondary, paddingHorizontal: 8, marginTop: 2 },
  productBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 8 },
  productPrice: { fontSize: 14, fontWeight: 'bold', color: Colors.text },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  ratingText: { fontSize: 11, color: Colors.textSecondary, fontWeight: '600' },
  // 멤버십 배너
  memberBanner: {
    marginHorizontal: 16,
    marginTop: 20,
    backgroundColor: '#FFF9C4',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FFF176',
  },
  memberBannerRow: { flexDirection: 'row', alignItems: 'center' },
  memberTitle: { fontSize: 14, fontWeight: 'bold', color: Colors.text },
  memberDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 4, lineHeight: 18 },
  // 레시피 카드
  recipeCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  recipeImage: { width: 100, height: 100 },
  recipeImagePlaceholder: {
    backgroundColor: Colors.backgroundGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recipeInfo: { flex: 1, padding: 12, justifyContent: 'center' },
  recipeTitle: { fontSize: 14, fontWeight: '600', color: Colors.text },
  recipeMeta: { fontSize: 12, color: Colors.textSecondary, marginTop: 4 },
  recipeCal: { fontSize: 12, color: Colors.primary, marginTop: 4, fontWeight: '600' },
  // 베스트 리스트
  bestListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  bestRank: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    width: 28,
    textAlign: 'center',
  },
  bestItemIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  bestItemImage: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  bestItemInfo: { flex: 1 },
  bestItemName: { fontSize: 14, fontWeight: '600', color: Colors.text },
  bestItemRegion: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  bestItemRight: { alignItems: 'flex-end' },
  bestItemPrice: { fontSize: 14, fontWeight: 'bold', color: Colors.text },
});
