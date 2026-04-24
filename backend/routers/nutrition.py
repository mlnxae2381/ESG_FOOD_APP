from fastapi import APIRouter
from pathlib import Path
import json
import os

router = APIRouter(tags=["nutrition"])

# 영양성분 데이터 로드 (서버 시작 시 1회)
NUTRITION_DATA = []
DATA_PATH = Path(__file__).parent.parent.parent / "data" / "nutrition.json"

if DATA_PATH.exists():
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        NUTRITION_DATA = json.load(f)


@router.get("/nutrition")
def search_nutrition(keyword: str = "", limit: int = 20):
    if not keyword:
        return {"items": NUTRITION_DATA[:limit], "total": len(NUTRITION_DATA)}

    results = [item for item in NUTRITION_DATA if keyword in item.get("name", "") or keyword in item.get("category", "")]
    return {"items": results[:limit], "total": len(results)}
