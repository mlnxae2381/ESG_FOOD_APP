import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { useFontSize, FontSizeLevel, FONT_SIZE_LABELS } from '../../contexts/FontSizeContext';

const LEVELS: FontSizeLevel[] = ['small', 'medium', 'large', 'xlarge'];

const PREVIEW_TEXT = '이음농장에서 신선한 로컬푸드를 만나보세요. 지역 농가와 소비자를 직접 연결합니다.';

export default function FontSizeSettingScreen() {
  const { level, setLevel, fontSize } = useFontSize();

  return (
    <View style={styles.container}>
      {/* 미리보기 */}
      <View style={styles.previewCard}>
        <Text style={[styles.previewLabel, { fontSize: fontSize(12) }]}>미리보기</Text>
        <View style={styles.previewBox}>
          <Text style={[styles.previewTitle, { fontSize: fontSize(16) }]}>이음농장</Text>
          <Text style={[styles.previewBody, { fontSize: fontSize(14), lineHeight: fontSize(22) }]}>
            {PREVIEW_TEXT}
          </Text>
          <Text style={[styles.previewSub, { fontSize: fontSize(12) }]}>
            배송비 3,000원 · 30,000원 이상 무료배송
          </Text>
        </View>
      </View>

      {/* 크기 선택 */}
      <View style={styles.optionCard}>
        <Text style={styles.optionTitle}>글씨 크기 설정</Text>

        {/* 슬라이더 스타일 */}
        <View style={styles.sliderRow}>
          <Text style={styles.sliderLabel}>가</Text>
          <View style={styles.sliderTrack}>
            {LEVELS.map((lv, i) => (
              <TouchableOpacity
                key={lv}
                style={styles.sliderDotWrap}
                onPress={() => setLevel(lv)}
              >
                <View style={[
                  styles.sliderDot,
                  level === lv && styles.sliderDotActive,
                ]} />
                {i < LEVELS.length - 1 && (
                  <View style={[
                    styles.sliderLine,
                    LEVELS.indexOf(level) > i && styles.sliderLineActive,
                  ]} />
                )}
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.sliderLabelLarge}>가</Text>
        </View>

        {/* 버튼 선택 */}
        <View style={styles.buttonRow}>
          {LEVELS.map((lv) => (
            <TouchableOpacity
              key={lv}
              style={[styles.levelBtn, level === lv && styles.levelBtnActive]}
              onPress={() => setLevel(lv)}
            >
              {level === lv && (
                <Ionicons name="checkmark-circle" size={18} color={Colors.primary} style={{ marginRight: 4 }} />
              )}
              <Text style={[styles.levelBtnText, level === lv && styles.levelBtnTextActive]}>
                {FONT_SIZE_LABELS[lv]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <Text style={styles.notice}>
        설정한 글씨 크기는 앱 전체에 적용됩니다
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundGray },
  previewCard: {
    margin: 16, backgroundColor: Colors.white, borderRadius: 12,
    padding: 16, borderWidth: 1, borderColor: Colors.border,
  },
  previewLabel: { color: Colors.textSecondary, marginBottom: 8 },
  previewBox: {
    backgroundColor: Colors.backgroundGray, borderRadius: 10, padding: 16,
  },
  previewTitle: { fontWeight: 'bold', color: Colors.text, marginBottom: 8 },
  previewBody: { color: Colors.text },
  previewSub: { color: Colors.textSecondary, marginTop: 8 },
  optionCard: {
    marginHorizontal: 16, backgroundColor: Colors.white, borderRadius: 12,
    padding: 20, borderWidth: 1, borderColor: Colors.border,
  },
  optionTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginBottom: 20 },
  sliderRow: {
    flexDirection: 'row', alignItems: 'center', marginBottom: 24,
    paddingHorizontal: 8,
  },
  sliderLabel: { fontSize: 13, color: Colors.textSecondary, marginRight: 12 },
  sliderLabelLarge: { fontSize: 22, color: Colors.textSecondary, marginLeft: 12 },
  sliderTrack: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sliderDotWrap: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  sliderDot: {
    width: 20, height: 20, borderRadius: 10,
    backgroundColor: Colors.border, borderWidth: 2, borderColor: Colors.border,
    zIndex: 1,
  },
  sliderDotActive: {
    backgroundColor: Colors.primary, borderColor: Colors.primary,
  },
  sliderLine: {
    flex: 1, height: 3, backgroundColor: Colors.border,
    marginLeft: -2,
  },
  sliderLineActive: { backgroundColor: Colors.primary },
  buttonRow: { flexDirection: 'row', gap: 8 },
  levelBtn: {
    flex: 1, paddingVertical: 12, borderRadius: 10,
    backgroundColor: Colors.backgroundGray, alignItems: 'center',
    flexDirection: 'row', justifyContent: 'center',
    borderWidth: 1, borderColor: Colors.border,
  },
  levelBtnActive: {
    backgroundColor: Colors.primary + '15', borderColor: Colors.primary,
  },
  levelBtnText: { fontSize: 13, color: Colors.textSecondary, fontWeight: '600' },
  levelBtnTextActive: { color: Colors.primary },
  notice: {
    fontSize: 12, color: Colors.textSecondary, textAlign: 'center',
    marginTop: 16, paddingHorizontal: 16,
  },
});
