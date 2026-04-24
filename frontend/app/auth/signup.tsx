import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { API_BASE_URL } from '../../constants/api';

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('');
  const [loading, setLoading] = useState(false);

  const regions = ['서울', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주', '대전', '대구', '부산', '인천', '광주', '울산', '세종'];

  async function handleSignup() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('알림', '필수 항목을 모두 입력해주세요');
      return;
    }
    if (password !== passwordConfirm) {
      Alert.alert('알림', '비밀번호가 일치하지 않습니다');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone, region }),
      });
      const data = await res.json();
      if (data.id) {
        Alert.alert('완료', '회원가입이 완료되었습니다!');
        router.replace('/auth/login');
      } else {
        Alert.alert('실패', data.detail || '회원가입에 실패했습니다');
      }
    } catch (e) {
      Alert.alert('오류', '서버에 연결할 수 없습니다');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>회원가입</Text>
        <Text style={styles.subtitle}>이음농장과 함께 건강한 식탁을 만들어요</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>이름 *</Text>
        <TextInput
          style={styles.input}
          placeholder="이름을 입력해주세요"
          value={name}
          onChangeText={setName}
          placeholderTextColor={Colors.textLight}
        />

        <Text style={styles.label}>이메일 *</Text>
        <TextInput
          style={styles.input}
          placeholder="example@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor={Colors.textLight}
        />

        <Text style={styles.label}>비밀번호 *</Text>
        <TextInput
          style={styles.input}
          placeholder="8자 이상 입력해주세요"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor={Colors.textLight}
        />

        <Text style={styles.label}>비밀번호 확인 *</Text>
        <TextInput
          style={styles.input}
          placeholder="비밀번호를 다시 입력해주세요"
          value={passwordConfirm}
          onChangeText={setPasswordConfirm}
          secureTextEntry
          placeholderTextColor={Colors.textLight}
        />

        <Text style={styles.label}>연락처</Text>
        <TextInput
          style={styles.input}
          placeholder="010-0000-0000"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholderTextColor={Colors.textLight}
        />

        <Text style={styles.label}>지역 (동일 지역 할인 혜택)</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.regionRow}>
          {regions.map((r) => (
            <TouchableOpacity
              key={r}
              style={[styles.regionChip, region === r && styles.regionChipActive]}
              onPress={() => setRegion(r)}
            >
              <Text style={[styles.regionText, region === r && styles.regionTextActive]}>{r}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={[styles.signupBtn, loading && styles.signupBtnDisabled]}
          onPress={handleSignup}
          disabled={loading}
        >
          <Text style={styles.signupBtnText}>{loading ? '가입 중...' : '회원가입'}</Text>
        </TouchableOpacity>

        <View style={styles.loginRow}>
          <Text style={styles.loginText}>이미 회원이신가요? </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.loginLink}>로그인</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  header: { padding: 24, paddingTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', color: Colors.text },
  subtitle: { fontSize: 14, color: Colors.textSecondary, marginTop: 8 },
  form: { paddingHorizontal: 24 },
  label: { fontSize: 13, fontWeight: '600', color: Colors.text, marginBottom: 6, marginTop: 16 },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    color: Colors.text,
    backgroundColor: Colors.backgroundGray,
  },
  regionRow: { flexDirection: 'row', marginTop: 8 },
  regionChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: Colors.backgroundGray,
    marginRight: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  regionChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  regionText: { fontSize: 13, color: Colors.text },
  regionTextActive: { color: Colors.white, fontWeight: 'bold' },
  signupBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 24,
  },
  signupBtnDisabled: { opacity: 0.6 },
  signupBtnText: { color: Colors.white, fontSize: 16, fontWeight: 'bold' },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  loginText: { fontSize: 14, color: Colors.textSecondary },
  loginLink: { fontSize: 14, fontWeight: 'bold', color: Colors.primary },
});
