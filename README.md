# 이음농장 (Local Bridge)

> 지역과 사람을 잇는 로컬푸드 플랫폼
> 건국대학교 글로컬캠퍼스 ESG 경진대회 출품작

---

## 프로젝트 소개

이음농장은 지역 농가와 소비자를 직접 연결하는 로컬푸드 모바일 플랫폼입니다.
중간 유통 과정을 줄여 농가에는 합리적인 수입을, 소비자에는 신선한 식재료를 합리적인 가격에 제공합니다.

### 핵심 기능
- 전국 85개 지역 특산물 Google Maps 지도 기반 탐색
- 식품안전나라 API 연동 1,000+ 레시피 검색/카테고리/상세
- KAMIS API 연동 실시간 농산물 가격 조회
- 공동구매, 제철 식재료, 못난이 농산물, 밀키트
- 멤버십 4단계 등급 (새싹 -> 열매 -> 수확 -> 농장주)
- 카카오톡 스타일 글씨 크기 설정 (접근성)
- 예산 기반 스마트 장보기 필터

---

## 기술 스택

| 구분 | 기술 |
|------|------|
| **프론트엔드** | React Native 0.81.5, Expo SDK 54, expo-router v6, TypeScript |
| **백엔드** | FastAPI (Python), uvicorn |
| **지도** | react-native-maps (Google Maps) |
| **아이콘** | @expo/vector-icons (Ionicons) |
| **외부 API** | KAMIS 농산물유통정보, 식품안전나라 레시피 |
| **네트워크** | ngrok (모바일 터널링) |

---

## 프로젝트 구조

```
food/
├── backend/                    # FastAPI 백엔드 서버
│   ├── main.py                 # 서버 진입점 (포트 8002)
│   ├── config.py               # 환경 변수 로드
│   ├── requirements.txt        # Python 의존성
│   ├── .env                    # API 키 (별도 설정 필요)
│   ├── routers/
│   │   ├── products.py         # 상품 API (85개 특산물 + KAMIS 가격)
│   │   ├── recipes.py          # 레시피 API (식품안전나라 연동)
│   │   ├── nutrition.py        # 영양성분 API
│   │   └── auth.py             # 인증 API (회원가입/로그인)
│   └── services/
│       ├── kamis.py            # KAMIS 농산물유통정보 API 서비스
│       ├── kakao.py            # 카카오 API 서비스
│       └── nongsaro.py         # 농사로 API 서비스
│
├── frontend/                   # React Native (Expo) 모바일 앱
│   ├── app/                    # 화면 (expo-router 파일 기반 라우팅)
│   │   ├── _layout.tsx         # 루트 레이아웃 (FontSizeProvider)
│   │   ├── (tabs)/             # 하단 탭 바 화면
│   │   │   ├── _layout.tsx     # 탭 레이아웃 (5개 탭)
│   │   │   ├── index.tsx       # 홈 (홈/베스트/레시피 백과 탭)
│   │   │   ├── menu.tsx        # 전체 메뉴
│   │   │   ├── search.tsx      # 검색 + 똑똑한 장보기
│   │   │   ├── mypage.tsx      # 마이페이지
│   │   │   ├── orders.tsx      # 주문배송
│   │   │   ├── map.tsx         # 전국 특산물 지도
│   │   │   └── recipe.tsx      # 레시피 백과
│   │   ├── product/[id].tsx    # 상품 상세
│   │   ├── recipe/[id].tsx     # 레시피 상세
│   │   ├── auth/
│   │   │   ├── login.tsx       # 로그인
│   │   │   └── signup.tsx      # 회원가입
│   │   ├── shop/
│   │   │   ├── category.tsx    # 카테고리별 장보기
│   │   │   ├── group-buy.tsx   # 공동구매
│   │   │   ├── seasonal.tsx    # 제철 식재료
│   │   │   ├── ugly.tsx        # 못난이 농산물
│   │   │   └── mealkit.tsx     # 밀키트
│   │   ├── explore/
│   │   │   ├── grandma-recipe.tsx  # 할머니 레시피
│   │   │   └── local-meal.tsx      # 지역별 집밥
│   │   ├── benefit/
│   │   │   ├── event.tsx       # 이벤트
│   │   │   ├── membership.tsx  # 멤버십
│   │   │   ├── coupon.tsx      # 쿠폰함
│   │   │   └── point.tsx       # 포인트
│   │   ├── order/
│   │   │   ├── paid.tsx        # 결제완료
│   │   │   ├── preparing.tsx   # 배송준비
│   │   │   ├── shipping.tsx    # 배송중
│   │   │   └── delivered.tsx   # 배송완료
│   │   ├── settings/
│   │   │   └── font-size.tsx   # 글씨 크기 설정
│   │   └── info/
│   │       ├── notice.tsx      # 공지사항
│   │       ├── support.tsx     # 고객센터
│   │       └── guide.tsx       # 이용안내
│   ├── constants/
│   │   ├── colors.ts           # 색상 팔레트
│   │   └── api.ts              # API URL 설정
│   ├── contexts/
│   │   └── FontSizeContext.tsx  # 글씨 크기 Context
│   └── package.json
│
├── data/                       # 정적 데이터
│   └── nutrition.json          # 영양성분 데이터
│
└── README.md
```

