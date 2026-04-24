from fastapi import APIRouter, Query
from typing import Optional
from services.kamis import get_daily_price, get_period_product_price, CATEGORY_CODES, COUNTRY_CODES

router = APIRouter(tags=["products"])

# 전국 지역 특산물 목업 데이터 (KAMIS 연결 안 될 때 폴백)
MOCK_PRODUCTS = [
    # === 경기 ===
    {"id": "1", "name": "이천 쌀", "region": "경기 이천", "price": 25000, "category": "곡물", "season": "가을", "unit": "5kg", "image": None, "sales": 480, "rating": 4.9},
    {"id": "2", "name": "안성 배", "region": "경기 안성", "price": 18000, "category": "과일", "season": "가을", "unit": "3kg", "image": None, "sales": 320, "rating": 4.8},
    {"id": "3", "name": "양평 한우", "region": "경기 양평", "price": 42000, "category": "축산", "season": "연중", "unit": "300g", "image": None, "sales": 210, "rating": 4.7},
    {"id": "4", "name": "포천 막걸리", "region": "경기 포천", "price": 5000, "category": "가공식품", "season": "연중", "unit": "750ml", "image": None, "sales": 390, "rating": 4.5},
    {"id": "5", "name": "가평 잣", "region": "경기 가평", "price": 28000, "category": "견과", "season": "가을", "unit": "500g", "image": None, "sales": 170, "rating": 4.8},
    # === 강원 ===
    {"id": "6", "name": "횡성 한우", "region": "강원 횡성", "price": 45000, "category": "축산", "season": "연중", "unit": "300g", "image": None, "sales": 520, "rating": 4.9},
    {"id": "7", "name": "평창 감자", "region": "강원 평창", "price": 8000, "category": "채소", "season": "여름", "unit": "3kg", "image": None, "sales": 310, "rating": 4.6},
    {"id": "8", "name": "춘천 닭갈비", "region": "강원 춘천", "price": 15000, "category": "축산", "season": "연중", "unit": "500g", "image": None, "sales": 440, "rating": 4.7},
    {"id": "9", "name": "양양 송이버섯", "region": "강원 양양", "price": 55000, "category": "채소", "season": "가을", "unit": "200g", "image": None, "sales": 95, "rating": 4.9},
    {"id": "10", "name": "정선 곤드레", "region": "강원 정선", "price": 7000, "category": "채소", "season": "봄", "unit": "200g", "image": None, "sales": 180, "rating": 4.5},
    {"id": "11", "name": "속초 오징어", "region": "강원 속초", "price": 12000, "category": "수산", "season": "연중", "unit": "500g", "image": None, "sales": 350, "rating": 4.6},
    {"id": "12", "name": "인제 황태", "region": "강원 인제", "price": 18000, "category": "수산", "season": "겨울", "unit": "10마리", "image": None, "sales": 230, "rating": 4.7},
    {"id": "13", "name": "영월 곤드레나물", "region": "강원 영월", "price": 6000, "category": "채소", "season": "봄", "unit": "200g", "image": None, "sales": 140, "rating": 4.4},
    # === 충북 ===
    {"id": "14", "name": "충주 사과", "region": "충북 충주", "price": 15000, "category": "과일", "season": "가을", "unit": "3kg", "image": None, "sales": 380, "rating": 4.8},
    {"id": "15", "name": "괴산 고추", "region": "충북 괴산", "price": 22000, "category": "채소", "season": "여름", "unit": "1kg", "image": None, "sales": 250, "rating": 4.7},
    {"id": "16", "name": "영동 포도", "region": "충북 영동", "price": 12000, "category": "과일", "season": "여름", "unit": "2kg", "image": None, "sales": 290, "rating": 4.6},
    {"id": "17", "name": "보은 대추", "region": "충북 보은", "price": 18000, "category": "과일", "season": "가을", "unit": "1kg", "image": None, "sales": 200, "rating": 4.8},
    {"id": "18", "name": "단양 마늘", "region": "충북 단양", "price": 10000, "category": "채소", "season": "여름", "unit": "1kg", "image": None, "sales": 310, "rating": 4.5},
    # === 충남 ===
    {"id": "19", "name": "서산 마늘", "region": "충남 서산", "price": 9000, "category": "채소", "season": "여름", "unit": "1kg", "image": None, "sales": 340, "rating": 4.6},
    {"id": "20", "name": "부여 딸기", "region": "충남 부여", "price": 10000, "category": "과일", "season": "봄", "unit": "500g", "image": None, "sales": 420, "rating": 4.8},
    {"id": "21", "name": "서천 김", "region": "충남 서천", "price": 15000, "category": "수산", "season": "겨울", "unit": "10봉", "image": None, "sales": 380, "rating": 4.7},
    {"id": "22", "name": "청양 고추", "region": "충남 청양", "price": 12000, "category": "채소", "season": "여름", "unit": "500g", "image": None, "sales": 280, "rating": 4.6},
    {"id": "23", "name": "논산 딸기", "region": "충남 논산", "price": 9000, "category": "과일", "season": "봄", "unit": "500g", "image": None, "sales": 450, "rating": 4.9},
    {"id": "24", "name": "예산 사과", "region": "충남 예산", "price": 14000, "category": "과일", "season": "가을", "unit": "3kg", "image": None, "sales": 260, "rating": 4.7},
    {"id": "25", "name": "태안 꽃게", "region": "충남 태안", "price": 25000, "category": "수산", "season": "봄", "unit": "1kg", "image": None, "sales": 190, "rating": 4.8},
    {"id": "26", "name": "홍성 한우", "region": "충남 홍성", "price": 40000, "category": "축산", "season": "연중", "unit": "300g", "image": None, "sales": 220, "rating": 4.7},
    # === 전북 ===
    {"id": "27", "name": "고창 복분자", "region": "전북 고창", "price": 15000, "category": "과일", "season": "여름", "unit": "1kg", "image": None, "sales": 270, "rating": 4.6},
    {"id": "28", "name": "순창 고추장", "region": "전북 순창", "price": 12000, "category": "가공식품", "season": "연중", "unit": "1kg", "image": None, "sales": 480, "rating": 4.9},
    {"id": "29", "name": "김제 쌀", "region": "전북 김제", "price": 22000, "category": "곡물", "season": "가을", "unit": "5kg", "image": None, "sales": 350, "rating": 4.7},
    {"id": "30", "name": "무주 반딧불사과", "region": "전북 무주", "price": 16000, "category": "과일", "season": "가을", "unit": "3kg", "image": None, "sales": 180, "rating": 4.8},
    {"id": "31", "name": "부안 뽕오디", "region": "전북 부안", "price": 20000, "category": "과일", "season": "여름", "unit": "1kg", "image": None, "sales": 120, "rating": 4.5},
    {"id": "32", "name": "임실 치즈", "region": "전북 임실", "price": 8000, "category": "가공식품", "season": "연중", "unit": "200g", "image": None, "sales": 390, "rating": 4.7},
    # === 전남 ===
    {"id": "33", "name": "나주 배", "region": "전남 나주", "price": 15000, "category": "과일", "season": "가을", "unit": "2kg", "image": None, "sales": 380, "rating": 4.9},
    {"id": "34", "name": "보성 녹차", "region": "전남 보성", "price": 18000, "category": "가공식품", "season": "봄", "unit": "100g", "image": None, "sales": 420, "rating": 4.8},
    {"id": "35", "name": "해남 고구마", "region": "전남 해남", "price": 8000, "category": "채소", "season": "가을", "unit": "3kg", "image": None, "sales": 350, "rating": 4.6},
    {"id": "36", "name": "영광 굴비", "region": "전남 영광", "price": 35000, "category": "수산", "season": "연중", "unit": "10마리", "image": None, "sales": 280, "rating": 4.9},
    {"id": "37", "name": "담양 죽순", "region": "전남 담양", "price": 12000, "category": "채소", "season": "봄", "unit": "1kg", "image": None, "sales": 160, "rating": 4.5},
    {"id": "38", "name": "완도 전복", "region": "전남 완도", "price": 30000, "category": "수산", "season": "연중", "unit": "1kg", "image": None, "sales": 310, "rating": 4.8},
    {"id": "39", "name": "무안 양파", "region": "전남 무안", "price": 6000, "category": "채소", "season": "여름", "unit": "3kg", "image": None, "sales": 290, "rating": 4.4},
    {"id": "40", "name": "여수 갓김치", "region": "전남 여수", "price": 14000, "category": "가공식품", "season": "연중", "unit": "1kg", "image": None, "sales": 340, "rating": 4.7},
    {"id": "41", "name": "해남 배추", "region": "전남 해남", "price": 5000, "category": "채소", "season": "가을", "unit": "1포기", "image": None, "sales": 410, "rating": 4.5},
    {"id": "42", "name": "신안 천일염", "region": "전남 신안", "price": 8000, "category": "가공식품", "season": "여름", "unit": "1kg", "image": None, "sales": 250, "rating": 4.6},
    {"id": "43", "name": "곡성 멜론", "region": "전남 곡성", "price": 18000, "category": "과일", "season": "여름", "unit": "2개", "image": None, "sales": 170, "rating": 4.7},
    # === 경북 ===
    {"id": "44", "name": "성주 참외", "region": "경북 성주", "price": 12000, "category": "과일", "season": "여름", "unit": "1kg", "image": None, "sales": 460, "rating": 4.8},
    {"id": "45", "name": "영덕 대게", "region": "경북 영덕", "price": 45000, "category": "수산", "season": "겨울", "unit": "1kg", "image": None, "sales": 280, "rating": 4.9},
    {"id": "46", "name": "안동 간고등어", "region": "경북 안동", "price": 18000, "category": "수산", "season": "연중", "unit": "5마리", "image": None, "sales": 320, "rating": 4.7},
    {"id": "47", "name": "영주 사과", "region": "경북 영주", "price": 14000, "category": "과일", "season": "가을", "unit": "3kg", "image": None, "sales": 350, "rating": 4.8},
    {"id": "48", "name": "청송 사과", "region": "경북 청송", "price": 15000, "category": "과일", "season": "가을", "unit": "3kg", "image": None, "sales": 400, "rating": 4.9},
    {"id": "49", "name": "울릉도 호박엿", "region": "경북 울릉", "price": 12000, "category": "가공식품", "season": "연중", "unit": "500g", "image": None, "sales": 130, "rating": 4.5},
    {"id": "50", "name": "상주 곶감", "region": "경북 상주", "price": 20000, "category": "과일", "season": "겨울", "unit": "1kg", "image": None, "sales": 270, "rating": 4.8},
    {"id": "51", "name": "의성 마늘", "region": "경북 의성", "price": 11000, "category": "채소", "season": "여름", "unit": "1kg", "image": None, "sales": 380, "rating": 4.7},
    {"id": "52", "name": "문경 오미자", "region": "경북 문경", "price": 25000, "category": "가공식품", "season": "가을", "unit": "500ml", "image": None, "sales": 150, "rating": 4.6},
    {"id": "53", "name": "포항 과메기", "region": "경북 포항", "price": 20000, "category": "수산", "season": "겨울", "unit": "10마리", "image": None, "sales": 240, "rating": 4.7},
    {"id": "54", "name": "경주 빵", "region": "경북 경주", "price": 15000, "category": "가공식품", "season": "연중", "unit": "1박스", "image": None, "sales": 500, "rating": 4.6},
    # === 경남 ===
    {"id": "55", "name": "진주 딸기", "region": "경남 진주", "price": 9000, "category": "과일", "season": "봄", "unit": "500g", "image": None, "sales": 430, "rating": 4.9},
    {"id": "56", "name": "하동 녹차", "region": "경남 하동", "price": 20000, "category": "가공식품", "season": "봄", "unit": "100g", "image": None, "sales": 260, "rating": 4.8},
    {"id": "57", "name": "함안 수박", "region": "경남 함안", "price": 15000, "category": "과일", "season": "여름", "unit": "1통", "image": None, "sales": 340, "rating": 4.6},
    {"id": "58", "name": "남해 마늘", "region": "경남 남해", "price": 10000, "category": "채소", "season": "여름", "unit": "1kg", "image": None, "sales": 280, "rating": 4.5},
    {"id": "59", "name": "통영 굴", "region": "경남 통영", "price": 18000, "category": "수산", "season": "겨울", "unit": "1kg", "image": None, "sales": 370, "rating": 4.8},
    {"id": "60", "name": "거제 멍게", "region": "경남 거제", "price": 22000, "category": "수산", "season": "봄", "unit": "1kg", "image": None, "sales": 190, "rating": 4.7},
    {"id": "61", "name": "산청 딸기", "region": "경남 산청", "price": 10000, "category": "과일", "season": "봄", "unit": "500g", "image": None, "sales": 200, "rating": 4.6},
    {"id": "62", "name": "밀양 대추", "region": "경남 밀양", "price": 16000, "category": "과일", "season": "가을", "unit": "1kg", "image": None, "sales": 150, "rating": 4.5},
    {"id": "63", "name": "사천 매실", "region": "경남 사천", "price": 12000, "category": "과일", "season": "여름", "unit": "2kg", "image": None, "sales": 220, "rating": 4.6},
    # === 제주 ===
    {"id": "64", "name": "제주 감귤", "region": "제주", "price": 8000, "category": "과일", "season": "겨울", "unit": "3kg", "image": None, "sales": 600, "rating": 4.7},
    {"id": "65", "name": "제주 한라봉", "region": "제주", "price": 18000, "category": "과일", "season": "겨울", "unit": "2kg", "image": None, "sales": 520, "rating": 4.9},
    {"id": "66", "name": "제주 흑돼지", "region": "제주", "price": 28000, "category": "축산", "season": "연중", "unit": "500g", "image": None, "sales": 440, "rating": 4.8},
    {"id": "67", "name": "제주 옥돔", "region": "제주", "price": 35000, "category": "수산", "season": "연중", "unit": "2마리", "image": None, "sales": 180, "rating": 4.7},
    {"id": "68", "name": "제주 당근", "region": "제주", "price": 5000, "category": "채소", "season": "봄", "unit": "1kg", "image": None, "sales": 290, "rating": 4.4},
    {"id": "69", "name": "제주 녹차", "region": "제주", "price": 22000, "category": "가공식품", "season": "봄", "unit": "100g", "image": None, "sales": 310, "rating": 4.6},
    # === 부산 ===
    {"id": "70", "name": "기장 미역", "region": "부산 기장", "price": 12000, "category": "수산", "season": "봄", "unit": "500g", "image": None, "sales": 350, "rating": 4.7},
    {"id": "71", "name": "부산 어묵", "region": "부산", "price": 10000, "category": "가공식품", "season": "연중", "unit": "1kg", "image": None, "sales": 480, "rating": 4.6},
    # === 대구 ===
    {"id": "72", "name": "대구 납작만두", "region": "대구", "price": 8000, "category": "가공식품", "season": "연중", "unit": "20개", "image": None, "sales": 260, "rating": 4.5},
    {"id": "73", "name": "달성 수박", "region": "대구 달성", "price": 14000, "category": "과일", "season": "여름", "unit": "1통", "image": None, "sales": 180, "rating": 4.6},
    # === 대전 ===
    {"id": "74", "name": "대전 성심당 빵", "region": "대전", "price": 12000, "category": "가공식품", "season": "연중", "unit": "1세트", "image": None, "sales": 550, "rating": 4.8},
    # === 울산 ===
    {"id": "75", "name": "울산 배", "region": "울산", "price": 16000, "category": "과일", "season": "가을", "unit": "3kg", "image": None, "sales": 200, "rating": 4.6},
    # === 세종 ===
    {"id": "76", "name": "세종 쌀", "region": "세종", "price": 20000, "category": "곡물", "season": "가을", "unit": "5kg", "image": None, "sales": 140, "rating": 4.5},
    # === 인천 ===
    {"id": "77", "name": "강화 순무", "region": "인천 강화", "price": 8000, "category": "채소", "season": "가을", "unit": "2kg", "image": None, "sales": 170, "rating": 4.5},
    {"id": "78", "name": "강화 젓갈", "region": "인천 강화", "price": 14000, "category": "수산", "season": "연중", "unit": "1kg", "image": None, "sales": 230, "rating": 4.6},
    # === 광주 ===
    {"id": "79", "name": "광주 무등산 수박", "region": "광주", "price": 20000, "category": "과일", "season": "여름", "unit": "1통", "image": None, "sales": 160, "rating": 4.7},
    # === 추가 ===
    {"id": "80", "name": "봉화 송이버섯", "region": "경북 봉화", "price": 60000, "category": "채소", "season": "가을", "unit": "200g", "image": None, "sales": 85, "rating": 4.9},
    {"id": "81", "name": "영양 고추", "region": "경북 영양", "price": 20000, "category": "채소", "season": "여름", "unit": "1kg", "image": None, "sales": 220, "rating": 4.7},
    {"id": "82", "name": "합천 감", "region": "경남 합천", "price": 10000, "category": "과일", "season": "가을", "unit": "2kg", "image": None, "sales": 190, "rating": 4.5},
    {"id": "83", "name": "고령 딸기", "region": "경북 고령", "price": 11000, "category": "과일", "season": "봄", "unit": "500g", "image": None, "sales": 240, "rating": 4.6},
    {"id": "84", "name": "해남 겨울배추", "region": "전남 해남", "price": 4000, "category": "채소", "season": "겨울", "unit": "1포기", "image": None, "sales": 380, "rating": 4.5},
    {"id": "85", "name": "순천 연근", "region": "전남 순천", "price": 9000, "category": "채소", "season": "가을", "unit": "1kg", "image": None, "sales": 130, "rating": 4.4},
]

