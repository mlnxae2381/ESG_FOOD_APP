import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';

declare global {
  interface Window {
    kakao: any;
  }
}

type Marker = {
  lat: number;
  lng: number;
  title: string;
  description?: string;
};

type Props = {
  markers?: Marker[];
  center?: { lat: number; lng: number };
  level?: number;
  onMarkerClick?: (marker: Marker) => void;
  style?: React.CSSProperties;
};

// 지역명 → 좌표 매핑 (주요 지역)
export const REGION_COORDS: Record<string, { lat: number; lng: number }> = {
  '서울': { lat: 37.5665, lng: 126.9780 },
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
  '인천': { lat: 37.4563, lng: 126.7052 },
  '광주': { lat: 35.1595, lng: 126.8526 },
  '울산': { lat: 35.5384, lng: 129.3114 },
  '세종': { lat: 36.4800, lng: 127.2612 },
  // 시군 단위
  '성주': { lat: 35.9189, lng: 128.2828 },
  '나주': { lat: 35.0159, lng: 126.7108 },
  '횡성': { lat: 37.4882, lng: 127.9848 },
  '해남': { lat: 34.5733, lng: 126.5990 },
  '서천': { lat: 36.0803, lng: 126.6918 },
  '진주': { lat: 35.1797, lng: 128.1076 },
};

export default function KakaoMap({ markers = [], center, level = 13, onMarkerClick, style }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    if (!window.kakao || !window.kakao.maps) return;
    if (!mapRef.current) return;

    const kakao = window.kakao;

    const mapCenter = center || { lat: 36.5, lng: 127.5 }; // 한국 중심
    const mapOption = {
      center: new kakao.maps.LatLng(mapCenter.lat, mapCenter.lng),
      level: level,
    };

    const map = new kakao.maps.Map(mapRef.current, mapOption);
    mapInstanceRef.current = map;

    // 줌 컨트롤
    const zoomControl = new kakao.maps.ZoomControl();
    map.addControl(zoomControl, kakao.maps.ControlPosition.RIGHT);

    // 마커 추가
    markers.forEach((m) => {
      const position = new kakao.maps.LatLng(m.lat, m.lng);
      const marker = new kakao.maps.Marker({ position, map });

      // 인포윈도우
      const infoContent = `
        <div style="padding:8px 12px;font-size:13px;min-width:120px;">
          <strong>${m.title}</strong>
          ${m.description ? `<br/><span style="color:#757575;font-size:11px;">${m.description}</span>` : ''}
        </div>
      `;
      const infowindow = new kakao.maps.InfoWindow({ content: infoContent });

      kakao.maps.event.addListener(marker, 'mouseover', () => infowindow.open(map, marker));
      kakao.maps.event.addListener(marker, 'mouseout', () => infowindow.close());

      if (onMarkerClick) {
        kakao.maps.event.addListener(marker, 'click', () => onMarkerClick(m));
      }
    });
  }, [markers, center, level]);

  if (Platform.OS !== 'web') {
    return null;
  }

  return (
    <div
      ref={mapRef}
      style={{
        width: '100%',
        height: '100%',
        ...style,
      }}
    />
  );
}