---

## 실행 방법

### 사전 요구사항

- **Python** 3.10 이상
- **Node.js** 18 이상
- **npm** 9 이상
- **Expo Go** 앱 (모바일 기기에 설치)

### 1. 저장소 클론

```bash
git clone <저장소 URL>
cd food
```

### 2. 백엔드 서버 실행

```bash
cd backend

# 의존성 설치
pip install -r requirements.txt

# 환경 변수 설정 (.env 파일 생성)
cat > .env << 'EOF'
KAMIS_API_KEY=여기에_KAMIS_API키_입력
KAMIS_CERT_ID=여기에_KAMIS_인증ID_입력
KAKAO_REST_API_KEY=여기에_카카오_REST_API키_입력
KAKAO_JS_KEY=여기에_카카오_JS키_입력
RECIPE_API_KEY=여기에_식품안전나라_API키_입력
EOF

# 서버 실행 (포트 8002)
python main.py
```

서버가 `http://localhost:8002` 에서 실행됩니다.

확인:
```bash
curl http://localhost:8002/
# {"message":"Local Bridge API","version":"0.1.0"}
```

### 3. 프론트엔드 앱 실행

```bash
cd frontend

# 의존성 설치
npm install

# Google Maps API 키 설정 (선택사항, 지도 기능에 필요)
echo "EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=여기에_구글맵_API키_입력" > .env

# Expo 개발 서버 실행
npx expo start
```

실행 후:
- **모바일**: Expo Go 앱에서 QR 코드 스캔
- **웹**: 터미널에서 `w` 키 입력

### 4. API URL 설정

모바일 기기에서 백엔드 서버에 접속하려면 `frontend/constants/api.ts` 에서 URL을 수정합니다.

```typescript
// 같은 네트워크일 때: 서버 PC의 IP 주소 사용
const NGROK_URL = 'http://서버PC의IP:8002';

// 다른 네트워크일 때: ngrok 터널 사용
// 1) ngrok 설치: https://ngrok.com/download
// 2) ngrok http 8002 실행
// 3) 발급된 URL 입력
const NGROK_URL = 'https://xxx.ngrok-free.dev';
```

---

## 백그라운드 실행 (nohup)

터미널을 닫아도 서버가 유지되도록 실행하는 방법:

