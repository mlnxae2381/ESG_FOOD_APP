import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

export default function OrderDeliveredScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <Ionicons name="checkmark-circle-outline" size={56} color={Colors.success} />
        </View>
        <Text style={styles.title}>배송완료된 건이 없습니다</Text>
        <Text style={styles.sub}>배송이 완료된 주문이 여기에 표시됩니다</Text>
        <TouchableOpacity
          style={styles.shopBtn}
          onPress={() => router.replace('/(tabs)')}
        >
          <Ionicons name="cart-outline" size={18} color="#fff" />
          <Text style={styles.shopBtnText}>쇼핑하러 가기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  iconWrap: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: Colors.success + '15',
    alignItems: 'center', justifyContent: 'center', marginBottom: 20,
  },
  title: { fontSize: 17, fontWeight: 'bold', color: Colors.text },
  sub: { fontSize: 13, color: Colors.textSecondary, marginTop: 8, textAlign: 'center' },
  shopBtn: {
    marginTop: 24, flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: Colors.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 10,
  },
  shopBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
