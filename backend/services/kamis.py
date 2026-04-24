"""KAMIS 농산물 유통정보 API 서비스
일별/기간별 소매·도매 가격 조회
"""
import httpx
from datetime import datetime, timedelta
from config import KAMIS_API_KEY, KAMIS_CERT_ID

BASE_URL = "http://www.kamis.or.kr/service/price/xml.do"

# 부류코드
CATEGORY_CODES = {
    "식량작물": "100",
    "채소류": "200",
    "특용작물": "300",
    "과일류": "400",
    "축산물": "500",
    "수산물": "600",
}

# 주요 품목코드 (부류코드별)
ITEM_CODES = {
    # 식량작물 (100)
    "쌀": ("100", "111"),
    "찹쌀": ("100", "112"),
    "콩": ("100", "141"),
    # 채소류 (200)
    "배추": ("200", "211"),
    "시금치": ("200", "213"),
    "상추": ("200", "214"),
    "무": ("200", "231"),
    "감자": ("200", "232"),
    "고구마": ("200", "233"),
    "당근": ("200", "234"),
    "양파": ("200", "242"),
    "대파": ("200", "243"),
    "마늘": ("200", "244"),
    "생강": ("200", "245"),
    "고추": ("200", "251"),  # 건고추
    "풋고추": ("200", "252"),
    "오이": ("200", "221"),
    "호박": ("200", "222"),
    "토마토": ("200", "223"),
    "딸기": ("200", "224"),
    "수박": ("200", "225"),
    "참외": ("200", "226"),
    # 과일류 (400)
    "사과": ("400", "411"),
    "배": ("400", "412"),
    "복숭아": ("400", "413"),
    "포도": ("400", "414"),
    "감귤": ("400", "418"),
    "단감": ("400", "416"),
    "바나나": ("400", "419"),
    "참다래": ("400", "420"),
    "파인애플": ("400", "421"),
    # 축산물 (500)
    "쇠고기": ("500", "511"),
    "돼지고기": ("500", "512"),
    "닭고기": ("500", "515"),
    "계란": ("500", "516"),
    # 수산물 (600)
    "고등어": ("600", "611"),
    "꽁치": ("600", "612"),
    "갈치": ("600", "613"),
    "명태": ("600", "614"),
    "물오징어": ("600", "615"),
    "건멸치": ("600", "619"),
    "새우": ("600", "638"),
    "김": ("600", "649"),
    "건미역": ("600", "641"),
}

# 지역코드 (소매가격 기준)
COUNTRY_CODES = {
    "전체": "",
    "서울": "1101",
    "부산": "2100",
    "대구": "2200",
    "인천": "2300",
    "광주": "2401",
    "대전": "2501",
    "울산": "2601",
    "세종": "2701",
    "수원": "3111",
    "춘천": "3211",
    "강릉": "3214",
    "청주": "3311",
    "전주": "3511",
    "순천": "3613",
    "포항": "3711",
    "안동": "3714",
    "창원": "3814",
    "제주": "3911",
}


async def get_daily_price(
    item_category_code: str = "100",
    product_cls_code: str = "01",
    country_code: str = "",
) -> dict:
    """일별 소매/도매 가격 조회 (카테고리별)"""
    if not KAMIS_API_KEY:
        return {"error": "KAMIS API 키가 설정되지 않았습니다"}

    params = {
        "action": "dailyPriceByCategoryList",
        "p_product_cls_code": product_cls_code,
        "p_item_category_code": item_category_code,
        "p_cert_key": KAMIS_API_KEY,
        "p_cert_id": KAMIS_CERT_ID,
        "p_returntype": "json",
    }
    if country_code:
        params["p_country_code"] = country_code

    async with httpx.AsyncClient(timeout=10) as client:
        resp = await client.get(BASE_URL, params=params)
        return resp.json()


async def get_period_product_price(
    item_category_code: str,
    item_code: str,
    kind_code: str = "00",
    product_rank_code: str = "04",
    product_cls_code: str = "01",
    country_code: str = "",
    start_day: str = "",
    end_day: str = "",
    convert_kg: str = "N",
) -> dict:
    """기간별 품목 가격 조회"""
    if not KAMIS_API_KEY:
        return {"error": "KAMIS API 키가 설정되지 않았습니다"}

    if not end_day:
        end_day = datetime.now().strftime("%Y-%m-%d")
    if not start_day:
        start_day = (datetime.now() - timedelta(days=7)).strftime("%Y-%m-%d")

    params = {
        "action": "periodProductList",
        "p_productclscode": product_cls_code,
        "p_startday": start_day,
        "p_endday": end_day,
        "p_itemcategorycode": item_category_code,
        "p_itemcode": item_code,
        "p_kindcode": kind_code,
        "p_productrankcode": product_rank_code,
        "p_cert_key": KAMIS_API_KEY,
        "p_cert_id": KAMIS_CERT_ID,
        "p_returntype": "json",
        "p_convert_kg_yn": convert_kg,
    }
    if country_code:
        params["p_countrycode"] = country_code

    async with httpx.AsyncClient(timeout=10) as client:
        resp = await client.get(BASE_URL, params=params)
        return resp.json()


async def get_all_category_prices() -> list[dict]:
    """전체 카테고리 최신 소매 가격 수집"""
    all_items = []
    for cat_name, cat_code in CATEGORY_CODES.items():
        try:
            data = await get_daily_price(
                item_category_code=cat_code,
                product_cls_code="01",
            )
            price_data = data.get("data", {})
            if isinstance(price_data, dict):
                items = price_data.get("item", [])
                if isinstance(items, list):
                    for item in items:
                        all_items.append({
                            "category_name": cat_name,
                            "item_name": item.get("item_name", ""),
                            "kind_name": item.get("kind_name", ""),
                            "rank": item.get("rank", ""),
                            "unit": item.get("unit", ""),
                            "price_today": item.get("dpr1", "-"),
                            "price_yesterday": item.get("dpr2", "-"),
                            "price_1week": item.get("dpr3", "-"),
                            "price_2week": item.get("dpr4", "-"),
                            "price_1month": item.get("dpr5", "-"),
                            "price_1year": item.get("dpr6", "-"),
                            "direction": item.get("direction", ""),
                            "value": item.get("value", ""),
                        })
        except Exception as e:
            print(f"KAMIS {cat_name} 조회 실패: {e}")
            continue
    return all_items
