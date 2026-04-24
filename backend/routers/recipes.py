from fastapi import APIRouter
from typing import Optional
import httpx
import random
from config import RECIPE_API_KEY

router = APIRouter(tags=["recipes"])

RECIPE_BASE_URL = "http://openapi.foodsafetykorea.go.kr/api"


def parse_recipe(row: dict) -> dict:
    """API 응답을 프론트엔드용 형식으로 변환"""
    steps = []
    for i in range(1, 21):
        text = row.get(f"MANUAL{i:02d}", "").strip()
        img = row.get(f"MANUAL_IMG{i:02d}", "").strip()
        if text:
            steps.append({"step": i, "text": text, "image": img or None})

    return {
        "id": row.get("RCP_SEQ", ""),
        "title": row.get("RCP_NM", ""),
        "category": row.get("RCP_PAT2", ""),
        "method": row.get("RCP_WAY2", ""),
        "ingredients": row.get("RCP_PARTS_DTLS", ""),
        "image": row.get("ATT_FILE_NO_MAIN", "") or row.get("ATT_FILE_NO_MK", ""),
        "tip": row.get("RCP_NA_TIP", ""),
        "hashtag": row.get("HASH_TAG", ""),
        "nutrition": {
            "calories": row.get("INFO_ENG", ""),
            "protein": row.get("INFO_PRO", ""),
            "fat": row.get("INFO_FAT", ""),
            "carbs": row.get("INFO_CAR", ""),
            "sodium": row.get("INFO_NA", ""),
        },
        "steps": steps,
    }


@router.get("/recipes")
async def get_recipes(
    q: Optional[str] = None,
    category: Optional[str] = None,
    page: int = 1,
    size: int = 20,
    shuffle: bool = False,
):
    if not RECIPE_API_KEY:
        return {"error": "레시피 API 키가 설정되지 않았습니다", "recipes": [], "total": 0}

    # 카테고리 필터링은 API에서 지원 안 하므로 넉넉히 가져와서 후처리
    if category and not q:
        # 카테고리 필터 시 충분한 데이터 가져오기
        fetch_size = 100
        fetch_start = 1
        url = f"{RECIPE_BASE_URL}/{RECIPE_API_KEY}/COOKRCP01/json/{fetch_start}/{fetch_size}"
    elif q:
        url = f"{RECIPE_BASE_URL}/{RECIPE_API_KEY}/COOKRCP01/json/1/100/RCP_NM={q}"
        fetch_size = 100
    else:
        start = (page - 1) * size + 1
        end = start + size - 1
        url = f"{RECIPE_BASE_URL}/{RECIPE_API_KEY}/COOKRCP01/json/{start}/{end}"
        fetch_size = size

    async with httpx.AsyncClient() as client:
        resp = await client.get(url, timeout=10)
        data = resp.json()

    result = data.get("COOKRCP01", {})
    total = int(result.get("total_count", "0"))
    rows = result.get("row", [])

    recipes = [parse_recipe(row) for row in rows]

    # 카테고리 필터 (후처리)
    if category:
        recipes = [r for r in recipes if category in r["category"]]
        total = len(recipes)

    # 셔플 (랜덤 정렬)
    if shuffle:
        random.shuffle(recipes)

    # 카테고리 필터 시 페이지네이션 적용
    if category or q:
        start_idx = (page - 1) * size
        end_idx = start_idx + size
        recipes = recipes[start_idx:end_idx]

    return {"recipes": recipes, "total": total, "page": page, "size": size}


@router.get("/recipes/categories")
async def get_recipe_categories():
    """사용 가능한 레시피 카테고리 목록"""
    if not RECIPE_API_KEY:
        return {"categories": []}

    # 전체 레시피에서 카테고리 추출
    url = f"{RECIPE_BASE_URL}/{RECIPE_API_KEY}/COOKRCP01/json/1/200"
    async with httpx.AsyncClient() as client:
        resp = await client.get(url, timeout=10)
        data = resp.json()

    rows = data.get("COOKRCP01", {}).get("row", [])
    categories = set()
    for row in rows:
        cat = row.get("RCP_PAT2", "").strip()
        if cat:
            categories.add(cat)

    return {"categories": sorted(categories)}


@router.get("/recipes/{recipe_id}")
async def get_recipe(recipe_id: str):
    if not RECIPE_API_KEY:
        return {"error": "레시피 API 키가 설정되지 않았습니다"}

    url = f"{RECIPE_BASE_URL}/{RECIPE_API_KEY}/COOKRCP01/json/1/1/RCP_SEQ={recipe_id}"

    async with httpx.AsyncClient() as client:
        resp = await client.get(url, timeout=10)
        data = resp.json()

    rows = data.get("COOKRCP01", {}).get("row", [])
    if not rows:
        return {"error": "not found"}

    return parse_recipe(rows[0])
