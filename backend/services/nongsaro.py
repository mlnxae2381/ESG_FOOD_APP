"""농사로 API 서비스 (지역특산물 + 향토음식)
공공누리 유형3: 상업적 이용 가능, 변경 금지. 프로토타입/공모전 용도 OK.
AJAX 방식(유형3) — 신청 후 샘플 코드 확인 필요.
"""
import httpx
from config import NONGSARO_API_KEY

BASE_URL = "http://api.nongsaro.go.kr/service/rest/nvpcFdCkry"


async def get_local_foods(sido_code: str = "", page_no: int = 1, num_of_rows: int = 20):
    """향토음식 목록 조회"""
    if not NONGSARO_API_KEY:
        return {"error": "농사로 API 키가 설정되지 않았습니다"}

    params = {
        "apiKey": NONGSARO_API_KEY,
        "pageNo": str(page_no),
        "numOfRows": str(num_of_rows),
    }
    if sido_code:
        params["sidoCode"] = sido_code

    async with httpx.AsyncClient() as client:
        resp = await client.get(f"{BASE_URL}/fdNmLst", params=params)
        return resp.text  # XML 응답 → 파싱 필요
