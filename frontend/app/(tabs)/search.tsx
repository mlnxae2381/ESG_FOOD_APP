import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { API_BASE_URL } from '../../constants/api';
import { useFontSize } from '../../contexts/FontSizeContext';

type Recipe = {
  id: string;
  title: string;
  category: string;
  image: string;
  nutrition: { calories: string };
};

type Product = {
  id: string;
  name: string;
  region: string;
  price: number;
  category?: string;
};

const getCategoryIcon = (category?: string): { name: string; color: string; bg: string } => {
  if (category === '과일') return { name: 'nutrition-outline', color: '#E65100', bg: '#FFF3E0' };
  if (category === '축산') return { name: 'flame-outline', color: '#C62828', bg: '#FCE4EC' };
  return { name: 'leaf-outline', color: '#2E7D32', bg: '#E8F5E9' };
};

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [budget, setBudget] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('전국');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const { fontSize } = useFontSize();

  const regions = ['전국', '서울', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];

  async function handleSearch() {
    if (!query.trim() && !ingredients.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const searchQuery = query || ingredients;
      const params = new URLSearchParams();
      if (searchQuery) params.set('q', searchQuery);
      if (budget) params.set('max_price', budget);
      params.set('size', '10');

      const [recipeRes, productRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/recipes?${params.toString()}`),
        fetch(`${API_BASE_URL}/api/products?${params.toString()}`),
      ]);
      const recipeData = await recipeRes.json();
      const productData = await productRes.json();
      setRecipes(recipeData.recipes || []);
      setProducts(productData.products || []);
    } catch (e) {
      console.error('검색 실패:', e);
    } finally {
      setLoading(false);
    }
  }

  async function handleSmartCart() {
    setLoading(true);
    setSearched(true);
    try {
      const params = new URLSearchParams();
      if (budget) params.set('max_price', budget);
      if (selectedRegion !== '전국') params.set('region', selectedRegion);

      const res = await fetch(`${API_BASE_URL}/api/products?${params.toString()}`);
      const data = await res.json();
      setProducts(data.products || []);
      setRecipes([]);
    } catch (e) {
      console.error('알뜰 장보기 실패:', e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={styles.container}>
      {/* 검색바 */}
      <View style={styles.searchBar}>
        <View style={styles.searchInputRow}>
          <Ionicons name="search-outline" size={20} color={Colors.textLight} style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="검색어를 입력해 주세요"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            placeholderTextColor={Colors.textLight}
          />
        </View>
      </View>

      {/* 최근 검색어 */}
      {!searched && (
        <View style={styles.recentSection}>
          <Text style={[styles.recentTitle, { fontSize: fontSize(15) }]}>최근검색어</Text>
          <Text style={[styles.recentEmpty, { fontSize: fontSize(13) }]}>최근에 검색하신 기록이 없습니다</Text>
        </View>
      )}

      {/* 똑똑한 장보기 */}
      {!searched && (
        <View style={styles.smartSection}>
          <Text style={[styles.smartTitle, { fontSize: fontSize(18) }]}>똑똑한 장보기</Text>

          {/* 예산 */}
          <TouchableOpacity style={styles.budgetBox}>
            <Text style={styles.budgetLabel}>예산</Text>
            <TextInput
              style={styles.budgetInput}
              placeholder="최대 000,000,000원"
              value={budget}
              onChangeText={setBudget}
              keyboardType="numeric"
              placeholderTextColor="rgba(255,255,255,0.5)"
            />
          </TouchableOpacity>

          {/* 필요한 재료 + 지역 선택 */}
          <View style={styles.smartRow}>
            <View style={styles.ingredientBox}>
              <Text style={styles.ingredientLabel}>필요한 재료</Text>
              <TextInput
                style={styles.ingredientInput}
                placeholder="당근, 배추, 마늘..."
                value={ingredients}
                onChangeText={setIngredients}
                placeholderTextColor="rgba(255,255,255,0.7)"
                multiline
              />
            </View>
            <View style={styles.regionBox}>
              <Text style={styles.regionLabel}>지역 선택</Text>
              <ScrollView style={styles.regionScroll} nestedScrollEnabled>
                {regions.map((r) => (
                  <TouchableOpacity
                    key={r}
                    onPress={() => setSelectedRegion(r)}
                    style={[styles.regionItem, selectedRegion === r && styles.regionItemActive]}
                  >
                    <Text style={[styles.regionText, selectedRegion === r && styles.regionTextActive]}>
                      {r}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>

          {/* 알뜰 장바구니 버튼 */}
          <TouchableOpacity style={styles.cartButton} onPress={handleSmartCart}>
            <Ionicons name="cart-outline" size={20} color={Colors.white} style={{ marginRight: 8 }} />
            <Text style={styles.cartButtonText}>알뜰 장바구니 바로 가기</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 검색 결과 */}
      {loading && <Text style={styles.loadingText}>검색 중...</Text>}

      {searched && !loading && (
        <View style={styles.resultSection}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setSearched(false)}>
            <Ionicons name="arrow-back" size={18} color={Colors.primary} />
            <Text style={styles.backBtnText}>다시 검색</Text>
          </TouchableOpacity>

          {products.length > 0 && (
            <View style={styles.resultGroup}>
              <Text style={[styles.resultTitle, { fontSize: fontSize(16) }]}>상품 {products.length}건</Text>
              {products.map((p) => {
                const icon = getCategoryIcon(p.category);
                return (
                  <TouchableOpacity
                    key={p.id}
                    style={styles.resultCard}
                    onPress={() => router.push(`/product/${p.id}`)}
                  >
                    <View style={[styles.resultIconBox, { backgroundColor: icon.bg }]}>
                      <Ionicons name={icon.name as any} size={22} color={icon.color} />
                    </View>
                    <View style={styles.resultInfo}>
                      <Text style={[styles.resultName, { fontSize: fontSize(14) }]}>{p.name}</Text>
                      <Text style={[styles.resultRegion, { fontSize: fontSize(12) }]}>{p.region}</Text>
                    </View>
                    <Text style={[styles.resultPrice, { fontSize: fontSize(15) }]}>{p.price.toLocaleString()}원</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {recipes.length > 0 && (
            <View style={styles.resultGroup}>
              <Text style={[styles.resultTitle, { fontSize: fontSize(16) }]}>레시피 {recipes.length}건</Text>
              {recipes.map((r) => (
                <TouchableOpacity
                  key={r.id}
                  style={styles.recipeResult}
                  onPress={() => router.push(`/recipe/${r.id}`)}
                >
                  {r.image ? (
                    <Image source={{ uri: r.image }} style={styles.recipeThumb} />
                  ) : (
                    <View style={[styles.recipeThumb, styles.recipePlaceholder]}>
                      <Ionicons name="restaurant-outline" size={24} color={Colors.textSecondary} />
                    </View>
                  )}
                  <View style={styles.resultInfo}>
                    <Text style={[styles.resultName, { fontSize: fontSize(14) }]}>{r.title}</Text>
                    <Text style={[styles.resultRegion, { fontSize: fontSize(12) }]}>{r.category} · {r.nutrition.calories}kcal</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {products.length === 0 && recipes.length === 0 && (
            <Text style={styles.noResult}>검색 결과가 없습니다</Text>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  searchBar: { padding: 16 },
  searchInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundGray,
    borderRadius: 8,
    paddingHorizontal: 14,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: Colors.text,
  },
  recentSection: { paddingHorizontal: 16, marginBottom: 16 },
  recentTitle: { fontSize: 15, fontWeight: 'bold', color: Colors.text, marginBottom: 8 },
  recentEmpty: { fontSize: 13, color: Colors.textLight },
  smartSection: { paddingHorizontal: 16 },
  smartTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text, marginBottom: 16 },
  budgetBox: {
    backgroundColor: Colors.blue,
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
  },
  budgetLabel: { fontSize: 14, color: Colors.white, fontWeight: '600', marginBottom: 4 },
  budgetInput: { fontSize: 20, fontWeight: 'bold', color: Colors.white },
  smartRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  ingredientBox: {
    flex: 1,
    backgroundColor: Colors.blue,
    borderRadius: 12,
    padding: 16,
    opacity: 0.85,
  },
  ingredientLabel: { fontSize: 13, color: Colors.white, fontWeight: '600', marginBottom: 8 },
  ingredientInput: { fontSize: 13, color: Colors.white },
  regionBox: {
    flex: 1,
    backgroundColor: Colors.backgroundGray,
    borderRadius: 12,
    padding: 16,
  },
  regionLabel: { fontSize: 13, color: Colors.text, fontWeight: '600', marginBottom: 8 },
  regionScroll: { maxHeight: 100 },
  regionItem: { paddingVertical: 4 },
  regionItemActive: {},
  regionText: { fontSize: 14, color: Colors.textSecondary },
  regionTextActive: { color: Colors.primary, fontWeight: 'bold' },
  cartButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  cartButtonText: { color: Colors.white, fontSize: 16, fontWeight: 'bold' },
  loadingText: { textAlign: 'center', padding: 40, color: Colors.textSecondary },
  resultSection: { padding: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 4 },
  backBtnText: { fontSize: 14, color: Colors.primary, fontWeight: '600' },
  resultGroup: { marginBottom: 20 },
  resultTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  resultIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  resultInfo: { flex: 1 },
  resultName: { fontSize: 14, fontWeight: '600', color: Colors.text },
  resultRegion: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  resultPrice: { fontSize: 15, fontWeight: 'bold', color: Colors.text },
  recipeResult: {
    flexDirection: 'row',
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  recipeThumb: { width: 80, height: 80 },
  recipePlaceholder: { backgroundColor: Colors.backgroundGray, alignItems: 'center', justifyContent: 'center' },
  noResult: { textAlign: 'center', padding: 40, color: Colors.textSecondary, fontSize: 14 },
});