# KAMIS 품목명 → 목업 상품 매칭 (가격 업데이트용)
KAMIS_NAME_MAP = {
    "쌀": ["이천 쌀", "김제 쌀", "세종 쌀"],
    "배추": ["해남 배추", "해남 겨울배추"],
    "감자": ["평창 감자"],
    "고구마": ["해남 고구마"],
    "양파": ["무안 양파"],
    "마늘": ["의성 마늘", "단양 마늘", "서산 마늘", "남해 마늘"],
    "고추": ["괴산 고추", "청양 고추", "영양 고추"],
    "딸기": ["논산 딸기", "부여 딸기", "진주 딸기", "산청 딸기", "고령 딸기"],
    "수박": ["함안 수박", "광주 무등산 수박", "달성 수박"],
    "참외": ["성주 참외"],
    "사과": ["충주 사과", "영주 사과", "청송 사과", "예산 사과", "무주 반딧불사과"],
    "배": ["안성 배", "나주 배", "울산 배"],
    "포도": ["영동 포도"],
    "감귤": ["제주 감귤"],
    "쇠고기": ["횡성 한우", "양평 한우", "홍성 한우"],
    "돼지고기": ["제주 흑돼지"],
    "닭고기": ["춘천 닭갈비"],
    "고등어": ["안동 간고등어"],
    "물오징어": ["속초 오징어"],
    "건미역": ["기장 미역"],
    "김": ["서천 김"],
    "당근": ["제주 당근"],
}


