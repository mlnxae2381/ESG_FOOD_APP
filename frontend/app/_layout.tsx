import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../constants/colors';
import { FontSizeProvider } from '../contexts/FontSizeContext';

export default function RootLayout() {
  return (
    <FontSizeProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.white },
          headerTintColor: Colors.text,
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="product/[id]" options={{ title: '이음농장', headerTitleStyle: { color: Colors.primary, fontWeight: 'bold' } }} />
        <Stack.Screen name="recipe/[id]" options={{ title: '레시피 상세' }} />
        <Stack.Screen name="auth/login" options={{ headerShown: false }} />
        <Stack.Screen name="auth/signup" options={{ title: '회원가입' }} />
        {/* 쇼핑 */}
        <Stack.Screen name="shop/category" options={{ title: '카테고리별 장보기' }} />
        <Stack.Screen name="shop/group-buy" options={{ title: '공동구매' }} />
        <Stack.Screen name="shop/seasonal" options={{ title: '제철 식재료' }} />
        <Stack.Screen name="shop/ugly" options={{ title: '못난이 농산물' }} />
        <Stack.Screen name="shop/mealkit" options={{ title: '밀키트' }} />
        {/* 탐색 */}
        <Stack.Screen name="explore/grandma-recipe" options={{ title: '할머니 레시피' }} />
        <Stack.Screen name="explore/local-meal" options={{ title: '지역별 집밥' }} />
        {/* 혜택 */}
        <Stack.Screen name="benefit/event" options={{ title: '이벤트' }} />
        <Stack.Screen name="benefit/membership" options={{ title: '멤버십' }} />
        <Stack.Screen name="benefit/coupon" options={{ title: '쿠폰함' }} />
        <Stack.Screen name="benefit/point" options={{ title: '포인트' }} />
        {/* 주문 상태별 */}
        <Stack.Screen name="order/paid" options={{ title: '결제완료' }} />
        <Stack.Screen name="order/preparing" options={{ title: '배송준비' }} />
        <Stack.Screen name="order/shipping" options={{ title: '배송중' }} />
        <Stack.Screen name="order/delivered" options={{ title: '배송완료' }} />
        {/* 설정 */}
        <Stack.Screen name="settings/font-size" options={{ title: '글씨 크기 설정' }} />
        {/* 정보 */}
        <Stack.Screen name="info/notice" options={{ title: '공지사항' }} />
        <Stack.Screen name="info/support" options={{ title: '고객센터' }} />
        <Stack.Screen name="info/guide" options={{ title: '이용안내' }} />
      </Stack>
    </FontSizeProvider>
  );
}
