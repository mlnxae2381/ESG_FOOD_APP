import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { API_BASE_URL } from '../../constants/api';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email.trim() || !password.trim()) {
      Alert.alert('알림', '이메일과 비밀번호를 입력해주세요');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.token) {
        router.replace('/(tabs)');
      } else {
        Alert.alert('로그인 실패', data.detail || '이메일 또는 비밀번호를 확인해주세요');
      }
    } catch (e) {
      Alert.alert('오류', '서버에 연결할 수 없습니다');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      {/* 로고 */}
      <View style={styles.logoSection}>
        <Text style={styles.logoSubtext}>우리 모두를 생각한 밥상</Text>
        <Text style={styles.logoText}>이음농장</Text>
        <Text style={styles.logoEmoji}>🥕</Text>
      </View>

      {/* 입력 폼 */}
      <View style={styles.formSection}>
        <TextInput
          style={styles.input}
          placeholder="이메일"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor={Colors.textLight}
        />
        <TextInput
          style={styles.input}
          placeholder="비밀번호"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor={Colors.textLight}
        />

        <TouchableOpacity
          style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.loginBtnText}>{loading ? '로그인 중...' : '로그인'}</Text>
        </TouchableOpacity>

        {/* 구분선 */}
        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>또는</Text>
          <View style={styles.divider} />
        </View>

        {/* 소셜 로그인 */}
        <TouchableOpacity style={styles.kakaoBtn}>
          <Text style={styles.kakaoBtnText}>카카오로 시작하기</Text>
        </TouchableOpacity>

        {/* 회원가입 */}
        <View style={styles.signupRow}>
          <Text style={styles.signupText}>아직 회원이 아니신가요? </Text>
          <TouchableOpacity onPress={() => router.push('/auth/signup')}>
            <Text style={styles.signupLink}>회원가입</Text>
          </TouchableOpacity>
        </View>

        {/* 비밀번호 찾기 */}
        <TouchableOpacity style={styles.findRow}>
          <Text style={styles.findText}>비밀번호를 잊으셨나요?</Text>
        </TouchableOpacity>
      </View>

      {/* 하단 TIP */}
      <View style={styles.tipSection}>
        <Text style={styles.tipText}>-TIP-</Text>
        <Text style={styles.tipContent}>우리나라 쌀 자급률은 90%가 넘는답니다!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  // 로고
  logoSection: { alignItems: 'center', paddingTop: 60, paddingBottom: 30 },
  logoSubtext: { fontSize: 14, color: Colors.textSecondary },
  logoText: { fontSize: 36, fontWeight: 'bold', color: Colors.primary, marginTop: 8 },
  logoEmoji: { fontSize: 32, marginTop: 8 },
  // 폼
  formSection: { paddingHorizontal: 24 },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    marginBottom: 12,
    color: Colors.text,
    backgroundColor: Colors.backgroundGray,
  },
  loginBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 4,
  },
  loginBtnDisabled: { opacity: 0.6 },
  loginBtnText: { color: Colors.white, fontSize: 16, fontWeight: 'bold' },
  // 구분선
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  divider: { flex: 1, height: 1, backgroundColor: Colors.border },
  dividerText: { marginHorizontal: 12, fontSize: 13, color: Colors.textLight },
  // 카카오
  kakaoBtn: {
    backgroundColor: '#FEE500',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  kakaoBtnText: { fontSize: 15, fontWeight: '600', color: '#3C1E1E' },
  // 회원가입
  signupRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  signupText: { fontSize: 14, color: Colors.textSecondary },
  signupLink: { fontSize: 14, fontWeight: 'bold', color: Colors.primary },
  findRow: { alignItems: 'center', marginTop: 12 },
  findText: { fontSize: 13, color: Colors.textLight, textDecorationLine: 'underline' },
  // TIP
  tipSection: { position: 'absolute', bottom: 30, left: 0, right: 0, alignItems: 'center' },
  tipText: { fontSize: 12, color: Colors.textLight },
  tipContent: { fontSize: 13, color: Colors.textSecondary, marginTop: 4 },
});
