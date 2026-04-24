import { Platform } from 'react-native';

// ngrok 터널 URL (ngrok http 8002 실행 후 나오는 URL로 교체)
const NGROK_URL = 'https://engraving-cardiac-striking.ngrok-free.dev';

const SERVER_PORT = '8002';

function getBaseUrl() {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }

  // 웹: 현재 브라우저 호스트 기반 (같은 서버에서 접속 시)
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    return `http://${window.location.hostname}:${SERVER_PORT}`;
  }

  // iOS/Android: ngrok 터널 사용
  return NGROK_URL;
}

export const API_BASE_URL = getBaseUrl();
