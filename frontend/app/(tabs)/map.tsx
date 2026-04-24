import { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { API_BASE_URL } from '../../constants/api';
import { useFontSize } from '../../contexts/FontSizeContext';

// 지역명 → 좌표 매핑 (시도 + 시군구)
const REGION_COORDS: Record<string, { lat: number; lng: number }> = {
  // 시도
  '서울': { lat: 37.5665, lng: 126.9780 },
  '인천': { lat: 37.4563, lng: 126.7052 },
  '경기': { lat: 37.2750, lng: 127.0095 },
  '강원': { lat: 37.8228, lng: 128.1555 },
  '충북': { lat: 36.6357, lng: 127.4912 },
  '충남': { lat: 36.6588, lng: 126.6728 },
  '전북': { lat: 35.8200, lng: 127.1089 },
  '전남': { lat: 34.8161, lng: 126.4629 },
  '경북': { lat: 36.4919, lng: 128.8889 },
  '경남': { lat: 35.4606, lng: 128.2132 },
  '제주': { lat: 33.4996, lng: 126.5312 },
  '대전': { lat: 36.3504, lng: 127.3845 },
  '대구': { lat: 35.8714, lng: 128.6014 },
  '부산': { lat: 35.1796, lng: 129.0756 },
  '울산': { lat: 35.5384, lng: 129.3114 },
  '광주': { lat: 35.1595, lng: 126.8526 },
  '세종': { lat: 36.4800, lng: 127.2590 },
  // 경기
  '이천': { lat: 37.2720, lng: 127.4350 },
  '안성': { lat: 37.0078, lng: 127.2798 },
  '양평': { lat: 37.4917, lng: 127.4876 },
  '포천': { lat: 37.8949, lng: 127.2003 },
  '가평': { lat: 37.8315, lng: 127.5095 },
  // 강원
  '횡성': { lat: 37.4882, lng: 127.9848 },
  '평창': { lat: 37.3706, lng: 128.3900 },
  '춘천': { lat: 37.8813, lng: 127.7300 },
  '양양': { lat: 38.0753, lng: 128.6188 },
  '정선': { lat: 37.3808, lng: 128.6608 },
  '속초': { lat: 38.2070, lng: 128.5918 },
  '인제': { lat: 38.0695, lng: 128.1706 },
  '영월': { lat: 37.1837, lng: 128.4617 },
  // 충북
  '충주': { lat: 36.9910, lng: 127.9259 },
  '괴산': { lat: 36.8153, lng: 127.7867 },
  '영동': { lat: 36.1750, lng: 127.7833 },
  '보은': { lat: 36.4893, lng: 127.7293 },
  '단양': { lat: 36.9845, lng: 128.3653 },
  // 충남
  '서산': { lat: 36.7845, lng: 126.4503 },
  '부여': { lat: 36.2758, lng: 126.9098 },
  '서천': { lat: 36.0803, lng: 126.6918 },
  '청양': { lat: 36.4592, lng: 126.8022 },
  '논산': { lat: 36.1872, lng: 127.0987 },
  '예산': { lat: 36.6827, lng: 126.8487 },
  '태안': { lat: 36.7455, lng: 126.2979 },
  '홍성': { lat: 36.6012, lng: 126.6609 },
  // 전북
  '고창': { lat: 35.4358, lng: 126.7022 },
  '순창': { lat: 35.3742, lng: 127.1372 },
  '김제': { lat: 35.8037, lng: 126.8808 },
  '무주': { lat: 35.9222, lng: 127.6608 },
  '부안': { lat: 35.7316, lng: 126.7337 },
  '임실': { lat: 35.6097, lng: 127.2890 },
  // 전남
  '나주': { lat: 35.0159, lng: 126.7108 },
  '보성': { lat: 34.7714, lng: 127.0797 },
  '해남': { lat: 34.5733, lng: 126.5990 },
  '영광': { lat: 35.2772, lng: 126.5118 },
  '담양': { lat: 35.3211, lng: 126.9882 },
  '완도': { lat: 34.3108, lng: 126.7550 },
  '무안': { lat: 34.9906, lng: 126.4815 },
  '여수': { lat: 34.7604, lng: 127.6622 },
  '신안': { lat: 34.8266, lng: 126.1068 },
  '곡성': { lat: 35.2819, lng: 127.2923 },
  '순천': { lat: 34.9506, lng: 127.4872 },
  // 경북
  '성주': { lat: 35.9189, lng: 128.2828 },
  '영덕': { lat: 36.4150, lng: 129.3654 },
  '안동': { lat: 36.5684, lng: 128.7296 },
  '영주': { lat: 36.8057, lng: 128.6240 },
  '청송': { lat: 36.4362, lng: 129.0572 },
  '울릉': { lat: 37.4842, lng: 130.9057 },
  '상주': { lat: 36.4109, lng: 128.1591 },
  '의성': { lat: 36.3527, lng: 128.6970 },
  '문경': { lat: 36.5866, lng: 128.1865 },
  '포항': { lat: 36.0190, lng: 129.3435 },
  '경주': { lat: 35.8562, lng: 129.2247 },
  '봉화': { lat: 36.8931, lng: 128.7324 },
  '영양': { lat: 36.6667, lng: 129.1125 },
  '고령': { lat: 35.7260, lng: 128.2632 },
  // 경남
  '진주': { lat: 35.1797, lng: 128.1076 },
  '하동': { lat: 35.0673, lng: 127.7514 },
  '함안': { lat: 35.2724, lng: 128.4064 },
  '남해': { lat: 34.8376, lng: 127.8926 },
  '통영': { lat: 34.8544, lng: 128.4333 },
  '거제': { lat: 34.8806, lng: 128.6211 },
  '산청': { lat: 35.4157, lng: 127.8733 },
  '밀양': { lat: 35.5037, lng: 128.7464 },
  '사천': { lat: 35.0031, lng: 128.0643 },
  '합천': { lat: 35.5666, lng: 128.1659 },
  '달성': { lat: 35.7748, lng: 128.4319 },
  // 인천
  '강화': { lat: 37.7469, lng: 126.4878 },
  '기장': { lat: 35.2446, lng: 129.2222 },
};

type Product = {
  id: string;
  name: string;
  region: string;
  price: number;
  category: string;
  season: string;
};

type MarkerData = {
  lat: number;
  lng: number;
  title: string;
  description?: string;
  productId?: string;
};

// 모바일: react-native-maps 사용
let MapView: any = null;
let Marker: any = null;
let Callout: any = null;
if (Platform.OS !== 'web') {
  const Maps = require('react-native-maps');
  MapView = Maps.default;
  Marker = Maps.Marker;
  Callout = Maps.Callout;
}

export default function MapScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [markers, setMarkers] = useState<MarkerData[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string>('전체');
  const mapRef = useRef<any>(null);
  const { fontSize } = useFontSize();

  const regions = ['전체', '경북', '전남', '강원', '제주', '충남', '경남'];

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/products`);
        const data = await res.json();
        const prods: Product[] = data.products || [];
        setProducts(prods);

        const newMarkers: MarkerData[] = [];
        prods.forEach((p) => {
          const parts = p.region.split(' ');
          const city = parts[parts.length - 1];
          const province = parts[0];
          const coord = REGION_COORDS[city] || REGION_COORDS[province];
          if (coord) {
            newMarkers.push({
              lat: coord.lat + (Math.random() - 0.5) * 0.05,
              lng: coord.lng + (Math.random() - 0.5) * 0.05,
              title: p.name,
              description: `${p.region} · ${p.price.toLocaleString()}원`,
              productId: p.id,
            });
          }
        });
        setMarkers(newMarkers);
      } catch (e) {
        console.error('상품 로드 실패:', e);
      }
    }
    load();
  }, []);

  const filteredProducts = selectedRegion === '전체'
    ? products
    : products.filter((p) => p.region.includes(selectedRegion));

  const filteredMarkers = selectedRegion === '전체'
    ? markers
    : markers.filter((m) => {
        const prod = products.find((p) => p.id === m.productId);
        return prod && prod.region.includes(selectedRegion);
      });

  // 지역 선택 시 해당 지역으로 지도 이동
  useEffect(() => {
    if (Platform.OS === 'web' || !mapRef.current) return;
    if (selectedRegion === '전체') {
      mapRef.current.animateToRegion({
        latitude: 36.0,
        longitude: 127.5,
        latitudeDelta: 5,
        longitudeDelta: 5,
      }, 500);
    } else {
      const coord = REGION_COORDS[selectedRegion];
      if (coord) {
        mapRef.current.animateToRegion({
          latitude: coord.lat,
          longitude: coord.lng,
          latitudeDelta: 1.2,
          longitudeDelta: 1.2,
        }, 500);
      }
    }
  }, [selectedRegion]);

  const getCategoryIcon = (category: string): { name: string; color: string } => {
    if (category === '과일') return { name: 'nutrition-outline', color: '#E65100' };
    if (category === '축산') return { name: 'flame-outline', color: '#C62828' };
    return { name: 'leaf-outline', color: '#2E7D32' };
  };

  // 웹: 기존 카카오맵 또는 대체 UI
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <View style={styles.mapBanner}>
          <Text style={[styles.mapBannerTitle, { fontSize: fontSize(20) }]}>우리 지역 특산물 여행하기</Text>
          <Text style={[styles.mapBannerSub, { fontSize: fontSize(14) }]}>지도에서 특산물을 찾아보세요</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.regionRow}>
          {regions.map((r) => (
            <TouchableOpacity
              key={r}
              style={[styles.regionChip, selectedRegion === r && styles.regionChipActive]}
              onPress={() => setSelectedRegion(r)}
            >
              <Text style={[styles.regionText, selectedRegion === r && styles.regionTextActive, { fontSize: fontSize(13) }]}>{r}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <ScrollView style={styles.productListMobile}>
          {filteredProducts.map((p) => (
            <TouchableOpacity
              key={p.id}
              style={styles.productItem}
              onPress={() => router.push(`/product/${p.id}`)}
            >
              <View style={[styles.productIconBox, { backgroundColor: getCategoryIcon(p.category).color + '15' }]}>
                <Ionicons name={getCategoryIcon(p.category).name as any} size={22} color={getCategoryIcon(p.category).color} />
              </View>
              <View style={styles.productInfo}>
                <Text style={[styles.productName, { fontSize: fontSize(14) }]}>{p.name}</Text>
                <Text style={[styles.productRegion, { fontSize: fontSize(12) }]}>{p.region}</Text>
              </View>
              <Text style={[styles.productPrice, { fontSize: fontSize(15) }]}>{p.price.toLocaleString()}원</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  }

  // 모바일: Google Maps
  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFillObject}
          initialRegion={{
            latitude: 36.0,
            longitude: 127.5,
            latitudeDelta: 5,
            longitudeDelta: 5,
          }}
          provider="google"
        >
          {filteredMarkers.map((m, i) => (
            <Marker
              key={`${m.productId}-${i}`}
              coordinate={{ latitude: m.lat, longitude: m.lng }}
              title={m.title}
              pinColor={Colors.primary}
              onPress={() => {
                const prod = products.find((p) => p.id === m.productId);
                if (prod) setSelectedProduct(prod);
              }}
            >
              <Callout onPress={() => {
                if (m.productId) router.push(`/product/${m.productId}`);
              }}>
                <View style={styles.callout}>
                  <Text style={styles.calloutTitle}>{m.title}</Text>
                  {m.description && <Text style={styles.calloutDesc}>{m.description}</Text>}
                  <Text style={styles.calloutLink}>상세보기 &gt;</Text>
                </View>
              </Callout>
            </Marker>
          ))}
        </MapView>
      </View>

      {/* 지역 필터 */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.regionRow}>
        {regions.map((r) => (
          <TouchableOpacity
            key={r}
            style={[styles.regionChip, selectedRegion === r && styles.regionChipActive]}
            onPress={() => setSelectedRegion(r)}
          >
            <Text style={[styles.regionText, selectedRegion === r && styles.regionTextActive, { fontSize: fontSize(13) }]}>{r}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 선택된 상품 카드 */}
      {selectedProduct && (
        <TouchableOpacity
          style={styles.selectedCard}
          onPress={() => router.push(`/product/${selectedProduct.id}`)}
        >
          <View style={styles.selectedCardRow}>
            <View style={[styles.selectedIconBox, { backgroundColor: getCategoryIcon(selectedProduct.category).color + '15' }]}>
              <Ionicons name={getCategoryIcon(selectedProduct.category).name as any} size={28} color={getCategoryIcon(selectedProduct.category).color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.selectedName, { fontSize: fontSize(16) }]}>{selectedProduct.name}</Text>
              <Text style={[styles.selectedInfo, { fontSize: fontSize(13) }]}>
                {selectedProduct.region} · {selectedProduct.season}
              </Text>
            </View>
            <Text style={[styles.selectedPrice, { fontSize: fontSize(16) }]}>{selectedProduct.price.toLocaleString()}원</Text>
          </View>
        </TouchableOpacity>
      )}

      {/* 상품 목록 */}
      <ScrollView style={styles.productList}>
        {filteredProducts.map((p) => (
          <TouchableOpacity
            key={p.id}
            style={styles.productItem}
            onPress={() => {
              setSelectedProduct(p);
              const marker = markers.find((m) => m.productId === p.id);
              if (marker && mapRef.current) {
                mapRef.current.animateToRegion({
                  latitude: marker.lat,
                  longitude: marker.lng,
                  latitudeDelta: 0.5,
                  longitudeDelta: 0.5,
                }, 300);
              }
            }}
          >
            <View style={[styles.productIconBox, { backgroundColor: getCategoryIcon(p.category).color + '15' }]}>
                <Ionicons name={getCategoryIcon(p.category).name as any} size={22} color={getCategoryIcon(p.category).color} />
              </View>
            <View style={styles.productInfo}>
              <Text style={[styles.productName, { fontSize: fontSize(14) }]}>{p.name}</Text>
              <Text style={[styles.productRegion, { fontSize: fontSize(12) }]}>{p.region}</Text>
            </View>
            <Text style={[styles.productPrice, { fontSize: fontSize(15) }]}>{p.price.toLocaleString()}원</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  mapContainer: { height: Dimensions.get('window').height * 0.45, width: '100%' },
  mapBanner: {
    backgroundColor: Colors.primary,
    paddingVertical: 32,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  mapBannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  mapBannerSub: { fontSize: 14, color: '#E8F5E9', marginTop: 6 },
  regionRow: { flexDirection: 'row', padding: 12, maxHeight: 52 },
  regionChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
  },
  regionChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  regionText: { fontSize: 13, color: Colors.text },
  regionTextActive: { color: '#fff', fontWeight: 'bold' },
  callout: { padding: 8, minWidth: 140 },
  calloutTitle: { fontSize: 14, fontWeight: 'bold', color: Colors.text },
  calloutDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  calloutLink: { fontSize: 12, color: Colors.primary, marginTop: 4, fontWeight: '600' },
  selectedCard: {
    marginHorizontal: 12,
    padding: 14,
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    marginBottom: 4,
  },
  selectedCardRow: { flexDirection: 'row', alignItems: 'center' },
  selectedIconBox: { width: 48, height: 48, borderRadius: 14, alignItems: 'center' as const, justifyContent: 'center' as const, marginRight: 12 },
  selectedName: { fontSize: 16, fontWeight: 'bold', color: Colors.primary },
  selectedInfo: { fontSize: 13, color: Colors.text, marginTop: 2 },
  selectedPrice: { fontSize: 16, fontWeight: 'bold', color: Colors.primary },
  productList: { flex: 1, paddingHorizontal: 12 },
  productListMobile: { paddingHorizontal: 16, paddingBottom: 32 },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  productIconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center' as const, justifyContent: 'center' as const, marginRight: 12 },
  productInfo: { flex: 1 },
  productName: { fontSize: 14, fontWeight: '600', color: Colors.text },
  productRegion: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  productPrice: { fontSize: 15, fontWeight: 'bold', color: Colors.primary },
});
