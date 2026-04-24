import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { useFontSize } from '../../contexts/FontSizeContext';

type MenuItem = {
  label: string;
  icon: string;
  color: string;
  route?: string;
};

export default function MenuScreen() {
  const router = useRouter();
  const { fontSize } = useFontSize();

  const menuGroups: { title: string; items: MenuItem[] }[] = [
    {
      title: '쇼핑',
      items: [
        { label: '카테고리별 장보기', icon: 'cart-outline', color: '#1565C0', route: '/shop/category' },
        { label: '공동구매', icon: 'people-outline', color: '#6A1B9A', route: '/shop/group-buy' },
        { label: '제철 식재료', icon: 'leaf-outline', color: '#2E7D32', route: '/shop/seasonal' },
        { label: '못난이 농산물', icon: 'heart-outline', color: '#E65100', route: '/shop/ugly' },
        { label: '밀키트', icon: 'cube-outline', color: '#00695C', route: '/shop/mealkit' },
      ],
    },
    {
      title: '탐색',
      items: [
        { label: '전국 특산물 지도', icon: 'map-outline', color: '#1565C0', route: '/(tabs)/map' },
        { label: '레시피 백과', icon: 'book-outline', color: '#AD1457', route: '/(tabs)/recipe' },
        { label: '할머니 레시피', icon: 'heart-circle-outline', color: '#F57F17', route: '/explore/grandma-recipe' },
        { label: '지역별 집밥', icon: 'home-outline', color: '#00838F', route: '/explore/local-meal' },
      ],
    },
    {
      title: '혜택',
      items: [
        { label: '이벤트', icon: 'gift-outline', color: '#AD1457', route: '/benefit/event' },
        { label: '멤버십', icon: 'diamond-outline', color: '#6A1B9A', route: '/benefit/membership' },
        { label: '쿠폰함', icon: 'pricetag-outline', color: '#E65100', route: '/benefit/coupon' },
        { label: '포인트', icon: 'wallet-outline', color: '#F57F17', route: '/benefit/point' },
      ],
    },
    {
      title: '정보',
      items: [
        { label: '공지사항', icon: 'megaphone-outline', color: '#1565C0', route: '/info/notice' },
        { label: '고객센터', icon: 'call-outline', color: '#2E7D32', route: '/info/support' },
        { label: '이용안내', icon: 'document-text-outline', color: '#616161', route: '/info/guide' },
      ],
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {menuGroups.map((group) => (
        <View key={group.title} style={styles.group}>
          <Text style={[styles.groupTitle, { fontSize: fontSize(13) }]}>{group.title}</Text>
          {group.items.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.menuItem}
              onPress={() => item.route && router.push(item.route as any)}
            >
              <View style={[styles.menuIconBox, { backgroundColor: item.color + '15' }]}>
                <Ionicons name={item.icon as any} size={20} color={item.color} />
              </View>
              <Text style={[styles.menuLabel, { fontSize: fontSize(15) }]}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={Colors.textLight} />
            </TouchableOpacity>
          ))}
        </View>
      ))}
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  group: {
    backgroundColor: Colors.white,
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  groupTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.textSecondary,
    paddingTop: 16,
    paddingBottom: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuLabel: { flex: 1, fontSize: 15, color: Colors.text },
});