```bash
# 백엔드
cd food/backend
nohup python main.py > nohup.out 2>&1 &

# ngrok (모바일 접속용)
nohup ngrok http 8002 > ngrok.out 2>&1 &

# 프론트엔드 (QR 코드 포함)
cd food/frontend
nohup script -qfc "npx expo start --port 8083" expo-qr.log > /dev/null 2>&1 &

# QR 코드 확인
cat expo-qr.log
```

### 프로세스 확인 / 종료

```bash
# 실행 중인 프로세스 확인
ps aux | grep -E "main.py|ngrok|expo" | grep -v grep

# 종료
kill <PID>
```

---

## 외부 API 키 발급 안내

### KAMIS (농산물유통정보) - 실시간 농산물 가격
1. https://www.kamis.or.kr 접속
2. 회원가입 후 API 키 신청
3. 발급된 API KEY를 `KAMIS_API_KEY`, 아이디를 `KAMIS_CERT_ID`에 입력
4. 이 API가 없어도 앱은 목업 가격으로 정상 동작합니다

### 식품안전나라 - 레시피 데이터
1. https://www.foodsafetykorea.go.kr/api/newDataset498Detail.do 접속
2. 회원가입 후 COOKRCP01 (조리식품 레시피) API 키 신청
3. 발급된 인증키를 `RECIPE_API_KEY`에 입력

### Google Maps - 지도 기능 (모바일)
1. https://console.cloud.google.com 접속
2. Maps SDK for Android / iOS 활성화
3. API 키 발급 후 `frontend/.env`에 입력
4. 이 API가 없으면 웹 모드에서는 지도 대신 리스트로 표시됩니다

---

## API 엔드포인트

| 메서드 | 경로 | 설명 |
|--------|------|------|
| GET | `/api/products` | 상품 목록 (category, region, season, max_price, q 필터) |
| GET | `/api/products/{id}` | 상품 상세 |
| GET | `/api/recipes` | 레시피 목록 (q, category, page, size, shuffle) |
| GET | `/api/recipes/categories` | 레시피 카테고리 목록 |
| GET | `/api/recipes/{id}` | 레시피 상세 |
| GET | `/api/nutrition` | 영양성분 검색 (keyword, limit) |
| GET | `/api/prices/daily` | KAMIS 일별 소매가격 (category, region) |
| GET | `/api/prices/period` | KAMIS 기간별 가격 추이 (item, days, region) |
| POST | `/api/auth/signup` | 회원가입 |
| POST | `/api/auth/login` | 로그인 |

---

## 화면 목록 (30개)

### 메인 탭 (7개)
| 화면 | 경로 | 설명 |
|------|------|------|
| 홈 | `/(tabs)/index` | 홈/베스트/레시피 백과 탭, 카테고리, 인기 상품, 멤버십 배너, 오늘의 레시피 |
| 메뉴 | `/(tabs)/menu` | 쇼핑/탐색/혜택/정보 4개 그룹 전체 메뉴 |
| 검색 | `/(tabs)/search` | 통합 검색 + 예산/재료/지역 기반 똑똑한 장보기 |
| 마이페이지 | `/(tabs)/mypage` | 프로필, 멤버십 현황, 쇼핑정보, 혜택, ESG, 설정 |
| 주문배송 | `/(tabs)/orders` | 주문 상태 4단계 (결제완료/배송준비/배송중/배송완료) |
| 지도 | `/(tabs)/map` | Google Maps 전국 85개 특산물 마커, 지역 필터 |
| 레시피 | `/(tabs)/recipe` | 검색, 카테고리 필터, 랜덤 표시, 페이지네이션 (20개/페이지) |

### 상세 (2개)
| 화면 | 경로 | 설명 |
|------|------|------|
| 상품 상세 | `/product/[id]` | 가격(할인/회원가/적립금), 상품/배송 정보, 구매하기 |
| 레시피 상세 | `/recipe/[id]` | 영양정보, 재료, 단계별 조리과정(이미지), 요리 팁 |

