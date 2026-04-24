import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const NOTICES = [
  { id: '1', title: '[공지] 이음농장 서비스 오픈 안내', date: '2026.04.15', pinned: true, content: '안녕하세요, 이음농장입니다.\n\n지역 농가와 소비자를 직접 연결하는 로컬푸드 플랫폼 이음농장이 정식 오픈합니다.\n\n전국 각지의 신선한 특산물을 만나보세요!' },
  { id: '2', title: '[공지] 봄맞이 특별 이벤트 안내', date: '2026.04.10', pinned: true, content: '봄 제철 식재료 특가전이 진행됩니다.\n기간: 2026.04.01 ~ 04.30\n딸기, 참외 등 봄 과일 최대 30% 할인!' },
  { id: '3', title: '[안내] 배송 지역 확대 안내', date: '2026.04.08', pinned: false, content: '배송 가능 지역이 전국으로 확대되었습니다.\n단, 제주 및 도서산간 지역은 추가 배송비가 발생할 수 있습니다.' },
  { id: '4', title: '[안내] 개인정보처리방침 개정 안내', date: '2026.04.05', pinned: false, content: '개인정보처리방침이 일부 개정되었습니다.\n시행일: 2026.04.15\n자세한 내용은 설정 > 개인정보처리방침에서 확인하세요.' },
  { id: '5', title: '[점검] 서버 정기 점검 안내', date: '2026.04.01', pinned: false, content: '서버 정기 점검이 예정되어 있습니다.\n일시: 2026.04.20 02:00~06:00\n해당 시간 서비스 이용이 제한됩니다.' },
];

export default function NoticeScreen() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <ScrollView style={styles.container}>
      {NOTICES.map(n => (
        <TouchableOpacity key={n.id} style={styles.item} onPress={() => setExpanded(expanded === n.id ? null : n.id)}>
          <View style={styles.itemHeader}>
            <View style={styles.itemLeft}>
              {n.pinned && (
                <Ionicons name="pin" size={14} color={Colors.primary} style={{ marginRight: 6 }} />
              )}
              <Text style={[styles.itemTitle, n.pinned && { color: Colors.primary }]}>{n.title}</Text>
            </View>
            <View style={styles.itemRight}>
              <Text style={styles.itemDate}>{n.date}</Text>
              <Ionicons name={expanded === n.id ? 'chevron-up' : 'chevron-down'} size={18} color={Colors.textLight} />
            </View>
          </View>
          {expanded === n.id && (
            <View style={styles.itemContent}>
              <Text style={styles.contentText}>{n.content}</Text>
            </View>
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  item: {
    paddingHorizontal: 16, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemLeft: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  itemTitle: { fontSize: 14, fontWeight: '500', color: Colors.text, flex: 1 },
  itemRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  itemDate: { fontSize: 12, color: Colors.textSecondary },
  itemContent: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: Colors.border },
  contentText: { fontSize: 14, color: Colors.text, lineHeight: 22 },
});