async def update_prices_from_kamis(products: list[dict]) -> list[dict]:
    """KAMIS 실시간 가격으로 목업 상품 가격 업데이트"""
    try:
        # 채소류(200), 과일류(400), 축산물(500) 가격 조회
        for cat_code in ["200", "400", "500"]:
            data = await get_daily_price(item_category_code=cat_code, product_cls_code="01")
            price_data = data.get("data", {})
            if not isinstance(price_data, dict):
                continue
            items = price_data.get("item", [])
            if not isinstance(items, list):
                continue

            for item in items:
                item_name = item.get("item_name", "")
                today_price = item.get("dpr1", "-")
                if today_price == "-" or not today_price:
                    continue

                # 쉼표 제거 후 숫자 변환
                try:
                    price_val = int(today_price.replace(",", ""))
                except (ValueError, AttributeError):
                    continue

                # 매칭되는 목업 상품 가격 업데이트
                matched_names = KAMIS_NAME_MAP.get(item_name, [])
                for product in products:
                    if product["name"] in matched_names:
                        product["price"] = price_val
                        product["kamis_updated"] = True

    except Exception as e:
        print(f"KAMIS 가격 업데이트 실패 (목업 유지): {e}")

    return products


@router.get("/products")
async def get_products(
    category: Optional[str] = None,
    region: Optional[str] = None,
    season: Optional[str] = None,
    max_price: Optional[int] = None,
    q: Optional[str] = None,
):
    # 목업 데이터 복사 후 KAMIS 실시간 가격 반영 시도
    import copy
    products = copy.deepcopy(MOCK_PRODUCTS)
    products = await update_prices_from_kamis(products)

    results = products
    if category:
        results = [p for p in results if p["category"] == category]
    if region:
        results = [p for p in results if region in p["region"]]
    if season:
        results = [p for p in results if p["season"] == season]
    if max_price:
        results = [p for p in results if p["price"] <= max_price]
    if q:
        results = [p for p in results if q in p["name"] or q in p["region"]]
    return {"products": results, "total": len(results)}