### 인증 (2개)
| 화면 | 경로 | 설명 |
|------|------|------|
| 로그인 | `/auth/login` | 이메일/비밀번호, 카카오 로그인 |
| 회원가입 | `/auth/signup` | 이름, 이메일, 비밀번호, 연락처, 지역 선택 |

### 쇼핑 (5개)
| 화면 | 경로 | 설명 |
|------|------|------|
| 카테고리별 장보기 | `/shop/category` | 7개 카테고리 필터 + 상품 리스트 |
| 공동구매 | `/shop/group-buy` | 진행률, 할인가, 참여 인원, 남은 시간 |
| 제철 식재료 | `/shop/seasonal` | 봄/여름/가을/겨울 탭 (현재 계절 자동 선택) |
| 못난이 농산물 | `/shop/ugly` | 40% 할인, 환경 보호 안내 |
| 밀키트 | `/shop/mealkit` | 8종 지역 특산물 밀키트 (인분, 조리시간) |

### 탐색 (2개)
| 화면 | 경로 | 설명 |
|------|------|------|
| 할머니 레시피 | `/explore/grandma-recipe` | 8종 전통 레시피 (난이도, 지역, 시간) |
| 지역별 집밥 | `/explore/local-meal` | 5개 지역 15종 대표 집밥 |

### 혜택 (4개)
| 화면 | 경로 | 설명 |
|------|------|------|
| 이벤트 | `/benefit/event` | 5개 진행중/모집중 이벤트 |
| 멤버십 | `/benefit/membership` | 4단계 등급 체계 + 혜택 |
| 쿠폰함 | `/benefit/coupon` | 5종 쿠폰 + 쿠폰 코드 등록 |
| 포인트 | `/benefit/point` | 잔액, 내역, 적립 방법 |

### 주문 상태 (4개)
| 화면 | 경로 | 설명 |
|------|------|------|
| 결제완료 | `/order/paid` | 결제완료 주문 목록 |
| 배송준비 | `/order/preparing` | 배송준비중 주문 목록 |
| 배송중 | `/order/shipping` | 배송중 주문 목록 |
| 배송완료 | `/order/delivered` | 배송완료 주문 목록 |

### 정보/설정 (4개)
| 화면 | 경로 | 설명 |
|------|------|------|
| 공지사항 | `/info/notice` | 아코디언 펼치기/접기, 고정 공지 |
| 고객센터 | `/info/support` | 전화/채팅/이메일 연락처 + FAQ 5문항 |
| 이용안내 | `/info/guide` | 7개 섹션 서비스 소개 |
| 글씨 크기 설정 | `/settings/font-size` | 4단계 크기 (작게/보통/크게/아주크게) |

---

## 데이터 규모

| 항목 | 규모 |
|------|------|
| 전국 특산물 | 85개 (17개 시도, 50+ 시군구) |
| 지도 좌표 | 80+ 시도/시군구 |
| 레시피 | 1,000+ (식품안전나라 API) |
| KAMIS 추적 품목 | 45종 |
| 밀키트 | 8종 |
| 할머니 레시피 | 8종 |
| 지역별 집밥 | 5개 지역 15종 |

---

## 팀 구성

| 이름 | 역할 | 담당 |
|------|------|------|
| 강한나 | 팀장/총괄 기획 | 로드맵, 영양 분석, QA |
| 조미성 | 서비스 운영 | ESG KPI, 홍보, 피드백 |
| 강민채 | 기술 구현 | 앱 개발, API 설계, UI/UX |

---

## ESG 가치

| 영역 | 실천 내용 |
|------|----------|
| **E (환경)** | 푸드 마일리지 단축, 친환경 포장재, 못난이 농산물로 음식물 쓰레기 감소 |
| **S (사회)** | 농가 소득 안정, 지역 식문화 보존, 취약계층 영양 지원 |
| **G (거버넌스)** | 지자체-대학-농가 상생 구조, 로컬푸드 인증제 |
