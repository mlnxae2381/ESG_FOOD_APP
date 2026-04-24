import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { API_BASE_URL } from '../../constants/api';

type Step = { step: number; text: string; image: string | null };
type Recipe = {
  id: string;
  title: string;
  category: string;
  method: string;
  ingredients: string;
  image: string;
  tip: string;
  hashtag: string;
  nutrition: {
    calories: string;
    protein: string;
    fat: string;
    carbs: string;
    sodium: string;
  };
  steps: Step[];
};

export default function RecipeDetail() {
  const { id } = useLocalSearchParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/recipes/${id}`);
        const data = await res.json();
        if (!data.error) setRecipe(data);
      } catch (e) {
        console.error('레시피 로드 실패:', e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>레시피를 불러오는 중...</Text>
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>레시피를 찾을 수 없습니다</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* 대표 이미지 */}
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.heroImage} />
      ) : (
        <View style={[styles.heroImage, styles.heroPlaceholder]}>
          <Ionicons name="restaurant-outline" size={56} color={Colors.textSecondary} />
        </View>
      )}

      {/* 기본 정보 */}
      <View style={styles.header}>
        <Text style={styles.title}>{recipe.title}</Text>
        <View style={styles.tagRow}>
          <Text style={styles.tag}>{recipe.category}</Text>
          <Text style={styles.tag}>{recipe.method}</Text>
          {recipe.hashtag ? <Text style={styles.tag}>#{recipe.hashtag}</Text> : null}
        </View>
      </View>

      {/* 영양 정보 */}
      <View style={styles.nutritionCard}>
        <Text style={styles.sectionTitle}>영양 정보</Text>
        <View style={styles.nutritionGrid}>
          {[
            { label: '칼로리', value: `${recipe.nutrition.calories}kcal` },
            { label: '단백질', value: `${recipe.nutrition.protein}g` },
            { label: '지방', value: `${recipe.nutrition.fat}g` },
            { label: '탄수화물', value: `${recipe.nutrition.carbs}g` },
            { label: '나트륨', value: `${recipe.nutrition.sodium}mg` },
          ].map((item) => (
            <View key={item.label} style={styles.nutritionItem}>
              <Text style={styles.nutritionValue}>{item.value}</Text>
              <Text style={styles.nutritionLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 재료 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>재료</Text>
        <View style={styles.ingredientBox}>
          <Text style={styles.ingredientText}>{recipe.ingredients}</Text>
        </View>
      </View>

      {/* 조리 과정 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>조리 과정</Text>
        {recipe.steps.map((step) => (
          <View key={step.step} style={styles.stepCard}>
            <View style={styles.stepHeader}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepBadgeText}>{step.step}</Text>
              </View>
              <Text style={styles.stepText}>{step.text}</Text>
            </View>
            {step.image && (
              <Image source={{ uri: step.image }} style={styles.stepImage} />
            )}
          </View>
        ))}
      </View>

      {/* 팁 */}
      {recipe.tip ? (
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>요리 팁</Text>
          <Text style={styles.tipText}>{recipe.tip}</Text>
        </View>
      ) : null}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { fontSize: 14, color: Colors.textSecondary },
  heroImage: { width: '100%', height: 250 },
  heroPlaceholder: {
    backgroundColor: '#FFF3E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', color: Colors.text },
  tagRow: { flexDirection: 'row', gap: 8, marginTop: 8, flexWrap: 'wrap' },
  tag: {
    fontSize: 12,
    color: Colors.primary,
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  nutritionCard: {
    marginHorizontal: 16,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  nutritionGrid: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 12 },
  nutritionItem: { alignItems: 'center' },
  nutritionValue: { fontSize: 16, fontWeight: 'bold', color: Colors.primary },
  nutritionLabel: { fontSize: 11, color: Colors.textSecondary, marginTop: 4 },
  section: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginBottom: 8 },
  ingredientBox: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  ingredientText: { fontSize: 14, color: Colors.text, lineHeight: 22 },
  stepCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  stepHeader: { flexDirection: 'row', padding: 16, alignItems: 'flex-start' },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepBadgeText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  stepText: { flex: 1, fontSize: 14, color: Colors.text, lineHeight: 22 },
  stepImage: { width: '100%', height: 200 },
  tipCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFF8E1',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FFE082',
  },
  tipTitle: { fontSize: 14, fontWeight: 'bold', color: '#F57F17', marginBottom: 8 },
  tipText: { fontSize: 13, color: Colors.text, lineHeight: 20 },
});