@router.get("/products/{product_id}")
async def get_product(product_id: str):
    import copy
    products = copy.deepcopy(MOCK_PRODUCTS)
    products = await update_prices_from_kamis(products)

    for p in products:
        if p["id"] == product_id:
            return p
    return {"error": "not found"}


@router.get("/prices/daily")
async def get_kamis_daily_prices(
    category: Optional[str] = None,
    region: Optional[str] = None,
):
    """KAMIS 일별 소매가격 직접 조회 (실시간)"""
    cat_code = CATEGORY_CODES.get(category, "200")
    country_code = COUNTRY_CODES.get(region, "")

    try:
        data = await get_daily_price(
            item_category_code=cat_code,
            product_cls_code="01",
            country_code=country_code,
        )
        return data
    except Exception as e:
        return {"error": f"KAMIS API 호출 실패: {str(e)}"}


@router.get("/prices/period")
async def get_kamis_period_prices(
    item: str = "사과",
    days: int = 30,
    region: Optional[str] = None,
):
    """KAMIS 기간별 품목 가격 조회"""
    from datetime import datetime, timedelta
    from services.kamis import ITEM_CODES

    if item not in ITEM_CODES:
        return {"error": f"지원하지 않는 품목: {item}", "available": list(ITEM_CODES.keys())}

    cat_code, item_code = ITEM_CODES[item]
    country_code = COUNTRY_CODES.get(region, "")
    end_day = datetime.now().strftime("%Y-%m-%d")
    start_day = (datetime.now() - timedelta(days=days)).strftime("%Y-%m-%d")

    try:
        data = await get_period_product_price(
            item_category_code=cat_code,
            item_code=item_code,
            product_cls_code="01",
            country_code=country_code,
            start_day=start_day,
            end_day=end_day,
        )
        return data
    except Exception as e:
        return {"error": f"KAMIS API 호출 실패: {str(e)}"}
