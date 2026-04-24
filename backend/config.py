import os
from dotenv import load_dotenv

load_dotenv()

KAMIS_API_KEY = os.getenv("KAMIS_API_KEY", "")
KAMIS_CERT_ID = os.getenv("KAMIS_CERT_ID", "")
KAKAO_REST_API_KEY = os.getenv("KAKAO_REST_API_KEY", "")
NONGSARO_API_KEY = os.getenv("NONGSARO_API_KEY", "")
RECIPE_API_KEY = os.getenv("RECIPE_API_KEY", "")
