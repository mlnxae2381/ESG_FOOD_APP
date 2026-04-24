import { API_BASE_URL } from '../constants/api';

async function fetchAPI<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${API_BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  }
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  // 농산물 상품
  getProducts: (params?: Record<string, string>) => fetchAPI('/api/products', params),
  getProduct: (id: string) => fetchAPI(`/api/products/${id}`),

  // 레시피
  getRecipes: (params?: Record<string, string>) => fetchAPI('/api/recipes', params),
  getRecipe: (id: string) => fetchAPI(`/api/recipes/${id}`),

  // 영양성분
  getNutrition: (keyword: string) => fetchAPI('/api/nutrition', { keyword }),

  // 검색
  search: (query: string) => fetchAPI('/api/search', { q: query }),
};
