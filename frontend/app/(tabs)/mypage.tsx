import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { useFontSize, FONT_SIZE_LABELS } from '../../contexts/FontSizeContext';

type MenuItem = { label: string; icon: string; color: string; route?: string; right?: string };

export default function MyPageScreen() {
  const router = useRouter();
  const { fontSize, level } = useFontSize();

  const renderMenuGroup = (title: string, items: MenuItem[]) => (
    <View style={styles.menuGroup}>
      <Text style={[styles.menuGroupTitle, { fontSize: fontSize(13) }]}>{title}</Text>
      {items.map((item) => (
        <TouchableOpacity
          key={item.label}
          style={styles.menuItem}
          onPress={() => item.route && router.push(item.route as any)}
        >
          <View style={[styles.menuIconBox, { backgroundColor: item.color + '15' }]}>
            <Ionicons name={item.icon as any} size={18} color={item.color} />
          </View>
          <Text style={[styles.menuLabel, { fontSize: fontSize(15) }]}>{item.label}</Text>
          {item.right ? (
            <Text style={{ fontSize: fontSize(12), color: Colors.textSecondary, marginRight: 4 }}>{item.right}</Text>
          ) : null}
          <Ionicons name="chevron-forward" size={18} color={Colors.textLight} />
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* 프로필 */}
      <View style={styles.profileSection}>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Ionicons name="person-outline" size={28} color={Colors.textSecondary} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.loginText, { fontSize: fontSize(14) }]}>로그인이 필요합니다</Text>
            <TouchableOpacity onPress={() => router.push('/auth/login')}>
              <Text style={[styles.loginBtn, { fontSize: fontSize(16) }]}>로그인 / 회원가입 &gt;</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* 멤버십 등급 */}
      <View style={styles.gradeSection}>
        <View style={styles.gradeRow}>
          <View style={styles.gradeItem}>
            <Text style={[styles.gradeLabel, { fontSize: fontSize(12) }]}>등급</Text>
            <Text style={[styles.gradeValue, { fontSize: fontSize(18) }]}>-</Text>
          </View>
          <View style={styles.gradeDivider} />
          <View style={styles.gradeItem}>
            <Text style={[styles.gradeLabel, { fontSize: fontSize(12) }]}>포인트</Text>
            <Text style={[styles.gradeValue, { fontSize: fontSize(18) }]}>0 P</Text>
          </View>
          <View style={styles.gradeDivider} />
          <View style={styles.gradeItem}>
            <Text style={[styles.gradeLabel, { fontSize: fontSize(12) }]}>쿠폰</Text>
            <Text style={[styles.gradeValue, { fontSize: fontSize(18) }]}>0</Text>
          </View>
        </View>
      </View>

      {renderMenuGroup('쇼핑 정보', [
        { label: '주문/배송 조회', icon: 'cube-outline', color: '#1565C0' },
        { label: '찜한 상품', icon: 'heart-outline', color: '#C62828' },
        { label: '최근 본 상품', icon: 'eye-outline', color: '#6A1B9A' },
        { label: '리뷰 관리', icon: 'create-outline', color: '#E65100' },
      ])}

      {renderMenuGroup('혜택', [
        { label: '멤버십 관리', icon: 'diamond-outline', color: '#6A1B9A' },
        { label: '포인트 내역', icon: 'wallet-outline', color: '#F57F17' },
        { label: '쿠폰함', icon: 'pricetag-outline', color: '#E65100' },
        { label: '정기 구독 관리', icon: 'sync-outline', color: '#00695C' },
      ])}

      {renderMenuGroup('ESG', [
        { label: '내 탄소 발자국', icon: 'leaf-outline', color: '#2E7D32' },
        { label: '로컬 소비 리포트', icon: 'bar-chart-outline', color: '#1565C0' },
      ])}

      {renderMenuGroup('설정', [
        { label: '글씨 크기', icon: 'text-outline', color: '#1565C0', route: '/settings/font-size', right: FONT_SIZE_LABELS[level] },
        { label: '알림 설정', icon: 'notifications-outline', color: '#F57F17' },
        { label: '배송지 관리', icon: 'location-outline', color: '#1565C0' },
        { label: '계정 설정', icon: 'settings-outline', color: '#616161' },
      ])}

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  profileSection: {
    backgroundColor: Colors.white,
    padding: 20,
    marginBottom: 8,
  },
  profileRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.backgroundGray,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  profileInfo: { flex: 1 },
  loginText: { fontSize: 14, color: Colors.textSecondary },
  loginBtn: { fontSize: 16, fontWeight: 'bold', color: Colors.primary, marginTop: 4 },
  gradeSection: { backgroundColor: Colors.white, paddingVertical: 16, marginBottom: 8 },
  gradeRow: { flexDirection: 'row', paddingHorizontal: 16 },
  gradeItem: { flex: 1, alignItems: 'center' },
  gradeLabel: { fontSize: 12, color: Colors.textSecondary },
  gradeValue: { fontSize: 18, fontWeight: 'bold', color: Colors.text, marginTop: 4 },
  gradeDivider: { width: 1, backgroundColor: Colors.border },
  menuGroup: { backgroundColor: Colors.white, marginBottom: 8, paddingHorizontal: 16 },
  menuGroupTitle: { fontSize: 13, fontWeight: 'bold', color: Colors.textSecondary, paddingTop: 16, paddingBottom: 8 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuLabel: { flex: 1, fontSize: 15, color: Colors.text },
});
