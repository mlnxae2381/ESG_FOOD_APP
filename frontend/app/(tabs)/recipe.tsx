import { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput, ActivityIndicator } from 'react-native';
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
  ingredients: string;
  nutrition: { calories: string; protein: string; fat: string; carbs: string };
};

export default function RecipeScreen() {
  const router = useRouter();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchText, setSearchText] = useState('');
  const { fontSize } = useFontSize();

  const categories = ['전체', '반찬', '국&찌개', '후식', '일품', '밥'];
  const SIZE = 20;

  const loadRecipes = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', String(page));
      params.set('size', String(SIZE));
      params.set('shuffle', 'true');

      if (searchQuery) {
        params.set('q', searchQuery);
      }
      if (selectedCategory !== '전체') {
        params.set('category', selectedCategory);
      }

      const res = await fetch(`${API_BASE_URL}/api/recipes?${params.toString()}`);
      const data = await res.json();
      setRecipes(data.recipes || []);
      setTotal(data.total || 0);
    } catch (e) {
      console.error('레시피 로드 실패:', e);
    } finally {
      setLoading(false);
    }
  }, [page, selectedCategory, searchQuery]);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  function handleCategoryChange(cat: string) {
    setSelectedCategory(cat);
    setPage(1);
  }

  function handleSearch() {
    setSearchQuery(searchText.trim());
    setSelectedCategory('전체');
    setPage(1);
  }

  function clearSearch() {
    setSearchText('');
    setSearchQuery('');
    setPage(1);
  }

  const totalPages = Math.max(1, Math.ceil(total / SIZE));

  return (
    <ScrollView style={styles.container}>
      {/* 검색바 */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={Colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="레시피 검색 (예: 김치, 불고기)"
          placeholderTextColor={Colors.textLight}
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={clearSearch}>
            <Ionicons name="close-circle" size={18} color={Colors.textSecondary} />
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
          <Text style={styles.searchBtnText}>검색</Text>
        </TouchableOpacity>
      </View>

      {/* 검색 결과 표시 */}
      {searchQuery ? (
        <View style={styles.searchResultHeader}>
          <Text style={styles.searchResultText}>
            <Text style={{ fontWeight: 'bold' }}>'{searchQuery}'</Text> 검색 결과
          </Text>
          <TouchableOpacity onPress={clearSearch}>
            <Text style={styles.clearSearchText}>초기화</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {/* 카테고리 필터 */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
            onPress={() => handleCategoryChange(cat)}
          >
            <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive, { fontSize: fontSize(13) }]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontSize: fontSize(16) }]}>레시피 {total}개</Text>
      </View>

      {loading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>레시피를 불러오는 중...</Text>
        </View>
      ) : recipes.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Ionicons name="restaurant-outline" size={48} color={Colors.textLight} />
          <Text style={styles.emptyText}>
            {searchQuery ? `'${searchQuery}' 검색 결과가 없습니다` : '레시피가 없습니다'}
          </Text>
        </View>
      ) : (
        recipes.map((recipe) => (
          <TouchableOpacity
            key={recipe.id}
            style={styles.recipeCard}
            onPress={() => router.push(`/recipe/${recipe.id}`)}
          >
            {recipe.image ? (
              <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
            ) : (
              <View style={[styles.recipeImage, styles.recipeImagePlaceholder]}>
                <Ionicons name="restaurant-outline" size={32} color="#E65100" />
              </View>
            )}
            <View style={styles.recipeInfo}>
              <Text style={[styles.recipeTitle, { fontSize: fontSize(15) }]} numberOfLines={2}>{recipe.title}</Text>
              <Text style={[styles.recipeMeta, { fontSize: fontSize(12) }]}>{recipe.category} · {recipe.method}</Text>
              <View style={styles.nutritionRow}>
                <Text style={[styles.nutritionTag, { fontSize: fontSize(11) }]}>{recipe.nutrition.calories}kcal</Text>
                <Text style={[styles.nutritionTag, { fontSize: fontSize(11) }]}>단백질 {recipe.nutrition.protein}g</Text>
                <Text style={[styles.nutritionTag, { fontSize: fontSize(11) }]}>지방 {recipe.nutrition.fat}g</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))
      )}

      {/* 페이지네이션 */}
      {!loading && recipes.length > 0 && (
        <View style={styles.pagination}>
          <TouchableOpacity
            style={[styles.pageBtn, page <= 1 && styles.pageBtnDisabled]}
            onPress={() => page > 1 && setPage(page - 1)}
            disabled={page <= 1}
          >
            <Ionicons name="chevron-back" size={16} color="#fff" />
            <Text style={styles.pageBtnText}>이전</Text>
          </TouchableOpacity>
          <Text style={styles.pageNum}>{page} / {totalPages}</Text>
          <TouchableOpacity
            style={[styles.pageBtn, page >= totalPages && styles.pageBtnDisabled]}
            onPress={() => page < totalPages && setPage(page + 1)}
            disabled={page >= totalPages}
          >
            <Text style={styles.pageBtnText}>다음</Text>
            <Ionicons name="chevron-forward" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      )}

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    marginBottom: 0,
    backgroundColor: Colors.backgroundGray,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: Colors.text, paddingVertical: 4 },
  searchBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  searchBtnText: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  searchResultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  searchResultText: { fontSize: 14, color: Colors.text },
  clearSearchText: { fontSize: 13, color: Colors.primary, fontWeight: '600' },
  categoryRow: { flexDirection: 'row', padding: 16, paddingBottom: 8 },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
  },
  categoryChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  categoryText: { fontSize: 13, color: Colors.text },
  categoryTextActive: { color: '#fff', fontWeight: 'bold' },
  section: { paddingHorizontal: 16, marginBottom: 8 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
  loadingWrap: { alignItems: 'center', padding: 40, gap: 12 },
  loadingText: { fontSize: 14, color: Colors.textSecondary },
  emptyWrap: { alignItems: 'center', padding: 40, gap: 12 },
  emptyText: { fontSize: 14, color: Colors.textSecondary },
  recipeCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  recipeImage: { width: 110, height: 110 },
  recipeImagePlaceholder: {
    backgroundColor: '#FFF3E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recipeInfo: { flex: 1, padding: 12, justifyContent: 'center' },
  recipeTitle: { fontSize: 15, fontWeight: '600', color: Colors.text },
  recipeMeta: { fontSize: 12, color: Colors.textSecondary, marginTop: 4 },
  nutritionRow: { flexDirection: 'row', gap: 6, marginTop: 8, flexWrap: 'wrap' },
  nutritionTag: {
    fontSize: 11,
    color: Colors.primary,
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    overflow: 'hidden',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
  pageBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    gap: 4,
  },
  pageBtnDisabled: { backgroundColor: Colors.border },
  pageBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  pageNum: { fontSize: 14, color: Colors.text, fontWeight: '600' },
});
