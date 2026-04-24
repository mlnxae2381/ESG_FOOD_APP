"""카카오맵 Geocoding API 서비스"""
import httpx
from config import KAKAO_REST_API_KEY

BASE_URL = "https://dapi.kakao.com/v2/local"


async def address_to_coord(address: str):
    """주소 → 좌표 변환"""
    if not KAKAO_REST_API_KEY:
        return {"error": "카카오 API 키가 설정되지 않았습니다"}

    headers = {"Authorization": f"KakaoAK {KAKAO_REST_API_KEY}"}
    params = {"query": address}
    async with httpx.AsyncClient() as client:
        resp = await client.get(f"{BASE_URL}/search/address.json", headers=headers, params=params)
        return resp.json()


async def keyword_search(keyword: str, x: str = "", y: str = ""):
    """키워드 장소 검색"""
    if not KAKAO_REST_API_KEY:
        return {"error": "카카오 API 키가 설정되지 않았습니다"}

    headers = {"Authorization": f"KakaoAK {KAKAO_REST_API_KEY}"}
    params = {"query": keyword}
    if x and y:
        params["x"] = x
        params["y"] = y
    async with httpx.AsyncClient() as client:
        resp = await client.get(f"{BASE_URL}/search/keyword.json", headers=headers, params=params)
        return resp.json()
